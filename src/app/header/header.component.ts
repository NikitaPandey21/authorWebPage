import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Renderer2, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})

export class HeaderComponent {
  isMenuOpen = false;
  isBlogPage = false;
  isBlogArticlePage = false;

  constructor(
    private router: Router,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document) {

    // Check the current URL when the page loads
    this.updateHeader(this.router.url);

    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe((event: any) => {
        this.updateHeader(event.urlAfterRedirects);
        // Close mobile menu after navigation
        if (this.isMenuOpen) {
          this.toggleMenu();
        }
      });
  }

  updateHeader(url: string): void {
    this.isBlogPage = url === '/blog' || url.startsWith('/blog/');

    this.isBlogArticlePage =
      url.startsWith('/blog/') && url !== '/blog';
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
  }
}
