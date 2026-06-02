package com.compoundinglife.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HabitCompletionResponse {
    private Long id;
    private Long habitId;
    private LocalDate completedDate;
    private LocalDateTime createdAt;
}
