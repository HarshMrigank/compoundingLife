package com.compoundinglife.dto.response;

import com.compoundinglife.entity.Habit;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HabitResponse {
    private Long id;
    private String name;
    private String description;
    private Habit.Frequency frequency;
    private String color;
    private String icon;
    private boolean archived;
    private int currentStreak;
    private int longestStreak;
    private boolean completedToday;
    private LocalDateTime createdAt;
}
