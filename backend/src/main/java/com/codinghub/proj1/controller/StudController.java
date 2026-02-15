package com.codinghub.proj1.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.codinghub.proj1.entity.Stud;
import com.codinghub.proj1.service.StudServiceInterface;

@CrossOrigin
@RestController

public class StudController {
	@Autowired
	StudServiceInterface service;
	
	@PostMapping("/")
	public Stud save(@RequestBody Stud stud)
	{
		return service.save(stud);
	}
	
	@GetMapping("/")
	public List<Stud> findAll()
	{
		return service.findAll();
	}
	
	@GetMapping("/id/{id}")
	public Optional<Stud> findById(@PathVariable long id) {
	    return service.findById(id);
	}

	
	@DeleteMapping("/{id}")
	public void deleteById(@PathVariable long id)
	{
		service.deleteById(id);
	}
	
	@PutMapping("/{id}")
	public String updateById(@PathVariable long id, @RequestBody Stud stud)
	{
		return service.updateById(id,stud);
	}
	
	@GetMapping("/name/{name}")
	public Page<Stud> findByName(@PathVariable String name,Pageable pageable) {
	    return service.findByNameContainingIgnoreCase(name,pageable);
	}

	@GetMapping("/section/{section}")
	public Page<Stud> findBySection(@PathVariable String section,Pageable pageable) {
	    return service.findBySection(section,pageable);
	}

	@GetMapping("/marks/{marks}")
	public Page<Stud> findByMarks(@PathVariable double marks,Pageable pageable) {
	    return service.findByMarksGreaterThan(marks,pageable);
	}
	
	@GetMapping("/top-marks")
	public List<Stud> getTopMarkStudents() {
	    return service.getTopMarkStudents();
	}


	@GetMapping("/page")
	public Page<Stud> getStudentsPage(
	        @RequestParam int page,
	        @RequestParam int size,
	        @RequestParam(required = false) String keyword,
	        @RequestParam(required = false, defaultValue = "marks") String sortBy,
	        @RequestParam(required = false, defaultValue = "asc") String direction,
	        @RequestParam(required = false, defaultValue = "name") String searchType
	) {
	    return service.getStudentsPage(page, size, keyword, sortBy, direction, searchType);
	}



	
}
