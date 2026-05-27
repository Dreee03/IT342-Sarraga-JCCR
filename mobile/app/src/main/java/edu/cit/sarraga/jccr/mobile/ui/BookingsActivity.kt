package edu.cit.sarraga.jccr.mobile.ui

import android.os.Bundle
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import edu.cit.sarraga.jccr.mobile.R
import edu.cit.sarraga.jccr.mobile.api.ApiClient
import edu.cit.sarraga.jccr.mobile.api.SessionManager
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

class BookingsActivity : AppCompatActivity(), BookingAdapter.Listener {

    private lateinit var adapter: BookingAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_bookings)

        val recycler = findViewById<RecyclerView>(R.id.bookings_recycler)
        adapter = BookingAdapter(emptyList(), this)
        recycler.layoutManager = LinearLayoutManager(this)
        recycler.adapter = adapter

        load()
    }

    private fun load() {
        CoroutineScope(Dispatchers.Main).launch {
            val role = SessionManager.role(this@BookingsActivity)
            val email = SessionManager.email(this@BookingsActivity)
            val list = if (role == "CAR_OWNER") ApiClient.listBookings(email, true) else ApiClient.listBookings(email, false)
            adapter.update(list)
        }
    }

    override fun onApprove(bookingId: Long) {
        CoroutineScope(Dispatchers.IO).launch {
            val ok = ApiClient.approveBooking(bookingId)
            CoroutineScope(Dispatchers.Main).launch {
                Toast.makeText(this@BookingsActivity, if (ok) "Approved" else "Failed", Toast.LENGTH_SHORT).show()
                load()
            }
        }
    }

    override fun onReject(bookingId: Long) {
        CoroutineScope(Dispatchers.IO).launch {
            val ok = ApiClient.rejectBooking(bookingId)
            CoroutineScope(Dispatchers.Main).launch {
                Toast.makeText(this@BookingsActivity, if (ok) "Rejected" else "Failed", Toast.LENGTH_SHORT).show()
                load()
            }
        }
    }
}
