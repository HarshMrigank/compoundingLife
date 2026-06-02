package com.compoundinglife.repository;

import com.compoundinglife.entity.Skill;
import com.compoundinglife.entity.SkillProgress;
import com.compoundinglife.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface SkillProgressRepository extends JpaRepository<SkillProgress, Long> {

    List<SkillProgress> findBySkillOrderByLoggedAtDesc(Skill skill);

    @Query("SELECT SUM(sp.xpGained) FROM SkillProgress sp WHERE sp.skill.user = :user AND sp.loggedAt BETWEEN :start AND :end")
    Long sumXpGainedByUserBetween(
            @Param("user") User user,
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end);

    @Query("SELECT sp FROM SkillProgress sp WHERE sp.skill.user = :user AND sp.loggedAt BETWEEN :start AND :end")
    List<SkillProgress> findByUserAndLoggedAtBetween(
            @Param("user") User user,
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end);

    boolean existsBySkill(Skill skill);
}
