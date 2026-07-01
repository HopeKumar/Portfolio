package com.businessos.backend.features.portfolio.entity;

import java.util.List;

public class ProjectSeo {

    private String metaTitle;
    private String metaDescription;
    private List<String> keywords;
    private String canonical;
    private String openGraphImage;
    private String twitterCard;

    public ProjectSeo() {}

    // Getters and Setters
    public String getMetaTitle() {
        return metaTitle;
    }

    public void setMetaTitle(String metaTitle) {
        this.metaTitle = metaTitle;
    }

    public String getMetaDescription() {
        return metaDescription;
    }

    public void setMetaDescription(String metaDescription) {
        this.metaDescription = metaDescription;
    }

    public List<String> getKeywords() {
        return keywords;
    }

    public void setKeywords(List<String> keywords) {
        this.keywords = keywords;
    }

    public String getCanonical() {
        return canonical;
    }

    public void setCanonical(String canonical) {
        this.canonical = canonical;
    }

    public String getOpenGraphImage() {
        return openGraphImage;
    }

    public void setOpenGraphImage(String openGraphImage) {
        this.openGraphImage = openGraphImage;
    }

    public String getTwitterCard() {
        return twitterCard;
    }

    public void setTwitterCard(String twitterCard) {
        this.twitterCard = twitterCard;
    }
}
