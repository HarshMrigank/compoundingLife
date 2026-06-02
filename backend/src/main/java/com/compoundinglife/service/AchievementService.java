package com.compoundinglife.service;

import com.compoundinglife.entity.Achievement;
import com.compoundinglife.entity.Habit;
import com.compoundinglife.entity.Skill;
import com.compoundinglife.entity.User;
import com.compoundinglife.repository.AchievementRepository;
import com.compoundinglife.repository.GoalRepository;
import com.compoundinglife.repository.HabitRepository;
import com.compoundinglife.repository.SkillRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AchievementService {

    private final AchievementRepository achievementRepository;
    private final HabitRepository habitRepository;
    private final SkillRepository skillRepository;
    private final GoalRepository goalRepository;

    @Transactional
    public void checkAndAwardAchievements(User user) {
        // Habit-based milestones
        int totalCompleted = user.getTotalHabitsCompleted();

        if (totalCompleted >= 1) {
            award(user, "HABIT_FIRST", "First Step!", "Completed your first habit", "check-circle");
        }
        if (totalCompleted >= 10) {
            award(user, "HABIT_10", "Getting Consistent", "Completed 10 habits total", "trending-up");
        }
        if (totalCompleted >= 100) {
            award(user, "HABIT_100", "Century Club", "Completed 100 habits total", "star");
        }

        // Streak-based milestones
        List<Habit> habits = habitRepository.findByUserAndArchivedFalseOrderByCreatedAtDesc(user);
        int maxStreak = habits.stream().mapToInt(Habit::getCurrentStreak).max().orElse(0);

        if (maxStreak >= 3) {
            award(user, "STREAK_3", "On a Roll", "Maintained a 3-day streak", "flame");
        }
        if (maxStreak >= 7) {
            award(user, "STREAK_7", "Week Warrior", "Maintained a 7-day streak", "zap");
        }
        if (maxStreak >= 30) {
            award(user, "STREAK_30", "Iron Will", "Maintained a 30-day streak", "shield");
        }

        // Level milestones
        if (user.getLevel() >= 5) {
            award(user, "LEVEL_5", "Level 5 Achieved", "Reached level 5", "award");
        }
        if (user.getLevel() >= 10) {
            award(user, "LEVEL_10", "Level 10 Master", "Reached level 10", "crown");
        }

        // Goal milestones
        long completedGoals = goalRepository.countByUserAndCompletedTrue(user);
        if (completedGoals >= 1) {
            award(user, "GOAL_FIRST", "Goal Getter", "Completed your first goal", "target");
        }

        // Skill milestones
        List<Skill> skills = skillRepository.findByUserOrderByCreatedAtDesc(user);
        boolean hasSkillProgress = skills.stream().anyMatch(s -> s.getCurrentXp() > 0 || s.getCurrentLevel() > 1);
        if (hasSkillProgress) {
            award(user, "SKILL_FIRST", "Skill Builder", "Logged your first skill progress", "book");
        }

        boolean hasSkillLevel5 = skills.stream().anyMatch(s -> s.getCurrentLevel() >= 5);
        if (hasSkillLevel5) {
            award(user, "SKILL_LEVEL_5", "Skill Master", "Any skill reached level 5", "graduation-cap");
        }
    }

    private void award(User user, String type, String title, String description, String iconName) {
        if (!achievementRepository.existsByUserAndType(user, type)) {
            Achievement achievement = Achievement.builder()
                    .user(user)
                    .type(type)
                    .title(title)
                    .description(description)
                    .iconName(iconName)
                    .build();
            achievementRepository.save(achievement);
        }
    }

    @Transactional(readOnly = true)
    public List<Achievement> getAchievements(User user) {
        return achievementRepository.findByUserOrderByEarnedAtDesc(user);
    }
}
