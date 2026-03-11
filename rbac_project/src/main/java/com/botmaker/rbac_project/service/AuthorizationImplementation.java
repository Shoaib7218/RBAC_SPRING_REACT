package com.botmaker.rbac_project.service;


import com.botmaker.rbac_project.dto.AuthDto;
import com.botmaker.rbac_project.dto.LoginDto;
import com.botmaker.rbac_project.dto.RegisterDto;
import com.botmaker.rbac_project.entity.User;
import com.botmaker.rbac_project.repository.UserRepository;
import com.botmaker.rbac_project.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthorizationImplementation implements Authorization{

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;


    @Override
    public AuthDto register(RegisterDto rdto){
        User user = User.builder().name(rdto.getName()).email(rdto.getEmail()).password(passwordEncoder.encode(rdto.getPassword())).role(rdto.getRole()).build();
        userRepository.save(user);

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());

        return AuthDto.builder().token(token).email(user.getEmail()).role(user.getRole()).build();
    }


    @Override
    public AuthDto login(LoginDto ldto){
        User user = userRepository.findByEmail(ldto.getEmail()).orElseThrow(()-> new RuntimeException("Wrong email or not found"));

        if(!passwordEncoder.matches(ldto.getPassword(),user.getPassword())){
            throw new RuntimeException("Wrong password");
        }

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());

        return AuthDto.builder().token(token).email(user.getEmail()).role(user.getRole()).build();
    }


}
