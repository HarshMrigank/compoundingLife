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
public class SkillProgressResponse {
    private Long id;
    private Long skillId;
    private int xpGained;
    private String note;
    private LocalDateTime loggedAt;
    private SkillResponse updatedSkill;
}
