package com.example.backend.model;

import jakarta.persistence.*;

import lombok.*;

import java.time.LocalDate;

import org.antlr.v4.runtime.misc.NotNull;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private LocalDate dob;
    private String email;
    private String phone;
    private String password;
    private String gender;
    private String role;
    private String dept;
    private int exp;
    private String address;

}
