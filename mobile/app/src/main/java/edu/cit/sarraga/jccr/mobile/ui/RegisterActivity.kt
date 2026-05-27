package edu.cit.sarraga.jccr.mobile.ui

import android.content.Intent
import android.os.Bundle
import android.widget.ArrayAdapter
import android.widget.Button
import android.widget.Spinner
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.google.android.material.textfield.TextInputEditText
import edu.cit.sarraga.jccr.mobile.R
import edu.cit.sarraga.jccr.mobile.api.ApiClient
import edu.cit.sarraga.jccr.mobile.api.SessionManager
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

class RegisterActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        setContentView(R.layout.activity_register)

        val nameInput = findViewById<TextInputEditText>(R.id.name_input)
        val emailInput = findViewById<TextInputEditText>(R.id.email_input)
        val passwordInput = findViewById<TextInputEditText>(R.id.password_input)
        val roleSpinner = findViewById<Spinner>(R.id.role_spinner)
        val registerBtn = findViewById<Button>(R.id.register_btn)
        val goLoginBtn = findViewById<Button>(R.id.go_login_btn)

        roleSpinner.adapter = ArrayAdapter.createFromResource(
            this,
            R.array.role_options,
            android.R.layout.simple_spinner_dropdown_item
        )

        registerBtn.setOnClickListener {
            val name = nameInput.text?.toString().orEmpty().trim()
            val email = emailInput.text?.toString().orEmpty().trim()
            val password = passwordInput.text?.toString().orEmpty().trim()
            val role = roleSpinner.selectedItem?.toString()

            if (name.isBlank() || email.isBlank() || password.isBlank()) {
                Toast.makeText(this, "Complete name, email, and password", Toast.LENGTH_SHORT).show()
                return@setOnClickListener
            }

            CoroutineScope(Dispatchers.Main).launch {
                val result = ApiClient.register(name, email, password, role)
                Toast.makeText(this@RegisterActivity, result.message, Toast.LENGTH_SHORT).show()
                if (result.success) {
                    SessionManager.save(this@RegisterActivity, name = name, email = email, role = role)
                    startActivity(Intent(this@RegisterActivity, DashboardActivity::class.java))
                    finish()
                }
            }
        }

        goLoginBtn.setOnClickListener {
            startActivity(Intent(this, LoginActivity::class.java))
        }
    }
}