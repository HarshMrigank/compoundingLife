package com.compoundinglife.service;

import com.compoundinglife.dto.response.AnalyticsResponse;
import com.compoundinglife.entity.Habit;
import com.compoundinglife.entity.Skill;
import com.compoundinglife.entity.SkillProgress;
import com.compoundinglife.entity.User;
import com.compoundinglife.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.WeekFields;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final HabitRepository habitRepository;
    private final HabitCompletionRepository completionRepository;
    private final SkillRepository skillRepository;
    private final SkillProgressRepository skillProgressRepository;
    private final GoalRepository goalRepository;

    @Transactional(readOnly = true)
    public List<AnalyticsResponse.WeeklyConsistency> getWeeklyConsistency(User user) {
        List<Habit> habits = habitRepository.findByUserAndArchivedFalseOrderByCreatedAtDesc(user);
        int totalHabits = habits.size();
        LocalDate today = LocalDate.now();
        List<AnalyticsResponse.WeeklyConsistency> result = new ArrayList<>();

        WeekFields weekFields = WeekFields.ISO;
        DateTimeFormatter weekFormatter = DateTimeFormatter.ofPattern("yyyy-'W'ww", Locale.getDefault());

        for (int i = 7; i >= 0; i--) {
            LocalDate weekStart = today.minusWeeks(i).with(weekFields.dayOfWeek(), 1);
            LocalDate weekEnd = weekStart.plusDays(6);
            if (weekEnd.isAfter(today)) {
                weekEnd = today;
            }

            long totalCompletions = completionRepository.countByUserAndCompletedDateBetween(user, weekStart, weekEnd);
            int daysInWeek = (int) (weekEnd.toEpochDay() - weekStart.toEpochDay() + 1);
            double maxPossible = (double) totalHabits * daysInWeek;
            double rate = maxPossible > 0 ? (totalCompletions / maxPossible) * 100.0 : 0.0;

            result.add(AnalyticsResponse.WeeklyConsistency.builder()
                    .week(weekStart.format(weekFormatter))
                    .completionRate(Math.round(rate * 10.0) / 10.0)
                    .totalCompletions(totalCompletions)
                    .build());
        }
        return result;
    }

    @Transactional(readOnly = true)
    public List<AnalyticsResponse.MonthlyGrowth> getMonthlyGrowth(User user) {
        LocalDate today = LocalDate.now();
        List<AnalyticsResponse.MonthlyGrowth> result = new ArrayList<>();
        DateTimeFormatter monthFormatter = DateTimeFormatter.ofPattern("yyyy-MM");

        for (int i = 5; i >= 0; i--) {
            LocalDate monthStart = today.minusMonths(i).withDayOfMonth(1);
            LocalDate monthEnd = monthStart.plusMonths(1).minusDays(1);
            if (monthEnd.isAfter(today)) {
                monthEnd = today;
            }

            long habitsCompleted = completionRepository.countByUserAndCompletedDateBetween(user, monthStart, monthEnd);

            LocalDateTime startDt = monthStart.atStartOfDay();
            LocalDateTime endDt = monthEnd.atTime(23, 59, 59);
            Long xpGained = skillProgressRepository.sumXpGainedByUserBetween(user, startDt, endDt);

            long goalsCompleted = goalRepository.findByUserAndCompletedTrueAndCompletedAtBetween(
                    user, startDt, endDt).size();

            result.add(AnalyticsResponse.MonthlyGrowth.builder()
                    .month(monthStart.format(monthFormatter))
                    .habitsCompleted(habitsCompleted)
                    .skillXpGained(xpGained != null ? xpGained : 0L)
                    .goalsCompleted(goalsCompleted)
                    .build());
        }
        return result;
    }

    @Transactional(readOnly = true)
    public List<AnalyticsResponse.HabitTrend> getHabitTrends(User user) {
        List<Habit> habits = habitRepository.findByUserAndArchivedFalseOrderByCreatedAtDesc(user);
        LocalDate today = LocalDate.now();
        LocalDate thirtyDaysAgo = today.minusDays(29);

        return habits.stream().map(habit -> {
            long count = completionRepository
                    .findByHabitAndCompletedDateBetweenOrderByCompletedDateDesc(habit, thirtyDaysAgo, today)
                    .size();
            return AnalyticsResponse.HabitTrend.builder()
                    .habitId(habit.getId())
                    .habitName(habit.getName())
                    .completionsLast30Days(count)
                    .build();
        }).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<AnalyticsResponse.SkillProgression> getSkillProgressions(User user) {
        List<Skill> skills = skillRepository.findByUserOrderByCreatedAtDesc(user);

        return skills.stream().map(skill -> {
            List<SkillProgress> progressList = skillProgressRepository.findBySkillOrderByLoggedAtDesc(skill);
            int totalXp = progressList.stream().mapToInt(SkillProgress::getXpGained).sum();
            return AnalyticsResponse.SkillProgression.builder()
                    .skillId(skill.getId())
                    .skillName(skill.getName())
                    .currentLevel(skill.getCurrentLevel())
                    .currentXp(skill.getCurrentXp())
                    .totalXpEarned(totalXp)
                    .build();
        }).collect(Collectors.toList());
    }
}
