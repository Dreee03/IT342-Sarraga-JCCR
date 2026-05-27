package edu.cit.sarraga.jccr.mobile.ui

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import edu.cit.sarraga.jccr.mobile.R
import edu.cit.sarraga.jccr.mobile.api.ApiClient
import edu.cit.sarraga.jccr.mobile.api.SessionManager
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

class LivePickupsActivity : AppCompatActivity() {

    private lateinit var adapter: LivePickupAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_live_pickups)

        val recycler = findViewById<RecyclerView>(R.id.live_recycler)
        adapter = LivePickupAdapter(emptyList())
        recycler.layoutManager = LinearLayoutManager(this)
        recycler.adapter = adapter

        CoroutineScope(Dispatchers.Main).launch {
            val email = SessionManager.email(this@LivePickupsActivity)
            val all = ApiClient.listBookings(email, false)
            val live = all.filter { it.status == "APPROVED" }
            adapter.update(live)
        }
    }
}
