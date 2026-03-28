package edu.cit.sarraga.jccr.mobile.ui

import android.os.Bundle
import android.widget.Button
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import edu.cit.sarraga.jccr.mobile.R

class HomeActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_home)

        val userEmail = intent.getStringExtra("user_email") ?: "Authenticated user"
        val emailText = findViewById<TextView>(R.id.tvUserEmail)
        emailText.text = userEmail

        val logoutButton = findViewById<Button>(R.id.btnLogout)
        logoutButton.setOnClickListener {
            finish()
        }
    }
}
