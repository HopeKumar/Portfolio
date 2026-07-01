package com.businessos.backend.features.dashboard.service;

import com.businessos.backend.features.lead.entity.Lead;
import com.businessos.backend.features.lead.repository.LeadRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExportService {

    private final LeadRepository leadRepository;

    public ExportService(LeadRepository leadRepository) {
        this.leadRepository = leadRepository;
    }

    public byte[] exportLeadsCsv() {
        List<Lead> leads = leadRepository.findAll();
        StringBuilder csv = new StringBuilder();
        
        // Header
        csv.append("ID,First Name,Last Name,Email,Phone,Company,ProjectType,Status,Priority,Source,CreatedAt\n");
        
        for (Lead lead : leads) {
            csv.append(String.format("%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s\n",
                    escapeCsv(lead.getId()),
                    escapeCsv(lead.getFirstName()),
                    escapeCsv(lead.getLastName()),
                    escapeCsv(lead.getEmail()),
                    escapeCsv(lead.getPhone()),
                    escapeCsv(lead.getCompany()),
                    escapeCsv(lead.getProjectType()),
                    lead.getStatus(),
                    lead.getPriority(),
                    lead.getSource(),
                    lead.getCreatedAt()
            ));
        }
        
        return csv.toString().getBytes();
    }

    private String escapeCsv(String value) {
        if (value == null) return "";
        if (value.contains(",") || value.contains("\"") || value.contains("\n")) {
            return "\"" + value.replace("\"", "\"\"") + "\"";
        }
        return value;
    }
}
