package com.e_commerces.shop.Dao;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.e_commerces.shop.Entity.Orders;
import com.e_commerces.shop.Repository.OrdersRepository;

@Repository
public class OrdersDao {
	
	@Autowired 
	private OrdersRepository repository;
	
	public Orders saveOrders(Orders orders) {
		return repository.save(orders);
	}
	//fetch
		public Orders fethcById(long orderId) {
			Optional<Orders> db = repository.findById(orderId);
			if(db.isPresent()) {
				return db.get();
			}
			else {
			return null;}
		}
		//fetchAll
		public List<Orders> fetchAll(){
			return repository.findAll();
		}
		//delete
		public Orders deleteById(long orderId) {
			Optional<Orders>  db = repository.findById(orderId);
			if(db.isPresent()) {
				repository.deleteById(orderId);
				return db.get();
			}else
			return null;
		}
		//update 
		public Orders updateOrders(Orders orders) {
			Optional<Orders> db= repository.findById(orders.getOrderId());
			if (db.isPresent()) {
				return db.get();
			}
			return orders;
		}

}
