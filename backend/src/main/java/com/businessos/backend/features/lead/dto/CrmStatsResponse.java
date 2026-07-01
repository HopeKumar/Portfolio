package com.businessos.backend.features.lead.dto;

import java.util.List;
import java.util.Map;

public class CrmStatsResponse {

    private long totalLeads;
    private long newLeads;
    private long qualifiedLeads;
    private long wonLeads;
    private long lostLeads;
    private double conversionRate;

    private List<LeadResponse> recentLeads;
    private Map<String, Long> pipelineSummary;
    private Map<String, Long> leadSources;

    public CrmStatsResponse() {}

    // Getters and Setters
    public long getTotalLeads() {
        return totalLeads;
    }

    public void setTotalLeads(long totalLeads) {
        this.totalLeads = totalLeads;
    }

    public long getNewLeads() {
        return newLeads;
    }

    public void setNewLeads(long newLeads) {
        this.newLeads = newLeads;
    }

    public long getQualifiedLeads() {
        return qualifiedLeads;
    }

    public void setQualifiedLeads(long qualifiedLeads) {
        this.qualifiedLeads = qualifiedLeads;
    }

    public long getWonLeads() {
        return wonLeads;
    }

    public void setWonLeads(long wonLeads) {
        this.wonLeads = wonLeads;
    }

    public long getLostLeads() {
        return lostLeads;
    }

    public void setLostLeads(long lostLeads) {
        this.lostLeads = lostLeads;
    }

    public double getConversionRate() {
        return conversionRate;
    }

    public void setConversionRate(double conversionRate) {
        this.conversionRate = conversionRate;
    }

    public List<LeadResponse> getRecentLeads() {
        return recentLeads;
    }

    public void setRecentLeads(List<LeadResponse> recentLeads) {
        this.recentLeads = recentLeads;
    }

    public Map<String, Long> getPipelineSummary() {
        return pipelineSummary;
    }

    public void setPipelineSummary(Map<String, Long> pipelineSummary) {
        this.pipelineSummary = pipelineSummary;
    }

    public Map<String, Long> getLeadSources() {
        return leadSources;
    }

    public void setLeadSources(Map<String, Long> leadSources) {
        this.leadSources = leadSources;
    }
}
