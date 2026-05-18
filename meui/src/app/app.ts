import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { RouterOutlet } from '@angular/router';

import { SideNavComponent } from './components/side-nav/side-nav';
import { AgentInputComponent, AgentConfig } from './components/agent-input/agent-input';
import { AgentOutputComponent } from './components/agent-output/agent-output';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    RouterOutlet,
    SideNavComponent,
    AgentInputComponent,
    AgentOutputComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Global Shell state signals
  protected readonly activeTab = signal('dashboard');
  protected readonly mobileSidebarOpen = signal(false);
  protected readonly mobileInputOpen = signal(false);
  protected readonly generationState = signal<'idle' | 'generating' | 'ready'>('idle');
  protected readonly generationProgress = signal(0);
  
  // Theme state signal
  protected readonly isDarkMode = signal(false);

  constructor(private readonly translate: TranslateService) {
    // Initialise the translation configurations on startup
    this.translate.setDefaultLang('en');
    this.translate.use('en');
  }

  protected toggleTheme(): void {
    this.isDarkMode.set(!this.isDarkMode());
    if (this.isDarkMode()) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  // Trigger simulated AI compiler sequence
  protected onStartGeneration(config: AgentConfig): void {
    if (this.generationState() === 'generating') return;

    this.mobileInputOpen.set(false);
    this.generationState.set('generating');
    this.generationProgress.set(0);

    const interval = setInterval(() => {
      const current = this.generationProgress();
      if (current >= 100) {
        clearInterval(interval);
        this.generationState.set('ready');
      } else {
        // Increment progress progressively
        this.generationProgress.set(current + 10);
      }
    }, 300);
  }

  // Handle incoming prompts from chat console
  protected onPromptSubmitted(prompt: string): void {
    console.log('AI Agent prompt received:', prompt);
    
    // If prompt is reset/clear command, let's reset to idle
    if (prompt.toLowerCase().includes('reset') || prompt.toLowerCase().includes('clear')) {
      this.generationState.set('idle');
      this.generationProgress.set(0);
    }
  }
}
