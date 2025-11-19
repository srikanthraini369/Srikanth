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

import com.e_commerces.shop.Entity.Cart;
import com.e_commerces.shop.Service.CartService;
import com.e_commerces.shop.util.ResponseStructure;

@RestController
@RequestMapping("/cart")
public class CartController {
	
	@Autowired
	 private CartService service;
	
	@PostMapping("/add")
	public ResponseEntity<ResponseStructure<Cart>> saveCart(@RequestBody Cart cart, @RequestParam long userId){
		return service.saveCart(cart, userId);
		
	}
	@PutMapping("/update/{id}")
	public ResponseEntity<ResponseStructure<Cart>> updateOrders(@PathVariable long cartitemId, @RequestBody Cart Cart){
		return service.updateCart(cartitemId, Cart);
	}
	 
	@GetMapping("/fetch")
	public ResponseEntity<ResponseStructure<Cart>> fetchOrders(@RequestParam long cartitemId){
		return service.CartfetchById(cartitemId);
	}
	@DeleteMapping("/delete")
	public ResponseEntity<ResponseStructure<Cart>> deletedOrders(@RequestParam long cartitemId){
		return service.deleteCart(cartitemId);
	}
	@GetMapping("/fetchall")
	public ResponseEntity<ResponseStructure<List<Cart>>> OrdersFetchAll(){
		return service.CartfetchAll();
	}

}
