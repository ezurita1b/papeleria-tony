package com.papeleriatony.papeleriatony.api.service;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.papeleriatony.papeleriatony.api.repository.LoginRepository;

@Service
public class LoginService {

    @Autowired
    private LoginRepository repository;

    public Map<String,Object> login(
            String correo,
            String password){

        return repository.login(
                correo,
                password
        );

    }

}