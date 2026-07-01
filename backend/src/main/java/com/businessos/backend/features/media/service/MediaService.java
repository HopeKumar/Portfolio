package com.businessos.backend.features.media.service;

import com.businessos.backend.features.media.dto.MediaFilterRequest;
import com.businessos.backend.features.media.dto.MediaStatsResponse;
import com.businessos.backend.features.media.dto.MediaUploadResponse;
import com.businessos.backend.features.media.entity.MediaAsset;
import com.businessos.backend.features.media.entity.MediaType;
import com.businessos.backend.features.media.entity.MediaUsage;
import com.businessos.backend.features.media.provider.StorageProvider;
import com.businessos.backend.features.media.repository.MediaAssetRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class MediaService {

    private final MediaAssetRepository mediaAssetRepository;
    private final StorageProvider storageProvider;
    private final MediaValidationService validationService;
    private final MediaOptimizationService optimizationService;

    public MediaService(MediaAssetRepository mediaAssetRepository,
                        StorageProvider storageProvider,
                        MediaValidationService validationService,
                        MediaOptimizationService optimizationService) {
        this.mediaAssetRepository = mediaAssetRepository;
        this.storageProvider = storageProvider;
        this.validationService = validationService;
        this.optimizationService = optimizationService;
    }

    public MediaUploadResponse uploadAsset(MultipartFile file, String folder, String uploadedBy) {
        validationService.validate(file);

        // TODO: Generate checksum to prevent duplicate uploads

        Map<String, Object> uploadResult = storageProvider.upload(file, folder);

        MediaAsset asset = new MediaAsset();
        asset.setOriginalFilename(file.getOriginalFilename());
        asset.setMimeType(file.getContentType());
        asset.setSize(file.getSize());
        
        asset.setType(validationService.determineMediaType(file.getContentType()));
        asset.setStorageKey((String) uploadResult.get("public_id"));
        asset.setPublicUrl((String) uploadResult.get("secure_url"));
        asset.setFolder(folder);
        asset.setUploadedBy(uploadedBy);

        if (uploadResult.containsKey("width")) {
            asset.setWidth((Integer) uploadResult.get("width"));
        }
        if (uploadResult.containsKey("height")) {
            asset.setHeight((Integer) uploadResult.get("height"));
        }
        if (uploadResult.containsKey("duration")) {
            asset.setDuration((Double) uploadResult.get("duration"));
        }
        
        String format = (String) uploadResult.get("format");
        if (format != null) {
            asset.setExtension(format);
            asset.setFilename(asset.getStorageKey() + "." + format);
        } else {
            asset.setFilename(asset.getStorageKey());
        }

        optimizationService.applyOptimizationUrls(asset, asset.getPublicUrl());

        asset = mediaAssetRepository.save(asset);

        MediaUploadResponse response = new MediaUploadResponse();
        response.setId(asset.getId());
        response.setFilename(asset.getFilename());
        response.setPublicUrl(asset.getPublicUrl());
        response.setType(asset.getType());
        response.setSize(asset.getSize());
        
        return response;
    }

    public Page<MediaAsset> searchAssets(MediaFilterRequest filter, Pageable pageable) {
        return mediaAssetRepository.searchAssets(
                filter.getKeyword(),
                filter.getFolder(),
                filter.getType(),
                filter.getTag(),
                pageable
        );
    }

    public MediaAsset getAssetById(String id) {
        return mediaAssetRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Asset not found"));
    }

    public void deleteAsset(String id) {
        MediaAsset asset = getAssetById(id);
        
        if (asset.getUsageCount() > 0) {
            throw new IllegalStateException("Cannot delete asset because it is currently in use");
        }

        storageProvider.delete(asset.getStorageKey());
        
        asset.setDeleted(true);
        mediaAssetRepository.save(asset);
    }

    public void addUsage(String id, MediaUsage usage) {
        MediaAsset asset = getAssetById(id);
        asset.getUsages().add(usage);
        asset.setUsageCount(asset.getUsages().size());
        mediaAssetRepository.save(asset);
    }

    public void removeUsage(String id, String referenceId) {
        MediaAsset asset = getAssetById(id);
        asset.getUsages().removeIf(u -> u.getReferenceId().equals(referenceId));
        asset.setUsageCount(asset.getUsages().size());
        mediaAssetRepository.save(asset);
    }

    public MediaStatsResponse getStats() {
        MediaStatsResponse stats = new MediaStatsResponse();
        stats.setTotalAssets(mediaAssetRepository.count());
        stats.setImageAssets(mediaAssetRepository.countByType(MediaType.IMAGE.name()));
        stats.setVideoAssets(mediaAssetRepository.countByType(MediaType.VIDEO.name()));
        stats.setDocumentAssets(mediaAssetRepository.countByType(MediaType.DOCUMENT.name()));
        stats.setTotalStorageUsed(mediaAssetRepository.sumSize());
        stats.setUnusedAssetsCount(mediaAssetRepository.findUnusedAssets().size());
        return stats;
    }
}
