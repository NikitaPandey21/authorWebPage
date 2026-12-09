
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { switchMap, map } from 'rxjs/operators';
import { ReadingTimeService } from '../../services/reading-time.service';

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: number;
  featured?: boolean;
  contentFile: string;
}

@Component({
  selector: 'app-blog-article',
  templateUrl: './blog-article.component.html',
  styleUrls: ['./blog-article.component.scss']
})
export class BlogArticleComponent implements OnInit {

  post?: BlogPost;
  articleContent = '';
  loading = true;
  errorMessage = '';
  readingTime = 0;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private readingTimeService: ReadingTimeService
  ) {}

  ngOnInit(): void {

    this.route.paramMap.pipe(

      switchMap(params => {
        const slug = params.get('slug');

        if (!slug) {
          throw new Error('Article slug not found');
        }

        return this.http.get<BlogPost[]>('assets/blog/data/posts.json').pipe(

          map(posts => posts.find(p => p.slug === slug)),

          switchMap(post => {
            if (!post) {
              throw new Error('Article not found');
            }

            this.post = post;

            return this.http.get(post.contentFile, {
              responseType: 'text'
            });
          })
        );
      })

    ).subscribe({
      next: content => {
        this.articleContent = content;
        this.readingTime = this.readingTimeService.calculateReadTime(content);
        this.loading = false;
      },
      error: error => {
        console.error('Article loading failed:', error);
        this.errorMessage = 'Unable to load this story.';
        this.loading = false;
      }
    });

  }

  // Share Button

  isShareMenuOpen = false;
  copiedMessage = '';

  async shareArticle(): Promise<void> {
    const url = window.location.href;
    const title = this.post?.title || 'Read this article';
    const text = `${title} - ${url}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: title,
          url: url
        });
      } catch (error: any) {
        // Ignore cancellation by the user.
        if (error.name !== 'AbortError') {
          this.isShareMenuOpen = true;
        }
      }
    } else {
      this.isShareMenuOpen = !this.isShareMenuOpen;
    }
  }

  get encodedUrl(): string {
    return encodeURIComponent(window.location.href);
  }

  get encodedTitle(): string {
    return encodeURIComponent(this.post?.title || 'Read this article');
  }

  async copyArticleLink(): Promise<void> {
    try {
      await navigator.clipboard.writeText(window.location.href);
      this.copiedMessage = 'Link copied!';
      this.isShareMenuOpen = false;

      setTimeout(() => {
        this.copiedMessage = '';
      }, 2500);

    } catch (error) {
      this.copiedMessage = 'Unable to copy link. Please copy the URL manually.';
    }
  }

}
