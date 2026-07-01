package com.businessos.backend.features.media.controller;

import com.businessos.backend.features.media.entity.MediaAsset;
import com.businessos.backend.features.media.service.MediaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/media")
@Tag(name = "Public Media", description = "Public endpoints for media retrieval")
public class PublicMediaController {

    private final MediaService mediaService;

    public PublicMediaController(MediaService mediaService) {
        this.mediaService = mediaService;
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a media asset by ID for public use")
    public ResponseEntity<MediaAsset> getPublicAsset(@PathVariable String id) {
        // Return only basic info or just redirect to the publicUrl
        MediaAsset asset = mediaService.getAssetById(id);
        return ResponseEntity.ok(asset);
    }
}
