export interface ContactMessage {
  id: number;
  name: string;
  company?: string;
  phone?: string;
  email: string;
  solutionType: string;
  message: string;
  createdAt: Date;
  read: boolean;
}
