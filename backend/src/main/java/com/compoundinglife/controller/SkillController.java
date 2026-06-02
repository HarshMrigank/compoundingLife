package com.compoundinglife.controller;

import com.compoundinglife.dto.request.SkillProgressRequest;
import com.compoundinglife.dto.request.SkillRequest;
import com.compoundinglife.dto.response.SkillProgressResponse;
import com.compoundinglife.dto.response.SkillResponse;
import com.compoundinglife.entity.User;
import com.compoundinglife.service.SkillService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
@RequiredArgsConstructor
public class SkillController {

    private final SkillService skillService;

    @GetMapping
    public ResponseEntity<List<SkillResponse>> getSkills(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(skillService.getSkills(user));
    }

    @PostMapping
    public ResponseEntity<SkillResponse> createSkill(@AuthenticationPrincipal User user,
                                                      @Valid @RequestBody SkillRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(skillService.createSkill(user, request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<SkillResponse> getSkill(@AuthenticationPrincipal User user,
                                                   @PathVariable Long id) {
        return ResponseEntity.ok(skillService.getSkill(user, id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SkillResponse> updateSkill(@AuthenticationPrincipal User user,
                                                      @PathVariable Long id,
                                                      @Valid @RequestBody SkillRequest request) {
        return ResponseEntity.ok(skillService.updateSkill(user, id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSkill(@AuthenticationPrincipal User user,
                                            @PathVariable Long id) {
        skillService.deleteSkill(user, id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/progress")
    public ResponseEntity<SkillProgressResponse> logProgress(@AuthenticationPrincipal User user,
                                                              @PathVariable Long id,
                                                              @Valid @RequestBody SkillProgressRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(skillService.logProgress(user, id, request));
    }
}
