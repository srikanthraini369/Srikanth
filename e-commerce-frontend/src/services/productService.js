import axios from "axios";
const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/400x300.png?text=Product';
const CUSTOM_PRODUCTS_KEY = 'custom_products';
const DEFAULT_BASE_URL = import.meta.env.VITE_PRODUCTS_API_URL
  ? import.meta.env.VITE_PRODUCTS_API_URL
  : import.meta.env.DEV
    ? '/api'
    : 'http://localhost:8080';

const API_BASE_URL = DEFAULT_BASE_URL.replace(/\/$/, '');
const PRODUCTS_ENDPOINT = '/products/fetchall';
const CATEGORIES_ENDPOINT = '/categories/fetchall';
const CART_ADD_ENDPOINT = '/cart/add';

const normalizeProduct = (item) => {
  const generatedId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : Date.now();

  const idRaw =
    item?.id ??
    item?.productsId ??
    item?.product_id ??
    item?.products_id ??
    generatedId;

  const id = Number.isNaN(Number(idRaw)) ? String(idRaw) : Number(idRaw);

  const rawCategoryId =
    item?.categoryId ??
    item?.category_id ??
    item?.categori_id ??
    item?.category?.id ??
    item?.category?.categoryId ??
    item?.category?.category_id;

  const categoryId =
    rawCategoryId === undefined || rawCategoryId === null
      ? ''
      : String(rawCategoryId);

  const categoryName =
    item?.categoryName ??
    item?.category_name ??
    item?.category ??
    item?.category?.name ??
    item?.category?.categoryName ??
    item?.category?.title ??
    'Uncategorized';

  const name = typeof item?.name === 'string' ? item.name : String(item?.title ?? 'Unnamed Product');
  const description = typeof item?.description === 'string' ? item.description : String(item?.desc ?? 'No description provided.');
  const finalCategoryName = typeof categoryName === 'string' ? categoryName : 'Uncategorized';

  const price = Number(item?.price ?? item?.amount ?? 0);
  const quantity = Number.isFinite(Number(item?.quantity ?? item?.stock ?? 0)) ? Number(item?.quantity ?? item?.stock ?? 0) : 0;

  const image = item?.image || item?.img || item?.photo || PLACEHOLDER_IMAGE;

  return {
    id,
    productsId: item?.productsId ?? item?.products_id ?? id,
    name,
    description,
    price,
    quantity,
    image,
    category: finalCategoryName,
    categoryName: finalCategoryName,
    categoryId,
  };
};

export const deleteProduct = async (productOrId, { authToken } = {}) => {
  const resolveId = (v) => {
    if (v == null) return null;
    if (typeof v === 'object') return v.productsId ?? v.product_id ?? v.id ?? v.products_id ?? null;
    return v;
  };

  const id = resolveId(productOrId);
  if (!id) throw new Error('deleteProduct: no id provided');

  const url = `${API_BASE_URL}/products/delete/${id}`;
  console.log(`🗑️ DELETE: Calling backend at ${url} for product ID: ${id}`);

  try {
    const res = await fetch(url, {
      method: 'DELETE',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { 'Authorization': `Bearer ${authToken}` } : {}),
      },
    });

    console.log(`🗑️ DELETE Response Status: ${res.status}`);

    const isRedirect = res.status >= 300 && res.status < 400;
    
    if (res.ok || res.status === 204 || isRedirect) {
      try {
        const body = await res.json().catch(() => null);
        console.log(`✅ DELETE Success: Product ${id} deleted from database`, body);
        return { success: true, body };
      } catch {
        console.log(`✅ DELETE Success: Product ${id} deleted from database (no response body)`);
        return { success: true, body: null };
      }
    }

    const text = await res.text().catch(() => res.statusText);
    console.error(`DELETE Failed: Status ${res.status}, Message: ${text}`);
    throw new Error(`Delete failed: ${res.status} ${text}`);
  } catch (err) {
    console.error('DELETE Error:', err);
    throw err;
  }
};

export const updateUser = async (userId, updatePayload = {}) => {
  if (!userId) throw new Error('userId is required to update user');
  try {
    const url = `${API_BASE_URL}/user/update/${encodeURIComponent(userId)}`;
    console.log(`Updating user ${userId} at ${url}`, updatePayload);

    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatePayload),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Failed to update user. Status ${response.status}. Message: ${text}`);
    }

    try {
      return await response.json();
    } catch {
      return null;
    }
  } catch (err) {
    console.error('updateUser failed:', err.message);
    throw err;
  }
};


const extractProducts = (payload) => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  if (Array.isArray(payload?.products)) {
    return payload.products;
  }

  return [];
};



const loadCustomProducts = () => {
  try {
    const stored = localStorage.getItem(CUSTOM_PRODUCTS_KEY);
    if (!stored) {
      return [];
    }
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed.map(normalizeProduct) : [];
  } catch (error) {
    console.error('Failed to load custom products:', error);
    return [];
  }
};

const saveCustomProducts = (products) => {
  try {
    localStorage.setItem(CUSTOM_PRODUCTS_KEY, JSON.stringify(products));
  } catch (error) {
    console.error('Failed to save custom products:', error);
  }
};

const createLocalProductsId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `local-${crypto.randomUUID()}`;
  }
  return `local-${Date.now()}-${Math.random().toString(36).slice(2)}`;
};

const fetchJson = async (endpoint) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'GET',
    mode: 'cors',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const isRedirect = response.status >= 300 && response.status < 400;
  if (!response.ok && !isRedirect) {
    throw new Error(`Failed to fetch ${endpoint}. Status: ${response.status}`);
  }

  return response.json();
};

const postJson = async (endpoint, body) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    mode: 'cors',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  const isRedirect = response.status >= 300 && response.status < 400;
  if (!response.ok && !isRedirect) {
    const errorText = await response.text();
    throw new Error(
      `Failed to post to ${endpoint}. Status: ${response.status}. Message: ${errorText}`,
    );
  }

  try {
    return await response.json();
  } catch {
    return null;
  }
};

export const getProducts = async () => {
  try {
    const payload = await fetchJson(PRODUCTS_ENDPOINT);
    const remoteProducts = extractProducts(payload).map(normalizeProduct);
    const customProducts = loadCustomProducts();
    const allProducts = [...remoteProducts, ...customProducts];
    console.log('getProducts returning:', allProducts.length, 'products');
    return allProducts;
  } catch (error) {
    console.warn('Backend not available, using only local products:', error.message);
    const localProducts = loadCustomProducts();
    console.log('getProducts returning local products:', localProducts.length, 'products');
    return localProducts;
  }
};

export const getCategories = async () => {
  try {
    const data = await fetchJson(CATEGORIES_ENDPOINT);
    console.log('Raw categories data:', data);
    let categoriesArray = [];
    if (Array.isArray(data)) {
      categoriesArray = data;
    } else if (data && Array.isArray(data.data)) {
      categoriesArray = data.data;
    } else if (data && Array.isArray(data.categories)) {
      categoriesArray = data.categories;
    }

    console.log('Processed categories array:', categoriesArray);

    const normalizedCategories = categoriesArray.map(c => ({
      id: c.categoriesId || c.categories_id || c.categoryId || c.category_id,
      name: c.name || c.category || c.categoryName || c.title,
      description: c.description || ''
    }));

    console.log('Normalized categories:', normalizedCategories);
    return normalizedCategories;
  } catch (error) {
    console.warn('Categories API failed -> returning empty list', error.message);
    return [];
  }
};

export const getProductById = async (id) => {
  const products = await getProducts();
  const product = products.find(
    (item) => String(item.id) === String(id),
  );
  if (!product) {
    throw new Error('Product not found');
  }
  return product;
};

export const getProductsByCategory = async (categoryId) => {
  if (!categoryId) {
    return getProducts();
  }

  const products = await getProducts();
  return products.filter(
    (product) => String(product.categoryId) === String(categoryId),
  );
};

export const searchProducts = async (query) => {
  const products = await getProducts();
  if (!query?.trim()) {
    return products;
  }

  const lowered = query.trim().toLowerCase();
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowered) ||
      product.description.toLowerCase().includes(lowered) ||
      product.categoryName.toLowerCase().includes(lowered),
  );
};


export const saveProduct = async (product) => {
  try {
      console.log(`Attempting to add product: ${product.name} to ${API_BASE_URL}/products/add`);
      const response = await fetch(`${API_BASE_URL}/products/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      });

      console.log(`Response status for ${product.name}: ${response.status}`);

      if (response.ok) {
        const result = await response.json();
        console.log(`Successfully added ${product.name}:`, result);
      
      } else {
        const errorText = await response.text();
        console.error(`Failed to add ${product.name}. Status: ${response.status}, Response: ${errorText}`);
      }
    } catch (error) {
      console.error(`Error adding ${product.name}:`, error);
    } 
};


export const updateProduct = async (productsId, updatedProduct) => {
  const idToUse = productsId?.toString?.() ?? String(productsId);

  try {
    console.log(`Attempting to update product ${idToUse}`);
    console.log('URL:', `${API_BASE_URL}/products/update/${idToUse}`);
    console.log('Full update payload:', updatedProduct);
    console.log('Category fields in payload:', {
      category: updatedProduct.category,
      categori_id: updatedProduct.categori_id,
      categoryId: updatedProduct.categoryId,
      category_id: updatedProduct.category_id
    });

    const response = await fetch(`${API_BASE_URL}/products/update/${idToUse}`, {
      method: 'PUT',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedProduct),
    });

    console.log('Response status:', response.status);

    if (response.ok) {
      try {
        const json = await response.json();
        console.log('Backend update response:', json);
      } catch {
        console.log('No JSON body from update response.');
      }
      return true;
    } else {
      const errorText = await response.text();
      console.error(`Backend update failed - Status: ${response.status}, Error: ${errorText}`);
      throw new Error(`Update failed: ${response.status} - ${errorText}`);
    }
  } catch (error) {
    console.warn('Backend update failed, trying local fallback:', error.message);
    
    const customProducts = loadCustomProducts();
    const index = customProducts.findIndex(
      (product) => String(product.id) === String(idToUse),
    );

    if (index === -1) {
      throw new Error('Only locally added products can be edited or product not found.');
    }

    const merged = normalizeProduct({
      ...customProducts[index],
      ...updatedProduct,
      id: customProducts[index].id,
    });

    customProducts[index] = merged;
    saveCustomProducts(customProducts);
    console.log(`Successfully updated product ${idToUse} in local storage`);
    return merged;
  }
};


export const saveAllProducts = async (products) => {
  if (!Array.isArray(products)) {
    return [];
  }
  const normalized = products.map(normalizeProduct);
  saveCustomProducts(normalized);
  return normalized;
};

export const addProductToCart = async ({
  productsId,
  totalAmount,
  quantity = 1,
  userId = '1',
}) => {
  if (!productsId) {
    throw new Error('productsId is required to add item to cart.');
  }

  const endpoint = `${CART_ADD_ENDPOINT}?userId=${encodeURIComponent(userId)}`;
  const payload = {
    productsId,
    totalAmount,
    quantity,
  };

  return postJson(endpoint, payload);
};

const PROFILE_KEY_PREFIX = 'profile:';

const getProfileKey = (email) => `${PROFILE_KEY_PREFIX}${email}`;

export const getUserProfile = (email) => {
  if (!email) return null;
  try {
    const raw = localStorage.getItem(getProfileKey(email));
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error('Failed to read profile', e);
    return null;
  }
};

export const saveUserProfile = (email, profile) => {
  if (!email) throw new Error('Email is required to save profile');
  try {
    localStorage.setItem(getProfileKey(email), JSON.stringify(profile));
    return true;
  } catch (e) {
    console.error('Failed to save profile', e);
    return false;
  }
};

export const addToCart = async (product, userId = 1) => {
  try {
    const response = await fetch(`${API_BASE_URL}/cart/add?userId=${userId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        productsId: product.id,
        quantity: 1,
        product: product
      }),
    });

    if (!response.ok) {
      throw new Error(`Failed to add to cart. Status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error adding to cart:', error);
    throw error;
  }
};

export const testBackendConnection = async () => {
  try {
    console.log('Testing backend connection...');
    const response = await fetch(`${API_BASE_URL}/products/fetchall`);
    console.log('Backend test response status:', response.status);
    if (response.ok) {
      const data = await response.json();
      console.log('Backend is reachable. Products endpoint returned:', data);
      return { success: true, data };
    } else {
      console.error('Backend test failed with status:', response.status);
      return { success: false, error: `Status: ${response.status}` };
    }
  } catch (error) {
    console.error('Backend connection test failed:', error);
    return { success: false, error: error.message };
  }
};

export const addSampleProductsToDatabase = async () => {

  const results = [];

  for (const product of sampleProducts) {
    try {
      console.log(`Attempting to add product: ${product.name} to ${API_BASE_URL}/products/add`);
      const response = await fetch(`${API_BASE_URL}/products/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product), 
      });

      console.log(`Response status for ${product.name}: ${response.status}`);

      if (response.ok) {
        const result = await response.json();
        console.log(`Successfully added ${product.name}:`, result);
        results.push({ success: true, product: product.name, data: result });
      } else {
        const errorText = await response.text();
        console.error(`Failed to add ${product.name}. Status: ${response.status}, Response: ${errorText}`);
        results.push({ success: false, product: product.name, error: `Status: ${response.status}, Response: ${errorText}` });
      }
    } catch (error) {
      console.error(`Error adding ${product.name}:`, error);
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        console.log(`Backend not available, storing ${product.name} locally`);
        const localProduct = normalizeProduct(product);
        const customProducts = loadCustomProducts();
        const existingIndex = customProducts.findIndex(p => p.name === localProduct.name);
        if (existingIndex === -1) {
          customProducts.push(localProduct);
          saveCustomProducts(customProducts);
          results.push({ success: true, product: product.name, data: localProduct, storedLocally: true });
        } else {
          results.push({ success: false, product: product.name, error: 'Product already exists locally' });
        }
      } else {
        results.push({ success: false, product: product.name, error: error.message });
      }
    }
  }

  return results;
};
