package com.businessos.backend.features.portfolio.entity;

import com.businessos.backend.shared.entity.BaseEntity;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "project_categories")
public class ProjectCategory extends BaseEntity {

    private String name; // AI, Automation, Web Development, etc.
    private String slug;

    public ProjectCategory() {}

    public ProjectCategory(String name, String slug) {
        this.name = name;
        this.slug = slug;
    }

    // Getters and Setters
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }
}
