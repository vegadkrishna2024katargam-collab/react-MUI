export const productCategories = [
  'Electronics',
  'Fashion',
  'Sneakers',
  'Watches',
  'Gaming',
  'Furniture',
  'Beauty',
  'Accessories',
  'Smart Gadgets',
  'Sports',
  'Home Decor',
  'Audio Devices'
];

const categoryData = {
  Electronics: {
    brands: ['Apple', 'Samsung', 'Sony', 'Dell', 'Lenovo'],
    names: ['MacBook Air M3', 'Galaxy Tab Ultra', 'OLED Creator Monitor', 'XPS Studio Laptop', '4K Pocket Camera', 'Pro Dock Station', 'Smart LED Projector', 'Travel Power Bank', 'Designer Desk Lamp', 'UltraSlim Keyboard'],
    query: 'premium electronics'
  },
  Fashion: {
    brands: ['Zara Atelier', 'Hugo', 'Alo', 'Mango', 'COS'],
    names: ['Tailored Wool Blazer', 'Silk Relaxed Shirt', 'Minimal Trench Coat', 'Ribbed Knit Co-ord', 'Premium Denim Jacket', 'Satin Evening Dress', 'Urban Cargo Trousers', 'Cashmere Layer Hoodie', 'Monochrome Midi Skirt', 'Luxe Linen Overshirt'],
    query: 'premium fashion clothing'
  },
  Sneakers: {
    brands: ['Nike', 'Adidas', 'New Balance', 'Puma', 'Asics'],
    names: ['Air Zoom Velocity', 'Ultraboost Carbon', '990 Cloud Runner', 'Suede Court Classic', 'Gel Nimbus Studio', 'Retro Low Trainer', 'Aero Knit Runner', 'Platform Street Sneaker', 'Trail Flex Pro', 'Minimal Leather Sneaker'],
    query: 'premium sneakers'
  },
  Watches: {
    brands: ['Seiko', 'Tissot', 'Fossil', 'Citizen', 'Casio'],
    names: ['Automatic Steel Chrono', 'Ceramic Moonphase', 'Heritage Leather Dial', 'Solar Sport Chronograph', 'Classic Gold Mesh', 'Minimal Black Edition', 'Diver Pro 200', 'Rose Gold Milanese', 'Titanium Field Watch', 'Skeleton Luxe Watch'],
    query: 'luxury watch'
  },
  Gaming: {
    brands: ['Razer', 'Logitech G', 'SteelSeries', 'Xbox', 'PlayStation'],
    names: ['RGB Mechanical Keyboard', 'Pro Wireless Mouse', 'Nebula Game Console', 'Arcade Elite Controller', 'UltraWide Gaming Display', 'Streaming Capture Deck', 'Studio Gaming Chair', '7.1 Surround Headset', 'Portable Gaming Dock', 'Precision Mousepad XL'],
    query: 'gaming setup'
  },
  Furniture: {
    brands: ['West Elm', 'IKEA', 'Article', 'Herman Miller', 'Burrow'],
    names: ['Cloud Modular Sofa', 'Nordic Lounge Chair', 'Marble Coffee Table', 'Oak Studio Desk', 'Velvet Accent Chair', 'Walnut Media Console', 'Ergo Mesh Office Chair', 'Compact Bookshelf', 'Boucle Ottoman', 'Minimal Bedside Table'],
    query: 'modern furniture'
  },
  Beauty: {
    brands: ['Fenty', 'Glossier', 'Dior', 'The Ordinary', 'Kiehl\'s'],
    names: ['Radiance Skin Serum', 'Velvet Matte Lip Kit', 'Hydra Glow Cream', 'Botanical Cleanser Set', 'Signature Scent Duo', 'Mineral SPF Fluid', 'Rose Water Mist', 'Repair Night Mask', 'Silk Hair Elixir', 'Vitamin C Brightening Kit'],
    query: 'luxury skincare beauty'
  },
  Accessories: {
    brands: ['Coach', 'Ray-Ban', 'Kate Spade', 'Tumi', 'Fjallraven'],
    names: ['Astra Leather Tote', 'Cyan Lens Sunglasses', 'Compact Crossbody Bag', 'Aurora Pearl Necklace', 'Executive Card Wallet', 'Weekend Travel Duffel', 'Minimal Belt Set', 'Silk Square Scarf', 'Signature Backpack', 'Gold Hoop Earrings'],
    query: 'fashion accessories'
  },
  'Smart Gadgets': {
    brands: ['Google', 'Amazon', 'Anker', 'DJI', 'Nothing'],
    names: ['AI Home Hub', 'Smart Door Display', 'Mini Drone 4K', 'Wireless Charging Stand', 'Pocket Translator Pro', 'Smart Sleep Tracker', 'Digital Note Tablet', 'Bluetooth Finder Pack', 'Foldable Phone Stand', 'Portable UV Sanitizer'],
    query: 'smart gadget'
  },
  Sports: {
    brands: ['Nike Training', 'Adidas Performance', 'Under Armour', 'Decathlon', 'Wilson'],
    names: ['Pro Training Hoodie', 'Carbon Tennis Racket', 'Studio Yoga Mat', 'Hydro Steel Bottle', 'Compression Run Tights', 'Elite Gym Duffel', 'Smart Jump Rope', 'Trail Running Vest', 'Grip Training Gloves', 'Performance Football'],
    query: 'premium sports gear'
  },
  'Home Decor': {
    brands: ['H&M Home', 'CB2', 'Crate & Barrel', 'Muji', 'Zara Home'],
    names: ['Sculptural Ceramic Vase', 'Ambient Table Lantern', 'Woven Throw Blanket', 'Stoneware Dinner Set', 'Abstract Wall Canvas', 'Minimal Candle Trio', 'Marble Tray Set', 'Linen Cushion Pair', 'Brass Mirror Round', 'Textured Area Rug'],
    query: 'modern home decor'
  },
  'Audio Devices': {
    brands: ['Bose', 'Sony', 'JBL', 'Marshall', 'Sennheiser'],
    names: ['Noise Canceling Headphones', 'Studio Monitor Speaker', 'Portable Bass Speaker', 'Wireless Earbuds Pro', 'Vintage Bluetooth Speaker', 'Hi-Fi Soundbar', 'Podcast USB Microphone', 'Open-Ear Sport Buds', 'Desktop DAC Amp', 'Cinema Subwoofer Mini'],
    query: 'premium audio device'
  }
};

const stockOptions = ['In Stock', 'Low Stock', 'Preorder'];

export const products = productCategories.flatMap((category, categoryIndex) => {
  const config = categoryData[category];

  return config.names.map((name, index) => {
    const discount = [12, 18, 22, 8, 15, 25, 10, 30, 16, 20][index];
    const price = 59 + categoryIndex * 38 + index * 23;
    const oldPrice = Math.round(price / (1 - discount / 100));
    const brand = config.brands[index % config.brands.length];
    const rating = Number((4.15 + ((categoryIndex + index) % 8) * 0.1).toFixed(1));

    return {
      _id: `${category.toLowerCase().replace(/\s+/g, '-')}-${index + 1}`,
      name,
      brand,
      category,
      price,
      oldPrice,
      discount,
      rating,
      stockStatus: stockOptions[(categoryIndex + index) % stockOptions.length],
      description: `${brand} ${name} with premium materials, refined details, and a polished marketplace presentation.`,
      createdAt: Date.now() - (categoryIndex * 10 + index) * 86400000,
      images: [
        `https://source.unsplash.com/900x720/?${encodeURIComponent(`${config.query} ${name}`)}&sig=${categoryIndex}-${index}`
      ]
    };
  });
});

export const shopCategories = productCategories;
export const shopProducts = products;
