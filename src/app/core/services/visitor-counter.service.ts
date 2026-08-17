import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class VisitorCounterService {
  private readonly storageKey = 'wolf_visit_count';
  private readonly baseline = 1482; // Realistic baseline count
  
  readonly visitCount = signal<number>(this.baseline);

  constructor() {
    this.incrementVisits();
  }

  private incrementVisits() {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(this.storageKey);
      let count = this.baseline;
      
      if (stored) {
        const parsed = parseInt(stored, 10);
        if (!isNaN(parsed)) {
          count = parsed;
        }
      }
      
      count += 1;
      localStorage.setItem(this.storageKey, count.toString());
      this.visitCount.set(count);
    }
  }
}
