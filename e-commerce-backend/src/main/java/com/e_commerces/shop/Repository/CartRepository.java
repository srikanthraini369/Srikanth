package com.e_commerces.shop.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.e_commerces.shop.Entity.Cart;

public interface CartRepository extends JpaRepository<Cart, Long>{
	
	long deleteByUser_UserId(long userId);
}
