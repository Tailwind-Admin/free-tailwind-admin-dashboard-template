import { Injectable, signal } from '@angular/core';
import { AppSettings, defaults } from '../config';

@Injectable({
  providedIn: 'root',
})
export class CoreService {
  private readonly optionsSignal = signal<AppSettings>(defaults);

  /** Current settings. Read it in a template or `computed` to react to changes. */
  readonly options = this.optionsSignal.asReadonly();

  setOptions(options: Partial<AppSettings>) {
    this.optionsSignal.update((current) => ({
      ...current,
      ...options,
    }));
  }
}
