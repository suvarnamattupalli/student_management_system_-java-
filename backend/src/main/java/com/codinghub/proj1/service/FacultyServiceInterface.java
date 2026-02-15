package com.codinghub.proj1.service;


import com.codinghub.proj1.entity.Faculty;

public interface FacultyServiceInterface {

	Faculty save(Faculty faculty);
	
	String signup(Faculty faculty);
	
	String login(String email,String password);
	
	
	
}
