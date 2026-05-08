package edu.cit.sarraga.jccr.admin.dto;

import java.util.List;

public class AdminDashboardResponse {
    private long totalUsers;
    private long totalCars;
    private long totalBookings;
    private List<AdminDashboardUserItem> recentUsers;

    public AdminDashboardResponse(long totalUsers, long totalCars, long totalBookings, List<AdminDashboardUserItem> recentUsers) {
        this.totalUsers = totalUsers;
        this.totalCars = totalCars;
        this.totalBookings = totalBookings;
        this.recentUsers = recentUsers;
    }

    public long getTotalUsers() {
        return totalUsers;
    }

    public long getTotalCars() {
        return totalCars;
    }

    public long getTotalBookings() {
        return totalBookings;
    }

    public List<AdminDashboardUserItem> getRecentUsers() {
        return recentUsers;
    }
}