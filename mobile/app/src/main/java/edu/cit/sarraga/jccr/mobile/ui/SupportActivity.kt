package edu.cit.sarraga.jccr.mobile.ui

import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.widget.Button
import android.widget.EditText
import androidx.appcompat.app.AppCompatActivity
import edu.cit.sarraga.jccr.mobile.R

class SupportActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_support)

        val msg = findViewById<EditText>(R.id.support_message)
        findViewById<Button>(R.id.btn_send_support).setOnClickListener {
            val body = msg.text.toString().trim()
            if (body.isEmpty()) return@setOnClickListener
            val intent = Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:support@example.com"))
            intent.putExtra(Intent.EXTRA_SUBJECT, "Support request")
            intent.putExtra(Intent.EXTRA_TEXT, body)
            startActivity(intent)
        }
    }
}
