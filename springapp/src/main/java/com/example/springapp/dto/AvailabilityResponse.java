package com.example.springapp.dto;

public class AvailabilityResponse {
    private boolean available;
    private int spotsLeft;
    private Long scheduleId;

    public AvailabilityResponse() {}

    public AvailabilityResponse(boolean available, int spotsLeft, Long scheduleId) {
        this.available = available;
        this.spotsLeft = spotsLeft;
        this.scheduleId = scheduleId;
    }

    public boolean isAvailable() {
        return available;
    }

    public void setAvailable(boolean available) {
        this.available = available;
    }

    public int getSpotsLeft() {
        return spotsLeft;
    }

    public void setSpotsLeft(int spotsLeft) {
        this.spotsLeft = spotsLeft;
    }

    public Long getScheduleId() {
        return scheduleId;
    }

    public void setScheduleId(Long scheduleId) {
        this.scheduleId = scheduleId;
    }
}
