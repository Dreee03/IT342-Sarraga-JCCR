package edu.cit.sarraga.jccr.mobile.ui

import android.app.DatePickerDialog
import android.os.Bundle
import android.widget.Button
import android.widget.EditText
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import edu.cit.sarraga.jccr.mobile.R
import edu.cit.sarraga.jccr.mobile.api.ApiClient
import edu.cit.sarraga.jccr.mobile.api.SessionManager
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Locale

class BookingActivity : AppCompatActivity() {

    private val fmt = SimpleDateFormat("yyyy-MM-dd", Locale.US)

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_booking)

        val carId = intent.getLongExtra("carId", -1L)
        val carTitle = intent.getStringExtra("carTitle") ?: ""
        val pricePerDay = intent.getDoubleExtra("pricePerDay", 0.0)

        val title = findViewById<TextView>(R.id.booking_car_title)
        val startBtn = findViewById<Button>(R.id.btn_pick_start)
        val endBtn = findViewById<Button>(R.id.btn_pick_end)
        val totalView = findViewById<TextView>(R.id.booking_total)
        val mobileInput = findViewById<EditText>(R.id.input_mobile)
        val confirm = findViewById<Button>(R.id.btn_confirm_booking)

        title.text = carTitle

        val cal = Calendar.getInstance()
        var startDate = fmt.format(cal.time)
        var endDate = fmt.format(cal.time)

        fun updateTotal() {
            try {
                val sd = fmt.parse(startDate)
                val ed = fmt.parse(endDate)
                val days = ((ed.time - sd.time) / (1000*60*60*24)).coerceAtLeast(0)
                val total = (days + 1) * pricePerDay
                totalView.text = "₱${"%.2f".format(total)}"
            } catch (e: Exception) {
                totalView.text = "-"
            }
        }

        startBtn.setOnClickListener {
            val now = Calendar.getInstance()
            DatePickerDialog(this, { _, y, m, d ->
                val c = Calendar.getInstance(); c.set(y, m, d)
                startDate = fmt.format(c.time)
                startBtn.text = startDate
                updateTotal()
            }, now.get(Calendar.YEAR), now.get(Calendar.MONTH), now.get(Calendar.DAY_OF_MONTH)).show()
        }

        endBtn.setOnClickListener {
            val now = Calendar.getInstance()
            DatePickerDialog(this, { _, y, m, d ->
                val c = Calendar.getInstance(); c.set(y, m, d)
                endDate = fmt.format(c.time)
                endBtn.text = endDate
                updateTotal()
            }, now.get(Calendar.YEAR), now.get(Calendar.MONTH), now.get(Calendar.DAY_OF_MONTH)).show()
        }

        updateTotal()

        confirm.setOnClickListener {
            val renter = SessionManager.email(this) ?: "guest@example.com"
            val mobile = mobileInput.text.toString().trim().takeIf { it.isNotBlank() }
            CoroutineScope(Dispatchers.IO).launch {
                val ok = ApiClient.createBooking(carId, renter, startDate, endDate, mobile)
                CoroutineScope(Dispatchers.Main).launch {
                    if (ok) {
                        Toast.makeText(this@BookingActivity, "Booking created", Toast.LENGTH_SHORT).show()
                        finish()
                    } else {
                        Toast.makeText(this@BookingActivity, "Booking failed", Toast.LENGTH_SHORT).show()
                    }
                }
            }
        }
    }
}
