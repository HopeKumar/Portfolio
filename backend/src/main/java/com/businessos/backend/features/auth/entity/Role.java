package com.businessos.backend.features.auth.entity;

import com.businessos.backend.shared.entity.BaseEntity;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "roles")
public class Role extends BaseEntity {

    private String name; // e.g. ROLE_ADMIN, ROLE_EDITOR, ROLE_DEVELOPER, ROLE_SUPER_ADMIN

    public Role() {}

    public Role(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
