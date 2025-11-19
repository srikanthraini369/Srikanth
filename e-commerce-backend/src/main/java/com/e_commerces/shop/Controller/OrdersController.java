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

import com.e_commerces.shop.Entity.Orders;
import com.e_commerces.shop.Service.OrdersService;
import com.e_commerces.shop.util.ResponseStructure;

@RestController
@RequestMapping("/orders")
public class OrdersController {
	
	@Autowired
	private OrdersService service;
	
	@PostMapping("/add")
	public ResponseEntity<ResponseStructure<Orders>> saveOrders(@RequestBody Orders orders, @RequestParam long userId){
		return service.saveOrders(orders, userId);
	}

	@PutMapping("/update/{id}")
	public ResponseEntity<ResponseStructure<Orders>> updateOrders(@PathVariable long orderId, @RequestBody Orders orders){
		return service.updateOrders(orderId, orders);
	}
	 
	@GetMapping("/fetch")
	public ResponseEntity<ResponseStructure<Orders>> fetchOrders(@RequestParam long orderId){
		return service.OrdersfetchById(orderId);
	}
	@DeleteMapping("/delete")
	public ResponseEntity<ResponseStructure<Orders>> deletedOrders(@RequestParam long orderId){
		return service.deleteOrders(orderId);
	}
	@GetMapping("/fetchall")
	public ResponseEntity<ResponseStructure<List<Orders>>> OrdersFetchAll(){
		return service.OrdersfetchAll();
		
	}

}
