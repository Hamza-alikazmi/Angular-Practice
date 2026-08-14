import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private apiUrl: string = '';

  constructor() {
    this.loadConfig();
  }

  private loadConfig(): void {
    // Try to get API URL from environment variable (works in development with dotenv)
    this.apiUrl = (window as any).env?.NG_APP_API_URL ||
                  'https://6a7c3cbba008c10e4cbf233.mockapi.io/todo';
  }

  getApiUrl(): string {
    return this.apiUrl;
  }
}
