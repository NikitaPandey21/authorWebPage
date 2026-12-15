import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { BookDetailComponent } from './book-detail/book-detail.component';
import { AboutComponent } from './about/about.component';
import { ContactUsComponent } from './contact-us/contact-us.component'
import { NotFoundComponent } from './not-found/not-found.component'
import { BlogHomeComponent } from './blog/pages/blog-home/blog-home.component'
import { BlogArticleComponent } from './blog/pages/blog-article/blog-article.component'

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, 
  { path: 'home', component: HomeComponent },
  { path: 'books', component: BookDetailComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactUsComponent },
  { path: 'blog', component: BlogHomeComponent},
  { path: 'blog/:slug', component: BlogArticleComponent},
  { path: '**', component: NotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
     scrollPositionRestoration: 'top',
     scrollOffset: [0, 0]
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
