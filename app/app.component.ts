
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { BottomNavComponent } from './components/bottom-nav/bottom-nav.component';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, IonicModule, BottomNavComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  showNav = false;

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      // Hide navigation on auth pages and cart for a cleaner full-screen experience
      const hiddenRoutes = ['/login', '/signup', '/cart'];
      const currentUrl = event.urlAfterRedirects || '';
      this.showNav = !hiddenRoutes.some(route => currentUrl.startsWith(route));
    });
  }
}
