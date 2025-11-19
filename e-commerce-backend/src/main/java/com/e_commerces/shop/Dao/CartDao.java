package com.e_commerces.shop.Dao;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.e_commerces.shop.Entity.Cart;
import com.e_commerces.shop.Repository.CartRepository;

@Repository
public class CartDao {

	@Autowired
	private CartRepository repository;
	
	public Cart saveCart (Cart cart) {
		return repository.save(cart);
	}

	//fetch
	public Cart fethcById(long cartId) {
		Optional<Cart> db = repository.findById(cartId);
		if(db.isPresent()) {
			return db.get();
		}
		else {
			return null;}
			}
	//fetchAll
	public List<Cart> fetchAll(){
		return repository.findAll();
	}
	//delete
	public Cart deleteById(long cartId) {
		Optional<Cart>  db = repository.findById(cartId);
		if(db.isPresent()) {
			repository.deleteById(cartId);
			return db.get();
		}else
			return null;
	}
	//update 
	public Cart updateCart(Cart cart) {
		Optional<Cart> db= repository.findById(cart.getCartId());
		if (db.isPresent()) {
			return db.get();
		}
		return cart;
	}
}
