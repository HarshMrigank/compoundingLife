package com.compoundinglife.service;

import com.compoundinglife.dto.response.UserResponse;
import com.compoundinglife.entity.User;
import com.compoundinglife.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final AuthService authService;

    @Transactional(readOnly = true)
    public UserResponse getProfile(User currentUser) {
        User user = userRepository.findById(currentUser.getId())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        return authService.mapToUserResponse(user);
    }

    @Transactional
    public User awardXp(User user, int xpAmount) {
        user.setXp(user.getXp() + xpAmount);
        int newLevel = (user.getXp() / 500) + 1;
        user.setLevel(newLevel);
        return userRepository.save(user);
    }
}
