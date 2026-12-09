import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})

export class HeaderComponent {
  isMenuOpen = false;
  isBlogPage = false;
  isBlogArticlePage = false;

  constructor(private router: Router) {

    // Check the current URL when the page loads
    this.updateHeader(this.router.url);

    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe((event: any) => {
        this.updateHeader(event.urlAfterRedirects);
      });
  }

  updateHeader(url: string): void {
    this.isBlogPage = url === '/blog' || url.startsWith('/blog/');

    this.isBlogArticlePage =
      url.startsWith('/blog/') && url !== '/blog';
  }
}
