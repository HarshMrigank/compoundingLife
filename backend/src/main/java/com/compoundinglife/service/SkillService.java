package com.compoundinglife.service;

import com.compoundinglife.dto.request.SkillProgressRequest;
import com.compoundinglife.dto.request.SkillRequest;
import com.compoundinglife.dto.response.SkillProgressResponse;
import com.compoundinglife.dto.response.SkillResponse;
import com.compoundinglife.entity.Skill;
import com.compoundinglife.entity.SkillProgress;
import com.compoundinglife.entity.User;
import com.compoundinglife.exception.ResourceNotFoundException;
import com.compoundinglife.exception.UnauthorizedException;
import com.compoundinglife.repository.SkillProgressRepository;
import com.compoundinglife.repository.SkillRepository;
import com.compoundinglife.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SkillService {

    private final SkillRepository skillRepository;
    private final SkillProgressRepository progressRepository;
    private final UserRepository userRepository;
    private final UserService userService;
    private final AchievementService achievementService;

    @Transactional
    public SkillResponse createSkill(User user, SkillRequest request) {
        Skill skill = Skill.builder()
                .user(user)
                .name(request.getName())
                .description(request.getDescription())
                .category(request.getCategory())
                .color(request.getColor())
                .currentLevel(1)
                .currentXp(0)
                .xpToNextLevel(100)
                .build();
        skill = skillRepository.save(skill);
        return mapToResponse(skill);
    }

    @Transactional
    public SkillResponse updateSkill(User user, Long skillId, SkillRequest request) {
        Skill skill = findSkillForUser(skillId, user);
        skill.setName(request.getName());
        skill.setDescription(request.getDescription());
        skill.setCategory(request.getCategory());
        skill.setColor(request.getColor());
        skill = skillRepository.save(skill);
        return mapToResponse(skill);
    }

    @Transactional
    public void deleteSkill(User user, Long skillId) {
        Skill skill = findSkillForUser(skillId, user);
        skillRepository.delete(skill);
    }

    @Transactional(readOnly = true)
    public List<SkillResponse> getSkills(User user) {
        return skillRepository.findByUserOrderByCreatedAtDesc(user).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public SkillResponse getSkill(User user, Long skillId) {
        return mapToResponse(findSkillForUser(skillId, user));
    }

    @Transactional
    public SkillProgressResponse logProgress(User user, Long skillId, SkillProgressRequest request) {
        Skill skill = findSkillForUser(skillId, user);

        SkillProgress progress = SkillProgress.builder()
                .skill(skill)
                .xpGained(request.getXpGained())
                .note(request.getNote())
                .build();
        progress = progressRepository.save(progress);

        // Add XP to skill and handle level ups
        skill.setCurrentXp(skill.getCurrentXp() + request.getXpGained());
        int threshold = 100 * skill.getCurrentLevel();

        while (skill.getCurrentXp() >= threshold) {
            skill.setCurrentXp(skill.getCurrentXp() - threshold);
            skill.setCurrentLevel(skill.getCurrentLevel() + 1);
            threshold = 100 * skill.getCurrentLevel();
        }
        skill.setXpToNextLevel(threshold - skill.getCurrentXp());
        skill = skillRepository.save(skill);

        // Award user XP: 5 * xpGained
        User freshUser = userRepository.findById(user.getId()).orElseThrow();
        freshUser = userService.awardXp(freshUser, 5 * request.getXpGained());

        // Check achievements
        achievementService.checkAndAwardAchievements(freshUser);

        return SkillProgressResponse.builder()
                .id(progress.getId())
                .skillId(skill.getId())
                .xpGained(progress.getXpGained())
                .note(progress.getNote())
                .loggedAt(progress.getLoggedAt())
                .updatedSkill(mapToResponse(skill))
                .build();
    }

    private Skill findSkillForUser(Long skillId, User user) {
        Skill skill = skillRepository.findById(skillId)
                .orElseThrow(() -> new ResourceNotFoundException("Skill", skillId));
        if (!skill.getUser().getId().equals(user.getId())) {
            throw new UnauthorizedException("You do not have access to this skill");
        }
        return skill;
    }

    public SkillResponse mapToResponse(Skill skill) {
        return SkillResponse.builder()
                .id(skill.getId())
                .name(skill.getName())
                .description(skill.getDescription())
                .category(skill.getCategory())
                .currentLevel(skill.getCurrentLevel())
                .currentXp(skill.getCurrentXp())
                .xpToNextLevel(skill.getXpToNextLevel())
                .color(skill.getColor())
                .createdAt(skill.getCreatedAt())
                .build();
    }
}
