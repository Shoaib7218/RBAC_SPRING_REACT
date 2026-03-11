package com.botmaker.rbac_project.service;

import com.botmaker.rbac_project.dto.AuthDto;
import com.botmaker.rbac_project.dto.LoginDto;
import com.botmaker.rbac_project.dto.RegisterDto;

public interface Authorization {
    AuthDto register(RegisterDto dto);
    AuthDto login(LoginDto dto);
}
