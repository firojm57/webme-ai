import { TestBed, ComponentFixture } from '@angular/core/testing';
import { SideNavComponent } from './side-nav';
import { TranslateModule } from '@ngx-translate/core';

describe('SideNavComponent', () => {
  let component: SideNavComponent;
  let fixture: ComponentFixture<SideNavComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SideNavComponent, TranslateModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(SideNavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile successfully', () => {
    expect(component).toBeTruthy();
  });

  it('should emit tabChange event when a tab is selected', () => {
    const spy = vi.spyOn(component.tabChange, 'emit');
    component['onTabSelect']('projects');
    expect(spy).toHaveBeenCalledWith('projects');
  });

  it('should emit closeMobile event when onClose is triggered', () => {
    const spy = vi.spyOn(component.closeMobile, 'emit');
    component['onClose']();
    expect(spy).toHaveBeenCalled();
  });
});
