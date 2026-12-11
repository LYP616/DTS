param([switch]$Offline)
$ErrorActionPreference = 'Stop'
$workspace = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$env:JAVA_HOME = Join-Path $workspace '.build-tools/java/jdk-17.0.20.1+1'
$env:GRADLE_USER_HOME = Join-Path $workspace '.gradle-cache'
$env:ANDROID_USER_HOME = Join-Path $workspace '.build-tools/android-home'
$gradle = Join-Path $workspace '.build-tools/gradle-8.9/bin/gradle.bat'
$project = Join-Path $workspace 'Client/jsb-link/frameworks/runtime-src/proj.android-studio'
$buildArgs = @('-p', $project, ':EatChicken:assembleDebug')
if ($Offline) { $buildArgs += '--offline' }
& $gradle @buildArgs
if ($LASTEXITCODE -ne 0) { throw 'Android build failed.' }
$apk = Join-Path $project 'app/build-ads24/outputs/apk/debug/EatChicken-debug.apk'
Copy-Item -LiteralPath $apk -Destination (Join-Path $workspace 'apk-output/Pixel Dash.apk')
