package com.e_commerces.shop.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.e_commerces.shop.Dao.CategoriesDao;
import com.e_commerces.shop.Entity.Categories;
import com.e_commerces.shop.util.ResponseStructure;

@Service
public class CategoriesService {
	
	@Autowired
	private CategoriesDao dao;
	

	ResponseStructure<Categories> c = new ResponseStructure<Categories>();
	
	public ResponseEntity<ResponseStructure<Categories>> saveCategories(Categories categories){
		Categories saved = dao.saveCategories(categories);
		c.setData(saved);
		c.setMessage("Save Successfully");
		c.setStatus(HttpStatus.CREATED.value());
		return new ResponseEntity<ResponseStructure<Categories>>(c,HttpStatus.CREATED);
		
	}

	//fetch
	public ResponseEntity<ResponseStructure<Categories>> CategoriesfetchById(long categoriesId){
		Categories db = dao.fethcById(categoriesId);
		if (db!=null) {
			c.setData(db);
			c.setMessage("Data Found Successfully");
			c.setStatus(HttpStatus.FOUND.value());
			return new ResponseEntity<ResponseStructure<Categories>>(c,HttpStatus.FOUND);		
		}else {
			return null;		}
	}
	//update
	public ResponseEntity<ResponseStructure<Categories>> updateCategories(long categoriesId, Categories Categories) {
		Categories existing = dao.fethcById(categoriesId); 

	    if (existing == null) {
	        return null;
	    }
	    existing.setName(Categories.getName());
	    existing.setDescription(Categories.getDescription());
	    
	    Categories saved = dao.saveCategories(Categories);

	    c.setMessage("uloyee updated successfully");
	    c.setData(saved);
	    return new ResponseEntity<>(c, HttpStatus.OK);
	}
	
	//delete
	public ResponseEntity<ResponseStructure<Categories>> deleteCategories(long categorieId){
		Categories db = dao.deleteById(categorieId);
		if(db!=null) {
			c.setData(db);
			c.setMessage("Categories Deleted Successfully");
			c.setStatus(HttpStatus.GONE.value());
			return new ResponseEntity<ResponseStructure<Categories>>(c,HttpStatus.GONE);
		}else {
			return null;
		}
	}
	//fetchAll
	public ResponseEntity<ResponseStructure<List<Categories>>> CategoriesfetchAll(){
		List<Categories> db = dao.fetchAll();
		ResponseStructure<List<Categories>> c = new ResponseStructure<List<Categories>>();
		c.setData(db);
		c.setMessage("Fetched Successfully");
		c.setStatus(HttpStatus.FOUND.value());
		return new ResponseEntity<ResponseStructure<List<Categories>>>(c,HttpStatus.FOUND);
	}

}
