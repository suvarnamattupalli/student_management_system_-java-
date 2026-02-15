package com.codinghub.proj1.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.codinghub.proj1.entity.Faculty;
import com.codinghub.proj1.service.FacultyServiceInterface;
@CrossOrigin
@RestController
@RequestMapping("/auth")
public class FacultyController {
	@Autowired
	FacultyServiceInterface fservice;
	
	@PostMapping("/signup")
	public String signup(@RequestBody Faculty faculty)
	{
		return fservice.signup(faculty);
	}
	
	@PostMapping("/login")
	public String login(@RequestBody Faculty faculty)
	{
		return fservice.login(faculty.getEmail(),faculty.getPassword());
	}
	
}
