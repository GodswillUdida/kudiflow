# Define variables
$gradleVersion = "8.13"
$gradleDist = "gradle-$gradleVersion-bin"
$gradleZipUrl = "https://services.gradle.org/distributions/$gradleDist.zip"

# Gradle home dir
$gradleHome = "$env:USERPROFILE\.gradle\wrapper\dists\$gradleDist"

# Ensure folder exists
if (!(Test-Path $gradleHome)) {
    New-Item -ItemType Directory -Path $gradleHome | Out-Null
}

# Generate a random hash folder like Gradle does
$hashFolder = New-Guid | ForEach-Object { $_.Guid.Substring(0,16).ToLower() }
$gradleTarget = Join-Path $gradleHome $hashFolder
New-Item -ItemType Directory -Path $gradleTarget -Force | Out-Null

# Download Gradle zip
$gradleZip = Join-Path $gradleTarget "$gradleDist.zip"
Write-Host "Downloading Gradle $gradleVersion..."
Invoke-WebRequest -Uri $gradleZipUrl -OutFile $gradleZip

# Extract Gradle
Write-Host "Extracting Gradle..."
Expand-Archive -Path $gradleZip -DestinationPath $gradleTarget -Force

# Cleanup
Remove-Item $gradleZip

Write-Host "✅ Gradle $gradleVersion installed successfully at: $gradleTarget"
