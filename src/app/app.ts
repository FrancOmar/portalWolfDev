import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FirebaseService } from './core/services/firebase.service';
import { ContentService } from './core/services/content.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly firebaseService = inject(FirebaseService);
  private readonly contentService = inject(ContentService);
  protected readonly title = signal('portalWolfDev');
}
