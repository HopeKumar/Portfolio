package com.businessos.backend.features.media.service;

import com.businessos.backend.features.media.entity.MediaAsset;
import com.businessos.backend.features.media.entity.MediaType;
import org.springframework.stereotype.Service;

@Service
public class MediaOptimizationService {

    public void applyOptimizationUrls(MediaAsset asset, String publicUrl) {
        if (asset.getType() == MediaType.IMAGE) {
            // In Cloudinary, transformations can be added to the URL.
            // A basic approach is to parse the URL and insert transformation parameters.
            
            // Example input: https://res.cloudinary.com/demo/image/upload/v1612345678/folder/file.jpg
            // Output optimized: https://res.cloudinary.com/demo/image/upload/f_auto,q_auto/v1612345678/folder/file.jpg
            // Output thumbnail: https://res.cloudinary.com/demo/image/upload/c_thumb,w_200,g_face/v1612345678/folder/file.jpg

            if (publicUrl != null && publicUrl.contains("/upload/")) {
                String optimized = publicUrl.replaceFirst("/upload/", "/upload/f_auto,q_auto/");
                String thumb = publicUrl.replaceFirst("/upload/", "/upload/c_thumb,w_200,g_face/");
                
                asset.setOptimizedUrl(optimized);
                asset.setThumbnailUrl(thumb);
            } else {
                asset.setOptimizedUrl(publicUrl);
                asset.setThumbnailUrl(publicUrl);
            }
        } else if (asset.getType() == MediaType.VIDEO) {
            if (publicUrl != null && publicUrl.contains("/upload/")) {
                String optimized = publicUrl.replaceFirst("/upload/", "/upload/f_auto,q_auto/");
                String thumb = publicUrl.replaceFirst("/upload/", "/upload/so_0/"); // get first frame
                // Change extension to jpg for video thumbnail
                thumb = thumb.replaceAll("\\.[^.]+$", ".jpg");
                
                asset.setOptimizedUrl(optimized);
                asset.setThumbnailUrl(thumb);
            } else {
                asset.setOptimizedUrl(publicUrl);
                asset.setThumbnailUrl(publicUrl);
            }
        }
    }
}
