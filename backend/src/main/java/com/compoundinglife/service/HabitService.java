package com.compoundinglife.service;

import com.compoundinglife.dto.request.HabitRequest;
import com.compoundinglife.dto.response.HabitCompletionResponse;
import com.compoundinglife.dto.response.HabitResponse;
import com.compoundinglife.entity.Habit;
import com.compoundinglife.entity.HabitCompletion;
import com.compoundinglife.entity.User;
import com.compoundinglife.exception.ResourceNotFoundException;
import com.compoundinglife.exception.UnauthorizedException;
import com.compoundinglife.repository.HabitCompletionRepository;
import com.compoundinglife.repository.HabitRepository;
import com.compoundinglife.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class HabitService {

    private final HabitRepository habitRepository;
    private final HabitCompletionRepository completionRepository;
    private final UserRepository userRepository;
    private final UserService userService;
    private final AchievementService achievementService;

    @Transactional
    public HabitResponse createHabit(User user, HabitRequest request) {
        Habit habit = Habit.builder()
                .user(user)
                .name(request.getName())
                .description(request.getDescription())
                .frequency(request.getFrequency())
                .color(request.getColor())
                .icon(request.getIcon())
                .archived(false)
                .currentStreak(0)
                .longestStreak(0)
                .build();
        habit = habitRepository.save(habit);
        return mapToResponse(habit, false);
    }

    @Transactional
    public HabitResponse updateHabit(User user, Long habitId, HabitRequest request) {
        Habit habit = findHabitForUser(habitId, user);
        habit.setName(request.getName());
        habit.setDescription(request.getDescription());
        habit.setFrequency(request.getFrequency());
        habit.setColor(request.getColor());
        habit.setIcon(request.getIcon());
        habit = habitRepository.save(habit);
        boolean completedToday = completionRepository.existsByHabitAndCompletedDate(habit, LocalDate.now());
        return mapToResponse(habit, completedToday);
    }

    @Transactional
    public void deleteHabit(User user, Long habitId) {
        Habit habit = findHabitForUser(habitId, user);
        habitRepository.delete(habit);
    }

    @Transactional(readOnly = true)
    public List<HabitResponse> getHabits(User user) {
        List<Habit> habits = habitRepository.findByUserAndArchivedFalseOrderByCreatedAtDesc(user);
        LocalDate today = LocalDate.now();
        return habits.stream()
                .map(h -> mapToResponse(h, completionRepository.existsByHabitAndCompletedDate(h, today)))
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public HabitResponse getHabit(User user, Long habitId) {
        Habit habit = findHabitForUser(habitId, user);
        boolean completedToday = completionRepository.existsByHabitAndCompletedDate(habit, LocalDate.now());
        return mapToResponse(habit, completedToday);
    }

    @Transactional
    public HabitResponse completeHabit(User user, Long habitId) {
        Habit habit = findHabitForUser(habitId, user);
        LocalDate today = LocalDate.now();

        if (completionRepository.existsByHabitAndCompletedDate(habit, today)) {
            throw new IllegalStateException("Habit already completed today");
        }

        // Create completion record
        HabitCompletion completion = HabitCompletion.builder()
                .habit(habit)
                .completedDate(today)
                .build();
        completionRepository.save(completion);

        // Update streak
        LocalDate yesterday = today.minusDays(1);
        boolean completedYesterday = completionRepository.existsByHabitAndCompletedDate(habit, yesterday);

        if (completedYesterday) {
            habit.setCurrentStreak(habit.getCurrentStreak() + 1);
        } else {
            habit.setCurrentStreak(1);
        }

        if (habit.getCurrentStreak() > habit.getLongestStreak()) {
            habit.setLongestStreak(habit.getCurrentStreak());
        }

        habit = habitRepository.save(habit);

        // Update user stats
        User freshUser = userRepository.findById(user.getId()).orElseThrow();
        freshUser.setTotalHabitsCompleted(freshUser.getTotalHabitsCompleted() + 1);

        // Update user's longest streak
        if (habit.getCurrentStreak() > freshUser.getLongestStreak()) {
            freshUser.setLongestStreak(habit.getCurrentStreak());
        }

        freshUser = userService.awardXp(freshUser, 10);

        // Check achievements
        achievementService.checkAndAwardAchievements(freshUser);

        return mapToResponse(habit, true);
    }

    @Transactional
    public HabitResponse uncompleteHabit(User user, Long habitId) {
        Habit habit = findHabitForUser(habitId, user);
        LocalDate today = LocalDate.now();

        Optional<HabitCompletion> completion = completionRepository.findByHabitAndCompletedDate(habit, today);
        if (completion.isEmpty()) {
            throw new IllegalStateException("Habit has not been completed today");
        }

        completionRepository.delete(completion.get());

        // Recalculate streak
        habit.setCurrentStreak(recalculateStreak(habit));
        habit = habitRepository.save(habit);

        return mapToResponse(habit, false);
    }

    @Transactional(readOnly = true)
    public List<Boolean> getHabitHistory(User user, Long habitId) {
        Habit habit = findHabitForUser(habitId, user);
        LocalDate today = LocalDate.now();
        LocalDate thirtyDaysAgo = today.minusDays(29);

        List<HabitCompletion> completions = completionRepository
                .findByHabitAndCompletedDateBetweenOrderByCompletedDateDesc(habit, thirtyDaysAgo, today);

        List<LocalDate> completedDates = completions.stream()
                .map(HabitCompletion::getCompletedDate)
                .collect(Collectors.toList());

        List<Boolean> history = new ArrayList<>();
        for (int i = 0; i < 30; i++) {
            LocalDate date = today.minusDays(i);
            history.add(completedDates.contains(date));
        }
        return history;
    }

    private int recalculateStreak(Habit habit) {
        LocalDate date = LocalDate.now().minusDays(1);
        int streak = 0;
        while (completionRepository.existsByHabitAndCompletedDate(habit, date)) {
            streak++;
            date = date.minusDays(1);
        }
        return streak;
    }

    private Habit findHabitForUser(Long habitId, User user) {
        Habit habit = habitRepository.findById(habitId)
                .orElseThrow(() -> new ResourceNotFoundException("Habit", habitId));
        if (!habit.getUser().getId().equals(user.getId())) {
            throw new UnauthorizedException("You do not have access to this habit");
        }
        return habit;
    }

    public HabitResponse mapToResponse(Habit habit, boolean completedToday) {
        return HabitResponse.builder()
                .id(habit.getId())
                .name(habit.getName())
                .description(habit.getDescription())
                .frequency(habit.getFrequency())
                .color(habit.getColor())
                .icon(habit.getIcon())
                .archived(habit.isArchived())
                .currentStreak(habit.getCurrentStreak())
                .longestStreak(habit.getLongestStreak())
                .completedToday(completedToday)
                .createdAt(habit.getCreatedAt())
                .build();
    }
}
