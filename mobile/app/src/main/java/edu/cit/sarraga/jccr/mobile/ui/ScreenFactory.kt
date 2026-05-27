package edu.cit.sarraga.jccr.mobile.ui

import android.content.Context
import android.graphics.Color
import android.graphics.Typeface
import android.util.TypedValue
import android.view.Gravity
import android.view.ViewGroup
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView

fun createScreen(
    context: Context,
    eyebrow: String,
    title: String,
    description: String,
    details: List<String> = emptyList(),
    primaryButtonText: String? = null,
    primaryButtonClick: (() -> Unit)? = null,
    secondaryButtonText: String? = null,
    secondaryButtonClick: (() -> Unit)? = null
): ScrollView {
    val density = context.resources.displayMetrics.density
    fun dp(value: Int) = (value * density).toInt()

    val root = ScrollView(context).apply {
        setBackgroundColor(Color.parseColor("#0B0B0B"))
        layoutParams = ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
    }

    val content = LinearLayout(context).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(20), dp(24), dp(20), dp(24))
        layoutParams = ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT)
    }

    val card = LinearLayout(context).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(20), dp(20), dp(20), dp(20))
        setBackgroundColor(Color.parseColor("#141414"))
        layoutParams = LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT)
    }

    fun createLabel(text: String, sizeSp: Float, color: Int, bold: Boolean = false) = TextView(context).apply {
        this.text = text
        setTextColor(color)
        setTextSize(TypedValue.COMPLEX_UNIT_SP, sizeSp)
        if (bold) typeface = Typeface.DEFAULT_BOLD
    }

    card.addView(createLabel(eyebrow, 12f, Color.parseColor("#D4AF37"), true))

    card.addView(createLabel(title, 28f, Color.WHITE, true).apply {
        setLineSpacing(0f, 0.95f)
        setPadding(0, dp(8), 0, dp(8))
        gravity = Gravity.START
    })

    card.addView(createLabel(description, 15f, Color.parseColor("#D1D5DB")))

    if (details.isNotEmpty()) {
        val detailsBox = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(0, dp(16), 0, dp(8))
        }

        details.forEach { line ->
            detailsBox.addView(createLabel("• $line", 14f, Color.parseColor("#9CA3AF")))
        }

        card.addView(detailsBox)
    }

    if (primaryButtonText != null) {
        card.addView(Button(context).apply {
            text = primaryButtonText
            setOnClickListener { primaryButtonClick?.invoke() }
            setPadding(dp(16), dp(12), dp(16), dp(12))
            setBackgroundColor(Color.parseColor("#D4AF37"))
            setTextColor(Color.BLACK)
            isAllCaps = false
            layoutParams = LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply {
                topMargin = dp(16)
            }
        })
    }

    if (secondaryButtonText != null) {
        card.addView(Button(context).apply {
            text = secondaryButtonText
            setOnClickListener { secondaryButtonClick?.invoke() }
            setPadding(dp(16), dp(12), dp(16), dp(12))
            setBackgroundColor(Color.parseColor("#262626"))
            setTextColor(Color.WHITE)
            isAllCaps = false
            layoutParams = LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply {
                topMargin = dp(10)
            }
        })
    }

    content.addView(card)
    root.addView(content)
    return root
}