package com.botmaker.rbac_project.dto;


import com.botmaker.rbac_project.entity.Role;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthDto {
    private String token;
    private Role role;
    private String email;

}
