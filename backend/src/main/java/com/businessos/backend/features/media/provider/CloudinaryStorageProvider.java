package com.businessos.backend.features.media.provider;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@Service
public class CloudinaryStorageProvider implements StorageProvider {

    private final Cloudinary cloudinary;

    public CloudinaryStorageProvider(
            @Value("${cloudinary.cloud_name:demo}") String cloudName,
            @Value("${cloudinary.api_key:demo}") String apiKey,
            @Value("${cloudinary.api_secret:demo}") String apiSecret
    ) {
        this.cloudinary = new Cloudinary(ObjectUtils.asMap(
                "cloud_name", cloudName,
                "api_key", apiKey,
                "api_secret", apiSecret,
                "secure", true
        ));
    }

    @Override
    public Map<String, Object> upload(MultipartFile file, String folder) {
        try {
            return cloudinary.uploader().upload(file.getBytes(), ObjectUtils.asMap(
                    "folder", folder,
                    "resource_type", "auto"
            ));
        } catch (IOException e) {
            throw new RuntimeException("Failed to upload file to Cloudinary", e);
        }
    }

    @Override
    public boolean delete(String storageKey) {
        try {
            Map result = cloudinary.uploader().destroy(storageKey, ObjectUtils.emptyMap());
            return "ok".equals(result.get("result"));
        } catch (IOException e) {
            throw new RuntimeException("Failed to delete file from Cloudinary", e);
        }
    }

    @Override
    public String generateSignedUrl(String storageKey) {
        // Implementation for signed URLs if needed
        return cloudinary.url().secure(true).generate(storageKey);
    }
}
