package com.example.springapp.config;

import com.example.springapp.model.YogaClass;
import com.example.springapp.model.Trainer;
import com.example.springapp.model.Schedule;
import com.example.springapp.service.YogaClassService;
import com.example.springapp.service.TrainerService;
import com.example.springapp.service.ScheduleService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Component
@Profile("dev") // Only runs in development
public class DataSeeder implements CommandLineRunner {

    private final YogaClassService yogaClassService;
    private final TrainerService trainerService;
    private final ScheduleService scheduleService;

    public DataSeeder(YogaClassService yogaClassService, 
                     TrainerService trainerService, 
                     ScheduleService scheduleService) {
        this.yogaClassService = yogaClassService;
        this.trainerService = trainerService;
        this.scheduleService = scheduleService;
    }

    @Override
    public void run(String... args) throws Exception {
        // Only seed if database is empty
        if (yogaClassService.getAllYogaClasses().isEmpty()) {
            System.out.println("🌱 Seeding database with sample data...");
            createSampleData();
            System.out.println("✅ Sample data created successfully!");
        } else {
            System.out.println("📊 Database already contains data, skipping seed.");
        }
    }

    private void createSampleData() {
        // Create sample yoga classes
        YogaClass hathaYoga = new YogaClass();
        hathaYoga.setClassName("Hatha Yoga");
        hathaYoga.setDescription("A gentle introduction to yoga with basic poses and breathing techniques.");
        hathaYoga.setDuration(60);
        hathaYoga.setCapacity(20);
        yogaClassService.createYogaClass(hathaYoga);

        YogaClass vinyasaFlow = new YogaClass();
        vinyasaFlow.setClassName("Vinyasa Flow");
        vinyasaFlow.setDescription("Dynamic yoga sequences that flow smoothly from one pose to the next.");
        vinyasaFlow.setDuration(75);
        vinyasaFlow.setCapacity(15);
        yogaClassService.createYogaClass(vinyasaFlow);

        YogaClass meditation = new YogaClass();
        meditation.setClassName("Meditation & Mindfulness");
        meditation.setDescription("Learn meditation techniques and mindfulness practices for inner peace.");
        meditation.setDuration(45);
        meditation.setCapacity(25);
        yogaClassService.createYogaClass(meditation);

        YogaClass powerYoga = new YogaClass();
        powerYoga.setClassName("Power Yoga");
        powerYoga.setDescription("Intensive yoga practice that builds strength, flexibility, and endurance.");
        powerYoga.setDuration(90);
        powerYoga.setCapacity(12);
        yogaClassService.createYogaClass(powerYoga);

        // Create sample trainers
        Trainer trainer1 = new Trainer();
        trainer1.setName("Sarah Johnson");
        trainer1.setEmail("sarah@yogaflex.com");
        trainer1.setPhone("+91-9876543210");
        trainer1.setSpecialization("Hatha & Meditation");
        trainer1.setExperienceYears(8);
        trainerService.createTrainer(trainer1);

        Trainer trainer2 = new Trainer();
        trainer2.setName("Raj Patel");
        trainer2.setEmail("raj@yogaflex.com");
        trainer2.setPhone("+91-9876543211");
        trainer2.setSpecialization("Vinyasa & Power Yoga");
        trainer2.setExperienceYears(12);
        trainerService.createTrainer(trainer2);

        Trainer trainer3 = new Trainer();
        trainer3.setName("Priya Sharma");
        trainer3.setEmail("priya@yogaflex.com");
        trainer3.setPhone("+91-9876543212");
        trainer3.setSpecialization("Meditation & Mindfulness");
        trainer3.setExperienceYears(6);
        trainerService.createTrainer(trainer3);

        // Get the created yoga classes and trainers for schedule creation
        List<YogaClass> classes = yogaClassService.getAllYogaClasses();
        List<Trainer> trainers = trainerService.getAllTrainers();

        // Create sample schedules
        if (!classes.isEmpty() && !trainers.isEmpty()) {
            for (int i = 0; i < classes.size(); i++) {
                YogaClass yc = classes.get(i);
                Trainer t = trainers.get(i % trainers.size());

                // Morning slot
                Schedule morning = new Schedule();
                morning.setYogaClass(yc);
                morning.setTrainer(t);
                morning.setDate(LocalDate.now().plusDays(1 + i));
                morning.setStartTime(LocalTime.of(7, 0));
                morning.setEndTime(LocalTime.of(8, 0));
                scheduleService.createSchedule(morning);

                // Evening slot
                Schedule evening = new Schedule();
                evening.setYogaClass(yc);
                evening.setTrainer(t);
                evening.setDate(LocalDate.now().plusDays(2 + i));
                evening.setStartTime(LocalTime.of(18, 0));
                evening.setEndTime(LocalTime.of(19, 0));
                scheduleService.createSchedule(evening);
            }
        }
    }
}
