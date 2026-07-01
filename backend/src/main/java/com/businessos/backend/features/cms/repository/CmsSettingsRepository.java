package com.businessos.backend.features.cms.repository;

import com.businessos.backend.features.cms.entity.CmsSettings;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface CmsSettingsRepository extends MongoRepository<CmsSettings, String> {
    Optional<CmsSettings> findByKey(String key);
}
