package edu.cit.sarraga.jccr.mobile.ui

import android.os.Bundle
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import edu.cit.sarraga.jccr.mobile.R
import edu.cit.sarraga.jccr.mobile.api.SessionManager

class ProfileActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_profile)

        val email = SessionManager.email(this) ?: "n/a"
        val role = SessionManager.role(this) ?: "n/a"

        findViewById<TextView>(R.id.profile_email).text = email
        findViewById<TextView>(R.id.profile_role).text = role
    }
}
