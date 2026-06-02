package com.compoundinglife.repository;

import com.compoundinglife.entity.Skill;
import com.compoundinglife.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SkillRepository extends JpaRepository<Skill, Long> {

    List<Skill> findByUserOrderByCreatedAtDesc(User user);

    Optional<Skill> findByIdAndUser(Long id, User user);

    long countByUser(User user);
}
