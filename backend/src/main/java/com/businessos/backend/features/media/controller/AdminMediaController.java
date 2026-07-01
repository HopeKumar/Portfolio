package com.businessos.backend.features.media.controller;

import com.businessos.backend.features.media.dto.MediaFilterRequest;
import com.businessos.backend.features.media.dto.MediaStatsResponse;
import com.businessos.backend.features.media.dto.MediaUploadResponse;
import com.businessos.backend.features.media.entity.MediaAsset;
import com.businessos.backend.features.media.service.MediaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/admin/media")
@Tag(name = "Admin Media", description = "Admin endpoints for digital asset management")
public class AdminMediaController {

    private final MediaService mediaService;

    public AdminMediaController(MediaService mediaService) {
        this.mediaService = mediaService;
    }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Upload a new media asset")
    public ResponseEntity<MediaUploadResponse> upload(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "folder", defaultValue = "General") String folder,
            @RequestParam(value = "uploadedBy", defaultValue = "Admin") String uploadedBy
    ) {
        MediaUploadResponse response = mediaService.uploadAsset(file, folder, uploadedBy);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    @Operation(summary = "Search and list media assets")
    public ResponseEntity<Page<MediaAsset>> searchAssets(
            MediaFilterRequest filter,
            Pageable pageable
    ) {
        Page<MediaAsset> assets = mediaService.searchAssets(filter, pageable);
        return ResponseEntity.ok(assets);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a media asset by ID")
    public ResponseEntity<MediaAsset> getAsset(@PathVariable String id) {
        MediaAsset asset = mediaService.getAssetById(id);
        return ResponseEntity.ok(asset);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a media asset")
    public ResponseEntity<Void> deleteAsset(@PathVariable String id) {
        mediaService.deleteAsset(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/stats")
    @Operation(summary = "Get media dashboard statistics")
    public ResponseEntity<MediaStatsResponse> getStats() {
        MediaStatsResponse stats = mediaService.getStats();
        return ResponseEntity.ok(stats);
    }
}
