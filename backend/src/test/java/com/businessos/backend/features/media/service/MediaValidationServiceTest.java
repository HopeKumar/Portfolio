package com.businessos.backend.features.media.service;

import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockMultipartFile;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertThrows;

class MediaValidationServiceTest {

    private final MediaValidationService validationService = new MediaValidationService();

    @Test
    void testValidImageUpload() {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "test.jpg",
                "image/jpeg",
                "dummy image content".getBytes()
        );

        assertDoesNotThrow(() -> validationService.validate(file));
    }

    @Test
    void testInvalidMimeType() {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "script.sh",
                "application/x-sh",
                "#!/bin/bash".getBytes()
        );

        assertThrows(IllegalArgumentException.class, () -> validationService.validate(file));
    }

    @Test
    void testExecutableExtension() {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "program.exe",
                "image/jpeg", // spoofed mime type
                "dummy".getBytes()
        );

        assertThrows(IllegalArgumentException.class, () -> validationService.validate(file));
    }
}
