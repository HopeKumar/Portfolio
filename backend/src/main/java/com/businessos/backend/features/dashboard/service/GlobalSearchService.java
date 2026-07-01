package com.businessos.backend.features.dashboard.service;

import com.businessos.backend.features.auth.entity.User;
import com.businessos.backend.features.auth.repository.UserRepository;
import com.businessos.backend.features.cms.entity.CmsSettings;
import com.businessos.backend.features.cms.repository.CmsSettingsRepository;
import com.businessos.backend.features.dashboard.dto.GlobalSearchResult;
import com.businessos.backend.features.lead.entity.Lead;
import com.businessos.backend.features.lead.repository.LeadRepository;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class GlobalSearchService {

    private final MongoTemplate mongoTemplate;

    public GlobalSearchService(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    public GlobalSearchResult search(String query) {
        if (query == null || query.isBlank()) {
            return new GlobalSearchResult(List.of(), List.of(), List.of());
        }

        // Search Leads
        Query leadQuery = new Query();
        leadQuery.addCriteria(new Criteria().orOperator(
                Criteria.where("firstName").regex(query, "i"),
                Criteria.where("lastName").regex(query, "i"),
                Criteria.where("email").regex(query, "i"),
                Criteria.where("company").regex(query, "i")
        ));
        List<Lead> leads = mongoTemplate.find(leadQuery, Lead.class);

        // Search Users
        Query userQuery = new Query();
        userQuery.addCriteria(new Criteria().orOperator(
                Criteria.where("name").regex(query, "i"),
                Criteria.where("email").regex(query, "i")
        ));
        List<User> users = mongoTemplate.find(userQuery, User.class);

        // Search CmsSettings
        Query cmsQuery = new Query();
        cmsQuery.addCriteria(Criteria.where("key").regex(query, "i"));
        List<CmsSettings> cmsSettings = mongoTemplate.find(cmsQuery, CmsSettings.class);

        return new GlobalSearchResult(leads, users, cmsSettings);
    }
}
