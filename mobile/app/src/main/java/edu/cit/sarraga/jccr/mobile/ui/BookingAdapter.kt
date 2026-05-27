package edu.cit.sarraga.jccr.mobile.ui

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import edu.cit.sarraga.jccr.mobile.R
import edu.cit.sarraga.jccr.mobile.api.Booking

class BookingAdapter(private var items: List<Booking>, private val listener: Listener) : RecyclerView.Adapter<BookingAdapter.VH>() {

    interface Listener {
        fun onApprove(bookingId: Long)
        fun onReject(bookingId: Long)
    }

    class VH(view: View) : RecyclerView.ViewHolder(view) {
        val title: TextView = view.findViewById(R.id.booking_title)
        val dates: TextView = view.findViewById(R.id.booking_dates)
        val status: TextView = view.findViewById(R.id.booking_status)
        val approve: Button = view.findViewById(R.id.btn_approve)
        val reject: Button = view.findViewById(R.id.btn_reject)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val v = LayoutInflater.from(parent.context).inflate(R.layout.item_booking, parent, false)
        return VH(v)
    }

    override fun onBindViewHolder(holder: VH, position: Int) {
        val b = items[position]
        holder.title.text = "Booking #${b.bookingId} - ${b.renterEmail ?: ""}"
        holder.dates.text = "${b.startDate ?: ""} → ${b.endDate ?: ""}"
        holder.status.text = b.status ?: ""
        holder.approve.setOnClickListener { b.bookingId?.let { listener.onApprove(it) } }
        holder.reject.setOnClickListener { b.bookingId?.let { listener.onReject(it) } }
        if (b.status == "APPROVED" || b.status == "REJECTED") {
            holder.approve.visibility = View.GONE
            holder.reject.visibility = View.GONE
        } else {
            holder.approve.visibility = View.VISIBLE
            holder.reject.visibility = View.VISIBLE
        }
    }

    override fun getItemCount(): Int = items.size

    fun update(list: List<Booking>) {
        items = list
        notifyDataSetChanged()
    }
}
