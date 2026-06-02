package com.compoundinglife.service;

import com.compoundinglife.dto.response.AchievementResponse;
import com.compoundinglife.dto.response.DashboardResponse;
import com.compoundinglife.entity.Habit;
import com.compoundinglife.entity.User;
import com.compoundinglife.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final HabitRepository habitRepository;
    private final HabitCompletionRepository completionRepository;
    private final SkillRepository skillRepository;
    private final GoalRepository goalRepository;
    private final AchievementRepository achievementRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public DashboardResponse getDashboard(User currentUser) {
        User user = userRepository.findById(currentUser.getId()).orElseThrow();
        LocalDate today = LocalDate.now();

        // Active habits
        List<Habit> activeHabits = habitRepository.findByUserAndArchivedFalseOrderByCreatedAtDesc(user);
        int activeHabitsCount = activeHabits.size();

        // Completed today
        long completedTodayCount = completionRepository.findByUserAndCompletedDate(user, today).size();

        // Current max streak
        int currentMaxStreak = activeHabits.stream()
                .mapToInt(Habit::getCurrentStreak)
                .max()
                .orElse(0);

        // Longest streak ever (from user entity)
        int longestStreak = user.getLongestStreak();

        // Skills count
        long skillsCount = skillRepository.countByUser(user);

        // Goals completed
        long goalsCompletedCount = goalRepository.countByUserAndCompletedTrue(user);

        // XP to next level
        int currentLevel = user.getLevel();
        int xpThisLevel = user.getXp() % 500;
        int xpToNextLevel = 500 - xpThisLevel;

        // Weekly completion grid (last 7 days)
        LocalDate sevenDaysAgo = today.minusDays(6);
        List<Object[]> rawCounts = completionRepository.countByUserGroupByDate(user, sevenDaysAgo, today);

        Map<String, Long> weeklyGrid = new LinkedHashMap<>();
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        for (int i = 6; i >= 0; i--) {
            weeklyGrid.put(today.minusDays(i).format(fmt), 0L);
        }
        for (Object[] row : rawCounts) {
            LocalDate date = (LocalDate) row[0];
            Long count = (Long) row[1];
            weeklyGrid.put(date.format(fmt), count);
        }

        // Recent achievements (last 5)
        List<AchievementResponse> recentAchievements = achievementRepository
                .findTop5ByUserOrderByEarnedAtDesc(user).stream()
                .map(a -> AchievementResponse.builder()
                        .id(a.getId())
                        .type(a.getType())
                        .title(a.getTitle())
                        .description(a.getDescription())
                        .iconName(a.getIconName())
                        .earnedAt(a.getEarnedAt())
                        .build())
                .collect(Collectors.toList());

        return DashboardResponse.builder()
                .activeHabitsCount(activeHabitsCount)
                .completedTodayCount((int) completedTodayCount)
                .currentMaxStreak(currentMaxStreak)
                .longestStreak(longestStreak)
                .skillsCount(skillsCount)
                .goalsCompletedCount(goalsCompletedCount)
                .userLevel(currentLevel)
                .userXp(user.getXp())
                .xpToNextLevel(xpToNextLevel)
                .username(user.getUsername())
                .weeklyCompletionGrid(weeklyGrid)
                .recentAchievements(recentAchievements)
                .build();
    }
}
