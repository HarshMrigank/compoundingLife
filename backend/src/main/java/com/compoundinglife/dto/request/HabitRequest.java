package com.compoundinglife.dto.request;

import com.compoundinglife.entity.Habit;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class HabitRequest {

    @NotBlank(message = "Habit name is required")
    @Size(max = 100, message = "Name must be at most 100 characters")
    private String name;

    @Size(max = 500, message = "Description must be at most 500 characters")
    private String description;

    @NotNull(message = "Frequency is required")
    private Habit.Frequency frequency;

    @Size(max = 20)
    private String color;

    @Size(max = 50)
    private String icon;
}
