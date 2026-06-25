import laptop from "../assets/laptop.jpg";
import phone from "../assets/phone.jpg";
import shoes from "../assets/shoes.jpg";
import watch from "../assets/watch.jpg";
import headphone from "../assets/headphone.jpg";
import earbuds from "../assets/earbuds.jpg";
import mouse from "../assets/mouse.jpg";
import keyboard from "../assets/keyboard.jpg";

const products = [
  {
    id: 1,
    name: "HP Pavilion Laptop",
    price: 65000,
    category: "Electronics",
    rating: 4.8,
    image: laptop,
    description: "Powerful laptop with Intel Core i5 processor, 16GB RAM, and 512GB SSD.",
  },
  {
    id: 2,
    name: "Samsung Galaxy Phone",
    price: 25000,
    category: "Mobiles",
    rating: 4.6,
    image: phone,
    description: "6.5-inch AMOLED display, 128GB storage, and long-lasting battery.",
  },
  {
    id: 3,
    name: "Nike Running Shoes",
    price: 3500,
    category: "Fashion",
    rating: 4.5,
    image: shoes,
    description: "Comfortable running shoes with lightweight cushioning.",
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 5000,
    category: "Accessories",
    rating: 4.4,
    image: watch,
    description: "Track fitness, heart rate, sleep, and receive notifications.",
  },
  {
    id: 5,
    name: "Sony Headphones",
    price: 1500,
    category: "Accessories",
    rating: 4.7,
    image: headphone,
    description: "High-quality sound with noise isolation and deep bass.",
  },
  {
    id: 6,
    name: "Wireless Earbuds",
    price: 1000,
    category: "Accessories",
    rating: 4.3,
    image: earbuds,
    description: "Bluetooth earbuds with crystal-clear sound and fast charging.",
  },
  {
    id: 7,
    name: "Gaming Mouse",
    price: 300,
    category: "Electronics",
    rating: 4.5,
    image: mouse,
    description: "Ergonomic gaming mouse with RGB lighting and adjustable DPI.",
  },
  {
    id: 8,
    name: "Mechanical Keyboard",
    price: 2999,
    category: "Electronics",
    rating: 4.8,
    image: keyboard,
    description: "RGB mechanical keyboard with blue switches for gamers.",
  },
  {
    id: 9,
    name: "Leather Wallet",
    price: 500,
    category: "Fashion",
    rating: 4.2,
    image: "https://m.media-amazon.com/images/I/61g8WfWGs2L._SL1350_.jpg",
    description: "Premium leather wallet with multiple card slots.",
  },
  {
    id: 10,
    name: "Stylish Sunglasses",
    price: 280,
    category: "Fashion",
    rating: 4.1,
    image: "https://m.media-amazon.com/images/I/41yqM8NP0qL._SX679_.jpg",
    description: "UV-protected sunglasses with a stylish design.",
  },
  {
    id: 11,
    name: "Travel Backpack",
    price: 850,
    category: "Fashion",
    rating: 4.4,
    image: "https://m.media-amazon.com/images/I/71maWXZscfL._SL1500_.jpg",
    description: "Water-resistant backpack with a spacious laptop compartment.",
  },
  {
    id: 12,
    name: "Mi Power Bank 20000mAh",
    price: 5000,
    category: "Electronics",
    rating: 4.6,
    image: "https://m.media-amazon.com/images/I/81ro+knV+HL._SL1500_.jpg",
    description: "Fast charging power bank with dual USB output and 20000mAh capacity.",
  },
];

export default products;