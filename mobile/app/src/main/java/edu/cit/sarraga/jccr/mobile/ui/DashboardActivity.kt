package edu.cit.sarraga.jccr.mobile.ui

import android.content.Intent
import android.os.Bundle
import android.view.LayoutInflater
import androidx.appcompat.app.AlertDialog
import android.widget.Button
import android.widget.EditText
import android.widget.PopupMenu
import android.widget.TextView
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

class DashboardActivity : AppCompatActivity() {

    private lateinit var adapter: CarAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_dashboard)

        val currentUserRole = SessionManager.role(this)
        val currentUserEmail = SessionManager.email(this)

        val recycler = findViewById<RecyclerView>(R.id.recycler)
        val searchInput = findViewById<EditText>(R.id.search_input)
        val searchBtn = findViewById<Button>(R.id.search_btn)
        val avatar = findViewById<TextView>(R.id.avatar)
        val featureText = findViewById<TextView>(R.id.feature_text)

        avatar.text = currentUserEmail
            .substringBefore("@")
            .split(".", "_", "-")
            .filter { it.isNotBlank() }
            .mapNotNull { it.firstOrNull()?.uppercaseChar() }
            .joinToString("")
            .take(2)
            .ifBlank { "JM" }

        featureText.text = if (currentUserRole == "CAR_OWNER") "Owner dashboard" else "Premium rides"

        adapter = CarAdapter(emptyList(), currentUserRole,
            onEdit = { car ->
                val v = LayoutInflater.from(this).inflate(R.layout.dialog_add_car, null)
                val nameInput = v.findViewById<EditText>(R.id.input_make_model)
                val priceInput = v.findViewById<EditText>(R.id.input_price)
                nameInput.setText(car.makeModel ?: "")
                priceInput.setText((car.pricePerDay ?: 0.0).toString())
                AlertDialog.Builder(this)
                    .setTitle("Edit Car")
                    .setView(v)
                    .setPositiveButton("Save") { _, _ ->
                        val name = nameInput.text.toString().trim()
                        val price = priceInput.text.toString().toDoubleOrNull()
                        if (name.isBlank()) return@setPositiveButton
                        CoroutineScope(Dispatchers.IO).launch {
                            val ok = ApiClient.updateCar(car.id ?: -1L, name, null, price)
                            if (ok) CoroutineScope(Dispatchers.Main).launch {
                                val cars = ApiClient.listCars()
                                adapter.update(cars)
                            }
                        }
                    }
                    .setNegativeButton("Cancel", null)
                    .show()
            },
            onDelete = { car ->
                AlertDialog.Builder(this)
                    .setTitle("Delete Car")
                    .setMessage("Are you sure you want to delete this car?")
                    .setPositiveButton("Delete") { _, _ ->
                        CoroutineScope(Dispatchers.IO).launch {
                            val ok = ApiClient.deleteCar(car.id ?: -1L)
                            if (ok) CoroutineScope(Dispatchers.Main).launch {
                                val cars = ApiClient.listCars()
                                adapter.update(cars)
                            }
                        }
                    }
                    .setNegativeButton("Cancel", null)
                    .show()
            }
        )
        recycler.layoutManager = LinearLayoutManager(this)
        recycler.adapter = adapter

        // initial load
        CoroutineScope(Dispatchers.Main).launch {
            val cars = ApiClient.listCars()
            adapter.update(cars)
        }

        searchBtn.setOnClickListener {
            val q = searchInput.text.toString().trim()
            CoroutineScope(Dispatchers.Main).launch {
                val cars = ApiClient.listCars()
                val filtered = if (q.isEmpty()) cars else cars.filter { (it.makeModel ?: "").contains(q, ignoreCase = true) }
                adapter.update(filtered)
            }
        }

        avatar.setOnClickListener { view ->
            val popup = PopupMenu(this, view)
            popup.menu.add("My Profile")
            if (currentUserRole == "CAR_OWNER") popup.menu.add("Fleet")
            if (currentUserRole == "CAR_OWNER") popup.menu.add("Live Pickups")
            if (currentUserRole == "ADMIN") popup.menu.add("Admin")
            popup.menu.add("Destinations")
            popup.menu.add("Bookings")
            popup.menu.add("Support")
            popup.menu.add("Logout")
            popup.setOnMenuItemClickListener { item ->
                when (item.title.toString()) {
                    "Logout" -> {
                        SessionManager.clear(this)
                        startActivity(Intent(this, HomeActivity::class.java))
                        finish()
                    }
                    "My Profile" -> startActivity(Intent(this, ProfileActivity::class.java))
                    "Fleet" -> startActivity(Intent(this, FleetActivity::class.java))
                    "Destinations" -> startActivity(Intent(this, DestinationsActivity::class.java))
                    "Bookings" -> startActivity(Intent(this, BookingsActivity::class.java))
                    "Live Pickups" -> startActivity(Intent(this, LivePickupsActivity::class.java))
                    "Admin" -> startActivity(Intent(this, AdminActivity::class.java))
                    "Support" -> startActivity(Intent(this, SupportActivity::class.java))
                }
                true
            }
            popup.show()
        }
    }
}
