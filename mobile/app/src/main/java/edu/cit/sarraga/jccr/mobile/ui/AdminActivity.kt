package edu.cit.sarraga.jccr.mobile.ui

import android.os.Bundle
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import edu.cit.sarraga.jccr.mobile.R
import edu.cit.sarraga.jccr.mobile.api.ApiClient
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

class AdminActivity : AppCompatActivity() {

    private lateinit var bookingsRecycler: RecyclerView
    private lateinit var pendingCountView: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_admin)

        pendingCountView = findViewById(R.id.admin_pending_count)
        bookingsRecycler = findViewById(R.id.admin_pending_recycler)
        bookingsRecycler.layoutManager = LinearLayoutManager(this)

        load()
    }

    private fun load() {
        CoroutineScope(Dispatchers.Main).launch {
            val all = ApiClient.listBookings(null, true)
            pendingCountView.text = "Pending: ${all.size}"
            bookingsRecycler.adapter = BookingAdapter(all, object : BookingAdapter.Listener {
                override fun onApprove(bookingId: Long) {
                    CoroutineScope(Dispatchers.IO).launch { ApiClient.approveBooking(bookingId); load() }
                }

                override fun onReject(bookingId: Long) {
                    CoroutineScope(Dispatchers.IO).launch { ApiClient.rejectBooking(bookingId); load() }
                }
            })
        }
    }
}
