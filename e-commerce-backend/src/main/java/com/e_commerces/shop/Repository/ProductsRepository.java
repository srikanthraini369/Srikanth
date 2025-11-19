package com.e_commerces.shop.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.e_commerces.shop.Entity.Products;

public interface ProductsRepository extends JpaRepository<Products, Long>{

}
