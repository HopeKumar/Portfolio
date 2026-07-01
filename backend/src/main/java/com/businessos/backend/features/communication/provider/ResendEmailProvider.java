package com.businessos.backend.features.communication.provider;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.HashMap;
import java.util.Map;
import java.util.List;

@Service
public class ResendEmailProvider implements EmailProvider {
    
    private static final Logger log = LoggerFactory.getLogger(ResendEmailProvider.class);
    
    @Value("${resend.api.key:default_key}")
    private String apiKey;
    
    @Value("${resend.from.email:noreply@businessos.com}")
    private String fromEmail;
    
    private final RestTemplate restTemplate = new RestTemplate();
    private static final String RESEND_API_URL = "https://api.resend.com/emails";

    @Override
    public String sendEmail(String to, String subject, String htmlBody, String textBody) {
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(apiKey);
            
            Map<String, Object> body = new HashMap<>();
            body.put("from", fromEmail);
            body.put("to", List.of(to));
            body.put("subject", subject);
            body.put("html", htmlBody);
            if (textBody != null && !textBody.isEmpty()) {
                body.put("text", textBody);
            }
            
            HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);
            ResponseEntity<Map> response = restTemplate.postForEntity(RESEND_API_URL, request, Map.class);
            
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                return (String) response.getBody().get("id");
            } else {
                log.error("Failed to send email via Resend. Status: {}", response.getStatusCode());
                return null;
            }
        } catch (Exception e) {
            log.error("Error sending email via Resend", e);
            return null;
        }
    }
}
