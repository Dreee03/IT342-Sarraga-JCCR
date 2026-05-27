package edu.cit.sarraga.jccr.mobile.api

import android.content.Context

object SessionManager {
    private const val PREFS_NAME = "jccr_session"
    private const val KEY_EMAIL = "email"
    private const val KEY_ROLE = "role"
    private const val KEY_NAME = "name"

    private fun prefs(context: Context) = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)

    fun save(context: Context, name: String? = null, email: String? = null, role: String? = null) {
        prefs(context).edit().apply {
            if (name != null) putString(KEY_NAME, name)
            if (email != null) putString(KEY_EMAIL, email)
            if (role != null) putString(KEY_ROLE, role)
            apply()
        }
    }

    fun email(context: Context): String = prefs(context).getString(KEY_EMAIL, null) ?: "Guest user"
    fun role(context: Context): String = prefs(context).getString(KEY_ROLE, null) ?: "CUSTOMER"
    fun name(context: Context): String = prefs(context).getString(KEY_NAME, null) ?: email(context)
    fun isLoggedIn(context: Context): Boolean = prefs(context).contains(KEY_EMAIL)

    fun clear(context: Context) {
        prefs(context).edit().clear().apply()
    }
}
