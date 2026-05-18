import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

export interface GeneratedFile {
  name: string;
  type: string;
  size: string;
  content: string;
}

@Component({
  selector: 'app-agent-output',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './agent-output.html',
  styleUrl: './agent-output.css'
})
export class AgentOutputComponent {
  // Signal inputs
  generationState = input<'idle' | 'generating' | 'ready'>('idle');
  generationProgress = input<number>(0);

  // Signal outputs
  submitPrompt = output<string>();

  // Chat signals
  protected readonly chatText = signal('');
  protected readonly selectedFileIndex = signal<number>(0);

  // Selector chips lists
  protected readonly chips = [
    { id: 'fast', iconId: 'icon-lightning', labelKey: 'OUTPUT.CHIP_FAST' },
    { id: 'depth', iconId: 'icon-dashed-box', labelKey: 'OUTPUT.CHIP_DEPTH' },
    { id: 'magic', iconId: 'icon-sparkles', labelKey: 'OUTPUT.CHIP_MAGIC' },
    { id: 'holistic', iconId: 'icon-cube', labelKey: 'OUTPUT.CHIP_HOLISTIC' },
    { id: 'canvas', iconId: 'icon-canvas', labelKey: 'OUTPUT.CHIP_CANVAS' },
    { id: 'quizzes', iconId: 'icon-help', labelKey: 'OUTPUT.CHIP_QUIZZES' }
  ];

  // Mock terminal compile steps
  protected readonly compileLogs = [
    'Initializing Webme AI compiler core...',
    'Analyzing target system workspace architecture...',
    'Installing required npm modules (tailwindcss, postcss, autoprefixer)...',
    'Configuring brand Tailwind design system & responsive breakpoints...',
    'Assembling modular Standalone standalone Angular components...',
    'Generating responsive workspace layout shell...',
    'Translating hardcoded elements using ngx-translate standard pipe...',
    'Running compiler gates (ng build)...',
    'Executing Vitest test suite (ng test)...',
    'AI Agent successfully built & ready for deployment!'
  ];

  // Mock generated output files details
  protected readonly generatedFiles: GeneratedFile[] = [
    {
      name: 'app.component.html',
      type: 'HTML',
      size: '1.2 kB',
      content: `<div class="workspace-layout flex h-screen bg-slate-50">
  <app-side-nav [activeTab]="activeTab()" />
  <main class="flex-1 flex overflow-hidden">
    <app-agent-input class="border-r" />
    <app-agent-output class="flex-1" />
  </main>
</div>`
    },
    {
      name: 'app.component.ts',
      type: 'TypeScript',
      size: '890 B',
      content: `import { Component, signal } from '@angular/core';
import { SideNavComponent } from './components/side-nav';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SideNavComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  protected readonly activeTab = signal('dashboard');
}`
    },
    {
      name: 'tailwind.config.js',
      type: 'JavaScript',
      size: '420 B',
      content: `module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        brand: { 500: '#3b82f6', 600: '#2563eb' }
      }
    }
  }
}`
    },
    {
      name: 'en.json',
      type: 'JSON',
      size: '560 B',
      content: `{
  "SIDEBAR": {
    "TITLE": "AI Agent",
    "SUBTITLE": "Configure and build with AI"
  },
  "INPUT": {
    "CONFIG_TITLE": "Project Configuration"
  }
}`
    }
  ];

  protected onSendPrompt(): void {
    const text = this.chatText().trim();
    if (!text) return;

    this.submitPrompt.emit(text);
    this.chatText.set('');
  }

  protected onSelectChip(labelKey: string): void {
    // Simulate sending prompt from quick action chips
    this.submitPrompt.emit(`Execute action in ${labelKey} mode`);
  }

  protected onVoiceClick(): void {
    // Voice prompt placeholder trigger
    this.chatText.set('Simulated voice input details...');
  }
}
