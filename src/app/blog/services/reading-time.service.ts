import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ReadingTimeService {

  calculateReadTime(content: string): number {
    const text = content.replace(/<[^>]+>/g, ' ').trim();
    const words = text.match(/\S+/g)?.length || 0;

    return Math.max(1, Math.ceil(words / 200));
  }
}