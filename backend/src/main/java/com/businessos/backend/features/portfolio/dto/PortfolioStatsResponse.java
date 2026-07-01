package com.businessos.backend.features.portfolio.dto;

import java.util.Map;

public class PortfolioStatsResponse {

    private long totalProjects;
    private long published;
    private long drafts;
    private long featured;
    private long technologiesUsed;
    private Map<String, Long> projectsByCategory;
    private Map<String, Long> projectsByIndustry;

    public PortfolioStatsResponse() {}

    // Getters and Setters
    public long getTotalProjects() {
        return totalProjects;
    }

    public void setTotalProjects(long totalProjects) {
        this.totalProjects = totalProjects;
    }

    public long getPublished() {
        return published;
    }

    public void setPublished(long published) {
        this.published = published;
    }

    public long getDrafts() {
        return drafts;
    }

    public void setDrafts(long drafts) {
        this.drafts = drafts;
    }

    public long getFeatured() {
        return featured;
    }

    public void setFeatured(long featured) {
        this.featured = featured;
    }

    public long getTechnologiesUsed() {
        return technologiesUsed;
    }

    public void setTechnologiesUsed(long technologiesUsed) {
        this.technologiesUsed = technologiesUsed;
    }

    public Map<String, Long> getProjectsByCategory() {
        return projectsByCategory;
    }

    public void setProjectsByCategory(Map<String, Long> projectsByCategory) {
        this.projectsByCategory = projectsByCategory;
    }

    public Map<String, Long> getProjectsByIndustry() {
        return projectsByIndustry;
    }

    public void setProjectsByIndustry(Map<String, Long> projectsByIndustry) {
        this.projectsByIndustry = projectsByIndustry;
    }
}
