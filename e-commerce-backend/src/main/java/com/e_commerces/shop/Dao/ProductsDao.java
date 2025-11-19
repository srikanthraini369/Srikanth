package com.e_commerces.shop.Dao;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.e_commerces.shop.Entity.Products;
import com.e_commerces.shop.Repository.ProductsRepository;

@Repository
public class ProductsDao {

	@Autowired
	private ProductsRepository repository;
	
	public Products saveProducts(Products products) {
		return repository.save(products);
	}
	
	//fetch
	public Products fethcById(long productsId) {
		Optional<Products> db = repository.findById(productsId);
		if(db.isPresent()) {
			return db.get();
		}
		else {
		return null;}
	}
	//fetchAll
	public List<Products> fetchAll(){
		return repository.findAll();
	}
	//delete
	public Products deleteById(long productsId) {
		Optional<Products>  db = repository.findById(productsId);
		if(db.isPresent()) {
			repository.deleteById(productsId);
			return db.get();
		}else
		return null;
	}
	//update 
	public Products updateProducts(long productsId, Products products) {
		Optional<Products> db= repository.findById(productsId);
		if (db.isPresent()) {
			return db.get();
		}
		return products; 
	}
}
