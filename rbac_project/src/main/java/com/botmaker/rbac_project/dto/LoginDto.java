package com.botmaker.rbac_project.dto;

import lombok.AllArgsConstructor;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoginDto {



    private String email;
    private String password;

}
