import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts, getCategories, saveProduct, updateProduct, deleteProduct } from '../services/productService';
import { useCart } from '../contexts/CartContext';
import './Products.css';
 
const initialNewProduct = { name: '', description: '', price: '', quantity: '0', categoryId: '', image: '', };

const Products = () => { 
  const [fullProducts, setFullProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState(initialNewProduct);
  const [formError, setFormError] = useState('');
  const [editingProductsId, setEditingProductsId] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();

  // Helper function to get category name from categoryId
  const getCategoryName = (categoryId) => {
    console.log("cat",categories)
    console.log("id",categoryId)
    if (!categoryId || !categories.length) return 'Uncategorized';
    const category = categories.find(cat => String(cat.id) === String(categoryId));
    return category ? category.name : 'Uncategorized';
  };

  useEffect(() => {
    const categoryFromUrl = searchParams.get('category');
    if (categoryFromUrl) {
      setSelectedCategoryId(categoryFromUrl);
    }
  }, [searchParams]);

  useEffect(() => {const fetchData = async () => {
      setLoading(true);
      try {
        const [productsData, categoriesData] = await Promise.all([ getProducts(),getCategories()]);
        console.log("Fetched categoriesData:", categoriesData);
        setCategories(categoriesData);
        setFullProducts(productsData);
        console.log("pd",productsData)
        setProducts(productsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (loading) {
      return;
    }

    let filtered = [...fullProducts];

    if (selectedCategoryId !== 'All') {
      filtered = filtered.filter(
        (product) =>
          String(product.categoryId) === String(selectedCategoryId),
      );
    }

    if (searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query),
      );
    }

    setProducts(filtered);
  }, [selectedCategoryId, searchQuery, fullProducts, loading]);

  // Debug: Log categories when they change
  useEffect(() => {
    console.log("Categories state updated:", categories);
  }, [categories]);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    alert(`${product.name} added to cart!`);
  };

  const resetForm = () => {
    setNewProduct(initialNewProduct);
    setFormError('');
    setEditingProductsId(null);
    setEditingProduct(null);
  };
  
  const handleToggleAddForm = () => {
    if (showAddForm) {
      resetForm();
      setShowAddForm(false);
    } else {
      resetForm();
      setShowAddForm(true);
    }
  };

  // const handleEditProduct = (product) => {
  //   setEditingProductsId(product.id);
  //   setEditingProduct({
  //    name: product.name,
  //    description: product.description,
  //    price: product.price.toString(),
  //    quantity: product.quantity.toString(),
  //    categoryId: product.categoryId ?? product.categori_id ?? '',
  //    image: product.image,
  //   });

  //   setShowAddForm(false);
  //   setFormError('');
  //   // Scroll to top to show the edit form
  //   window.scrollTo({ top: 0, behavior: 'smooth' });
  // };

const handleEditProduct = (product) => {
  const editId = product.productsId ?? product.id;
  setEditingProductsId(editId);
  setEditingProduct({
    name: product.name,
    description: product.description,
    price: String(product.price ?? ''),
    quantity: String(product.quantity ?? '0'),
    categoryId: product.categoryId ?? product.categori_id ?? '',
    image: product.image ?? '',
  });

  setShowAddForm(false);
  setFormError('');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};


  const handleCancelEdit = () => { resetForm(); };

  // const handleRemoveProduct = async (productsId) => {
  //   if (window.confirm('Are you sure you want to remove this product?')) {
  //     try {
  //       console.log('🗑️ DELETE INITIATED - Product ID:', productsId, 'Type:', typeof productsId);
  //       await deleteProduct(productsId);
  //       console.log('✅ Delete succeeded from database!');
        
  //       console.log('🔄 Updating UI dynamically...');
  //       const updatedProducts = fullProducts.filter(
  //         (product) => String(product.id) !== String(productsId) && String(product.productsId) !== String(productsId)
  //       );
  //       setFullProducts(updatedProducts);
        
  //       if (editingProductsId === productsId) {
  //         resetForm();
  //       }
        
  //       alert('✅ Product removed successfully!');
  //     } catch (error) {
  //       console.error('❌ Error removing product:', error);
  //       alert('❌ Failed to remove product: ' + error.message);
  //     }
  //   }
  // };

// inside Products.jsx (replace your handleRemoveProduct)
// inside Products.jsx — replace your handleRemoveProduct with this:

const handleProductRemove = async(product)=>{
  // const filtProducts = products.filter((prod)=>prod?.id !== product?.id);
  try {
    // console.log(`🗑️ Attempting to delete product ID: ${idToDelete} from database...`);
    const result = await deleteProduct(product?.id);
    
    if (result && result.success) {
      console.log('✅ Product successfully deleted from database');
      // Refresh products from backend to ensure UI matches database
      const updatedProducts = await getProducts();
      setFullProducts(updatedProducts);
      alert('✅ Product removed successfully from database!');
    } else {
      throw new Error('Delete operation did not return success');
    } 
  }catch (err){

    }
  // setProducts(filtProducts)
}

const handleRemoveProduct = async (productOrId) => {
  const resolveId = (v) => {
    if (!v) return null;
    if (typeof v === 'object') return v.productsId ?? v.product_id ?? v.id ?? v.products_id ?? null;
    return v;
  };
  const idToDelete = resolveId(productOrId);
  if (!idToDelete) {
    alert('Cannot determine product id to delete');
    return;
  }

  if (!window.confirm('Are you sure you want to remove this product?')) return;

  // Save previous state for rollback
  const prevFull = [...fullProducts];
  const prevDisplayed = [...products];
  const idStr = String(idToDelete);

  // Optimistic UI update
  const newFull = prevFull.filter(p => String(p.productsId ?? p.product_id ?? p.id ?? '') !== idStr);
  const newDisplayed = prevDisplayed.filter(p => String(p.productsId ?? p.product_id ?? p.id ?? '') !== idStr);

  setFullProducts(newFull);
  setProducts(newDisplayed);

  try {
    console.log(`🗑️ Attempting to delete product ID: ${idToDelete} from database...`);
    const result = await deleteProduct(idToDelete);
    
    if (result && result.success) {
      console.log('✅ Product successfully deleted from database');
      // Refresh products from backend to ensure UI matches database
      const updatedProducts = await getProducts();
      setFullProducts(updatedProducts);
      alert('✅ Product removed successfully from database!');
    } else {
      throw new Error('Delete operation did not return success');
    }
  } catch (err) {
    console.error('❌ Failed to delete product from database:', err);
    // Rollback UI to previous state
    setFullProducts(prevFull);
    setProducts(prevDisplayed);
    alert('❌ Failed to remove product from database: ' + (err.message ?? 'Unknown error'));
  }
};


  
  const handleProductChange = (event) => {
    const { name, value } = event.target;
    if (editingProductsId) {
      setEditingProduct((prev) => ({
        ...prev,
        [name]: value,
      }));
    } else {
      setNewProduct((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
    setFormError('');
  };

  const handleSubmitProduct = async (event) => {
    event.preventDefault();
    const productData = editingProductsId ? editingProduct : newProduct;
    const { name, description, price, quantity, categoryId, image } = productData;

    if (!name.trim() || !description.trim() || !price || !categoryId) {
      setFormError('Please fill in all required fields.');
      return;
    }

    const priceValue = parseFloat(price);
    if (Number.isNaN(priceValue) || priceValue <= 0) {
      setFormError('Price must be a positive number.');
      return;
    }

    const quantityValue = quantity === '' ? 0 : Number.parseInt(quantity, 10);

    if (Number.isNaN(quantityValue) || quantityValue < 0) {
      setFormError('Quantity must be zero or greater.');
      return;
    }

    const categoryName = categoryId;
    
    // Use provided image URL or fall back to placeholder
    const imageUrl = image.trim()? image.trim() : `https://via.placeholder.com/400x300.png?text=${encodeURIComponent(name.trim())}`;

    try {
      if (editingProductsId) {
        // Update existing product
        const updatedProduct = {
          name: name.trim(),
          description: description.trim(),
          price: priceValue,
          quantity: quantityValue,
          category: categoryName,
          categori_id: categoryId,
          categoryId: categoryId,
          category_id: categoryId,
          image: imageUrl,
        };

        console.log('Sending update payload with category fields:', { category: categoryName, categori_id: categoryId, categoryId: categoryId, category_id: categoryId });
        await updateProduct(editingProductsId, updatedProduct);
        alert('Product updated successfully!');
        
        // Refresh products from service
        const updatedProducts = await getProducts();
        setFullProducts(updatedProducts);
        resetForm();
      } else {
        // Add new product
        const productToAdd = { name: name.trim(), description: description.trim(), price: priceValue, quantity: quantityValue, category: categoryName, categori_id: categoryId, image: imageUrl, user_id:1 };
        console.log("productToAdd",productToAdd);
        await saveProduct(productToAdd);
        alert('Product saved successfully!');
        
        // Refresh products from service
        const updatedProducts = await getProducts();
        setFullProducts(updatedProducts);
        resetForm();
        setShowAddForm(false);
      }
    } catch (error) {
      console.error('Error saving product:', error);
      setFormError('Failed to save product. Please try again.');
    }
  };


  const categoriesForSelect = categories.filter((category) => category !== 'All');

  return (
    <div className="products-container">
      <div className="products-header">
        <div className="header-top">
          <h1>All Products</h1>
          <button type="button" className="add-product-btn" onClick={handleToggleAddForm} disabled={!!editingProductsId} >
            {showAddForm ? 'Close' : 'Add Product'}
          </button>
          {editingProductsId && (
            <span className="editing-indicator">Editing Product...</span>
          )}
        </div>

        <div className="products-controls">
          <div className="search-bar">
            <input type="text" placeholder="Search products..." value={searchQuery}  onChange={(event) => setSearchQuery(event.target.value)}  className="search-input"  />
            <span className="search-icon">🔍</span>
          </div>

          <div className="filter-section">
            <label>Filter by Category:</label>
            <select
              value={selectedCategoryId}
              onChange={(event) => setSelectedCategoryId(event.target.value)}
              className="category-filter"
            >
              <option value="All">All Categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {(showAddForm || editingProductsId) && (
        <form className="add-product-form" onSubmit={handleSubmitProduct}>
          <h2 className="form-title">
            {editingProductsId ? 'Edit Product' : 'Add New Product'}
          </h2>
          <div className="add-form-grid">
            <div className="add-form-group">
              <label htmlFor="name">Product Name</label>
              <input id="name" name="name" type="text" placeholder="Enter product name" value={editingProductsId ? editingProduct.name : newProduct.name} onChange={handleProductChange} required />
            </div>
            <div className="add-form-group">
              <label htmlFor="categoryId">Category</label>
              <select id="categoryId" name="categoryId" value={editingProductsId ? editingProduct.categoryId : newProduct.categoryId} onChange={handleProductChange} required >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                   {category.name}
                </option>
                ))}
              </select>
            </div>
            <div className="add-form-group">
              <label htmlFor="price">Price</label>
              <input id="price" name="price" type="number" min="0" step="0.01" placeholder="Enter price" value={editingProductsId ? editingProduct.price : newProduct.price} onChange={handleProductChange} required />
            </div>
            <div className="add-form-group">
              <label htmlFor="quantity">Quantity</label>
              <input id="quantity" name="quantity" type="number" min="0" step="1" placeholder="Enter quantity" value={editingProductsId ? editingProduct.quantity : newProduct.quantity}onChange={handleProductChange}/>
            </div>
            <div className="add-form-group add-form-full">
              <label htmlFor="image">Image URL</label>
              <input id="image" name="image" type="text" placeholder="Enter image URL (e.g., https://images.unsplash.com/photo-...) or leave empty for placeholder" onChange={handleProductChange} />
              <div className="image-preview-container">
                {(editingProductsId ? editingProduct.image : newProduct.image) ? (
                  <div className="image-preview">
                    <img src={editingProductsId ? editingProduct.image : newProduct.image}  alt="Preview"  onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/400x300.png?text=Invalid+Image+URL';}}/>
                  </div>
                ) : (
                  <div className="image-preview-placeholder">
                    <p>Preview will appear here when you enter an image URL</p>
                    <p className="preview-note">Or leave empty to use a placeholder image</p>
                  </div>
                )}
              </div>
            </div>
            <div className="add-form-group add-form-full">
              <label htmlFor="description">Description</label>
              <textarea id="description"name="description"placeholder="Enter product description"value={editingProductsId ? editingProduct.description : newProduct.description}onChange={handleProductChange}required/>
            </div>
          </div>

          {formError && <div className="form-error">{formError}</div>}

          <div className="form-actions">
            <button type="submit" className="primary">{editingProductsId ? 'Update Product' : 'Save Product'}</button>
            <button type="button" className="secondary" onClick={editingProductsId ? handleCancelEdit : handleToggleAddForm}> Cancel</button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="loading">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="no-products">
          <p>No products found. Try adjusting your search or filter.</p>
        </div>
      ) : (
          <div className="products-grid">
         {products.map((product) => {
         console.log('render product:', product);
          return (
            <div key={product.id ?? product.productsId ?? product.productsId}  className="product-card">
              <div className="product-image-section">
                <img src={product.image} alt={product.name} className="product-image" onError={(e) => {e.target.onerror = null;e.target.src = `https://via.placeholder.com/400x300.png?text=${encodeURIComponent(product.name)}`;}}/>
              </div>
              <div className="product-details-section">
                <div className="product-category">{getCategoryName(product.categoryId)}</div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-info">
                  <div className="product-price">
                    ₹{product.price.toLocaleString()}
                  </div> 
                  <div className="product-stock">
                    {product.quantity > 0 ? (
                      <span className="in-stock">In Stock ({product.quantity})</span>
                    ) : (
                      <span className="out-of-stock">Out of Stock</span>
                    )}
                  </div>
                </div>
                <div className="product-actions">
                  <button onClick={() => handleAddToCart(product)} className="add-to-cart-btn" disabled={product.quantity === 0}>
                    {product.quantity > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </button> 
                  <div className="product-manage-buttons">
                    <button onClick={() => handleEditProduct(product)} className="edit-btn" title="Edit Product">✏️ Edit</button>
                     <button onClick={() => { console.log('DELETE BUTTON CLICKED - Product:', product); handleProductRemove(product); }} className="remove-btn" title="Remove Product">🗑️ Remove</button>

                  </div>
                </div>
              </div>
            </div>
          )})}
        </div>
      )}
    </div>
  );
};

export default Products;
