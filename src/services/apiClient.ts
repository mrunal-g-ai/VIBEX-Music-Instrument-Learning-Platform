/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const API_BASE_URL = typeof window !== 'undefined' && window.location.port === '3000'
  ? 'http://localhost:8000/api'
  : '/api';

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  isOfflineFallback?: boolean;
}

export class VibexApiClient {
  private static instance: VibexApiClient;
  private token: string | null = null;
  private isBackendAvailable: boolean | null = null;
  private lastHealthCheck: number = 0;

  private constructor() {
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('vibex_auth_token');
    }
  }

  public static getInstance(): VibexApiClient {
    if (!VibexApiClient.instance) {
      VibexApiClient.instance = new VibexApiClient();
    }
    return VibexApiClient.instance;
  }

  public setToken(token: string | null): void {
    this.token = token;
    if (typeof window !== 'undefined') {
      if (token) {
        localStorage.setItem('vibex_auth_token', token);
      } else {
        localStorage.removeItem('vibex_auth_token');
      }
    }
  }

  public getToken(): string | null {
    return this.token;
  }

  public async checkHealth(): Promise<boolean> {
    const now = Date.now();
    if (this.isBackendAvailable !== null && now - this.lastHealthCheck < 10000) {
      return this.isBackendAvailable;
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      const res = await fetch(`${API_BASE_URL}/health`, {
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      this.isBackendAvailable = res.ok;
    } catch {
      this.isBackendAvailable = false;
    }
    this.lastHealthCheck = now;
    return this.isBackendAvailable;
  }

  public async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (this.token) {
        headers['Authorization'] = `Bearer ${this.token}`;
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({ detail: res.statusText }));
        return { error: errJson.detail || 'Request failed' };
      }

      const data = await res.json();
      this.isBackendAvailable = true;
      return { data };
    } catch (err: any) {
      this.isBackendAvailable = false;
      return { error: err.message || 'Network error', isOfflineFallback: true };
    }
  }

  public async post<T>(endpoint: string, body: any): Promise<ApiResponse<T>> {
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (this.token) {
        headers['Authorization'] = `Bearer ${this.token}`;
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({ detail: res.statusText }));
        return { error: errJson.detail || 'Request failed' };
      }

      const data = await res.json();
      this.isBackendAvailable = true;
      return { data };
    } catch (err: any) {
      this.isBackendAvailable = false;
      return { error: err.message || 'Network error', isOfflineFallback: true };
    }
  }

  public async analyzePitchAudio(audioBase64: string, sampleRate: number, targetInstrument: string) {
    return this.post<{
      detected_note: string;
      detected_frequency: number;
      target_frequency?: number;
      cents_deviation: number;
      is_in_tune: boolean;
      feedback: string;
    }>('/ai/analyze-pitch', {
      audio_data: audioBase64,
      sample_rate: sampleRate,
      target_instrument: targetInstrument,
    });
  }

  public async askMentor(userMessage: string, context: { instrument: string; currentLesson?: string; recentAccuracy?: number }) {
    return this.post<{
      reply: string;
      suggested_exercises: string[];
      tone: string;
    }>('/ai/mentor/chat', {
      user_message: userMessage,
      instrument: context.instrument,
      current_lesson: context.currentLesson || 'General Practice',
      recent_accuracy: context.recentAccuracy || 85,
    });
  }
}
