package com.businessos.backend.features.dashboard.service;

import com.businessos.backend.features.dashboard.dto.SystemHealthResponse;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.stereotype.Service;

import java.lang.management.ManagementFactory;

@Service
public class SystemHealthService {

    private final MongoTemplate mongoTemplate;
    private final long startTime = System.currentTimeMillis();

    public SystemHealthService(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    public SystemHealthResponse getHealth() {
        SystemHealthResponse health = new SystemHealthResponse();
        
        // MongoDB Status check
        try {
            mongoTemplate.executeCommand("{ ping: 1 }");
            health.setDatabaseStatus("UP");
        } catch (Exception e) {
            health.setDatabaseStatus("DOWN: " + e.getMessage());
        }

        health.setApplicationStatus("UP");
        
        // Memory properties
        Runtime runtime = Runtime.getRuntime();
        health.setFreeMemoryBytes(runtime.freeMemory());
        health.setTotalMemoryBytes(runtime.totalMemory());
        health.setMaxMemoryBytes(runtime.maxMemory());
        health.setAvailableProcessors(runtime.availableProcessors());
        
        // Java & Spring properties
        health.setJavaVersion(System.getProperty("java.version"));
        health.setSpringBootVersion("3.2.4");
        health.setUptimeMs(System.currentTimeMillis() - startTime);

        return health;
    }
}
