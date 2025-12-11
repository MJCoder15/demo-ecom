export interface Order {
  id: string;
  customerId: string;
  productName: string;
  productDescription: string;
  imageUrl: string;
  price: number;
  date: string;
  status: 'Delivered' | 'Processing' | 'Shipped';
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  location: string;
  avatar: string;
}

export const customers: Customer[] = [
  {
    id: "101",
    name: "Michael Johnson",
    email: "michael.j@gmail.com",
    location: "New York, USA",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: "102",
    name: "Sarah Williams",
    email: "sarah.w@hotmail.com",
    location: "London, UK",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: "103",
    name: "David Chen",
    email: "david.chen@tech.io",
    location: "San Francisco, USA",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: "104",
    name: "Emily Davis",
    email: "emily.d22@yahoo.com",
    location: "Toronto, Canada",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: "105",
    name: "Juan Rodriguez",
    email: "juan.r@outlook.com",
    location: "Madrid, Spain",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: "106",
    name: "Priya Patel",
    email: "priya.p@gmail.com",
    location: "Mumbai, India",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: "107",
    name: "Robert Fox",
    email: "rob.fox@company.net",
    location: "Chicago, USA",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: "108",
    name: "Lisa Anderson",
    email: "lisa.anderson@design.co",
    location: "Berlin, Germany",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: "109",
    name: "James Wilson",
    email: "j.wilson@school.edu",
    location: "Melbourne, Australia",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: "110",
    name: "Maria Garcia",
    email: "m.garcia@realestate.com",
    location: "Mexico City, Mexico",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces"
  }
];

export const orders: Order[] = [
  // Michael's Orders
  {
    id: "ORD-7782",
    customerId: "101",
    productName: "Sony WH-1000XM5 Headphones",
    productDescription: "Premium wireless noise-canceling headphones with industry-leading sound quality and exceptional battery life. Features advanced noise cancellation technology and crystal-clear call quality.",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    price: 348.00,
    date: "15/10/2025",
    status: 'Delivered'
  },
  {
    id: "ORD-7783",
    customerId: "101",
    productName: "Mechanical Keyboard Keycaps",
    productDescription: "High-quality PBT double-shot keycaps designed for mechanical keyboards. Durable, fade-resistant, and available in various color schemes for customization enthusiasts.",
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop",
    price: 45.99,
    date: "02/11/2025",
    status: 'Shipped'
  },
  // Sarah's Orders
  {
    id: "ORD-9921",
    customerId: "102",
    productName: "MacBook Pro M3",
    productDescription: "Powerful 14-inch MacBook Pro featuring the revolutionary M3 chip. Delivers exceptional performance for professional work with stunning Liquid Retina XDR display and all-day battery life.",
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    price: 1999.00,
    date: "01/12/2025",
    status: 'Processing'
  },
  // David's Orders
  {
    id: "ORD-3321",
    customerId: "103",
    productName: "Samsung 49\" Odyssey Monitor",
    productDescription: "Ultra-wide curved gaming monitor with 49-inch QLED display, 240Hz refresh rate, and 1ms response time. Perfect for immersive gaming and multitasking with stunning visuals.",
    imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
    price: 1299.99,
    date: "20/09/2025",
    status: 'Delivered'
  },
  {
    id: "ORD-3324",
    customerId: "103",
    productName: "Logitech MX Master 3S",
    productDescription: "Advanced wireless mouse designed for productivity. Features precision tracking, customizable buttons, and ergonomic design. Perfect for professionals and power users.",
    imageUrl: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
    price: 99.00,
    date: "15/11/2025",
    status: 'Delivered'
  },
  // Emily's Orders
  {
    id: "ORD-1120",
    customerId: "104",
    productName: "IKEA Standing Desk",
    productDescription: "Electric height-adjustable standing desk with smooth motorized lift system. Promotes better posture and productivity with memory presets for your preferred heights.",
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    price: 450.00,
    date: "05/12/2025",
    status: 'Shipped'
  },
  // Juan's Orders
  {
    id: "ORD-5541",
    customerId: "105",
    productName: "PlayStation 5 Console",
    productDescription: "Next-generation gaming console with lightning-fast SSD, ray tracing, and 4K gaming capabilities. Includes DualSense wireless controller with haptic feedback.",
    imageUrl: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&h=400&fit=crop",
    price: 499.00,
    date: "28/11/2025",
    status: 'Shipped'
  },
  // Priya's Orders
  {
    id: "ORD-8812",
    customerId: "106",
    productName: "iPhone 15 Pro Max",
    productDescription: "Flagship smartphone with titanium design, A17 Pro chip, and advanced camera system. Features 6.7-inch Super Retina XDR display and all-day battery life.",
    imageUrl: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop",
    price: 1199.00,
    date: "30/10/2025",
    status: 'Delivered'
  },
  {
    id: "ORD-8813",
    customerId: "106",
    productName: "Apple Watch Ultra 2",
    productDescription: "Premium smartwatch built for extreme adventures. Features titanium case, brightest display ever, and advanced fitness tracking with precision GPS.",
    imageUrl: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=400&h=400&fit=crop",
    price: 799.00,
    date: "05/11/2025",
    status: 'Processing'
  },
  // Robert's Orders
  {
    id: "ORD-6632",
    customerId: "107",
    productName: "Nike Air Jordan 1",
    productDescription: "Iconic basketball sneakers with classic high-top design. Features premium leather construction, Air-Sole cushioning, and timeless style that never goes out of fashion.",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    price: 180.00,
    date: "02/12/2025",
    status: 'Delivered'
  }
];