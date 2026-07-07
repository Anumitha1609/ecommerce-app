import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About {
  features = [
    {
      icon: '🌿',
      bg: '#fce8e6',
      title: 'Farm-to-Table Philosophy',
      desc: 'Every ingredient is sourced directly from local farms within 50 miles. No shortcuts, no compromises.'
    },
    {
      icon: '🏆',
      bg: '#fff3e0',
      title: 'Award-Winning Chefs',
      desc: 'Our kitchen is led by chefs trained in Paris and Tokyo, bringing world-class technique to every plate.'
    },
    {
      icon: '⚡',
      bg: '#e8f5e9',
      title: 'Ready in 20 Minutes',
      desc: 'Whether dine-in or delivery, your food arrives hot, fresh, and exactly as you imagined it.'
    }
  ];
}