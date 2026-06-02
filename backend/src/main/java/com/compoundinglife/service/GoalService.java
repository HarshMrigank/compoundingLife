package com.compoundinglife.service;

import com.compoundinglife.dto.request.GoalRequest;
import com.compoundinglife.dto.response.GoalResponse;
import com.compoundinglife.entity.Goal;
import com.compoundinglife.entity.User;
import com.compoundinglife.exception.ResourceNotFoundException;
import com.compoundinglife.exception.UnauthorizedException;
import com.compoundinglife.repository.GoalRepository;
import com.compoundinglife.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class GoalService {

    private final GoalRepository goalRepository;
    private final UserRepository userRepository;
    private final UserService userService;
    private final AchievementService achievementService;

    @Transactional
    public GoalResponse createGoal(User user, GoalRequest request) {
        Goal goal = Goal.builder()
                .user(user)
                .title(request.getTitle())
                .description(request.getDescription())
                .targetDate(request.getTargetDate())
                .progress(request.getProgress())
                .completed(false)
                .build();
        goal = goalRepository.save(goal);
        return mapToResponse(goal);
    }

    @Transactional
    public GoalResponse updateGoal(User user, Long goalId, GoalRequest request) {
        Goal goal = findGoalForUser(goalId, user);
        goal.setTitle(request.getTitle());
        goal.setDescription(request.getDescription());
        goal.setTargetDate(request.getTargetDate());
        goal = goalRepository.save(goal);
        return mapToResponse(goal);
    }

    @Transactional
    public void deleteGoal(User user, Long goalId) {
        Goal goal = findGoalForUser(goalId, user);
        goalRepository.delete(goal);
    }

    @Transactional(readOnly = true)
    public List<GoalResponse> getGoals(User user) {
        return goalRepository.findByUserOrderByCreatedAtDesc(user).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public GoalResponse getGoal(User user, Long goalId) {
        return mapToResponse(findGoalForUser(goalId, user));
    }

    @Transactional
    public GoalResponse updateProgress(User user, Long goalId, int progress) {
        if (progress < 0 || progress > 100) {
            throw new IllegalArgumentException("Progress must be between 0 and 100");
        }
        Goal goal = findGoalForUser(goalId, user);
        goal.setProgress(progress);

        if (progress == 100 && !goal.isCompleted()) {
            goal.setCompleted(true);
            goal.setCompletedAt(LocalDateTime.now());

            // Award 200 XP for completing a goal
            User freshUser = userRepository.findById(user.getId()).orElseThrow();
            freshUser = userService.awardXp(freshUser, 200);
            achievementService.checkAndAwardAchievements(freshUser);
        } else if (progress < 100 && goal.isCompleted()) {
            goal.setCompleted(false);
            goal.setCompletedAt(null);
        }

        goal = goalRepository.save(goal);
        return mapToResponse(goal);
    }

    private Goal findGoalForUser(Long goalId, User user) {
        Goal goal = goalRepository.findById(goalId)
                .orElseThrow(() -> new ResourceNotFoundException("Goal", goalId));
        if (!goal.getUser().getId().equals(user.getId())) {
            throw new UnauthorizedException("You do not have access to this goal");
        }
        return goal;
    }

    public GoalResponse mapToResponse(Goal goal) {
        return GoalResponse.builder()
                .id(goal.getId())
                .title(goal.getTitle())
                .description(goal.getDescription())
                .targetDate(goal.getTargetDate())
                .progress(goal.getProgress())
                .completed(goal.isCompleted())
                .completedAt(goal.getCompletedAt())
                .createdAt(goal.getCreatedAt())
                .build();
    }
}
