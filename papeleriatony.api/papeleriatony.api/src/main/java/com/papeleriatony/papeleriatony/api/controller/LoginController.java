package com.papeleriatony.papeleriatony.api.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.papeleriatony.papeleriatony.api.service.LoginService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/login")
public class LoginController {

    @Autowired
    private LoginService service;

    @PostMapping
    public Map<String,Object> login(
            @RequestBody Map<String,String> datos){

        return service.login(

                datos.get("correo"),
                datos.get("password")

        );

    }

}
