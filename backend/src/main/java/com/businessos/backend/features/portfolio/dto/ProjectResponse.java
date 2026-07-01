package com.businessos.backend.features.portfolio.dto;

import com.businessos.backend.features.portfolio.entity.CaseStudy;
import com.businessos.backend.features.portfolio.entity.GalleryItem;
import com.businessos.backend.features.portfolio.entity.ProjectMetric;
import com.businessos.backend.features.portfolio.entity.ProjectSeo;

import java.time.Instant;
import java.util.List;

public class ProjectResponse {

    private String id;
    private String title;
    private String slug;
    private String shortDescription;
    private String clientName;
    private boolean clientVisibility;
    private String projectStatus;

    private boolean featured;
    private boolean published;
    private String featuredImage;

    private List<GalleryItem> gallery;
    private String videoUrl;
    private String githubUrl;
    private String liveDemoUrl;

    private List<String> technologyIds;
    private List<String> categoryIds;

    private String timeline;
    private int teamSize;
    private String duration;
    private int year;

    private CaseStudy caseStudy;
    private List<ProjectMetric> metrics;
    private ProjectSeo seo;

    private Instant createdAt;
    private Instant updatedAt;

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getShortDescription() {
        return shortDescription;
    }

    public void setShortDescription(String shortDescription) {
        this.shortDescription = shortDescription;
    }

    public String getClientName() {
        return clientName;
    }

    public void setClientName(String clientName) {
        this.clientName = clientName;
    }

    public boolean isClientVisibility() {
        return clientVisibility;
    }

    public void setClientVisibility(boolean clientVisibility) {
        this.clientVisibility = clientVisibility;
    }

    public String getProjectStatus() {
        return projectStatus;
    }

    public void setProjectStatus(String projectStatus) {
        this.projectStatus = projectStatus;
    }

    public boolean isFeatured() {
        return featured;
    }

    public void setFeatured(boolean featured) {
        this.featured = featured;
    }

    public boolean isPublished() {
        return published;
    }

    public void setPublished(boolean published) {
        this.published = published;
    }

    public String getFeaturedImage() {
        return featuredImage;
    }

    public void setFeaturedImage(String featuredImage) {
        this.featuredImage = featuredImage;
    }

    public List<GalleryItem> getGallery() {
        return gallery;
    }

    public void setGallery(List<GalleryItem> gallery) {
        this.gallery = gallery;
    }

    public String getVideoUrl() {
        return videoUrl;
    }

    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }

    public String getGithubUrl() {
        return githubUrl;
    }

    public void setGithubUrl(String githubUrl) {
        this.githubUrl = githubUrl;
    }

    public String getLiveDemoUrl() {
        return liveDemoUrl;
    }

    public void setLiveDemoUrl(String liveDemoUrl) {
        this.liveDemoUrl = liveDemoUrl;
    }

    public List<String> getTechnologyIds() {
        return technologyIds;
    }

    public void setTechnologyIds(List<String> technologyIds) {
        this.technologyIds = technologyIds;
    }

    public List<String> getCategoryIds() {
        return categoryIds;
    }

    public void setCategoryIds(List<String> categoryIds) {
        this.categoryIds = categoryIds;
    }

    public String getTimeline() {
        return timeline;
    }

    public void setTimeline(String timeline) {
        this.timeline = timeline;
    }

    public int getTeamSize() {
        return teamSize;
    }

    public void setTeamSize(int teamSize) {
        this.teamSize = teamSize;
    }

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }

    public int getYear() {
        return year;
    }

    public void setYear(int year) {
        this.year = year;
    }

    public CaseStudy getCaseStudy() {
        return caseStudy;
    }

    public void setCaseStudy(CaseStudy caseStudy) {
        this.caseStudy = caseStudy;
    }

    public List<ProjectMetric> getMetrics() {
        return metrics;
    }

    public void setMetrics(List<ProjectMetric> metrics) {
        this.metrics = metrics;
    }

    public ProjectSeo getSeo() {
        return seo;
    }

    public void setSeo(ProjectSeo seo) {
        this.seo = seo;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }
}
