import { TestBed, ComponentFixture } from '@angular/core/testing';
import { AgentInputComponent } from './agent-input';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

describe('AgentInputComponent', () => {
  let component: AgentInputComponent;
  let fixture: ComponentFixture<AgentInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgentInputComponent, FormsModule, TranslateModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(AgentInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile successfully', () => {
    expect(component).toBeTruthy();
  });

  it('should trigger isDragging when dragover occurs', () => {
    const mockEvent = {
      preventDefault: vi.fn(),
      stopPropagation: vi.fn()
    } as unknown as DragEvent;

    component['onDragOver'](mockEvent);
    expect(component['isDragging']()).toBe(true);
  });

  it('should trigger dragleave successfully', () => {
    const mockEvent = {
      preventDefault: vi.fn(),
      stopPropagation: vi.fn()
    } as unknown as DragEvent;

    component['onDragLeave'](mockEvent);
    expect(component['isDragging']()).toBe(false);
  });

  it('should emit generate configuration upon onSubmit', () => {
    const spy = vi.spyOn(component.generate, 'emit');
    
    // Set parameters
    component['selectedTech'].set('react');
    component['selectedCss'].set('tailwind');
    component['selectedLanguage'].set('javascript');
    component['selectedUi'].set('material');
    component['additionalInstructions'].set('Test instructions');
    component['uploadedFileName'].set('mock.png');

    component['onSubmit']();

    expect(spy).toHaveBeenCalledWith({
      technology: 'react',
      cssFramework: 'tailwind',
      language: 'javascript',
      uiLibrary: 'material',
      additionalInstructions: 'Test instructions',
      fileName: 'mock.png'
    });
  });
});
