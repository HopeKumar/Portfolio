package com.businessos.backend.features.media.repository;

import com.businessos.backend.features.media.entity.MediaAsset;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.aggregation.Aggregation;
import org.springframework.data.mongodb.core.aggregation.AggregationResults;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class MediaAssetRepositoryCustomImpl implements MediaAssetRepositoryCustom {

    private final MongoTemplate mongoTemplate;

    public MediaAssetRepositoryCustomImpl(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    @Override
    public Page<MediaAsset> searchAssets(String keyword, String folder, String type, String tag, Pageable pageable) {
        Query query = new Query();

        if (folder != null && !folder.isEmpty()) {
            query.addCriteria(Criteria.where("folder").is(folder));
        }

        if (type != null && !type.isEmpty()) {
            query.addCriteria(Criteria.where("type").is(type));
        }

        if (tag != null && !tag.isEmpty()) {
            query.addCriteria(Criteria.where("tags").is(tag));
        }

        if (keyword != null && !keyword.isEmpty()) {
            Criteria keywordCriteria = new Criteria().orOperator(
                    Criteria.where("filename").regex(keyword, "i"),
                    Criteria.where("originalFilename").regex(keyword, "i"),
                    Criteria.where("altText").regex(keyword, "i"),
                    Criteria.where("caption").regex(keyword, "i")
            );
            query.addCriteria(keywordCriteria);
        }

        query.addCriteria(Criteria.where("deleted").is(false));

        long count = mongoTemplate.count(query, MediaAsset.class);

        query.with(pageable);
        List<MediaAsset> assets = mongoTemplate.find(query, MediaAsset.class);

        return new PageImpl<>(assets, pageable, count);
    }

    @Override
    public List<MediaAsset> findUnusedAssets() {
        Query query = new Query();
        query.addCriteria(Criteria.where("usageCount").is(0));
        query.addCriteria(Criteria.where("deleted").is(false));
        return mongoTemplate.find(query, MediaAsset.class);
    }

    @Override
    public long countByType(String type) {
        Query query = new Query();
        query.addCriteria(Criteria.where("type").is(type));
        query.addCriteria(Criteria.where("deleted").is(false));
        return mongoTemplate.count(query, MediaAsset.class);
    }

    @Override
    public long sumSize() {
        Aggregation aggregation = Aggregation.newAggregation(
                Aggregation.match(Criteria.where("deleted").is(false)),
                Aggregation.group().sum("size").as("totalSize")
        );

        AggregationResults<org.bson.Document> results = mongoTemplate.aggregate(aggregation, MediaAsset.class, org.bson.Document.class);
        if (results.getUniqueMappedResult() != null) {
            Number totalSize = (Number) results.getUniqueMappedResult().get("totalSize");
            return totalSize != null ? totalSize.longValue() : 0L;
        }
        return 0L;
    }
}
