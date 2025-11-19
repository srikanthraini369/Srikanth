package com.e_commerces.shop.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.e_commerces.shop.Dao.UserDao;
import com.e_commerces.shop.Entity.User;
import com.e_commerces.shop.util.ResponseStructure;

@Service
public class UserService {
	
	@Autowired
	private UserDao userDao;
	
	@Autowired
	private PasswordEncoder passwordEncoder;
	
	ResponseStructure<User> u = new ResponseStructure<User>();
	//save
	public ResponseEntity<ResponseStructure<User>> saveUser(User user){
		user.setPassword(passwordEncoder.encode(user.getPassword()));
		User saved=userDao.saveuser(user);
		u.setData(saved);
		u.setMessage("Save Successfully");
		u.setStatus(HttpStatus.CREATED.value());
		return new ResponseEntity<ResponseStructure<User>>(u,HttpStatus.CREATED);	
	}
	//fetch
	public ResponseEntity<ResponseStructure<User>> UserfetchById(long userId){ 
		User db = userDao.fethcById(userId);
		if (db!=null) {
			u.setData(db);
			u.setMessage("Data Found Successfully");
			u.setStatus(HttpStatus.FOUND.value());
			return new ResponseEntity<ResponseStructure<User>>(u,HttpStatus.FOUND);		
		}else {
			return null;		}
	}
	//update
	public ResponseEntity<ResponseStructure<User>> updateUser(long userId, User user) {
		user.setPassword(passwordEncoder.encode(user.getPassword()));
		User existing = userDao.fethcById(userId); // fetch by ID

	    if (existing!=null) {
	    existing.setFullName(user.getFullName());
	    existing.setEmail(user.getEmail());
	    existing.setPassword(user.getPassword());
	    existing.setPhoneNo(user.getPhoneNo());
	    existing.setRole(user.getRole());
	    existing.setAddressType(user.getAddressType());
	    existing.setAddress(user.getAddress());
	    existing.setState(user.getState());
	    existing.setDistrict(user.getDistrict());
	    User saved = userDao.saveuser(existing);

	    u.setMessage("uloyee updated successfully");
	    u.setData(saved);
	    return new ResponseEntity<>(u, HttpStatus.OK);
	}
		return null;
	}
	
	//delete
	public ResponseEntity<ResponseStructure<User>> deleteUser(long userId){
		User db = userDao.deleteById(userId);
		if(db!=null) {
			u.setData(db);
			u.setMessage("User Deleted Successfully");
			u.setStatus(HttpStatus.GONE.value());
			return new ResponseEntity<ResponseStructure<User>>(u,HttpStatus.GONE);
		}else {
			return null;
		}
	}
	
	//fetchAll
	public ResponseEntity<ResponseStructure<List<User>>> UserfetchAll(){
		List<User> db = userDao.fetchAll();
		ResponseStructure<List<User>> u = new ResponseStructure<List<User>>();
		u.setData(db);
		u.setMessage("Fetched Successfully");
		u.setStatus(HttpStatus.FOUND.value());
		return new ResponseEntity<ResponseStructure<List<User>>>(u,HttpStatus.FOUND);
	}
	
}
