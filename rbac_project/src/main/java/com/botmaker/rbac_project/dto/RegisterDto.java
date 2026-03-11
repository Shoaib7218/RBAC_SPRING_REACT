package com.botmaker.rbac_project.dto;


import com.botmaker.rbac_project.entity.Role;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegisterDto {
    private String name;
    private String email;
    private String password;
    private Role role;
}
