package com.businessos.backend.features.dashboard.dto;

import jakarta.validation.constraints.NotEmpty;
import java.util.List;

public class BulkActionRequest {

    @NotEmpty(message = "Target IDs list must not be empty")
    private List<String> ids;

    private String value; // status, priority, or assignedUser value

    public List<String> getIds() {
        return ids;
    }

    public void setIds(List<String> ids) {
        this.ids = ids;
    }

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }
}
