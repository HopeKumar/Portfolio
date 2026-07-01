package com.businessos.backend.features.cms.entity;

import com.businessos.backend.shared.entity.BaseEntity;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;
import java.util.Map;

@Document(collection = "cms_settings")
public class CmsSettings extends BaseEntity {

    private String key; // e.g. "homepage", "global"
    private Map<String, Object> data; // Structured JSON matching sections content

    public CmsSettings() {}

    public CmsSettings(String key, Map<String, Object> data) {
        this.key = key;
        this.data = data;
    }

    public String getKey() {
        return key;
    }

    public void setKey(String key) {
        this.key = key;
    }

    public Map<String, Object> getData() {
        return data;
    }

    public void setData(Map<String, Object> data) {
        this.data = data;
    }
}
