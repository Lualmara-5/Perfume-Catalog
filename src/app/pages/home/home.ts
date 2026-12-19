import { Component } from '@angular/core';

import { Hero } from '../../features/home/hero/hero';
import { Benefits } from '../../features/home/benefits/benefits';
import { Explore } from '../../features/home/explore/explore';
import { Doubts } from '../../features/home/doubts/doubts';
import { FeaturedFragrances } from '../../features/home/featured-fragrances/featured-fragrances';
import { ShopByOccasion } from '../../features/home/shop-by-occasion/shop-by-occasion';
import { ShopByScent } from '../../features/home/shop-by-scent/shop-by-scent';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Hero, FeaturedFragrances, ShopByOccasion, ShopByScent, Benefits, Explore, Doubts],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
