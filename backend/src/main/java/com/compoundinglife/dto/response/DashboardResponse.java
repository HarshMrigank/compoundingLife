package com.compoundinglife.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponse {
    private int activeHabitsCount;
    private int completedTodayCount;
    private int currentMaxStreak;
    private int longestStreak;
    private long skillsCount;
    private long goalsCompletedCount;
    private int userLevel;
    private int userXp;
    private int xpToNextLevel;
    private String username;
    // Key: date string (yyyy-MM-dd), Value: count of habits completed that day
    private Map<String, Long> weeklyCompletionGrid;
    private List<AchievementResponse> recentAchievements;
}
