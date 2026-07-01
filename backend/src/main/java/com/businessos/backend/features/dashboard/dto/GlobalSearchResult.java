package com.businessos.backend.features.dashboard.dto;

import java.util.List;

public class GlobalSearchResult {

    private List<?> leads;
    private List<?> users;
    private List<?> cmsSettings;

    public GlobalSearchResult(List<?> leads, List<?> users, List<?> cmsSettings) {
        this.leads = leads;
        this.users = users;
        this.cmsSettings = cmsSettings;
    }

    // Getters and Setters
    public List<?> getLeads() {
        return leads;
    }

    public void setLeads(List<?> leads) {
        this.leads = leads;
    }

    public List<?> getUsers() {
        return users;
    }

    public void setUsers(List<?> users) {
        this.users = users;
    }

    public List<?> getCmsSettings() {
        return cmsSettings;
    }

    public void setCmsSettings(List<?> cmsSettings) {
        this.cmsSettings = cmsSettings;
    }
}
