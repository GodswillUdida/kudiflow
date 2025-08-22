import { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";

export default function Home() {
  const [token, setToken] = useState<string | undefined>();

  useEffect(() => {
    registerForPushNotificationsAsync().then(setToken);
  }, []);

  async function registerForPushNotificationsAsync() {
    if (!Device.isDevice) {
      alert("Must use physical device for Push Notifications");
      return;
    }

    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      alert("Failed to get push token!");
      return;
    }

    const token = (await Notifications.getExpoPushTokenAsync()).data;
    console.log("Expo Push Token:", token);
    return token;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>🏠 Kudiflow HomePage</Text>
      <Text>Your token: {token}</Text>
      <Button
        title="Send Local Notification"
        onPress={async () => {
          await Notifications.scheduleNotificationAsync({
            content: {
              title: "Low Inventory 💥",
              body: "Dont Forget to top up your Inventory 💯💯",
            },
            trigger: { seconds: 2, type: "timeInterval" },
          });
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#25292e",
  },
  text: { color: "white", fontSize: 18 },
});
