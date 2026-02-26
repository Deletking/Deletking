import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  template: `
    <header>
      <nav>
        <a routerLink="/" class="logo">QR Pro</a>
        <div class="links">
          <a routerLink="/">Generator</a>
          <a routerLink="/pricing">Pricing</a>
        </div>
      </nav>
    </header>

    <main>
      <router-outlet></router-outlet>
    </main>

    <footer>
      <p>&copy; 2026 QR Pro. All rights reserved.</p>
    </footer>
  `,
  styles: [`
    header { background: #fff; border-bottom: 1px solid #eee; padding: 1rem 2rem; }
    nav { display: flex; justify-content: space-between; align-items: center; max-width: 1000px; margin: 0 auto; }
    .logo { font-size: 1.5rem; font-weight: bold; color: #007bff; text-decoration: none; }
    .links a { margin-left: 1.5rem; text-decoration: none; color: #333; }
    .links a:hover { color: #007bff; }
    main { min-height: 80vh; }
    footer { text-align: center; padding: 2rem; border-top: 1px solid #eee; color: #666; margin-top: 3rem; }
  `]
})
export class App {
}
