import { TestBed, ComponentFixture } from '@angular/core/testing';
import { App } from './app';
import { TranslateModule } from '@ngx-translate/core';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, TranslateModule.forRoot()],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile the app successfully', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle mobileSidebarOpen signal successfully', () => {
    expect(component['mobileSidebarOpen']()).toBe(false);
    component['mobileSidebarOpen'].set(true);
    expect(component['mobileSidebarOpen']()).toBe(true);
  });

  it('should toggle activeTab successfully', () => {
    expect(component['activeTab']()).toBe('dashboard');
    component['activeTab'].set('settings');
    expect(component['activeTab']()).toBe('settings');
  });

  it('should toggle isDarkMode and add/remove dark class on root document element', () => {
    expect(component['isDarkMode']()).toBe(false);
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    component['toggleTheme']();

    expect(component['isDarkMode']()).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    component['toggleTheme']();

    expect(component['isDarkMode']()).toBe(false);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('should start simulated compiler loops upon triggering onStartGeneration', () => {
    vi.useFakeTimers();
    
    expect(component['generationState']()).toBe('idle');
    expect(component['generationProgress']()).toBe(0);

    component['onStartGeneration']({
      technology: 'react',
      cssFramework: 'tailwind',
      language: 'javascript',
      uiLibrary: 'material',
      additionalInstructions: 'Test instructions',
      fileName: null
    });

    expect(component['generationState']()).toBe('generating');

    // Advance timers by 3.5 seconds
    vi.advanceTimersByTime(3500);

    expect(component['generationState']()).toBe('ready');
    expect(component['generationProgress']()).toBe(100);

    vi.useRealTimers();
  });
});
