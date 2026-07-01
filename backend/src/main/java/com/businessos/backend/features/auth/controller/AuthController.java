package com.businessos.backend.features.auth.controller;

import com.businessos.backend.features.auth.dto.AuthResponse;
import com.businessos.backend.features.auth.dto.LoginRequest;
import com.businessos.backend.features.auth.dto.RegisterRequest;
import com.businessos.backend.features.auth.dto.UserProfileResponse;
import com.businessos.backend.features.auth.service.AuthService;
import com.businessos.backend.shared.dto.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        return ResponseEntity.ok(ApiResponse.success(response, "User registered successfully"));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success(response, "Login successful"));
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<UserProfileResponse>> getProfile() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        UserProfileResponse response = authService.getProfile(email);
        return ResponseEntity.ok(ApiResponse.success(response, "Profile fetched successfully"));
    }
}
