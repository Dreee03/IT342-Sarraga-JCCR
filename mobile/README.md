# JCCR Mobile (Phase 2)

This mobile app is built with Kotlin and XML layouts and connects to the Phase 1 Spring Boot backend.

## Features

- User Registration (Name, Email, Password)
- User Login (Email, Password)
- Input validation on mobile side
- Backend API integration using Retrofit
- Redirect to post-login screen after successful login

## API Endpoints Used

- `POST /api/auth/register`
- `POST /api/auth/login`

Base URL is configured in `app/build.gradle.kts` as:

- Emulator: `http://10.0.2.2:8080/`

You can override this using `mobile/gradle.properties` with `MOBILE_BASE_URL`.

## Android Studio Setup

1. Open Android Studio.
2. Select **Open** and choose the `mobile` folder.
3. Let Gradle sync finish.
4. Run the app on emulator or device.

## Backend Run

From project root (`IT342-Sarraga-JCCR`):

```powershell
.\mvnw.cmd spring-boot:run
```

Keep backend running while using mobile app.

If you use Supabase in backend profile, ensure backend startup succeeds first.
Mobile connects to database through backend APIs, not directly.

## If Using Physical Device

Replace BASE_URL in `mobile/app/build.gradle.kts` with your computer LAN IP:

- Example: `http://192.168.1.10:8080/`

Or set in `mobile/gradle.properties`:

```properties
MOBILE_BASE_URL=http://192.168.1.10:8080/
```

Then sync and rerun app.

## Verified Backend Reliability

- Added test database config in `src/test/resources/application.properties`
- Added H2 test dependency in `pom.xml`
- Maven tests pass successfully with:

```powershell
.\mvnw.cmd test
```
