package com.codinghub.proj1.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.codinghub.proj1.entity.Stud;
import com.codinghub.proj1.repository.StudInterfaceRepo;

@Service
public class StudServiceImpl implements StudServiceInterface{
	
	@Autowired
	StudInterfaceRepo repo;

	@Override
	public Stud save(Stud stud) {
		
		if(repo.existsByEmail(stud.getEmail()))
		{
			 return null;
		}
		
		return repo.save(stud);
	}

	@Override
	public List<Stud> findAll() {
		
		return repo.findAll();
	}
	
	@Override
	public Optional<Stud> findById(long id) {
		
		return repo.findById(id);
	}

	@Override
	public void deleteById(long id) {
	    repo.deleteById(id);
	}

	@Override
	public String updateById(long id, Stud stud) {

	    Optional<Stud> opt = repo.findById(id);

	    if (opt.isPresent()) {
	        Stud oldUser = opt.get();

	        oldUser.setName(stud.getName());
	        oldUser.setEmail(stud.getEmail());
	        oldUser.setSection(stud.getSection());
	        oldUser.setMarks(stud.getMarks());

	        repo.save(oldUser);

	        return id + " Updated successfully";
	    } else {
	        return "Student with id " + id + " not found";
	    }
	}

	@Override
	public Page<Stud> findByNameContainingIgnoreCase(String name,Pageable pageable) {
		
		return repo.findByNameContainingIgnoreCase(name,pageable);
	}

	@Override
	public Page<Stud> findBySection(String section,Pageable pageable) {
		
		return repo.findBySection(section,pageable);
	}

	@Override
	public Page<Stud> findByMarksGreaterThan(double marks,Pageable pageable) {
		
		return repo.findByMarksGreaterThan(marks,pageable);
	}
	
	@Override
	public List<Stud> getTopMarkStudents() {
	    Double maxMarks = repo.findMaxMarks();
	    if (maxMarks == null) {
	        return List.of();
	    }
	    return repo.findByMarks(maxMarks);
	}


	@Override
	public Page<Stud> getStudentsPage(int page, int size, String keyword, String sortBy, String direction, String searchType) {
	    Sort sort = direction.equalsIgnoreCase("asc")
	            ? Sort.by(sortBy).ascending()
	            : Sort.by(sortBy).descending();
	    Pageable pageable = PageRequest.of(page, size, sort);

	    if (keyword == null || keyword.isEmpty()) {
	        return repo.findAll(pageable);
	    }

	    switch (searchType.toLowerCase()) {
	        case "section":
	            return repo.findBySection(keyword, pageable);
	        case "marks":
	            double m = 0;
	            try { m = Double.parseDouble(keyword); } catch (Exception e) {}
	            return repo.findByMarksGreaterThan(m, pageable);
	        default: // name
	            return repo.findByNameContainingIgnoreCase(keyword, pageable);
	    }
	}

}
