package edu.cit.sarraga.jccr.mobile.ui

import android.os.Bundle
import android.util.Patterns
import android.widget.Button
import android.widget.EditText
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import edu.cit.sarraga.jccr.mobile.BuildConfig
import edu.cit.sarraga.jccr.mobile.R
import edu.cit.sarraga.jccr.mobile.model.AuthResponse
import edu.cit.sarraga.jccr.mobile.model.RegisterRequest
import edu.cit.sarraga.jccr.mobile.repository.AuthRepository
import org.json.JSONObject
import retrofit2.Call
import retrofit2.Callback
import retrofit2.Response

class RegisterActivity : AppCompatActivity() {
    private val authRepository = AuthRepository()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_register)

        val nameInput = findViewById<EditText>(R.id.etRegisterName)
        val emailInput = findViewById<EditText>(R.id.etRegisterEmail)
        val passwordInput = findViewById<EditText>(R.id.etRegisterPassword)
        val registerButton = findViewById<Button>(R.id.btnRegister)
        val backToLogin = findViewById<TextView>(R.id.tvBackToLogin)

        Toast.makeText(this, "Backend: ${BuildConfig.BASE_URL}", Toast.LENGTH_SHORT).show()

        registerButton.setOnClickListener {
            val name = nameInput.text.toString().trim()
            val email = emailInput.text.toString().trim()
            val password = passwordInput.text.toString().trim()
            val normalizedEmail = email.lowercase()
            val normalizedName = name.replace("\\s+".toRegex(), " ")

            if (normalizedName.isBlank()) {
                nameInput.error = "Name is required"
                return@setOnClickListener
            }

            if (!isValidEmail(normalizedEmail)) {
                emailInput.error = "Enter a valid email"
                return@setOnClickListener
            }

            if (password.length < 8) {
                passwordInput.error = "Password must be at least 8 characters"
                return@setOnClickListener
            }

            registerButton.isEnabled = false

            authRepository.register(RegisterRequest(normalizedName, normalizedEmail, password), object : Callback<AuthResponse> {
                override fun onResponse(call: Call<AuthResponse>, response: Response<AuthResponse>) {
                    registerButton.isEnabled = true

                    if (response.isSuccessful && response.body()?.success == true) {
                        Toast.makeText(this@RegisterActivity, response.body()?.message ?: "Registration successful", Toast.LENGTH_SHORT).show()
                        finish()
                    } else {
                        Toast.makeText(
                            this@RegisterActivity,
                            extractErrorMessage(response, "Registration failed. Email may already exist."),
                            Toast.LENGTH_SHORT
                        ).show()
                    }
                }

                override fun onFailure(call: Call<AuthResponse>, t: Throwable) {
                    registerButton.isEnabled = true
                    Toast.makeText(
                        this@RegisterActivity,
                        "Connection failed to ${BuildConfig.BASE_URL}. Check backend/network.",
                        Toast.LENGTH_LONG
                    ).show()
                }
            })
        }

        backToLogin.setOnClickListener {
            finish()
        }
    }

    private fun isValidEmail(email: String): Boolean {
        return Patterns.EMAIL_ADDRESS.matcher(email).matches()
    }

    private fun extractErrorMessage(response: Response<AuthResponse>, fallback: String): String {
        val bodyMessage = response.body()?.message
        if (!bodyMessage.isNullOrBlank()) {
            return bodyMessage
        }

        val errorText = response.errorBody()?.string().orEmpty()
        if (errorText.isBlank()) {
            return fallback
        }

        return try {
            JSONObject(errorText).optString("message", fallback)
        } catch (_: Exception) {
            fallback
        }
    }
}
