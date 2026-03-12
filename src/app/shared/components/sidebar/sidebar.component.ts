import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface MenuItem {
  label: string;
  route: string;
  icon: string;
  children?: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="sidebar" [class.collapsed]="isCollapsed()">
      <!-- Logo -->
      <div class="sidebar-header">
        <div class="logo">
          <span class="logo-icon">📋</span>
          <span class="logo-text" *ngIf="!isCollapsed()">HR系統</span>
        </div>
        <button class="collapse-btn" (click)="toggleCollapse()">
          {{ isCollapsed() ? '→' : '←' }}
        </button>
      </div>

      <!-- Menu -->
      <nav class="sidebar-nav">
        <ul class="menu-list">
          @for (item of menuItems; track item.route) {
            <li class="menu-item" [class.active]="isActive(item.route)">
              <a [routerLink]="item.route" class="menu-link">
                <span class="menu-icon">{{ item.icon }}</span>
                <span class="menu-label" *ngIf="!isCollapsed()">{{ item.label }}</span>
              </a>
              
              @if (item.children && !isCollapsed()) {
                <ul class="submenu">
                  @for (child of item.children; track child.route) {
                    <li class="submenu-item" [class.active]="isActive(child.route)">
                      <a [routerLink]="child.route" class="submenu-link">
                        {{ child.label }}
                      </a>
                    </li>
                  }
                </ul>
              }
            </li>
          }
        </ul>
      </nav>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 260px;
      min-height: 100vh;
      background: #1e293b;
      color: #fff;
      display: flex;
      flex-direction: column;
      transition: width 0.3s ease;
    }

    .sidebar.collapsed {
      width: 64px;
    }

    .sidebar-header {
      padding: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid #334155;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .logo-icon {
      font-size: 24px;
    }

    .logo-text {
      font-size: 18px;
      font-weight: 600;
    }

    .collapse-btn {
      background: transparent;
      border: none;
      color: #94a3b8;
      cursor: pointer;
      padding: 4px 8px;
      border-radius: 4px;
    }

    .collapse-btn:hover {
      background: #334155;
      color: #fff;
    }

    .sidebar-nav {
      flex: 1;
      overflow-y: auto;
      padding: 8px;
    }

    .menu-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .menu-item {
      margin-bottom: 4px;
    }

    .menu-link {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      color: #94a3b8;
      text-decoration: none;
      border-radius: 8px;
      transition: all 0.2s;
    }

    .menu-link:hover {
      background: #334155;
      color: #fff;
    }

    .menu-item.active .menu-link {
      background: #3b82f6;
      color: #fff;
    }

    .menu-icon {
      font-size: 18px;
      width: 24px;
      text-align: center;
    }

    .menu-label {
      font-size: 14px;
    }

    .submenu {
      list-style: none;
      padding: 0 0 0 36px;
      margin: 0;
    }

    .submenu-link {
      display: block;
      padding: 8px 12px;
      color: #94a3b8;
      text-decoration: none;
      font-size: 13px;
      border-radius: 6px;
    }

    .submenu-link:hover {
      background: #334155;
      color: #fff;
    }

    .submenu-item.active .submenu-link {
      color: #60a5fa;
    }

    .collapsed .menu-link {
      justify-content: center;
      padding: 12px 8px;
    }
  `]
})
export class SidebarComponent {
  isCollapsed = signal(false);

  menuItems: MenuItem[] = [
    { label: '目願清單', route: '/wishlist', icon: '✨' },
    { label: '目標設定', route: '/goal-setting', icon: '🎯' },
    { label: '績效評核', route: '/performance-appraisal', icon: '📊' },
    { label: 'PIP', route: '/pip', icon: '📈' },
    { label: '潛力評比', route: '/potential-assessment', icon: '💎' },
    { label: '晉升', route: '/promotion', icon: '🚀' },
    { label: '問卷', route: '/questionnaire', icon: '📝' },
    { label: '操作手冊', route: '/operation-manual', icon: '📖' },
    { label: '承辦窗口', route: '/contact-window', icon: '📞' },
    { label: '公佈欄', route: '/announcement', icon: '📢' },
    { label: '通知信', route: '/notification', icon: '📧' },
    { label: '職能設定檔', route: '/competency-profile', icon: '⚙️' }
  ];

  toggleCollapse(): void {
    this.isCollapsed.update(v => !v);
  }

  isActive(route: string): boolean {
    return window.location.pathname.startsWith(route);
  }
}
