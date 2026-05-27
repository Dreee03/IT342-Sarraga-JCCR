package edu.cit.sarraga.jccr.mobile.api

import edu.cit.sarraga.jccr.mobile.BuildConfig
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import okhttp3.OkHttpClient
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.RequestBody.Companion.toRequestBody
import okhttp3.Request
import org.json.JSONObject
import org.json.JSONArray

data class Car(
    val id: Long?,
    val makeModel: String?,
    val description: String?,
    val imageDataUrl: String?,
    val pricePerDay: Double?
)

data class AuthResult(
    val success: Boolean,
    val message: String,
    val role: String? = null,
    val name: String? = null,
    val email: String? = null
)

data class Destination(
    val id: Long?,
    val title: String?,
    val description: String?,
    val imageUrl: String?
)

data class Booking(
    val bookingId: Long?,
    val carId: Long?,
    val renterEmail: String?,
    val startDate: String?,
    val endDate: String?,
    val status: String?
)

object ApiClient {
    private val client = OkHttpClient()
    private val jsonMediaType = "application/json; charset=utf-8".toMediaType()

    private fun endpoint(path: String): String = BuildConfig.BASE_URL.trimEnd('/') + path

    suspend fun listCars(): List<Car> = withContext(Dispatchers.IO) {
        val url = endpoint("/api/rental/cars")
        val req = Request.Builder().url(url).get().build()
        client.newCall(req).execute().use { resp ->
            if (!resp.isSuccessful) return@withContext emptyList()
            val body = resp.body?.string() ?: return@withContext emptyList()
            val arr = JSONArray(body)
            val out = mutableListOf<Car>()
            for (i in 0 until arr.length()) {
                val obj = arr.getJSONObject(i)
                out.add(
                    Car(
                        id = if (obj.has("id")) obj.getLong("id") else null,
                        makeModel = if (obj.has("makeModel")) obj.getString("makeModel") else null,
                        description = if (obj.has("description")) obj.getString("description") else null,
                        imageDataUrl = if (obj.has("imageDataUrl")) obj.getString("imageDataUrl") else null,
                        pricePerDay = if (obj.has("pricePerDay") && !obj.isNull("pricePerDay")) obj.getDouble("pricePerDay") else null
                    )
                )
            }
            out
        }
    }

    suspend fun listDestinations(): List<Destination> = withContext(Dispatchers.IO) {
        // Try backend endpoint first, fallback to local static list
        val url = endpoint("/api/rental/destinations")
        val req = Request.Builder().url(url).get().build()
        try {
            client.newCall(req).execute().use { resp ->
                if (!resp.isSuccessful) return@withContext fallbackDestinations()
                val body = resp.body?.string() ?: return@withContext fallbackDestinations()
                val arr = JSONArray(body)
                val out = mutableListOf<Destination>()
                for (i in 0 until arr.length()) {
                    val obj = arr.getJSONObject(i)
                    out.add(
                        Destination(
                            id = if (obj.has("id")) obj.getLong("id") else null,
                            title = if (obj.has("title")) obj.getString("title") else null,
                            description = if (obj.has("description")) obj.getString("description") else null,
                            imageUrl = if (obj.has("imageUrl")) obj.getString("imageUrl") else null
                        )
                    )
                }
                return@withContext out
            }
        } catch (t: Throwable) {
            return@withContext fallbackDestinations()
        }
    }

    private fun fallbackDestinations(): List<Destination> {
        return listOf(
            Destination(1, "City Center", "Popular downtown area with shops and nightlife.", null),
            Destination(2, "Airport", "Direct rides to and from the airport.", null),
            Destination(3, "Beachfront", "Relaxing seaside destination perfect for day trips.", null)
        )
    }

    fun addCar(makeModel: String, description: String?, pricePerDay: Double?): Boolean {
        val json = JSONObject()
        json.put("makeModel", makeModel)
        if (!description.isNullOrBlank()) json.put("description", description)
        if (pricePerDay != null) json.put("pricePerDay", pricePerDay)
        val body = json.toString().toRequestBody(jsonMediaType)
        val req = Request.Builder().url(endpoint("/api/rental/cars")).post(body).build()
        client.newCall(req).execute().use { resp ->
            return resp.isSuccessful
        }
    }

    fun deleteCar(carId: Long): Boolean {
        val req = Request.Builder().url(endpoint("/api/rental/cars/$carId")).delete().build()
        client.newCall(req).execute().use { resp ->
            return resp.isSuccessful
        }
    }

    fun updateCar(carId: Long, makeModel: String?, description: String?, pricePerDay: Double?): Boolean {
        val json = JSONObject()
        if (!makeModel.isNullOrBlank()) json.put("makeModel", makeModel)
        if (!description.isNullOrBlank()) json.put("description", description)
        if (pricePerDay != null) json.put("pricePerDay", pricePerDay)
        val body = json.toString().toRequestBody(jsonMediaType)
        val req = Request.Builder().url(endpoint("/api/rental/cars/$carId")).put(body).build()
        client.newCall(req).execute().use { resp ->
            return resp.isSuccessful
        }
    }

    suspend fun listBookings(ownerEmail: String? = null, pendingOnly: Boolean = false): List<Booking> = withContext(Dispatchers.IO) {
        val url = endpoint("/api/rental/bookings") + (if (!ownerEmail.isNullOrBlank() || pendingOnly) {
            val parts = mutableListOf<String>()
            if (!ownerEmail.isNullOrBlank()) parts.add("ownerEmail=" + ownerEmail)
            if (pendingOnly) parts.add("pendingOnly=true")
            "?" + parts.joinToString("&")
        } else "")
        val req = Request.Builder().url(url).get().build()
        client.newCall(req).execute().use { resp ->
            if (!resp.isSuccessful) return@withContext emptyList()
            val body = resp.body?.string() ?: return@withContext emptyList()
            val arr = JSONArray(body)
            val out = mutableListOf<Booking>()
            for (i in 0 until arr.length()) {
                val obj = arr.getJSONObject(i)
                out.add(
                    Booking(
                        bookingId = if (obj.has("bookingId")) obj.getLong("bookingId") else null,
                        carId = if (obj.has("carId")) obj.getLong("carId") else null,
                        renterEmail = obj.optString("renterEmail"),
                        startDate = obj.optString("startDate"),
                        endDate = obj.optString("endDate"),
                        status = obj.optString("status")
                    )
                )
            }
            out
        }
    }

    fun approveBooking(bookingId: Long): Boolean {
        val req = Request.Builder().url(endpoint("/api/rental/bookings/$bookingId/approve")).post("".toRequestBody(jsonMediaType)).build()
        client.newCall(req).execute().use { resp ->
            return resp.isSuccessful
        }
    }

    fun rejectBooking(bookingId: Long): Boolean {
        val req = Request.Builder().url(endpoint("/api/rental/bookings/$bookingId/reject")).post("".toRequestBody(jsonMediaType)).build()
        client.newCall(req).execute().use { resp ->
            return resp.isSuccessful
        }
    }

    suspend fun createBooking(carId: Long, renterEmail: String, startDate: String, endDate: String, mobileNumber: String? = null): Boolean = withContext(Dispatchers.IO) {
        val json = JSONObject()
        json.put("carId", carId)
        json.put("renterEmail", renterEmail)
        json.put("startDate", startDate)
        json.put("endDate", endDate)
        if (!mobileNumber.isNullOrBlank()) json.put("mobileNumber", mobileNumber)
        val body = json.toString().toRequestBody(jsonMediaType)
        val req = Request.Builder().url(endpoint("/api/rental/bookings")).post(body).build()
        client.newCall(req).execute().use { resp ->
            return@withContext resp.isSuccessful
        }
    }

    suspend fun login(email: String, password: String): AuthResult = withContext(Dispatchers.IO) {
        val payload = JSONObject()
            .put("email", email)
            .put("password", password)
            .toString()
        postAuth("/api/auth/login", payload)
    }

    suspend fun register(name: String, email: String, password: String, role: String? = null): AuthResult = withContext(Dispatchers.IO) {
        val payload = JSONObject()
            .put("name", name)
            .put("email", email)
            .put("password", password)
        if (!role.isNullOrBlank()) payload.put("role", role)
        postAuth("/api/auth/register", payload.toString())
    }

    private fun postAuth(path: String, json: String): AuthResult {
        val body = json.toRequestBody(jsonMediaType)
        val req = Request.Builder().url(endpoint(path)).post(body).build()
        client.newCall(req).execute().use { resp ->
            val raw = resp.body?.string().orEmpty()
            val jsonBody = runCatching { JSONObject(raw) }.getOrNull()
            val message = jsonBody?.optString("message").takeUnless { it.isNullOrBlank() }
                ?: if (resp.isSuccessful) "Request completed" else "Request failed"
            val success = jsonBody?.optBoolean("success") ?: resp.isSuccessful
            val role = jsonBody?.optString("role").takeUnless { it.isNullOrBlank() }
            return AuthResult(
                success = success,
                message = message,
                role = role,
                name = null,
                email = null
            )
        }
    }
}
