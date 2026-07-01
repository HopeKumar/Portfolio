package com.businessos.backend.features.media.dto;

public class MediaStatsResponse {
    
    private long totalAssets;
    private long imageAssets;
    private long videoAssets;
    private long documentAssets;
    
    private long totalStorageUsed;
    private long unusedAssetsCount;

    // Getters and Setters

    public long getTotalAssets() {
        return totalAssets;
    }

    public void setTotalAssets(long totalAssets) {
        this.totalAssets = totalAssets;
    }

    public long getImageAssets() {
        return imageAssets;
    }

    public void setImageAssets(long imageAssets) {
        this.imageAssets = imageAssets;
    }

    public long getVideoAssets() {
        return videoAssets;
    }

    public void setVideoAssets(long videoAssets) {
        this.videoAssets = videoAssets;
    }

    public long getDocumentAssets() {
        return documentAssets;
    }

    public void setDocumentAssets(long documentAssets) {
        this.documentAssets = documentAssets;
    }

    public long getTotalStorageUsed() {
        return totalStorageUsed;
    }

    public void setTotalStorageUsed(long totalStorageUsed) {
        this.totalStorageUsed = totalStorageUsed;
    }

    public long getUnusedAssetsCount() {
        return unusedAssetsCount;
    }

    public void setUnusedAssetsCount(long unusedAssetsCount) {
        this.unusedAssetsCount = unusedAssetsCount;
    }
}
