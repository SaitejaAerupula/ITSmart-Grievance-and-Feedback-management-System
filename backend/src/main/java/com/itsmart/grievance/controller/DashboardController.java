package com.itsmart.grievance.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @GetMapping("/user")
    @PreAuthorize("hasRole('USER')")
    public Map<String, String> userDashboard() {
        return Map.of("message", "Welcome User Dashboard");
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, String> adminDashboard() {
        return Map.of("message", "Welcome Admin Dashboard");
    }

    @GetMapping("/staff")
    @PreAuthorize("hasRole('STAFF')")
    public Map<String, String> staffDashboard() {
        return Map.of("message", "Welcome Staff Dashboard");
    }
}
