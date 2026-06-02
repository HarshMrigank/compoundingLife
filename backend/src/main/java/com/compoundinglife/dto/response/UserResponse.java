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
public class UserResponse {
    private Long id;
    private String username;
    private String email;
    private int xp;
    private int level;
    private int totalHabitsCompleted;
    private int longestStreak;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
