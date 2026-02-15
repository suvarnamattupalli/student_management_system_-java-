package com.codinghub.proj1.service;


import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.codinghub.proj1.entity.Faculty;
import com.codinghub.proj1.repository.FacultyInterfaceRepo;

@Service
public class FacultyServiceImpl implements FacultyServiceInterface{
	@Autowired
	FacultyInterfaceRepo frepo;

	@Override
	public Faculty save(Faculty faculty) {
		
		return frepo.save(faculty);
	}

	@Override
	public String signup(Faculty faculty) {
		
		Optional<Faculty> s = frepo.findByEmail(faculty.getEmail());
		if(s.isPresent())
		{
			return "Email already Exists";
		}
		else
		{
			frepo.save(faculty);
			return "Faculty Registered Successfully";	
		}
		
	}

	@Override
	public String login(String email, String password) {
		Optional<Faculty> s = frepo.findByEmail(email);
		
		if(s.isEmpty())
		{
			return "Faculty Not Found!!!";
		}
		if(!s.get().getPassword().equals(password))
		{
			return "Invalid Password:(";
		}
		
		return "Login Successful";
	}

	
	
	

}
