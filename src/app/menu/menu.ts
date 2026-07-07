import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface MenuItem {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  badgeColor?: string;
  image: string;
  liked: boolean;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class Menu {
  activeCategory = 'All';
  categories = ['All', 'Burgers', 'Pizza', 'Chicken', 'Wraps', 'Desserts', 'Pasta'];
  cart: MenuItem[] = [];

  menuItems: MenuItem[] = [
    { id: 1, name: 'Classic Smash Burger', category: 'Burgers', description: 'Double smashed patty, cheddar, caramelized onions, pickles & special sauce', price: 14.99, originalPrice: 18.99, rating: 1, reviews: 128, badge: 'Hot', badgeColor: '#f39c12', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', liked: false },
    { id: 2, name: 'Margherita Royale', category: 'Pizza', description: 'San Marzano tomatoes, buffalo mozzarella, basil & truffle oil on sourdough', price: 19.99, originalPrice: 24.99, rating: 1, reviews: 95, badge: 'New', badgeColor: '#27ae60', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500', liked: false },
    { id: 3, name: 'Nashville Hot Chicken', category: 'Chicken', description: 'Crispy fried chicken in fiery Nashville spice blend with honey drizzle', price: 12.99, originalPrice: 16.99, rating: 1, reviews: 210, badge: 'Best Seller', badgeColor: '#c0392b', image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=500', liked: false },
    { id: 4, name: 'Loaded Fajita Wrap', category: 'Wraps', description: 'Grilled chicken, peppers, sour cream & guacamole in a warm tortilla', price: 10.99, originalPrice: undefined, rating: 1, reviews: 74, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500', liked: false },
    { id: 5, name: 'Nutella Lava Cake', category: 'Desserts', description: 'Molten chocolate cake with Nutella center, vanilla ice cream & caramel', price: 8.99, originalPrice: 11.99, rating: 1, reviews: 56, badge: 'New', badgeColor: '#27ae60', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500', liked: false },
    { id: 6, name: 'Truffle Mushroom Pasta', category: 'Pasta', description: 'Al dente tagliatelle, wild mushrooms, black truffle, parmesan & thyme', price: 16.99, originalPrice: undefined, rating: 1, reviews: 88, badge: "Chef's Pick", badgeColor: '#8e6b2e', image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=500', liked: false },
  ];

  get filteredItems(): MenuItem[] {
    return this.activeCategory === 'All'
      ? this.menuItems
      : this.menuItems.filter(item => item.category === this.activeCategory);
  }

  setCategory(cat: string) {
    this.activeCategory = cat;
  }

  toggleLike(item: MenuItem) {
    item.liked = !item.liked;
  }

  addToCart(item: MenuItem) {
    this.cart.push(item);
    alert(`${item.name} added to cart! 🛒`);
  }
}