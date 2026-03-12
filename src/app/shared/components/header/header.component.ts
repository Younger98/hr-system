import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { UserRole } from '../../../models';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <header class="header">
      <div class="header-left">
        <h1 class="page-title">{{ pageTitle }}</h1>
      </div>

      <div class="header-right">
        <!-- Role Switcher -->
        <div class="role-switcher" (click)="toggleDropdown()">
          <span class="current-role">
            {{ getCurrentRoleLabel() }}
          </span>
          <span class="dropdown-arrow">▼</span>

          @if (isDropdownOpen()) {
            <div class="dropdown-menu">
              @for (role of authService.getAvailableRoles(); track role.value) {
                <button 
                  class="dropdown-item"
                  [class.active]="authService.role() === role.value"
                  (click)="switchRole($event, role.value)"
                >
                  {{ role.label }}
                </button>
              }
            </div>
          }
        </div>

        <!-- Personal Settings -->
        <div class="settings-group">
          <button class="settings-btn" (click)="toggleSettingsDropdown()">
            ⚙️ 個人設定
          </button>
          
          @if (isSettingsDropdownOpen()) {
            <div class="dropdown-menu settings-dropdown">
              <button class="dropdown-item">👤 代理人設定</button>
              <button class="dropdown-item">🌐 時區設定</button>
              <button class="dropdown-item">👤 帳號</button>
              <hr class="dropdown-divider">
              <button class="dropdown-item logout">🚪 登出</button>
            </div>
          }
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      height: 60px;
      background: #fff;
      border-bottom: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
    }

    .page-title {
      font-size: 20px;
      font-weight: 600;
      color: #1e293b;
      margin: 0;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    /* Role Switcher */
    .role-switcher {
      position: relative;
      cursor: pointer;
      padding: 8px 16px;
      background: #f1f5f9;
      border-radius: 8px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .current-role {
      font-size: 14px;
      color: #1e293b;
      font-weight: 500;
    }

    .dropdown-arrow {
      font-size: 10px;
      color: #64748b;
    }

    /* Dropdown */
    .dropdown-menu {
      position: absolute;
      top: 100%;
      right: 0;
      margin-top: 4px;
      background: #fff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      min-width: 180px;
      z-index: 100;
      overflow: hidden;
    }

    .dropdown-item {
      display: block;
      width: 100%;
      padding: 10px 16px;
      text-align: left;
      background: none;
      border: none;
      font-size: 14px;
      color: #1e293b;
      cursor: pointer;
      text-decoration: none;
    }

    .dropdown-item:hover {
      background: #f1f5f9;
    }

    .dropdown-item.active {
      background: #3b82f6;
      color: #fff;
    }

    .dropdown-item.logout {
      color: #ef4444;
    }

    .dropdown-divider {
      border: none;
      border-top: 1px solid #e2e8f0;
      margin: 4px 0;
    }

    /* Settings */
    .settings-group {
      position: relative;
    }

    .settings-btn {
      background: none;
      border: none;
      padding: 8px 12px;
      font-size: 14px;
      color: #64748b;
      cursor: pointer;
      border-radius: 6px;
    }

    .settings-btn:hover {
      background: #f1f5f9;
    }

    .settings-dropdown {
      right: 0;
    }
  `]
})
export class HeaderComponent {
  authService = inject(AuthService);
  
  isDropdownOpen = signal(false);
  isSettingsDropdownOpen = signal(false);

  pageTitle = 'HR 人力資源系統';

  toggleDropdown(): void {
    this.isDropdownOpen.update(v => !v);
    this.isSettingsDropdownOpen.set(false);
  }

  toggleSettingsDropdown(): void {
    this.isSettingsDropdownOpen.update(v => !v);
    this.isDropdownOpen.set(false);
  }

  getCurrentRoleLabel(): string {
    const role = this.authService.role();
    const roles = this.authService.getAvailableRoles();
    return roles.find(r => r.value === role)?.label || '';
  }

  switchRole(event: Event, role: UserRole): void {
    event.stopPropagation();
    this.authService.switchRole(role);
    this.isDropdownOpen.set(false);
  }
}
