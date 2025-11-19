package com.e_commerces.shop.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.e_commerces.shop.Dao.CartDao;
import com.e_commerces.shop.Dao.UserDao;
import com.e_commerces.shop.Entity.Cart;
import com.e_commerces.shop.Entity.User;
import com.e_commerces.shop.util.ResponseStructure;

@Service
public class CartService {

	@Autowired
	private CartDao cartDao;
	@Autowired
	private UserDao userDao;
	
	ResponseStructure<Cart> car = new ResponseStructure<Cart>();
	
	public ResponseEntity<ResponseStructure<Cart>> saveCart(Cart cart, long userId){
		User user = userDao.fethcById(userId);
		if (user == null) {
			car.setData(null);
			car.setMessage("Category with id " + userId + " not found");
			car.setStatus(HttpStatus.NOT_FOUND.value());
			return new ResponseEntity<>(car, HttpStatus.NOT_FOUND);
		}
		try {
			Cart cat = new Cart();
			cat.setUser(user);
			cat.setTotalAmount(cart.getTotalAmount());
			cat.setProduct_id(cart.getProduct_id());
			
			
			Cart saved = cartDao.saveCart(cat);

			car.setData(saved);
			car.setMessage("Saved successfully");
			car.setStatus(HttpStatus.CREATED.value());
			return new ResponseEntity<>(car, HttpStatus.CREATED);


		} catch (Exception ex) {
		ex.printStackTrace();
		car.setData(null);
		car.setMessage("Failed to save product: " + ex.getMessage());
		car.setStatus(HttpStatus.INTERNAL_SERVER_ERROR.value());
		return new ResponseEntity<>(car, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	} 

	//fetch
	public ResponseEntity<ResponseStructure<Cart>> CartfetchById(long cartId){
		Cart db = cartDao.fethcById(cartId);
		if (db!=null) {
			car.setData(db);
			car.setMessage("Data Found Successfully");
			car.setStatus(HttpStatus.FOUND.value());
			return new ResponseEntity<ResponseStructure<Cart>>(car,HttpStatus.FOUND);		
		}else {
			return null;		}
	}
	//update
	public ResponseEntity<ResponseStructure<Cart>> updateCart(long cartId, Cart cart) {
		Cart existing = cartDao.fethcById(cartId); // fetch by ID

	    if (existing == null) {
	        return null;
	    }
	    existing.setTotalAmount(cart.getTotalAmount());
//	    existing.setCreatedAt(cart.getCreatedAt());
	    existing.setProduct_id(cart.getProduct_id());

	    
	    Cart saved = cartDao.saveCart(cart);

	    car.setMessage("uloyee updated successfully");
	    car.setData(saved);
	    return new ResponseEntity<>(car, HttpStatus.OK);
	}
	
	//delete
	public ResponseEntity<ResponseStructure<Cart>> deleteCart(long cartId){
		Cart db = cartDao.deleteById(cartId);
		if(db!=null) {
			car.setData(db);
			car.setMessage("uloye Deleted Successfully");
			car.setStatus(HttpStatus.GONE.value());
			return new ResponseEntity<ResponseStructure<Cart>>(car,HttpStatus.GONE);
		}else {
			return null;
		}
	}
	//fetchAll
	public ResponseEntity<ResponseStructure<List<Cart>>> CartfetchAll(){
		List<Cart> db = cartDao.fetchAll();
		ResponseStructure<List<Cart>> car = new ResponseStructure<List<Cart>>();
		car.setData(db);
		car.setMessage("Fetched Successfully");
		car.setStatus(HttpStatus.FOUND.value());
		return new ResponseEntity<ResponseStructure<List<Cart>>>(car,HttpStatus.FOUND);
	}
}
