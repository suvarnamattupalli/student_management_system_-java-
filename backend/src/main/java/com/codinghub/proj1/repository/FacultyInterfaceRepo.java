package com.codinghub.proj1.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.codinghub.proj1.entity.Faculty;

public interface FacultyInterfaceRepo extends JpaRepository<Faculty,Long>{
	Optional<Faculty> findByEmail(String email);

}
