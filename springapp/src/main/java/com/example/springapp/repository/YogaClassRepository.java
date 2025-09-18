package com.example.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.springapp.model.YogaClass;

@Repository
public interface YogaClassRepository extends JpaRepository<YogaClass, Long> {
  @Query("SELECT c FROM YogaClass c JOIN FETCH c.schedules WHERE c.classId = :classId")
    YogaClass findClassWithSchedules(@Param("classId") Long classId);

} 
