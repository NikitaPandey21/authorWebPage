import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ReadingTimeService } from '../../services/reading-time.service';

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  image: string;
  readTime: number;
  date: string;
  featured?: boolean;
  contentFile?: string;
}

@Component({
  selector: 'app-blog-home',
  templateUrl: './blog-home.component.html',
  styleUrls: ['./blog-home.component.scss']
})
export class BlogHomeComponent implements OnInit {

  posts: BlogPost[] = [];
  readingTimes: { [slug: string]: number } = {};

  categories: string[] = [
    'All Stories',
    'Random Thoughts',
    'Travel Diaries'
  ];

  selectedCategory = 'All Stories';

  constructor(private http: HttpClient,
    private readingTimeService: ReadingTimeService
  ) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.http.get<BlogPost[]>('assets/blog/data/posts.json')
      .subscribe({
        next: (data) => {
          this.posts = data;
          this.posts.forEach(post => {
          this.http.get(post.contentFile!, { responseType: 'text' })
            .subscribe({
              next: (content) => {
                this.readingTimes[post.slug] =
                this.readingTimeService.calculateReadTime(content);
              },
              error: (error) => {
                console.error(
                  'Unable to load article:', post.slug, error
                );
              }
            });
          });
        },
        error: (error) => {
          console.error('Error loading blog posts:', error);
        }
      });
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  get featuredPost(): BlogPost | undefined {
    return this.posts.find(post => post.featured);
  }

  get latestPosts(): BlogPost[] {
    return [...this.posts]
      .filter(post => !post.featured)
      .sort((a, b) => b.id - a.id)
      .slice(0, 3);
  }

  get remainingPosts(): BlogPost[] {
    const latestIds = this.latestPosts.map(post => post.id);

    return [...this.posts]
      .filter(post => !post.featured && !latestIds.includes(post.id))
      .sort((a, b) => b.id - a.id);
  }

  get categoryPosts(): BlogPost[] {
    return [...this.posts]
      .filter(post => post.category === this.selectedCategory)
      .sort((a, b) => b.id - a.id);
  }

  get categorySubtitle(): string {
    switch (this.selectedCategory) {
      case 'Travel Diaries':
        return "From unfamiliar streets to beautiful escapes, every place leaves a story.";

      case 'Random Thoughts':
        return "Thoughts, emotions and perspectives on the little things that shape life.";

      default:
        return "Stories, thoughts and experiences collected in one place.";
    }
    }

  scrollToLatest(): void {
    document.getElementById('latest-stories')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
  }
}