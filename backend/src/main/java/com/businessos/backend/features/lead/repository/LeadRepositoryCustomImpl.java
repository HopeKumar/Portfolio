package com.businessos.backend.features.lead.repository;

import com.businessos.backend.features.lead.entity.Lead;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Repository
public class LeadRepositoryCustomImpl implements LeadRepositoryCustom {

    private final MongoTemplate mongoTemplate;

    public LeadRepositoryCustomImpl(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    @Override
    public Page<Lead> searchAndFilterLeads(
            String search,
            List<String> statuses,
            List<String> priorities,
            List<String> sources,
            String assignedUser,
            String country,
            String projectType,
            Instant startDate,
            Instant endDate,
            Pageable pageable) {

        Query query = new Query().with(pageable);
        List<Criteria> criteriaList = new ArrayList<>();

        // Soft deletes exclude
        criteriaList.add(Criteria.where("deleted").is(false));

        // Keywords Search
        if (search != null && !search.isBlank()) {
            List<Criteria> searchCriteria = new ArrayList<>();
            searchCriteria.add(Criteria.where("firstName").regex(search, "i"));
            searchCriteria.add(Criteria.where("lastName").regex(search, "i"));
            searchCriteria.add(Criteria.where("email").regex(search, "i"));
            searchCriteria.add(Criteria.where("company").regex(search, "i"));
            searchCriteria.add(Criteria.where("projectType").regex(search, "i"));
            searchCriteria.add(Criteria.where("tags").in(search));
            criteriaList.add(new Criteria().orOperator(searchCriteria.toArray(new Criteria[0])));
        }

        // Filtering
        if (statuses != null && !statuses.isEmpty()) {
            criteriaList.add(Criteria.where("status").in(statuses));
        }
        if (priorities != null && !priorities.isEmpty()) {
            criteriaList.add(Criteria.where("priority").in(priorities));
        }
        if (sources != null && !sources.isEmpty()) {
            criteriaList.add(Criteria.where("source").in(sources));
        }
        if (assignedUser != null && !assignedUser.isBlank()) {
            criteriaList.add(Criteria.where("assignedUser").is(assignedUser));
        }
        if (country != null && !country.isBlank()) {
            criteriaList.add(Criteria.where("country").regex(country, "i"));
        }
        if (projectType != null && !projectType.isBlank()) {
            criteriaList.add(Criteria.where("projectType").regex(projectType, "i"));
        }

        // Date Range
        if (startDate != null && endDate != null) {
            criteriaList.add(Criteria.where("createdAt").gte(startDate).lte(endDate));
        } else if (startDate != null) {
            criteriaList.add(Criteria.where("createdAt").gte(startDate));
        } else if (endDate != null) {
            criteriaList.add(Criteria.where("createdAt").lte(endDate));
        }

        query.addCriteria(new Criteria().andOperator(criteriaList.toArray(new Criteria[0])));

        long total = mongoTemplate.count(Query.of(query).limit(-1).skip(-1), Lead.class);
        List<Lead> leads = mongoTemplate.find(query, Lead.class);

        return new PageImpl<>(leads, pageable, total);
    }
}
