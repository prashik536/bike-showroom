package com.indianmotorcycle.showroom.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.sql.DataSource;
import java.sql.Connection;
import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/health")
public class HealthController {

    private final DataSource dataSource;

    public HealthController(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    @GetMapping
    public Map<String, Object> health() {
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("status", "UP");
        response.put("service", "indian-motorcycle-showroom-backend");

        try (Connection conn = dataSource.getConnection()) {
            response.put("database", conn.isValid(2) ? "CONNECTED" : "DISCONNECTED");
        } catch (Exception ex) {
            response.put("database", "ERROR: " + ex.getMessage());
        }
        return response;
    }
}
