package edu.cit.sarraga.jccr.mobile.ui

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import android.widget.ImageView
import androidx.recyclerview.widget.RecyclerView
import com.bumptech.glide.Glide
import edu.cit.sarraga.jccr.mobile.R
import edu.cit.sarraga.jccr.mobile.api.Destination

class DestinationAdapter(private var items: List<Destination>) : RecyclerView.Adapter<DestinationAdapter.VH>() {

    class VH(view: View) : RecyclerView.ViewHolder(view) {
        val title: TextView = view.findViewById(R.id.destination_title)
        val desc: TextView = view.findViewById(R.id.destination_desc)
        val icon: ImageView = view.findViewById(R.id.destination_image)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val v = LayoutInflater.from(parent.context).inflate(R.layout.item_destination, parent, false)
        return VH(v)
    }

    override fun onBindViewHolder(holder: VH, position: Int) {
        val d = items[position]
        holder.title.text = d.title ?: ""
        holder.desc.text = d.description ?: ""
        val url = d.imageUrl
        if (!url.isNullOrBlank()) {
            Glide.with(holder.icon.context).load(url).into(holder.icon)
        } else {
            holder.icon.setImageResource(android.R.drawable.ic_menu_mylocation)
        }
    }

    override fun getItemCount(): Int = items.size

    fun update(list: List<Destination>) {
        items = list
        notifyDataSetChanged()
    }
}
