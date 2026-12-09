import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  isBlogPage = false;
  constructor(private router: Router) {

    this.isBlogPage = this.router.url.startsWith('/blog');

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd)
      )
      .subscribe(event => {
        this.isBlogPage =
          event.urlAfterRedirects === '/blog' ||
          event.urlAfterRedirects.startsWith('/blog/');
      });
  }
}
