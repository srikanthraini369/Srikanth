package com.e_commerces.shop.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.e_commerces.shop.Dao.OrdersDao;
import com.e_commerces.shop.Dao.UserDao; 
import com.e_commerces.shop.Entity.Orders; 
import com.e_commerces.shop.Entity.User;
import com.e_commerces.shop.util.ResponseStructure;

@Service
public class OrdersService {

	@Autowired
	private OrdersDao dao;
	@Autowired
	private UserDao userDao;
	
	ResponseStructure<Orders> or = new ResponseStructure<Orders>();
	//save
	public ResponseEntity<ResponseStructure<Orders>> saveOrders(Orders orders, long userId){
		User user = userDao.fethcById(userId);
		if (user == null) {
			or.setData(null);
			or.setMessage("Category with id " + userId + " not found");
			or.setStatus(HttpStatus.NOT_FOUND.value());
			return new ResponseEntity<>(or, HttpStatus.NOT_FOUND);
		}
		try {
			Orders orde = new Orders();
			orde.setUser(user);
			orde.setOrder_date(orders.getOrder_date());
			orde.setTotalamount(orders.getTotalamount());
			orde.setStatu(orders.getStatu());
			orde.setDeliverd(orders.getDeliverd());
//			
			
			Orders saved = dao.saveOrders(orde);

			or.setData(saved);
			or.setMessage("Saved successfully");
			or.setStatus(HttpStatus.CREATED.value());
			return new ResponseEntity<>(or, HttpStatus.CREATED);


		} catch (Exception ex) {
		ex.printStackTrace();
		or.setData(null);
		or.setMessage("Failed to save product: " + ex.getMessage());
		or.setStatus(HttpStatus.INTERNAL_SERVER_ERROR.value());
		return new ResponseEntity<>(or, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	} 
	//fetch
	public ResponseEntity<ResponseStructure<Orders>> OrdersfetchById(long orderId){
		Orders db = dao.fethcById(orderId);
		if (db!=null) {
			or.setData(db);
			or.setMessage("Data Found Successfully");
			or.setStatus(HttpStatus.FOUND.value());
			return new ResponseEntity<ResponseStructure<Orders>>(or,HttpStatus.FOUND);		
		}else {
			return null;		}
	}
	//update
	public ResponseEntity<ResponseStructure<Orders>> updateOrders(long orderId, Orders orders) {
		Orders existing = dao.fethcById(orderId); // fetch by ID

	    if (existing == null) {
	        return null;
	    }
	    existing.setOrder_date(orders.getOrder_date());
	    existing.setTotalamount(orders.getTotalamount());
	    existing.setStatu(orders.getStatu());
	    existing.setDeliverd(orders.getDeliverd());

	    Orders saved = dao.saveOrders(orders);

	    or.setMessage("uloyee updated successfully");
	    or.setData(saved);
	    return new ResponseEntity<>(or, HttpStatus.OK);
	}
	
	//delete
	public ResponseEntity<ResponseStructure<Orders>> deleteOrders(long orderId){
		Orders db = dao.deleteById(orderId);
		if(db!=null) {
			or.setData(db);
			or.setMessage("uloye Deleted Successfully");
			or.setStatus(HttpStatus.GONE.value());
			return new ResponseEntity<ResponseStructure<Orders>>(or,HttpStatus.GONE);
		}else {
			return null;
		}
	}
	//fetchAll
	public ResponseEntity<ResponseStructure<List<Orders>>> OrdersfetchAll(){
		List<Orders> db = dao.fetchAll();
		ResponseStructure<List<Orders>> or = new ResponseStructure<List<Orders>>();
		or.setData(db);
		or.setMessage("Fetched Successfully");
		or.setStatus(HttpStatus.FOUND.value());
		return new ResponseEntity<ResponseStructure<List<Orders>>>(or,HttpStatus.FOUND);
	}
}
