package com.example.springapp.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class PaymentCreateRequest {
    @JsonProperty("user")
    private UserReference user;
    
    @JsonProperty("booking")
    private BookingReference booking;
    
    // Also accept flat IDs from clients that don't send nested objects
    @JsonProperty("userId")
    private Long userId;
    
    @JsonProperty("bookingId")
    private Long bookingId;
    
    private double amount;
    private String paymentMethod;
    private String paymentDate;
    private String status;
    
    // Nested classes for references
    public static class UserReference {
        @JsonProperty("userId")
        private Long userId;
        
        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }
    }
    
    public static class BookingReference {
        @JsonProperty("bookingId")
        private Long bookingId;
        
        public Long getBookingId() { return bookingId; }
        public void setBookingId(Long bookingId) { this.bookingId = bookingId; }
    }
    
    // Getters and setters
    public UserReference getUser() { return user; }
    public void setUser(UserReference user) { this.user = user; }
    
    public BookingReference getBooking() { return booking; }
    public void setBooking(BookingReference booking) { this.booking = booking; }
    
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    
    public Long getBookingId() { return bookingId; }
    public void setBookingId(Long bookingId) { this.bookingId = bookingId; }
    
    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }
    
    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
    
    public String getPaymentDate() { return paymentDate; }
    public void setPaymentDate(String paymentDate) { this.paymentDate = paymentDate; }
    
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
