package com.businessos.backend.features.communication.service;

import com.businessos.backend.features.communication.dto.NewsletterSubscribeRequest;
import com.businessos.backend.features.communication.entity.NewsletterSubscriber;
import com.businessos.backend.features.communication.repository.NewsletterSubscriberRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class NewsletterService {

    private final NewsletterSubscriberRepository subscriberRepository;

    public NewsletterService(NewsletterSubscriberRepository subscriberRepository) {
        this.subscriberRepository = subscriberRepository;
    }

    public void subscribe(NewsletterSubscribeRequest request) {
        subscriberRepository.findByEmail(request.getEmail()).ifPresentOrElse(
                subscriber -> {
                    subscriber.setActive(true);
                    subscriber.setUnsubscribedAt(null);
                    subscriberRepository.save(subscriber);
                },
                () -> {
                    NewsletterSubscriber newSubscriber = new NewsletterSubscriber();
                    newSubscriber.setEmail(request.getEmail());
                    newSubscriber.setFirstName(request.getFirstName());
                    newSubscriber.setLastName(request.getLastName());
                    newSubscriber.setSegments(request.getSegments());
                    newSubscriber.setActive(true);
                    newSubscriber.setSubscribedAt(LocalDateTime.now());
                    subscriberRepository.save(newSubscriber);
                }
        );
    }
    
    public void unsubscribe(String email) {
        subscriberRepository.findByEmail(email).ifPresent(subscriber -> {
            subscriber.setActive(false);
            subscriber.setUnsubscribedAt(LocalDateTime.now());
            subscriberRepository.save(subscriber);
        });
    }
}
