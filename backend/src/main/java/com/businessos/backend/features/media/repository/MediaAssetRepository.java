package com.businessos.backend.features.media.repository;

import com.businessos.backend.features.media.entity.MediaAsset;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MediaAssetRepository extends MongoRepository<MediaAsset, String>, MediaAssetRepositoryCustom {
    
    Optional<MediaAsset> findByStorageKey(String storageKey);
    
    Optional<MediaAsset> findByChecksum(String checksum);
    
    boolean existsByChecksum(String checksum);
}
