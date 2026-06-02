package com.compoundinglife.repository;

import com.compoundinglife.entity.Habit;
import com.compoundinglife.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface HabitRepository extends JpaRepository<Habit, Long> {

    List<Habit> findByUserAndArchivedFalseOrderByCreatedAtDesc(User user);

    List<Habit> findByUserOrderByCreatedAtDesc(User user);

    Optional<Habit> findByIdAndUser(Long id, User user);

    long countByUserAndArchivedFalse(User user);
}
