package com.businessos.backend.features.media.service;

import com.businessos.backend.features.media.entity.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

@Service
public class MediaValidationService {

    private static final long MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

    private static final List<String> ALLOWED_MIME_TYPES = Arrays.asList(
            "image/jpeg", "image/png", "image/gif", "image/webp", "image/avif", "image/svg+xml",
            "video/mp4", "video/webm", "video/quicktime",
            "application/pdf", "application/msword", 
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "application/zip", "audio/mpeg", "audio/wav"
    );

    public void validate(MultipartFile file) {
        if (file.isEmpty()) {
            throw new IllegalArgumentException("File is empty");
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new IllegalArgumentException("File size exceeds maximum allowed size (50MB)");
        }

        String mimeType = file.getContentType();
        if (mimeType == null || !ALLOWED_MIME_TYPES.contains(mimeType)) {
            throw new IllegalArgumentException("Invalid file type: " + mimeType);
        }

        // Additional validations (e.g. executable checking) can be added here
        String originalFilename = file.getOriginalFilename();
        if (originalFilename != null && (originalFilename.endsWith(".exe") || originalFilename.endsWith(".sh") || originalFilename.endsWith(".bat"))) {
            throw new IllegalArgumentException("Executable files are not allowed");
        }
    }

    public MediaType determineMediaType(String mimeType) {
        if (mimeType == null) return MediaType.OTHER;

        if (mimeType.startsWith("image/")) {
            return MediaType.IMAGE;
        } else if (mimeType.startsWith("video/")) {
            return MediaType.VIDEO;
        } else if (mimeType.startsWith("audio/")) {
            return MediaType.AUDIO;
        } else if (mimeType.equals("application/pdf") || mimeType.contains("word")) {
            return MediaType.DOCUMENT;
        } else if (mimeType.equals("application/zip")) {
            return MediaType.ARCHIVE;
        }

        return MediaType.OTHER;
    }
}
