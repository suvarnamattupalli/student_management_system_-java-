package com.codinghub.proj1.service;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.codinghub.proj1.entity.Stud;

public interface StudServiceInterface {

	Stud save(Stud stud);

	List<Stud> findAll();
	
	Optional<Stud> findById(long id);

	void deleteById(long id);

	String updateById(long id, Stud stud);

	Page<Stud> findByNameContainingIgnoreCase(String name,Pageable pageable);

	Page<Stud> findBySection(String section,Pageable pageable);

	Page<Stud> findByMarksGreaterThan(double marks,Pageable pageable);

	List<Stud> getTopMarkStudents();

	Page<Stud> getStudentsPage(int page, int size, String keyword, String sortBy, String direction, String searchType);
	

	



}
