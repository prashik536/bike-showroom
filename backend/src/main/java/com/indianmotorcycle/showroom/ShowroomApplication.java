package com.indianmotorcycle.showroom;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.util.TimeZone;

@SpringBootApplication
public class ShowroomApplication {

    static {
        // Ensure pgjdbc sends "UTC" instead of Windows' legacy "Asia/Calcutta" in startup packet
        TimeZone.setDefault(TimeZone.getTimeZone("UTC"));
    }

    public static void main(String[] args) {
        TimeZone.setDefault(TimeZone.getTimeZone("UTC"));
        SpringApplication.run(ShowroomApplication.class, args);
    }
}
