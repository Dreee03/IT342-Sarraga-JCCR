package edu.cit.sarraga.jccr.mobile.ui

import android.content.Intent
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
import edu.cit.sarraga.jccr.mobile.model.LoginRequest
import edu.cit.sarraga.jccr.mobile.repository.AuthRepository
import org.json.JSONObject
import retrofit2.Call
import retrofit2.Callback
import retrofit2.Response

class LoginActivity : AppCompatActivity() {
    private val authRepository = AuthRepository()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_login)

        val emailInput = findViewById<EditText>(R.id.etLoginEmail)
        val passwordInput = findViewById<EditText>(R.id.etLoginPassword)
        val loginButton = findViewById<Button>(R.id.btnLogin)
        val registerLink = findViewById<TextView>(R.id.tvGoToRegister)

        Toast.makeText(this, "Backend: ${BuildConfig.BASE_URL}", Toast.LENGTH_SHORT).show()

        loginButton.setOnClickListener {
            val email = emailInput.text.toString().trim()
            val password = passwordInput.text.toString().trim()
            val normalizedEmail = email.lowercase()

            if (!isValidEmail(normalizedEmail)) {
                emailInput.error = "Enter a valid email"
                return@setOnClickListener
            }

            if (password.isBlank()) {
                passwordInput.error = "Password is required"
                return@setOnClickListener
            }

            loginButton.isEnabled = false

            authRepository.login(LoginRequest(normalizedEmail, password), object : Callback<AuthResponse> {
                override fun onResponse(call: Call<AuthResponse>, response: Response<AuthResponse>) {
                    loginButton.isEnabled = true

                    if (response.isSuccessful && response.body()?.success == true) {
                        Toast.makeText(this@LoginActivity, response.body()?.message ?: "Login successful", Toast.LENGTH_SHORT).show()
                        val intent = Intent(this@LoginActivity, HomeActivity::class.java)
                        intent.putExtra("user_email", normalizedEmail)
                        startActivity(intent)
                        finish()
                    } else {
                        Toast.makeText(
                            this@LoginActivity,
                            extractErrorMessage(response, "Invalid email or password"),
                            Toast.LENGTH_SHORT
                        ).show()
                    }
                }

                override fun onFailure(call: Call<AuthResponse>, t: Throwable) {
                    loginButton.isEnabled = true
                    Toast.makeText(
                        this@LoginActivity,
                        "Connection failed to ${BuildConfig.BASE_URL}. Check backend/network.",
                        Toast.LENGTH_LONG
                    ).show()
                }
            })
        }

        registerLink.setOnClickListener {
            startActivity(Intent(this, RegisterActivity::class.java))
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
