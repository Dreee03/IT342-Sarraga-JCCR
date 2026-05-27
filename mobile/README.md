# Mobile Android Studio Setup

This folder now contains a minimal Android Studio project root so it can be opened and synced again.

## Open in Android Studio

1. In Android Studio, choose `File > Open`.
2. Select the `mobile` folder:
   `C:\Users\63956\Downloads\jccr\IT342-Sarraga-JCCR\mobile`
3. Wait for Gradle sync.
4. Choose an emulator or a connected device and press Run.

## Backend API base

The app is configured to use:

`http://10.0.2.2:8080/`

Use that when testing on the Android emulator.

For a physical device, change `BASE_URL` in `app/build.gradle.kts` to your host machine IP or use a tunnel such as ngrok.

## Notes

- This is a minimal recovery scaffold because the original Android source files were missing from the workspace.
- Once the original Android source tree is restored, you can replace the placeholder activities with the real app screens.