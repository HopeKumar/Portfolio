package com.businessos.backend.features.media.repository;

import com.businessos.backend.features.media.entity.MediaAsset;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface MediaAssetRepositoryCustom {
    
    Page<MediaAsset> searchAssets(String keyword, String folder, String type, String tag, Pageable pageable);
    
    List<MediaAsset> findUnusedAssets();
    
    long countByType(String type);
    
    long sumSize();
}
