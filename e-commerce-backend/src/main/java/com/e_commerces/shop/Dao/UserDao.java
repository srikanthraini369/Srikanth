package com.e_commerces.shop.Dao;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.e_commerces.shop.Entity.User;
import com.e_commerces.shop.Repository.UserRepository;

@Repository
public class UserDao {
	
	@Autowired
	private UserRepository repo;
	
	//save
	public User saveuser(User user) {
		return repo.save(user);
	}
	//fetch
		public User fethcById(long userId) {
			Optional<User> db = repo.findById(userId);
			if(db.isPresent()) {
				return db.get();
			}
			else {
			return null;}
		}
		//fetchAll
		public List<User> fetchAll(){
			return repo.findAll();
		}
		//delete
		public User deleteById(long userId) {
			Optional<User>  db = repo.findById(userId);
			if(db.isPresent()) {
				repo.deleteById(userId);
				return db.get();
			}else
			return null;
		} 
		//update 
		public User updateUser(long userId, User user) {
			Optional<User> db= repo.findById(userId);
			if (db.isPresent()) {
				return db.get();
			}
			return user;
		}
			
}
