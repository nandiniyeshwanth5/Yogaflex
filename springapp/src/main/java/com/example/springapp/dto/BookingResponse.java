package com.example.springapp.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDate;
import java.time.LocalTime;

public class BookingResponse {
    private Long bookingId;
    private String bookingStatus;
    private String paymentStatus;
    
    // User info
    private UserInfo user;
    
    // Schedule info
    private ScheduleInfo schedule;
    
    // Nested classes for clean JSON structure
    public static class UserInfo {
        private Long userId;
        private String name;
        private String email;
        private String phone;
        private String membershipType;
        
        // Constructors
        public UserInfo() {}
        
        public UserInfo(Long userId, String name, String email, String phone, String membershipType) {
            this.userId = userId;
            this.name = name;
            this.email = email;
            this.phone = phone;
            this.membershipType = membershipType;
        }
        
        // Getters and setters
        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }
        
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        
        public String getPhone() { return phone; }
        public void setPhone(String phone) { this.phone = phone; }
        
        public String getMembershipType() { return membershipType; }
        public void setMembershipType(String membershipType) { this.membershipType = membershipType; }
    }
    
    public static class ScheduleInfo {
        private Long scheduleId;
        
        @JsonFormat(pattern = "yyyy-MM-dd")
        private LocalDate date;
        
        @JsonFormat(pattern = "HH:mm")
        private LocalTime startTime;
        
        @JsonFormat(pattern = "HH:mm")
        private LocalTime endTime;
        
        private ClassInfo yogaClass;
        private TrainerInfo trainer;
        
        // Constructors
        public ScheduleInfo() {}
        
        public ScheduleInfo(Long scheduleId, LocalDate date, LocalTime startTime, LocalTime endTime) {
            this.scheduleId = scheduleId;
            this.date = date;
            this.startTime = startTime;
            this.endTime = endTime;
        }
        
        // Getters and setters
        public Long getScheduleId() { return scheduleId; }
        public void setScheduleId(Long scheduleId) { this.scheduleId = scheduleId; }
        
        public LocalDate getDate() { return date; }
        public void setDate(LocalDate date) { this.date = date; }
        
        public LocalTime getStartTime() { return startTime; }
        public void setStartTime(LocalTime startTime) { this.startTime = startTime; }
        
        public LocalTime getEndTime() { return endTime; }
        public void setEndTime(LocalTime endTime) { this.endTime = endTime; }
        
        public ClassInfo getYogaClass() { return yogaClass; }
        public void setYogaClass(ClassInfo yogaClass) { this.yogaClass = yogaClass; }
        
        public TrainerInfo getTrainer() { return trainer; }
        public void setTrainer(TrainerInfo trainer) { this.trainer = trainer; }
    }
    
    public static class ClassInfo {
        private Long classId;
        private String className;
        private String description;
        private Integer duration;
        private Integer capacity;
        private Double price;
        
        // Constructors
        public ClassInfo() {}
        
        public ClassInfo(Long classId, String className, String description, Integer duration, Integer capacity, Double price) {
            this.classId = classId;
            this.className = className;
            this.description = description;
            this.duration = duration;
            this.capacity = capacity;
            this.price = price;
        }
        
        // Getters and setters
        public Long getClassId() { return classId; }
        public void setClassId(Long classId) { this.classId = classId; }
        
        public String getClassName() { return className; }
        public void setClassName(String className) { this.className = className; }
        
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        
        public Integer getDuration() { return duration; }
        public void setDuration(Integer duration) { this.duration = duration; }
        
        public Integer getCapacity() { return capacity; }
        public void setCapacity(Integer capacity) { this.capacity = capacity; }
        
        public Double getPrice() { return price; }
        public void setPrice(Double price) { this.price = price; }
    }
    
    public static class TrainerInfo {
        private Long trainerId;
        private String name;
        private String email;
        private String phone;
        private String specialization;
        private Integer experienceYears;
        
        // Constructors
        public TrainerInfo() {}
        
        public TrainerInfo(Long trainerId, String name, String email, String phone, String specialization, Integer experienceYears) {
            this.trainerId = trainerId;
            this.name = name;
            this.email = email;
            this.phone = phone;
            this.specialization = specialization;
            this.experienceYears = experienceYears;
        }
        
        // Getters and setters
        public Long getTrainerId() { return trainerId; }
        public void setTrainerId(Long trainerId) { this.trainerId = trainerId; }
        
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        
        public String getPhone() { return phone; }
        public void setPhone(String phone) { this.phone = phone; }
        
        public String getSpecialization() { return specialization; }
        public void setSpecialization(String specialization) { this.specialization = specialization; }
        
        public Integer getExperienceYears() { return experienceYears; }
        public void setExperienceYears(Integer experienceYears) { this.experienceYears = experienceYears; }
    }
    
    // Main class constructors
    public BookingResponse() {}
    
    public BookingResponse(Long bookingId, String bookingStatus, String paymentStatus) {
        this.bookingId = bookingId;
        this.bookingStatus = bookingStatus;
        this.paymentStatus = paymentStatus;
    }
    
    // Getters and setters
    public Long getBookingId() { return bookingId; }
    public void setBookingId(Long bookingId) { this.bookingId = bookingId; }
    
    public String getBookingStatus() { return bookingStatus; }
    public void setBookingStatus(String bookingStatus) { this.bookingStatus = bookingStatus; }
    
    public String getPaymentStatus() { return paymentStatus; }
    public void setPaymentStatus(String paymentStatus) { this.paymentStatus = paymentStatus; }
    
    public UserInfo getUser() { return user; }
    public void setUser(UserInfo user) { this.user = user; }
    
    public ScheduleInfo getSchedule() { return schedule; }
    public void setSchedule(ScheduleInfo schedule) { this.schedule = schedule; }
}












