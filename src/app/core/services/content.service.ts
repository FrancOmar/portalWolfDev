import { Injectable, signal } from '@angular/core';
import { SiteConfiguration } from '../models/site-config.model';
import { ContactMessage } from '../models/contact-message.model';

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  private readonly configStorageKey = 'wolf_site_config';
  private readonly messagesStorageKey = 'wolf_contact_messages';

  private readonly configState = signal<SiteConfiguration>({
    heroTitle: 'Transformamos ideas en soluciones digitales',
    heroDescription: 'Desarrollamos aplicaciones web, móviles y soluciones tecnológicas modernas, seguras y escalables para impulsar tu negocio.',
    companyName: 'WOLF DEV STUDIO',
    slogan: 'Código • Innovación • Soluciones',
    aboutText: 'Somos un equipo apasionado de desarrolladores, diseñadores y estrategas digitales dedicados a crear productos de software excepcionales que resuelven problemas del mundo real y potencian el crecimiento empresarial.',
    missionText: 'Diseñar y construir soluciones digitales innovadoras y escalables de la más alta calidad, impulsando la transformación tecnológica de nuestros clientes.',
    visionText: 'Ser reconocidos como el estudio de desarrollo de software líder en innovación y fiabilidad en la región, creando productos digitales que definan el futuro de los negocios.',
    contactEmail: 'contacto@wolfdev.studio',
    contactPhone: '+56 9 1234 5678',
    contactAddress: 'Santiago, Chile',
    whatsappNumber: '56912345678',
    facebookUrl: 'https://facebook.com/wolfdevstudio',
    instagramUrl: 'https://instagram.com/wolfdevstudio',
    linkedinUrl: 'https://linkedin.com/company/wolfdevstudio',
    githubUrl: 'https://github.com/wolfdevstudio'
  });

  private readonly messagesState = signal<ContactMessage[]>([]);

  readonly config = this.configState.asReadonly();
  readonly messages = this.messagesState.asReadonly();

  constructor() {
    this.loadConfig();
    this.loadMessages();
  }

  private loadConfig() {
    const stored = localStorage.getItem(this.configStorageKey);
    if (stored) {
      try {
        this.configState.set(JSON.parse(stored));
      } catch (e) {
        // Fallback
      }
    } else {
      this.saveConfigToStorage(this.configState());
    }
  }

  private saveConfigToStorage(config: SiteConfiguration) {
    localStorage.setItem(this.configStorageKey, JSON.stringify(config));
  }

  updateConfig(configChanges: Partial<SiteConfiguration>): SiteConfiguration {
    const updated = {
      ...this.configState(),
      ...configChanges
    };
    this.configState.set(updated);
    this.saveConfigToStorage(updated);
    return updated;
  }

  private loadMessages() {
    const stored = localStorage.getItem(this.messagesStorageKey);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        parsed.forEach((m: any) => m.createdAt = new Date(m.createdAt));
        this.messagesState.set(parsed);
      } catch (e) {
        // Fallback
      }
    }
  }

  private saveMessagesToStorage(messages: ContactMessage[]) {
    localStorage.setItem(this.messagesStorageKey, JSON.stringify(messages));
  }

  getMessages(): ContactMessage[] {
    return this.messagesState().sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  addMessage(msg: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>): ContactMessage {
    const newMessage: ContactMessage = {
      ...msg,
      id: this.messagesState().length > 0 ? Math.max(...this.messagesState().map(m => m.id)) + 1 : 1,
      createdAt: new Date(),
      read: false
    };
    const updated = [...this.messagesState(), newMessage];
    this.messagesState.set(updated);
    this.saveMessagesToStorage(updated);
    return newMessage;
  }

  markMessageAsRead(id: number): boolean {
    const current = this.messagesState();
    const idx = current.findIndex(m => m.id === id);
    if (idx === -1) return false;

    const updatedList = [...current];
    updatedList[idx] = {
      ...current[idx],
      read: true
    };
    this.messagesState.set(updatedList);
    this.saveMessagesToStorage(updatedList);
    return true;
  }

  deleteMessage(id: number): boolean {
    const current = this.messagesState();
    const updated = current.filter(m => m.id !== id);
    if (updated.length === current.length) return false;

    this.messagesState.set(updated);
    this.saveMessagesToStorage(updated);
    return true;
  }
}
