package com.compoundinglife.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalyticsResponse {

    private List<WeeklyConsistency> weeklyConsistency;
    private List<MonthlyGrowth> monthlyGrowth;
    private List<HabitTrend> habitTrends;
    private List<SkillProgression> skillProgressions;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class WeeklyConsistency {
        private String week;         // e.g. "2024-W01"
        private double completionRate;
        private long totalCompletions;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class MonthlyGrowth {
        private String month;           // e.g. "2024-01"
        private long habitsCompleted;
        private long skillXpGained;
        private long goalsCompleted;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class HabitTrend {
        private Long habitId;
        private String habitName;
        private long completionsLast30Days;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SkillProgression {
        private Long skillId;
        private String skillName;
        private int currentLevel;
        private int currentXp;
        private int totalXpEarned;
    }
}
