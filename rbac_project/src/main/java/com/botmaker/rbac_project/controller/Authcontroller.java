package com.botmaker.rbac_project.controller;


import com.botmaker.rbac_project.dto.AuthDto;
import com.botmaker.rbac_project.dto.LoginDto;
import com.botmaker.rbac_project.dto.RegisterDto;
import com.botmaker.rbac_project.service.Authorization;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class Authcontroller {
    private final Authorization authservice;

    @PostMapping("/register")
    public AuthDto register(@RequestBody RegisterDto rdto) {
        return authservice.register(rdto);
    }

    @PostMapping("/login")
    public AuthDto login(@RequestBody LoginDto ldto) {
        return authservice.login(ldto);
    }
}
