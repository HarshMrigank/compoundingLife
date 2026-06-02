package com.compoundinglife.controller;

import com.compoundinglife.dto.response.AchievementResponse;
import com.compoundinglife.entity.Achievement;
import com.compoundinglife.entity.User;
import com.compoundinglife.service.AchievementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/achievements")
@RequiredArgsConstructor
public class AchievementController {

    private final AchievementService achievementService;

    @GetMapping
    public ResponseEntity<List<AchievementResponse>> getAchievements(@AuthenticationPrincipal User user) {
        List<Achievement> achievements = achievementService.getAchievements(user);
        List<AchievementResponse> response = achievements.stream()
                .map(a -> AchievementResponse.builder()
                        .id(a.getId())
                        .type(a.getType())
                        .title(a.getTitle())
                        .description(a.getDescription())
                        .iconName(a.getIconName())
                        .earnedAt(a.getEarnedAt())
                        .build())
                .collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }
}
