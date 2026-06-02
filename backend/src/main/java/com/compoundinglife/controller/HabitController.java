package com.compoundinglife.controller;

import com.compoundinglife.dto.request.HabitRequest;
import com.compoundinglife.dto.response.HabitResponse;
import com.compoundinglife.entity.User;
import com.compoundinglife.service.HabitService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/habits")
@RequiredArgsConstructor
public class HabitController {

    private final HabitService habitService;

    @GetMapping
    public ResponseEntity<List<HabitResponse>> getHabits(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(habitService.getHabits(user));
    }

    @PostMapping
    public ResponseEntity<HabitResponse> createHabit(@AuthenticationPrincipal User user,
                                                      @Valid @RequestBody HabitRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(habitService.createHabit(user, request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<HabitResponse> getHabit(@AuthenticationPrincipal User user,
                                                   @PathVariable Long id) {
        return ResponseEntity.ok(habitService.getHabit(user, id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<HabitResponse> updateHabit(@AuthenticationPrincipal User user,
                                                      @PathVariable Long id,
                                                      @Valid @RequestBody HabitRequest request) {
        return ResponseEntity.ok(habitService.updateHabit(user, id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteHabit(@AuthenticationPrincipal User user,
                                            @PathVariable Long id) {
        habitService.deleteHabit(user, id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/complete")
    public ResponseEntity<HabitResponse> completeHabit(@AuthenticationPrincipal User user,
                                                        @PathVariable Long id) {
        return ResponseEntity.ok(habitService.completeHabit(user, id));
    }

    @DeleteMapping("/{id}/complete")
    public ResponseEntity<HabitResponse> uncompleteHabit(@AuthenticationPrincipal User user,
                                                          @PathVariable Long id) {
        return ResponseEntity.ok(habitService.uncompleteHabit(user, id));
    }

    @GetMapping("/{id}/history")
    public ResponseEntity<List<Boolean>> getHabitHistory(@AuthenticationPrincipal User user,
                                                          @PathVariable Long id) {
        return ResponseEntity.ok(habitService.getHabitHistory(user, id));
    }
}
