import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

export interface NavItem {
  id: string;
  iconId: string;
  translateKey: string;
}

@Component({
  selector: 'app-side-nav',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './side-nav.html',
  styleUrl: './side-nav.css'
})
export class SideNavComponent {
  // Signal inputs
  activeTab = input<string>('dashboard');
  mobileOpen = input<boolean>(false);
  isDark = input<boolean>(false);

  // Signal outputs
  tabChange = output<string>();
  closeMobile = output<void>();
  toggleTheme = output<void>();

  // Decoupled nav item array matching mockup icons
  protected readonly navItems: NavItem[] = [
    { id: 'dashboard', iconId: 'icon-dashboard', translateKey: 'SIDEBAR.DASHBOARD' },
    { id: 'projects', iconId: 'icon-folder', translateKey: 'SIDEBAR.PROJECTS' },
    { id: 'code', iconId: 'icon-code', translateKey: 'SIDEBAR.CODE' },
    { id: 'settings', iconId: 'icon-settings', translateKey: 'SIDEBAR.SETTINGS' },
    { id: 'help', iconId: 'icon-help', translateKey: 'SIDEBAR.HELP' }
  ];

  protected onTabSelect(tabId: string): void {
    this.tabChange.emit(tabId);
    this.closeMobile.emit();
  }

  protected onClose(): void {
    this.closeMobile.emit();
  }

  protected onThemeToggle(): void {
    this.toggleTheme.emit();
  }
}
