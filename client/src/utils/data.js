export const categories = ['Audio', 'Wearables', 'Gaming', 'Home', 'Fashion', 'Computing'];

export const featuredProducts = [
  {
    _id: 'p1',
    name: 'Auralux Pro Headphones',
    brand: 'Auralux',
    category: 'Audio',
    price: 249,
    rating: 4.8,
    countInStock: 18,
    images: ['https://assets-sb.thomann.de/f/49568/3286x3286/6061a38cfa/tps_1335_502765_september21663-502765n.jpg/m/1600x0/filters:quality(90)'],
    description: 'Adaptive noise cancellation, spatial audio, and all-day comfort in a premium matte finish.'
  },
  {
    _id: 'p2',
    name: 'Pulse X Smartwatch',
    brand: 'Pulse',
    category: 'Wearables',
    price: 189,
    rating: 4.7,
    countInStock: 32,
    images: ['https://images-static.nykaa.com/media/catalog/product/6/f/6fb221aPulseX_1.jpg?tr=w-500'],
    description: 'Health metrics, bright AMOLED display, and a titanium-style frame for everyday training.'
  },
  {
    _id: 'p3',
    name: 'NovaBook Air 14',
    brand: 'Nova',
    category: 'Computing',
    price: 1199,
    rating: 4.9,
    countInStock: 11,
    images: ['https://demo.dianjin-inc.com/wp-content/uploads/2024/10/product-1.jpg'],
    description: 'Thin performance laptop with an edge-to-edge display and creator-grade battery life.'
  },
  {
    _id: 'p4',
    name: 'Arcade One Controller',
    brand: 'Arcade',
    category: 'Gaming',
    price: 79,
    rating: 4.6,
    countInStock: 54,
    images: ['https://m.media-amazon.com/images/I/71DxULroA1S.jpg'],
    description: 'Low-latency wireless controller with remappable triggers and textured grips.'
  }
];

export const testimonials = [
  { name: 'Aarav Mehta', role: 'Founder', text: 'The dashboard feels fast, premium, and simple enough for our operations team.' },
  { name: 'Maya Shah', role: 'Designer', text: 'Product discovery is polished, responsive, and genuinely pleasant on mobile.' },
  { name: 'Ishaan Rao', role: 'Retail Lead', text: 'Admin workflows cover the essentials without burying the team in settings.' }
];

export const orders = [
  { id: 'ORD-1024', customer: 'Maya Shah', total: 438, status: 'Processing', payment: 'Paid' },
  { id: 'ORD-1025', customer: 'Aarav Mehta', total: 1199, status: 'Shipped', payment: 'Paid' },
  { id: 'ORD-1026', customer: 'Nina Kapoor', total: 79, status: 'Pending', payment: 'COD' }
];
