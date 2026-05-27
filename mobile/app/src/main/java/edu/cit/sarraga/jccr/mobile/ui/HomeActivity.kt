package edu.cit.sarraga.jccr.mobile.ui

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import edu.cit.sarraga.jccr.mobile.BuildConfig
import edu.cit.sarraga.jccr.mobile.api.SessionManager

class HomeActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val loggedIn = SessionManager.isLoggedIn(this)
        setContentView(
            createScreen(
                context = this,
                eyebrow = "JCCR Mobile",
                title = if (loggedIn) "Welcome back" else "JCCR Mobile",
                description = if (loggedIn)
                    "Your session is active. Open the dashboard to browse cars and bookings."
                else
                    "This mobile app is now wired to the backend API and uses Supabase as the database through the server.",
                details = listOf(
                    "API base: ${BuildConfig.BASE_URL}",
                    "Backend data is stored in Supabase PostgreSQL",
                    "Use 10.0.2.2 on the Android emulator for local backend access"
                ),
                primaryButtonText = if (loggedIn) "Open Dashboard" else "Open Login",
                primaryButtonClick = {
                    startActivity(Intent(this, if (loggedIn) DashboardActivity::class.java else LoginActivity::class.java))
                },
                secondaryButtonText = if (loggedIn) "Logout" else "Open Register",
                secondaryButtonClick = {
                    if (loggedIn) {
                        SessionManager.clear(this)
                        recreate()
                    } else {
                        startActivity(Intent(this, RegisterActivity::class.java))
                    }
                }
            )
        )
    }
}