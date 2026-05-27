package edu.cit.sarraga.jccr.mobile.ui

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import android.widget.ImageView
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import com.bumptech.glide.Glide
import android.graphics.BitmapFactory
import edu.cit.sarraga.jccr.mobile.R
import edu.cit.sarraga.jccr.mobile.api.Car

class CarAdapter(
    private var items: List<Car>,
    private val ownerRole: String = "CUSTOMER",
    private val onEdit: ((Car) -> Unit)? = null,
    private val onDelete: ((Car) -> Unit)? = null
) : RecyclerView.Adapter<CarAdapter.VH>() {

    class VH(view: View) : RecyclerView.ViewHolder(view) {
        val image: ImageView = view.findViewById(R.id.car_image)
        val title: TextView = view.findViewById(R.id.car_title)
        val desc: TextView = view.findViewById(R.id.car_desc)
        val price: TextView = view.findViewById(R.id.car_price)
        val book: Button = view.findViewById(R.id.btn_book)
        val edit: Button? = view.findViewById(R.id.btn_edit)
        val delete: Button? = view.findViewById(R.id.btn_delete)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.item_car, parent, false)
        return VH(view)
    }

    override fun getItemCount(): Int = items.size

    override fun onBindViewHolder(holder: VH, position: Int) {
        val car = items[position]
        holder.title.text = car.makeModel ?: "Vehicle"
        holder.desc.text = car.description ?: ""
        holder.price.text = "₱${car.pricePerDay ?: 0.0}"
        if (ownerRole == "CAR_OWNER") {
            holder.book.visibility = View.GONE
            holder.edit?.visibility = View.VISIBLE
            holder.delete?.visibility = View.VISIBLE
        } else {
            holder.book.visibility = View.VISIBLE
            holder.edit?.visibility = View.GONE
            holder.delete?.visibility = View.GONE
        }
        holder.book.setOnClickListener {
            val ctx = holder.itemView.context
            val intent = android.content.Intent(ctx, BookingActivity::class.java)
            intent.putExtra("carId", car.id ?: -1L)
            intent.putExtra("carTitle", car.makeModel ?: "")
            intent.putExtra("pricePerDay", car.pricePerDay ?: 0.0)
            ctx.startActivity(intent)
        }
        holder.edit?.setOnClickListener {
            onEdit?.invoke(car)
        }
        holder.delete?.setOnClickListener {
            onDelete?.invoke(car)
        }
        val url = car.imageDataUrl
        if (!url.isNullOrEmpty()) {
            if (url.startsWith("data:")) {
                // data URI, decode base64
                val base64Part = url.substringAfter(',')
                try {
                    val bytes = android.util.Base64.decode(base64Part, android.util.Base64.DEFAULT)
                    val bmp = BitmapFactory.decodeByteArray(bytes, 0, bytes.size)
                    if (bmp != null) holder.image.setImageBitmap(bmp) else holder.image.setImageResource(android.R.drawable.ic_menu_report_image)
                } catch (t: Throwable) {
                    holder.image.setImageResource(android.R.drawable.ic_menu_report_image)
                }
            } else {
                Glide.with(holder.image).load(url).centerCrop().into(holder.image)
            }
        } else {
            holder.image.setImageResource(android.R.drawable.ic_menu_report_image)
        }
    }

    fun update(list: List<Car>) {
        items = list
        notifyDataSetChanged()
    }
}
