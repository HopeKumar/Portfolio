package com.businessos.backend.features.media.entity;

public class MediaUsage {

    private String referenceId;
    private String referenceType; // e.g. "Project", "Lead", "Blog"
    private String location; // e.g. "Homepage", "Footer", "Gallery"

    public MediaUsage() {
    }

    public MediaUsage(String referenceId, String referenceType, String location) {
        this.referenceId = referenceId;
        this.referenceType = referenceType;
        this.location = location;
    }

    public String getReferenceId() {
        return referenceId;
    }

    public void setReferenceId(String referenceId) {
        this.referenceId = referenceId;
    }

    public String getReferenceType() {
        return referenceType;
    }

    public void setReferenceType(String referenceType) {
        this.referenceType = referenceType;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }
}
