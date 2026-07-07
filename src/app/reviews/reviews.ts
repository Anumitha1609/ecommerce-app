import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Review {
  id: number;
  stars: number;
  text: string;
  name: string;
  role: string;
  avatar: string;
}

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reviews.html',
  styleUrls: ['./reviews.css']
})
export class Reviews {
  currentSlide = 0;

  reviews: Review[] = [
    {
      id: 1,
      stars: 5,
      text: 'Absolutely loved every bite! The truffle pasta melted in my mouth and the service was lightning fast. Will definitely be back every weekend.',
      name: 'Aria Bennett',
      role: 'Food Enthusiast',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
    },
    {
      id: 2,
      stars: 5,
      text: 'Best smash burger in the city, hands down. Crispy edges, juicy inside and that special sauce is addictive. My whole family orders from here weekly.',
      name: 'Liam Torres',
      role: 'Regular Customer',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    {
      id: 3,
      stars: 5,
      text: 'Ordered delivery for a team lunch and everyone was impressed. Hot, fresh, well-packaged and arrived in under 25 minutes. Our new go-to catering spot!',
      name: 'Sophie Nguyen',
      role: 'Corporate Client',
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg'
    },
    {
      id: 4,
      stars: 5,
      text: 'The Nutella Lava Cake is otherworldly. Warm, gooey, with the perfect vanilla ice cream on the side. I dream about it constantly. 10/10 no hesitation.',
      name: 'Marcus Reid',
      role: 'Food Blogger',
      avatar: 'https://randomuser.me/api/portraits/men/75.jpg'
    },
    {
      id: 5,
      stars: 5,
      text: 'Nashville Hot Chicken wrap was a revelation. Fiery but balanced, and the guacamole cooled it perfectly. Portions are generous and prices are very fair.',
      name: 'Priya Sharma',
      role: 'Loyal Customer',
      avatar: 'https://randomuser.me/api/portraits/women/21.jpg'
    },
    {
      id: 6,
      stars: 5,
      text: 'Came here on a friend\'s recommendation and left completely blown away. The Margherita Royale with truffle oil is something else entirely. Perfection.',
      name: 'Ethan Cole',
      role: 'First-Time Visitor',
      avatar: 'https://randomuser.me/api/portraits/men/54.jpg'
    }
  ];

  get totalSlides(): number {
    return Math.ceil(this.reviews.length / 3);
  }

  get visibleReviews(): Review[] {
    const start = this.currentSlide * 3;
    return this.reviews.slice(start, start + 3);
  }

  get dots(): number[] {
    return Array.from({ length: this.totalSlides }, (_, i) => i);
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  getStars(count: number): number[] {
    return Array(count).fill(0);
  }
}