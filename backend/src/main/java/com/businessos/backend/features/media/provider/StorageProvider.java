package com.businessos.backend.features.media.provider;

import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

public interface StorageProvider {
    
    Map<String, Object> upload(MultipartFile file, String folder);
    
    boolean delete(String storageKey);
    
    String generateSignedUrl(String storageKey);
}
