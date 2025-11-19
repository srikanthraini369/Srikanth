package com.e_commerces.shop.Entity;



import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@Data
@AllArgsConstructor
@NoArgsConstructor

@Entity
@Table(name = "user", uniqueConstraints = {
		@UniqueConstraint(columnNames = {"email"})
		})
public class User {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private long userId;
	@JoinColumn(name = "full_name")
	private String fullName;
	@Column(name = "email", nullable = false)
	private String email;
	private String password;
	@JoinColumn(name = "phone_no")
	private long phoneNo;
	private String role;
	private String addressType;
	private String address;
	private String state;
	private String district;

	
	
	
	

}
