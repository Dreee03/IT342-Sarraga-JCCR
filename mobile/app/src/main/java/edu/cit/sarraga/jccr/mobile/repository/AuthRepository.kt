package edu.cit.sarraga.jccr.mobile.repository

import edu.cit.sarraga.jccr.mobile.model.AuthResponse
import edu.cit.sarraga.jccr.mobile.model.LoginRequest
import edu.cit.sarraga.jccr.mobile.model.RegisterRequest
import edu.cit.sarraga.jccr.mobile.network.RetrofitClient
import retrofit2.Callback

class AuthRepository {
    fun register(request: RegisterRequest, callback: Callback<AuthResponse>) {
        RetrofitClient.authApiService.register(request).enqueue(callback)
    }

    fun login(request: LoginRequest, callback: Callback<AuthResponse>) {
        RetrofitClient.authApiService.login(request).enqueue(callback)
    }
}
