let products = {};
let skuIndex = {};
let currentId = 1;

// CREATE PRODUCT
function createProduct(data) {
  const { name, sku, image_urls = [], video_urls = [] } = data;

  // Validation
  if (!name || name.trim() === "") {
    return { error: "Name is required" };
  }

  if (!sku || sku.trim() === "") {
    return { error: "SKU is required" };
  }

  if (skuIndex[sku]) {
    return { error: "SKU must be unique", status: 409 };
  }

  const id = String(currentId++);

  const newProduct = {
    id,
    name,
    sku,
    image_urls,
    video_urls,
    created_at: new Date().toISOString(),
  };

  products[id] = newProduct;
  skuIndex[sku] = id;

  return { product: newProduct };
}

// GET PRODUCTS (LIST - OPTIMIZED)
function getProducts(limit = 10, offset = 0) {
  const allProducts = Object.values(products);

  const paginated = allProducts.slice(offset, offset + limit);

  // IMPORTANT: Do NOT return full image/video arrays
  const result = paginated.map((p) => ({
    id: p.id,
    name: p.name,
    sku: p.sku,
    image_count: p.image_urls.length,
    video_count: p.video_urls.length,
    created_at: p.created_at,
  }));

  return result;
}
function getProductById(id) {
  const product = products[id];

  if (!product) {
    return { error: "Product not found", status: 404 };
  }

  return { product };
}
function addMediaToProduct(id, data) {
  const product = products[id];

  if (!product) {
    return { error: "Product not found", status: 404 };
  }

  const { image_urls = [], video_urls = [] } = data;

  if (image_urls.length === 0 && video_urls.length === 0) {
    return { error: "At least one of image_urls or video_urls is required" };
  }

  // Remove duplicates
  product.image_urls = [...new Set([...product.image_urls, ...image_urls])];
  product.video_urls = [...new Set([...product.video_urls, ...video_urls])];

  return { product };
}
module.exports = {
  createProduct,
  getProducts,
  getProductById,
  addMediaToProduct,
};