package com.e_commerces.shop.Controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.e_commerces.shop.Entity.User;
import com.e_commerces.shop.Repository.UserRepository;
import com.e_commerces.shop.Service.UserService;
import com.e_commerces.shop.util.ResponseStructure;

@RestController
@RequestMapping("/user")
public class UserController {
	
	@Autowired
	private UserService service;
	@Autowired
	private AuthenticationManager authenticationManager;
	@Autowired
	private UserRepository repository;
	
	
	@PostMapping("/register")
	public ResponseEntity<ResponseStructure<User>> saveUser(@RequestBody User user){
		return service.saveUser(user);
	}  

	@PutMapping("/update/{userId}")
	public ResponseEntity<ResponseStructure<User>> updateUser(@PathVariable long userId, @RequestBody User User){
		return service.updateUser(userId, User);
	}
	
	@GetMapping("/fetch")
	public ResponseEntity<ResponseStructure<User>> fetchUser(@RequestParam long userId){
		return service.UserfetchById(userId);
	}
	@DeleteMapping("/delete")
	public ResponseEntity<ResponseStructure<User>> deletedUser(@RequestParam long userId){
		return service.deleteUser(userId);
	}
	
	@PostMapping("/login")
	public ResponseEntity<ResponseStructure<User>> login(@RequestBody User userRequest) {
	    ResponseStructure<User> structure = new ResponseStructure<>();

	    try {
	        Authentication authentication = authenticationManager.authenticate(
	            new UsernamePasswordAuthenticationToken(userRequest.getEmail(), userRequest.getPassword())
	        );
	        SecurityContextHolder.getContext().setAuthentication(authentication);

	        Object principal = authentication.getPrincipal();
	        String email;
	        if (principal instanceof UserDetails) {
	            email = ((UserDetails) principal).getUsername();
	        } else if (principal instanceof String) {
	            email = (String) principal;
	        } else {
	            email = userRequest.getEmail();
	        }

	        Optional<User> optionalUser = repository.findByEmail(email);
	        if (optionalUser.isPresent()) {
	            User appUser = optionalUser.get();

	            appUser.setPassword(null);

	            structure.setMessage("Login Successfully");
	            structure.setStatus(HttpStatus.OK.value()); 
	            structure.setData(appUser);

	            return new ResponseEntity<>(structure, HttpStatus.OK);
	        } else {
	            structure.setMessage("User not found");
	            structure.setStatus(HttpStatus.NOT_FOUND.value());
	            structure.setData(null);
	            return new ResponseEntity<>(structure, HttpStatus.NOT_FOUND);
	        }

	    } catch (BadCredentialsException ex) {
	        structure.setMessage("Invalid credentials");
	        structure.setStatus(HttpStatus.UNAUTHORIZED.value());
	        structure.setData(null);
	        return new ResponseEntity<>(structure, HttpStatus.UNAUTHORIZED);
	    } catch (Exception ex) {
	        structure.setMessage("Internal server error");
	        structure.setStatus(HttpStatus.INTERNAL_SERVER_ERROR.value());
	        structure.setData(null);
	        return new ResponseEntity<>(structure, HttpStatus.INTERNAL_SERVER_ERROR);
	    }
	}
	


	
	@GetMapping("/fetchall")
	public ResponseEntity<ResponseStructure<List<User>>> UserFetchAll(){
		return service.UserfetchAll();
		
	}
	
}
