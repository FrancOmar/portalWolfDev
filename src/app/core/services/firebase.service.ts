import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getAnalytics, Analytics } from 'firebase/analytics';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private app: any;
  private analytics!: Analytics;

  constructor() {
    this.initFirebase();
  }

  private initFirebase() {
    const firebaseConfig = {
      apiKey: "AIzaSyCJFvlUbEn-hfqZYkv6OtYDplwrrSBk0z0",
      authDomain: "portalwolfdev.firebaseapp.com",
      projectId: "portalwolfdev",
      storageBucket: "portalwolfdev.firebasestorage.app",
      messagingSenderId: "575511322117",
      appId: "1:575511322117:web:fde06853b61abc3843066c",
      measurementId: "G-H57PZCCH9Q"
    };

    try {
      this.app = initializeApp(firebaseConfig);
      // Initialize analytics only in client-side context (window available)
      if (typeof window !== 'undefined') {
        this.analytics = getAnalytics(this.app);
        console.log('Firebase App & Analytics inicializados correctamente en Wolf Dev Studio.');
      }
    } catch (error) {
      console.error('Error al inicializar el SDK de Firebase:', error);
    }
  }
}
