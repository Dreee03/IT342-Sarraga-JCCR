package edu.cit.sarraga.jccr.mobile.ui

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import edu.cit.sarraga.jccr.mobile.R
import edu.cit.sarraga.jccr.mobile.api.Booking

class LivePickupAdapter(private var items: List<Booking>) : RecyclerView.Adapter<LivePickupAdapter.VH>() {

    class VH(view: View) : RecyclerView.ViewHolder(view) {
        val title: TextView = view.findViewById(R.id.booking_title)
        val dates: TextView = view.findViewById(R.id.booking_dates)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val v = LayoutInflater.from(parent.context).inflate(R.layout.item_booking, parent, false)
        return VH(v)
    }

    override fun onBindViewHolder(holder: VH, position: Int) {
        val b = items[position]
        holder.title.text = "Booking #${b.bookingId} - ${b.renterEmail ?: ""}"
        holder.dates.text = "${b.startDate ?: ""} → ${b.endDate ?: ""}"
        // hide buttons
        holder.itemView.findViewById<View>(R.id.btn_approve).visibility = View.GONE
        holder.itemView.findViewById<View>(R.id.btn_reject).visibility = View.GONE
    }

    override fun getItemCount(): Int = items.size

    fun update(list: List<Booking>) {
        items = list
        notifyDataSetChanged()
    }
}
