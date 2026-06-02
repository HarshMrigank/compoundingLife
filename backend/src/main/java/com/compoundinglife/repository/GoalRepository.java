package com.compoundinglife.repository;

import com.compoundinglife.entity.Goal;
import com.compoundinglife.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface GoalRepository extends JpaRepository<Goal, Long> {

    List<Goal> findByUserOrderByCreatedAtDesc(User user);

    Optional<Goal> findByIdAndUser(Long id, User user);

    long countByUserAndCompletedTrue(User user);

    List<Goal> findByUserAndCompletedTrueAndCompletedAtBetween(
            User user, LocalDateTime start, LocalDateTime end);
}
