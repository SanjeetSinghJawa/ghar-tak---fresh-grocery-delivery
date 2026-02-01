
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './bottom-nav.component.html'
})
export class BottomNavComponent implements OnInit {
  activeRoute = '';

  constructor(private router: Router, private cdr: ChangeDetectorRef) {
    // Initialize immediately to avoid initial change detection error
    this.activeRoute = this.router.url;
  }

  ngOnInit() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.activeRoute = event.urlAfterRedirects;
      // Manually trigger detection to ensure UI stays in sync with router state
      this.cdr.detectChanges();
    });
  }

  navigate(path: string) {
    this.router.navigate([path]);
  }
}
