package edu.cit.sarraga.jccr.mobile.ui

import android.app.AlertDialog
import android.os.Bundle
import android.view.LayoutInflater
import android.widget.Button
import android.widget.EditText
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import edu.cit.sarraga.jccr.mobile.R
import edu.cit.sarraga.jccr.mobile.api.ApiClient
import edu.cit.sarraga.jccr.mobile.api.Car
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

class FleetActivity : AppCompatActivity() {

    private lateinit var adapter: CarAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_fleet)

        val recycler = findViewById<RecyclerView>(R.id.fleet_recycler)
        val addBtn = findViewById<Button>(R.id.btn_add_car)

        val role = edu.cit.sarraga.jccr.mobile.api.SessionManager.role(this)
        adapter = CarAdapter(emptyList(), role,
            onEdit = { car ->
                // show edit dialog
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
                            if (ok) {
                                CoroutineScope(Dispatchers.Main).launch { load() }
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
                            if (ok) CoroutineScope(Dispatchers.Main).launch { load() }
                        }
                    }
                    .setNegativeButton("Cancel", null)
                    .show()
            }
        )
        recycler.layoutManager = LinearLayoutManager(this)
        recycler.adapter = adapter

        fun load() {
            CoroutineScope(Dispatchers.Main).launch {
                val cars = ApiClient.listCars()
                adapter.update(cars)
            }
        }

        load()

        addBtn.setOnClickListener {
            val v = LayoutInflater.from(this).inflate(R.layout.dialog_add_car, null)
            val nameInput = v.findViewById<EditText>(R.id.input_make_model)
            val priceInput = v.findViewById<EditText>(R.id.input_price)
            AlertDialog.Builder(this)
                .setTitle("Add Car to Fleet")
                .setView(v)
                .setPositiveButton("Add") { _, _ ->
                    val name = nameInput.text.toString().trim()
                    val price = priceInput.text.toString().toDoubleOrNull()
                    if (name.isBlank()) return@setPositiveButton
                    CoroutineScope(Dispatchers.IO).launch {
                        val ok = ApiClient.addCar(name, null, price)
                        if (ok) load()
                    }
                }
                .setNegativeButton("Cancel", null)
                .show()
        }
    }
}
