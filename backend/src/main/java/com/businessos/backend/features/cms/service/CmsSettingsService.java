package com.businessos.backend.features.cms.service;

import com.businessos.backend.features.cms.entity.CmsSettings;
import com.businessos.backend.features.cms.repository.CmsSettingsRepository;
import com.businessos.backend.shared.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class CmsSettingsService {

    private final CmsSettingsRepository repository;

    public CmsSettingsService(CmsSettingsRepository repository) {
        this.repository = repository;
    }

    public CmsSettings getSettings(String key) {
        return repository.findByKey(key)
                .orElseThrow(() -> new ResourceNotFoundException("CMS Settings not found for key: " + key));
    }

    public CmsSettings updateSettings(String key, Map<String, Object> data) {
        CmsSettings settings = repository.findByKey(key)
                .orElse(new CmsSettings(key, data));
        
        settings.setData(data);
        return repository.save(settings);
    }
}
