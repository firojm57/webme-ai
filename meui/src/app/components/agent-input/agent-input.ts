import { Component, input, output, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

export interface AgentConfig {
  technology: string;
  cssFramework: string;
  language: string;
  uiLibrary: string;
  additionalInstructions: string;
  fileName: string | null;
}

@Component({
  selector: 'app-agent-input',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './agent-input.html',
  styleUrl: './agent-input.css'
})
export class AgentInputComponent {
  // Signal inputs
  isGenerating = input<boolean>(false);

  // Signal outputs
  generate = output<AgentConfig>();

  // Form selections driven by signals
  protected readonly selectedTech = signal('react');
  protected readonly selectedCss = signal('tailwind');
  protected readonly selectedLanguage = signal('typescript'); // Implicit default to TypeScript
  protected readonly selectedUi = signal('material');
  protected readonly additionalInstructions = signal('');
  
  // Drag & drop reactive states
  protected readonly uploadedFileName = signal<string | null>(null);
  protected readonly isDragging = signal(false);

  // Dropdown open states
  protected readonly isTechOpen = signal(false);
  protected readonly isCssOpen = signal(false);
  protected readonly isUiOpen = signal(false);

  // Dropdown list arrays
  protected readonly techOptions = [
    { id: 'react', label: 'React', icon: 'icon-tech-react' },
    { id: 'angular', label: 'Angular', icon: 'logo' },
    { id: 'vue', label: 'Vue', icon: 'icon-cube' }
  ];

  protected readonly cssOptions = [
    { id: 'tailwind', label: 'Tailwind CSS', icon: 'icon-tech-tailwind' },
    { id: 'bootstrap', label: 'Bootstrap', icon: 'icon-dashed-box' }
  ];

  protected readonly languageOptions = [
    { id: 'typescript', label: 'TypeScript', icon: 'icon-code' }
  ];

  protected readonly uiOptions = [
    { id: 'material', label: 'Material UI', icon: 'icon-tech-mui' },
    { id: 'tailwindui', label: 'TailwindUI', icon: 'icon-tech-tailwind' }
  ];

  // Dropdown interactions
  protected toggleTechDropdown(event: Event): void {
    event.stopPropagation();
    this.isTechOpen.set(!this.isTechOpen());
    this.isCssOpen.set(false);
    this.isUiOpen.set(false);
  }

  protected toggleCssDropdown(event: Event): void {
    event.stopPropagation();
    this.isCssOpen.set(!this.isCssOpen());
    this.isTechOpen.set(false);
    this.isUiOpen.set(false);
  }

  protected toggleUiDropdown(event: Event): void {
    event.stopPropagation();
    this.isUiOpen.set(!this.isUiOpen());
    this.isTechOpen.set(false);
    this.isCssOpen.set(false);
  }

  protected selectTech(techId: string, event: Event): void {
    event.stopPropagation();
    this.selectedTech.set(techId);
    this.isTechOpen.set(false);
  }

  protected selectCss(cssId: string, event: Event): void {
    event.stopPropagation();
    this.selectedCss.set(cssId);
    this.isCssOpen.set(false);
  }

  protected selectUi(uiId: string, event: Event): void {
    event.stopPropagation();
    this.selectedUi.set(uiId);
    this.isUiOpen.set(false);
  }

  @HostListener('document:click')
  protected closeAllDropdowns(): void {
    this.isTechOpen.set(false);
    this.isCssOpen.set(false);
    this.isUiOpen.set(false);
  }

  // Label resolving helpers
  protected getTechLabel(techId: string): string {
    const tech = this.techOptions.find(t => t.id === techId);
    return tech ? tech.label : 'React';
  }

  protected getCssLabel(cssId: string): string {
    const css = this.cssOptions.find(c => c.id === cssId);
    return css ? css.label : 'Tailwind CSS';
  }

  protected getUiLabel(uiId: string): string {
    const ui = this.uiOptions.find(u => u.id === uiId);
    return ui ? ui.label : 'Material UI';
  }

  // Drag and drop handlers
  protected onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(true);
  }

  protected onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(false);
  }

  protected onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(false);

    if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
      const file = event.dataTransfer.files[0];
      this.uploadedFileName.set(file.name);
    }
  }

  protected onFileSelected(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    if (inputElement.files && inputElement.files.length > 0) {
      const file = inputElement.files[0];
      this.uploadedFileName.set(file.name);
    }
  }

  // Trigger submission to Orchestrator
  protected onSubmit(): void {
    if (this.isGenerating()) return;

    this.generate.emit({
      technology: this.selectedTech(),
      cssFramework: this.selectedCss(),
      language: this.selectedLanguage(),
      uiLibrary: this.selectedUi(),
      additionalInstructions: this.additionalInstructions(),
      fileName: this.uploadedFileName()
    });
  }

  // Helper getters for templates
  protected getTechIcon(techId: string): string {
    const tech = this.techOptions.find(t => t.id === techId);
    return tech ? tech.icon : 'logo';
  }

  protected getCssIcon(cssId: string): string {
    const css = this.cssOptions.find(c => c.id === cssId);
    return css ? css.icon : 'icon-dashed-box';
  }

  protected getLangIcon(langId: string): string {
    return 'icon-code';
  }

  protected getUiIcon(uiId: string): string {
    const ui = this.uiOptions.find(u => u.id === uiId);
    return ui ? ui.icon : 'icon-tech-mui';
  }
}
