package com.businessos.backend.features.portfolio.entity;

public class ProjectMetric {

    private String label; // e.g. "Hours Saved", "Automation %", "Revenue Impact"
    private String value; // e.g. "500+", "99.9%", "$2M"

    public ProjectMetric() {}

    public ProjectMetric(String label, String value) {
        this.label = label;
        this.value = value;
    }

    // Getters and Setters
    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }
}
