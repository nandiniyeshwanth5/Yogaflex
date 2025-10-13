package com.example.springapp.dto;

public class CancellationResponse {
    private String message;
    private Long bookingId;

    public CancellationResponse(String message, Long bookingId) {
        this.message = message;
        this.bookingId = bookingId;
    }

    // Getters
    public String getMessage() {
        return message;
    }

    public Long getBookingId() {
        return bookingId;
    }

    // Setters (optional, but good practice for DTOs)
    public void setMessage(String message) {
        this.message = message;
    }

    public void setBookingId(Long bookingId) {
        this.bookingId = bookingId;
    }
}
