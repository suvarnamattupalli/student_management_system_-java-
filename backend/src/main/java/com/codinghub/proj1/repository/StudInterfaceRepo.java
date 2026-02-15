package com.codinghub.proj1.repository;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.codinghub.proj1.entity.Stud;

public interface StudInterfaceRepo extends JpaRepository<Stud, Long> {

	// Pagination + search by name
    Page<Stud> findByNameContainingIgnoreCase(String name, Pageable pageable);

    // Pagination + search by section
    Page<Stud> findBySection(String section, Pageable pageable);

    // Pagination + search by marks greater than
    Page<Stud> findByMarksGreaterThan(double marks, Pageable pageable);
    
    boolean existsByEmail(String email);

    @Query("SELECT MAX(s.marks) FROM Stud s")
    Double findMaxMarks();

    List<Stud> findByMarks(double marks);

    // Generic search across name or section (keyword as text)
    @Query("""
        SELECT s FROM Stud s 
        WHERE (:keyword IS NULL OR :keyword = '' 
        OR LOWER(s.name) LIKE LOWER(CONCAT('%', :keyword, '%'))
        OR LOWER(s.section) LIKE LOWER(CONCAT('%', :keyword, '%')))
        """)
    Page<Stud> searchByNameOrSection(Pageable pageable, @Param("keyword") String keyword);
}
