package com.businessos.backend.features.portfolio.repository;

import com.businessos.backend.features.portfolio.entity.Project;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

@Repository
public class ProjectRepositoryCustomImpl implements ProjectRepositoryCustom {

    private final MongoTemplate mongoTemplate;

    public ProjectRepositoryCustomImpl(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    @Override
    public Page<Project> searchAndFilterProjects(
            String search,
            String categoryId,
            String technologyId,
            String industry,
            Boolean featured,
            Boolean published,
            Integer year,
            Pageable pageable) {

        Query query = new Query().with(pageable);
        List<Criteria> criteriaList = new ArrayList<>();

        // Exclude soft-deletes
        criteriaList.add(Criteria.where("deleted").is(false));

        // Keywords search
        if (search != null && !search.isBlank()) {
            List<Criteria> searchCriteria = new ArrayList<>();
            searchCriteria.add(Criteria.where("title").regex(search, "i"));
            searchCriteria.add(Criteria.where("shortDescription").regex(search, "i"));
            searchCriteria.add(Criteria.where("clientName").regex(search, "i"));
            criteriaList.add(new Criteria().orOperator(searchCriteria.toArray(new Criteria[0])));
        }

        // Filtering options
        if (categoryId != null && !categoryId.isBlank()) {
            criteriaList.add(Criteria.where("categoryIds").in(categoryId));
        }
        if (technologyId != null && !technologyId.isBlank()) {
            criteriaList.add(Criteria.where("technologyIds").in(technologyId));
        }
        if (industry != null && !industry.isBlank()) {
            criteriaList.add(Criteria.where("industry").regex(industry, "i"));
        }
        if (featured != null) {
            criteriaList.add(Criteria.where("featured").is(featured));
        }
        if (published != null) {
            criteriaList.add(Criteria.where("published").is(published));
        }
        if (year != null) {
            criteriaList.add(Criteria.where("year").is(year));
        }

        query.addCriteria(new Criteria().andOperator(criteriaList.toArray(new Criteria[0])));

        long total = mongoTemplate.count(Query.of(query).limit(-1).skip(-1), Project.class);
        List<Project> list = mongoTemplate.find(query, Project.class);

        return new PageImpl<>(list, pageable, total);
    }
}
