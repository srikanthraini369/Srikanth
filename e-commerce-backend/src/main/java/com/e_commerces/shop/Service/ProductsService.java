package com.e_commerces.shop.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.e_commerces.shop.Dao.ProductsDao;
import com.e_commerces.shop.Entity.Products;
import com.e_commerces.shop.Repository.ProductsRepository;
import com.e_commerces.shop.util.ResponseStructure;

@Service
public class ProductsService {

	@Autowired
	private ProductsDao productsDao;
	@Autowired
	private ProductsRepository repository;
 
	ResponseStructure<Products> p = new ResponseStructure<Products>();  
	//save
	public ResponseEntity<ResponseStructure<Products>> saveProducts(Products products){
		Products saved = productsDao.saveProducts(products);
		p.setData(saved);
		p.setMessage("Save Successfully");
		p.setStatus(HttpStatus.CREATED.value()); 
		return new ResponseEntity<ResponseStructure<Products>>(p,HttpStatus.CREATED);	
	}

		//fetch
		public ResponseEntity<ResponseStructure<Products>> ProductsfetchById(long productsId){
			Products db = productsDao.fethcById(productsId);
			if (db!=null) {
				p.setData(db);
				p.setMessage("Data Found Successfully");
				p.setStatus(HttpStatus.FOUND.value());
				return new ResponseEntity<ResponseStructure<Products>>(p,HttpStatus.FOUND);		
			}else {
				return null;		}
		}
		//update
		public ResponseEntity<ResponseStructure<Products>> updateProducts(long productsId, Products products) {
			   Products existing = repository.findById(productsId)
			            .orElseThrow(() -> new RuntimeException("Product not found"));
		    if (existing != null) {
		    existing.setName(products.getName());
		    existing.setDescription(products.getDescription());
		    existing.setPrice(products.getPrice());
		    existing.setQuantity(products.getQuantity());
		    existing.setImage(products.getImage());

		    Products saved = repository.save(existing);


		    p.setMessage("uloyee updated successfully");
		    p.setData(saved);
		    return new ResponseEntity<>(p, HttpStatus.OK);
		}
		    return null;
		}
		//Delete
		public ResponseEntity<ResponseStructure<Products>> deleteProduct(long productsId) {
	        ResponseStructure<Products> structure = new ResponseStructure<>();

	        Optional<Products> opt = repository.findById(productsId);
	        if (!opt.isPresent()) {
	            structure.setMessage("Product not found: " + productsId);
	            structure.setStatus(HttpStatus.NOT_FOUND.value());
	            structure.setData(null);
	            return new ResponseEntity<ResponseStructure<Products>>(structure,HttpStatus.NOT_FOUND);
	        }

	        Products toReturn = opt.get();
	        repository.deleteById(productsId);

	        structure.setMessage("Product deleted successfully");
	        structure.setStatus(HttpStatus.OK.value()); 
	        structure.setData(toReturn);
            return new ResponseEntity<ResponseStructure<Products>>(structure,HttpStatus.OK);
	    }

		
		
		//fetchAll
		public ResponseEntity<ResponseStructure<List<Products>>> ProductsfetchAll(){
			List<Products> db = productsDao.fetchAll(); 
			ResponseStructure<List<Products>> p= new ResponseStructure<List<Products>>();
			p.setData(db);
			p.setMessage("Fetched Successfully"); 
			p.setStatus(HttpStatus.FOUND.value());
			return new ResponseEntity<ResponseStructure<List<Products>>>(p,HttpStatus.FOUND);
		}
}
