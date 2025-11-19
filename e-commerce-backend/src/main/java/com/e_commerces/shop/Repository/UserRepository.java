package com.e_commerces.shop.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.e_commerces.shop.Entity.User;

public interface UserRepository extends JpaRepository<User, Long>{
	
	@Query("select a from User a where a.email=?1")
	Optional<User> findByEmail(String email);


}
