package com.indianmotorcycle.showroom.config;

import com.indianmotorcycle.showroom.model.Motorcycle;
import com.indianmotorcycle.showroom.repository.MotorcycleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedShowroomData(MotorcycleRepository motorcycleRepository) {
        return args -> {
            if (motorcycleRepository.count() > 0) {
                return;
            }

            List<Motorcycle> lineup = List.of(
                    new Motorcycle(
                            "Indian Scout Bobber",
                            "Cruiser",
                            1250,
                            105,
                            108,
                            new BigDecimal("1749000.00"),
                            "Black Smoke",
                            4,
                            "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80",
                            "Stripped-down, aggressive stance with the liquid-cooled SpeedPlus 1250cc V-Twin, slammed suspension, and bobbed fenders.",
                            true,
                            2026
                    ),
                    new Motorcycle(
                            "Indian Chief Dark Horse",
                            "Cruiser",
                            1890,
                            89,
                            162,
                            new BigDecimal("2299000.00"),
                            "Storm Gray",
                            3,
                            "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80",
                            "Powered by the air-cooled Thunderstroke 116 engine with Ride Command 4-inch touchscreen, cruise control, and three ride modes.",
                            true,
                            2026
                    ),
                    new Motorcycle(
                            "Indian Chieftain Limited",
                            "Bagger",
                            1890,
                            92,
                            171,
                            new BigDecimal("3350000.00"),
                            "Sunset Red Metallic",
                            2,
                            "https://images.unsplash.com/photo-1609630875171-b1321377aa65?auto=format&fit=crop&w=1200&q=80",
                            "Iconic fork-mounted fairing, hard saddlebags with remote locking, 7-inch Ride Command display, and PowerBand audio.",
                            true,
                            2026
                    ),
                    new Motorcycle(
                            "Indian Challenger Dark Horse",
                            "Bagger",
                            1768,
                            122,
                            178,
                            new BigDecimal("3699000.00"),
                            "Indy Red",
                            2,
                            "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1200&q=80",
                            "Chassis-mounted fairing and the liquid-cooled PowerPlus 108 engine delivering class-leading horsepower and cornering stability.",
                            false,
                            2026
                    ),
                    new Motorcycle(
                            "Indian Pursuit Limited",
                            "Touring",
                            1768,
                            122,
                            178,
                            new BigDecimal("4250000.00"),
                            "Titanium Smoke",
                            1,
                            "https://images.unsplash.com/photo-1547549082-6bc09f2049ae?auto=format&fit=crop&w=1200&q=80",
                            "Built for cross-country comfort with electronically adjustable rear preload, heated seats, lower fairings, and touring trunk.",
                            false,
                            2026
                    ),
                    new Motorcycle(
                            "Indian FTR R Carbon",
                            "Sport",
                            1203,
                            123,
                            118,
                            new BigDecimal("2199000.00"),
                            "Carbon Fiber / Red",
                            3,
                            "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&w=1200&q=80",
                            "Flat-track inspired streetfighter featuring Ohlins gold suspension, carbon fiber bodywork, Brembo brakes, and Akrapovic exhaust.",
                            true,
                            2026
                    )
            );

            motorcycleRepository.saveAll(lineup);
        };
    }
}
