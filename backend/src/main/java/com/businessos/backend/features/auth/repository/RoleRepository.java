package com.businessos.backend.features.auth.repository;

import com.businessos.backend.features.auth.entity.Role;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface RoleRepository extends MongoRepository<Role, String> {
    Optional<Role> findByName(String name);
}
