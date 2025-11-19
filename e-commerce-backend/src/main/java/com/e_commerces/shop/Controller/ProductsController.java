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

import com.e_commerces.shop.Entity.Products;
import com.e_commerces.shop.Service.ProductsService;
import com.e_commerces.shop.util.ResponseStructure;


@RestController
@RequestMapping("/products")
public class ProductsController {
	
	@Autowired
	private ProductsService service;
	

	@PostMapping("/add")
	public ResponseEntity<ResponseStructure<Products>> savProducts(@RequestBody Products products){
		return service.saveProducts(products);
	}
	@PutMapping("/update/{productsId}")
	public ResponseEntity<ResponseStructure<Products>> updateProduct(@PathVariable long productsId, @RequestBody Products products){
		return service.updateProducts(productsId, products);
	}
	 
	@GetMapping("/fetch")
	public ResponseEntity<ResponseStructure<Products>> fetchProducts(@RequestParam long productsId){
		return service.ProductsfetchById(productsId);
	}
	@DeleteMapping("/delete/{id}") 
	public ResponseEntity<ResponseStructure<Products>> deletedProducts(@PathVariable("id") long productsId){
		return service.deleteProduct(productsId);
	}
	@GetMapping("/fetchall")
	public ResponseEntity<ResponseStructure<List<Products>>> ProductsFetchAll(){
		return service.ProductsfetchAll();
		
	}
	
}
