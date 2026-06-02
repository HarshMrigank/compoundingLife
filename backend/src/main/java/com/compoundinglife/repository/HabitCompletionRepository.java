package com.compoundinglife.repository;

import com.compoundinglife.entity.Habit;
import com.compoundinglife.entity.HabitCompletion;
import com.compoundinglife.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface HabitCompletionRepository extends JpaRepository<HabitCompletion, Long> {

    Optional<HabitCompletion> findByHabitAndCompletedDate(Habit habit, LocalDate date);

    boolean existsByHabitAndCompletedDate(Habit habit, LocalDate date);

    List<HabitCompletion> findByHabitAndCompletedDateBetweenOrderByCompletedDateDesc(
            Habit habit, LocalDate start, LocalDate end);

    @Query("SELECT hc FROM HabitCompletion hc WHERE hc.habit.user = :user AND hc.completedDate = :date")
    List<HabitCompletion> findByUserAndCompletedDate(@Param("user") User user, @Param("date") LocalDate date);

    @Query("SELECT hc FROM HabitCompletion hc WHERE hc.habit.user = :user AND hc.completedDate BETWEEN :start AND :end")
    List<HabitCompletion> findByUserAndCompletedDateBetween(
            @Param("user") User user,
            @Param("start") LocalDate start,
            @Param("end") LocalDate end);

    @Query("SELECT COUNT(hc) FROM HabitCompletion hc WHERE hc.habit.user = :user AND hc.completedDate BETWEEN :start AND :end")
    long countByUserAndCompletedDateBetween(
            @Param("user") User user,
            @Param("start") LocalDate start,
            @Param("end") LocalDate end);

    @Query("SELECT hc.completedDate, COUNT(hc) FROM HabitCompletion hc WHERE hc.habit.user = :user AND hc.completedDate BETWEEN :start AND :end GROUP BY hc.completedDate")
    List<Object[]> countByUserGroupByDate(
            @Param("user") User user,
            @Param("start") LocalDate start,
            @Param("end") LocalDate end);
}
