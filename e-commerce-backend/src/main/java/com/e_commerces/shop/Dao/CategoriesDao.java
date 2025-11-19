package com.e_commerces.shop.Dao;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.e_commerces.shop.Entity.Categories;
import com.e_commerces.shop.Repository.CategoriesRepository;

@Repository
public class CategoriesDao {
	
	@Autowired
	private CategoriesRepository repository;
	
	public Categories saveCategories(Categories categories) {
		return repository.save(categories);
	}
	//fetch
	public Categories fethcById(long id) {
		Optional<Categories> db = repository.findById(id);
		if(db.isPresent()) {
			return db.get();
		}
		else {
			return null;}
			}
	//fetchAll
	public List<Categories> fetchAll(){
		return repository.findAll();
	}
	//delete
	public Categories deleteById(long categoriesId) {
		Optional<Categories>  db = repository.findById(categoriesId);
		if(db.isPresent()) {
			repository.deleteById(categoriesId);
			return db.get();
		}else
			return null;
	}
	//update 
	public Categories updateCategories(Categories cat) {
		Optional<Categories> db= repository.findById(cat.getCategoriesId());
		if (db.isPresent()) {
			return db.get();
		}
		return cat;
	}
	

}
