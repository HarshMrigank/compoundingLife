package com.compoundinglife.controller;

import com.compoundinglife.dto.request.GoalRequest;
import com.compoundinglife.dto.response.GoalResponse;
import com.compoundinglife.entity.User;
import com.compoundinglife.service.GoalService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/goals")
@RequiredArgsConstructor
public class GoalController {

    private final GoalService goalService;

    @GetMapping
    public ResponseEntity<List<GoalResponse>> getGoals(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(goalService.getGoals(user));
    }

    @PostMapping
    public ResponseEntity<GoalResponse> createGoal(@AuthenticationPrincipal User user,
                                                    @Valid @RequestBody GoalRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(goalService.createGoal(user, request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<GoalResponse> getGoal(@AuthenticationPrincipal User user,
                                                 @PathVariable Long id) {
        return ResponseEntity.ok(goalService.getGoal(user, id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<GoalResponse> updateGoal(@AuthenticationPrincipal User user,
                                                    @PathVariable Long id,
                                                    @Valid @RequestBody GoalRequest request) {
        return ResponseEntity.ok(goalService.updateGoal(user, id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGoal(@AuthenticationPrincipal User user,
                                           @PathVariable Long id) {
        goalService.deleteGoal(user, id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/progress")
    public ResponseEntity<GoalResponse> updateProgress(@AuthenticationPrincipal User user,
                                                        @PathVariable Long id,
                                                        @RequestBody Map<String, Integer> body) {
        Integer progress = body.get("progress");
        if (progress == null) {
            throw new IllegalArgumentException("'progress' field is required");
        }
        return ResponseEntity.ok(goalService.updateProgress(user, id, progress));
    }
}
