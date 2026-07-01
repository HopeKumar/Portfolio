package com.businessos.backend.features.communication.service;

import com.businessos.backend.features.communication.entity.EmailTemplate;
import com.businessos.backend.features.communication.repository.EmailTemplateRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class TemplateServiceTest {

    @Mock
    private EmailTemplateRepository templateRepository;

    @InjectMocks
    private TemplateService templateService;

    @Test
    void testRenderHtmlContent() {
        EmailTemplate template = new EmailTemplate();
        template.setName("Welcome");
        template.setHtmlContent("Hello {{name}}, welcome to {{company}}!");

        when(templateRepository.findByName("Welcome")).thenReturn(Optional.of(template));

        String result = templateService.renderHtmlContent("Welcome", Map.of("name", "John", "company", "BusinessOS"));

        assertEquals("Hello John, welcome to BusinessOS!", result);
    }
}
