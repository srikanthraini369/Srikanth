package com.e_commerces.shop.Controller;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.e_commerces.shop.Entity.Categories;
import com.e_commerces.shop.Service.CategoriesService;
import com.e_commerces.shop.util.ResponseStructure;

@RestController
@RequestMapping("/categories")
public class CategoriesController {
	
	@Autowired
	private CategoriesService service;
	
	@PostMapping("/add")
	public ResponseEntity<ResponseStructure<Categories>> saveCategories(@RequestBody Categories categories){
		return service.saveCategories(categories);
		
	}
	@PutMapping("/update/{id}")
	public ResponseEntity<ResponseStructure<Categories>> updateOrders(@PathVariable long categoriesId, @RequestBody Categories Categories){
		return service.updateCategories(categoriesId, Categories);
	}
	 
	@GetMapping("/fetch")
	public ResponseEntity<ResponseStructure<Categories>> fetchOrders(@RequestParam long categoriesId){
		return service.CategoriesfetchById(categoriesId);
	}
	@DeleteMapping("/delete")
	public ResponseEntity<ResponseStructure<Categories>> deletedOrders(@RequestParam long categorieId){
		return service.deleteCategories(categorieId);
	}
	@GetMapping("/fetchall")
	public ResponseEntity<ResponseStructure<List<Categories>>> OrdersFetchAll(){
		return service.CategoriesfetchAll();
		
	}
	
}
