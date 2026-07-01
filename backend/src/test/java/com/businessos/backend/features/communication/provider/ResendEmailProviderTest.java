package com.businessos.backend.features.communication.provider;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
class ResendEmailProviderTest {

    @InjectMocks
    private ResendEmailProvider resendEmailProvider;

    @Test
    void testSendEmailProviderInstance() {
        ReflectionTestUtils.setField(resendEmailProvider, "apiKey", "test-key");
        ReflectionTestUtils.setField(resendEmailProvider, "fromEmail", "test@domain.com");
        
        assertNotNull(resendEmailProvider);
    }
}
