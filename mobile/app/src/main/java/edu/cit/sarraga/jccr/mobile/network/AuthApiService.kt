package edu.cit.sarraga.jccr.mobile.network

import edu.cit.sarraga.jccr.mobile.model.AuthResponse
import edu.cit.sarraga.jccr.mobile.model.LoginRequest
import edu.cit.sarraga.jccr.mobile.model.RegisterRequest
import retrofit2.Call
import retrofit2.http.Body
import retrofit2.http.POST

interface AuthApiService {
    @POST("api/auth/register")
    fun register(@Body request: RegisterRequest): Call<AuthResponse>

    @POST("api/auth/login")
    fun login(@Body request: LoginRequest): Call<AuthResponse>
}
