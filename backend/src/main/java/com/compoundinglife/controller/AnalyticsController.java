package com.compoundinglife.controller;

import com.compoundinglife.dto.response.AnalyticsResponse;
import com.compoundinglife.entity.User;
import com.compoundinglife.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/weekly")
    public ResponseEntity<List<AnalyticsResponse.WeeklyConsistency>> getWeeklyConsistency(
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(analyticsService.getWeeklyConsistency(user));
    }

    @GetMapping("/monthly")
    public ResponseEntity<List<AnalyticsResponse.MonthlyGrowth>> getMonthlyGrowth(
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(analyticsService.getMonthlyGrowth(user));
    }

    @GetMapping("/habits")
    public ResponseEntity<List<AnalyticsResponse.HabitTrend>> getHabitTrends(
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(analyticsService.getHabitTrends(user));
    }

    @GetMapping("/skills")
    public ResponseEntity<List<AnalyticsResponse.SkillProgression>> getSkillProgressions(
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(analyticsService.getSkillProgressions(user));
    }
}
