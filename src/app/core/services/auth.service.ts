import { Injectable, signal, computed } from '@angular/core';
import { User, UserRole, Permission } from '../models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // 使用 Angular Signals
  private currentUser = signal<User | null>(null);
  private currentRole = signal<UserRole>('hr');

  //  Computed values
  readonly user = computed(() => this.currentUser());
  readonly role = computed(() => this.currentRole());
  readonly isLoggedIn = computed(() => this.currentUser() !== null);
  readonly isManager = computed(() => this.currentRole() === 'manager');
  readonly isHR = computed(() => this.currentRole() === 'hr');
  readonly isSubordinate = computed(() => this.currentRole() === 'subordinate');

  constructor() {
    // 從 localStorage 恢復登入狀態
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const storedUser = localStorage.getItem('hr_user');
    const storedRole = localStorage.getItem('hr_role') as UserRole;
    
    if (storedUser) {
      this.currentUser.set(JSON.parse(storedUser));
    }
    if (storedRole) {
      this.currentRole.set(storedRole);
    }
  }

  login(user: User): void {
    this.currentUser.set(user);
    localStorage.setItem('hr_user', JSON.stringify(user));
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem('hr_user');
    localStorage.removeItem('hr_role');
  }

  /**
   * 切換權限角色
   */
  switchRole(role: UserRole): void {
    this.currentRole.set(role);
    localStorage.setItem('hr_role', role);
  }

  /**
   * 檢查是否有權限
   */
  hasPermission(resource: string, action: 'read' | 'write' | 'approve' | 'delete'): boolean {
    const user = this.currentUser();
    if (!user) return false;

    // HR 有全部權限
    if (this.isHR()) return true;

    const permission = user.permissions.find(p => p.resource === resource);
    return permission?.actions.includes(action) ?? false;
  }

  /**
   * 取得可用的角色列表
   */
  getAvailableRoles(): { label: string; value: UserRole }[] {
    return [
      { label: '身為部屬', value: 'subordinate' },
      { label: '身為主管', value: 'manager' },
      { label: '人力資源單位', value: 'hr' }
    ];
  }
}
