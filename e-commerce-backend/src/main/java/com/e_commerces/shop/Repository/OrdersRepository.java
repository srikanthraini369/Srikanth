package com.e_commerces.shop.Repository;


import org.springframework.data.jpa.repository.JpaRepository;


import com.e_commerces.shop.Entity.Orders;

public interface OrdersRepository extends JpaRepository<Orders, Long> {

	 long deleteByUser_UserId(long userId);

}
