const fs = require('fs');
const path = require('path');

const mockDir = path.join(__dirname, '..', 'mock');
if (!fs.existsSync(mockDir)) {
  fs.mkdirSync(mockDir, { recursive: true });
}

// User password hashes
const adminHash = "$2b$10$a6kQeWZkw0Y.hG6/Wm12UOJNSckcZiulDo9XZyfvkeMmvGYwGOaMu"; // admin123
const farmerHash = "$2b$10$gxjzWFy1Slv9yBZNr1cVrehSYfaubMY8wp5LH7rUyMY2CIcKIjG3e"; // farmer123
const buyerHash = "$2b$10$gxjzWFy1Slv9yBZNr1cVrehSYfaubMY8wp5LH7rUyMY2CIcKIjG3e"; // buyer123

const users = [
  {
    id: "admin-uuid",
    name: "Admin User",
    email: "admin@farmmarket.com",
    password_hash: adminHash,
    role: "admin",
    phone: "+1234567890",
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: "farmer-john-uuid",
    name: "John Smith",
    email: "john@farmmarket.com",
    password_hash: farmerHash,
    role: "farmer",
    phone: "+1234567891",
    address: "123 Farm Road, Rural County, State 12345",
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: "farmer-sarah-uuid",
    name: "Sarah Johnson",
    email: "sarah@farmmarket.com",
    password_hash: farmerHash,
    role: "farmer",
    phone: "+1234567892",
    address: "456 Green Valley, Farm Town, State 12346",
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: "buyer-alice-uuid",
    name: "Alice Brown",
    email: "alice@example.com",
    password_hash: buyerHash,
    role: "buyer",
    phone: "+1234567893",
    address: "789 City Street, Urban Area, State 12347",
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: "buyer-bob-uuid",
    name: "Bob Wilson",
    email: "bob@example.com",
    password_hash: buyerHash,
    role: "buyer",
    phone: "+1234567894",
    address: "321 Suburb Lane, Residential Area, State 12348",
    is_active: true,
    created_at: new Date().toISOString()
  }
];

const products = [
  {
    id: "product-tomato-uuid",
    farmer_id: "farmer-john-uuid",
    title: "Fresh Organic Tomatoes",
    description: "Vine-ripened organic tomatoes, perfect for salads and cooking",
    price: 4.99,
    stock: 50,
    category: "vegetables",
    photos: ["/images/tomatoes.jpg"],
    unit: "kg",
    is_organic: true,
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: "product-corn-uuid",
    farmer_id: "farmer-john-uuid",
    title: "Sweet Corn",
    description: "Fresh sweet corn, harvested daily",
    price: 3.49,
    stock: 30,
    category: "vegetables",
    photos: ["/images/corn.jpg"],
    unit: "piece",
    is_organic: false,
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: "product-apple-uuid",
    farmer_id: "farmer-sarah-uuid",
    title: "Organic Apples",
    description: "Crisp and sweet organic apples from our orchard",
    price: 5.99,
    stock: 40,
    category: "fruits",
    photos: ["/images/apples.jpg"],
    unit: "kg",
    is_organic: true,
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: "product-milk-uuid",
    farmer_id: "farmer-sarah-uuid",
    title: "Fresh Milk",
    description: "Farm-fresh whole milk from grass-fed cows",
    price: 3.99,
    stock: 20,
    category: "dairy",
    photos: ["/images/milk.jpg"],
    unit: "liter",
    is_organic: true,
    is_active: true,
    created_at: new Date().toISOString()
  }
];

const categories = [
  {
    id: "vegetables",
    name: "Fresh Vegetables",
    image: "/fresh-vegetables.png",
    productCount: 45
  },
  {
    id: "fruits",
    name: "Fruits",
    image: "/fresh-fruits.png",
    productCount: 32
  },
  {
    id: "grains",
    name: "Grains & Cereals",
    image: "/grains-cereals.png",
    productCount: 28
  },
  {
    id: "dairy",
    name: "Dairy Products",
    image: "/assorted-dairy.png",
    productCount: 18
  },
  {
    id: "herbs",
    name: "Herbs & Spices",
    image: "/herbs-and-spices.png",
    productCount: 24
  },
  {
    id: "organic",
    name: "Organic Produce",
    image: "/organic-produce-display.png",
    productCount: 36
  }
];

const orders = [
  {
    id: "order-1-uuid",
    buyer_id: "buyer-alice-uuid",
    farmer_id: "farmer-john-uuid",
    status: "delivered",
    total_price: 14.97,
    delivery_address: "789 City Street, Urban Area, State 12347",
    payment_status: "paid",
    razorpay_payment_id: "pay_mock_12345",
    commission_amount: 1.05,
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString()
  }
];

const orderItems = [
  {
    id: "oi-1-uuid",
    order_id: "order-1-uuid",
    product_id: "product-tomato-uuid",
    quantity: 2,
    price_per_unit: 4.99,
    total_price: 9.98
  },
  {
    id: "oi-2-uuid",
    order_id: "order-1-uuid",
    product_id: "product-corn-uuid",
    quantity: 1,
    price_per_unit: 4.99,
    total_price: 4.99
  }
];

const reviews = [
  {
    id: "rev-1-uuid",
    product_id: "product-tomato-uuid",
    buyer_id: "buyer-alice-uuid",
    order_id: "order-1-uuid",
    rating: 5,
    comment: "Excellent quality tomatoes! Very fresh and tasty.",
    is_verified: true,
    created_at: new Date().toISOString()
  },
  {
    id: "rev-2-uuid",
    product_id: "product-apple-uuid",
    buyer_id: "buyer-bob-uuid",
    rating: 4,
    comment: "Good apples, but could be a bit sweeter.",
    is_verified: false,
    created_at: new Date().toISOString()
  }
];

const farmerProfiles = [
  {
    id: "farmer-john-uuid",
    name: "Green Valley Farm",
    description: "Family-owned organic farm committed to sustainable agriculture and providing the freshest produce to our community.",
    location: "Sonoma County, CA",
    established: "2003",
    certifications: ["USDA Organic", "Certified Naturally Grown"],
    specialties: ["Organic Vegetables", "Heirloom Varieties"],
    rating: 4.8,
    reviewCount: 234,
    image: "/placeholder.svg?height=200&width=200&text=Green+Valley+Farm",
    products: ["product-tomato-uuid", "product-corn-uuid"],
    created_at: new Date().toISOString()
  },
  {
    id: "farmer-sarah-uuid",
    name: "Sunrise Orchard",
    description: "High-altitude orchard specializing in crisp, flavorful apples and stone fruits grown without synthetic pesticides.",
    location: "Hood River Valley, OR",
    established: "1995",
    certifications: ["USDA Organic", "Salmon-Safe"],
    specialties: ["Organic Fruits", "Heirloom Apples"],
    rating: 4.7,
    reviewCount: 156,
    image: "/placeholder.svg?height=200&width=200&text=Mountain+Orchard",
    products: ["product-apple-uuid", "product-milk-uuid"],
    created_at: new Date().toISOString()
  }
];

fs.writeFileSync(path.join(mockDir, 'users.json'), JSON.stringify(users, null, 2));
fs.writeFileSync(path.join(mockDir, 'products.json'), JSON.stringify(products, null, 2));
fs.writeFileSync(path.join(mockDir, 'categories.json'), JSON.stringify(categories, null, 2));
fs.writeFileSync(path.join(mockDir, 'orders.json'), JSON.stringify(orders, null, 2));
fs.writeFileSync(path.join(mockDir, 'order_items.json'), JSON.stringify(orderItems, null, 2));
fs.writeFileSync(path.join(mockDir, 'reviews.json'), JSON.stringify(reviews, null, 2));
fs.writeFileSync(path.join(mockDir, 'farmer_profiles.json'), JSON.stringify(farmerProfiles, null, 2));

// Initialize empty lists for others
fs.writeFileSync(path.join(mockDir, 'cart_items.json'), JSON.stringify([], null, 2));
fs.writeFileSync(path.join(mockDir, 'disputes.json'), JSON.stringify([], null, 2));
fs.writeFileSync(path.join(mockDir, 'admin_actions.json'), JSON.stringify([], null, 2));
fs.writeFileSync(path.join(mockDir, 'subscriptions.json'), JSON.stringify([], null, 2));
fs.writeFileSync(path.join(mockDir, 'messages.json'), JSON.stringify([], null, 2));
fs.writeFileSync(path.join(mockDir, 'notifications.json'), JSON.stringify([], null, 2));

console.log("Mock data set up successfully!");
