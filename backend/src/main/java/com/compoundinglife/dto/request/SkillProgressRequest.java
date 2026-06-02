package com.compoundinglife.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class SkillProgressRequest {

    @NotNull(message = "XP gained is required")
    @Min(value = 1, message = "XP gained must be at least 1")
    private Integer xpGained;

    @Size(max = 500)
    private String note;
}
