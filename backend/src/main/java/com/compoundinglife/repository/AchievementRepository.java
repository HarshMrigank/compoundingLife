package com.compoundinglife.repository;

import com.compoundinglife.entity.Achievement;
import com.compoundinglife.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AchievementRepository extends JpaRepository<Achievement, Long> {

    List<Achievement> findByUserOrderByEarnedAtDesc(User user);

    List<Achievement> findTop5ByUserOrderByEarnedAtDesc(User user);

    boolean existsByUserAndType(User user, String type);
}
