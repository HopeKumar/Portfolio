package com.businessos.backend.features.communication.provider;

public interface EmailProvider {
    String sendEmail(String to, String subject, String htmlBody, String textBody);
}
