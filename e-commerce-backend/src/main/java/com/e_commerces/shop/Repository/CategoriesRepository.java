package com.e_commerces.shop.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.e_commerces.shop.Entity.Categories;

public interface CategoriesRepository extends JpaRepository<Categories, Long> {

}
