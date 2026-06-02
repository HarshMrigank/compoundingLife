package com.compoundinglife.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SkillResponse {
    private Long id;
    private String name;
    private String description;
    private String category;
    private int currentLevel;
    private int currentXp;
    private int xpToNextLevel;
    private String color;
    private LocalDateTime createdAt;
}
