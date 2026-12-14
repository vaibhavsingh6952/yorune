package com.booking.backend.controller;

import com.booking.backend.model.Resource;
import com.booking.backend.repository.ResourceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Exposes the bookable resources for the dashboard. The frontend calls
 * GET /api/resources after login (previously this endpoint did not exist, so the
 * dashboard failed to load even with valid credentials).
 */
@RestController
@RequestMapping("/api/resources")
@RequiredArgsConstructor
public class ResourceController {

    private final ResourceRepository resourceRepository;

    @GetMapping
    public List<Resource> list() {
        return resourceRepository.findAll();
    }
}
