import { TestBed, ComponentFixture } from '@angular/core/testing';
import { AgentOutputComponent } from './agent-output';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

describe('AgentOutputComponent', () => {
  let component: AgentOutputComponent;
  let fixture: ComponentFixture<AgentOutputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgentOutputComponent, FormsModule, TranslateModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(AgentOutputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile successfully', () => {
    expect(component).toBeTruthy();
  });

  it('should emit submitPrompt on onSendPrompt when chatText is set', () => {
    const spy = vi.spyOn(component.submitPrompt, 'emit');
    component['chatText'].set('Compile custom agent');
    component['onSendPrompt']();
    expect(spy).toHaveBeenCalledWith('Compile custom agent');
    expect(component['chatText']()).toBe('');
  });

  it('should emit submitPrompt with simulated chip label on onSelectChip', () => {
    const spy = vi.spyOn(component.submitPrompt, 'emit');
    component['onSelectChip']('OUTPUT.CHIP_FAST');
    expect(spy).toHaveBeenCalledWith('Execute action in OUTPUT.CHIP_FAST mode');
  });

  it('should set simulated chat text on voice input click', () => {
    component['onVoiceClick']();
    expect(component['chatText']()).toBe('Simulated voice input details...');
  });
});
