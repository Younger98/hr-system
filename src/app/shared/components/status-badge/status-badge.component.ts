import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type BadgeStatus = 'draft' | 'pending' | 'approved' | 'rejected' | 'completed' | 'in_progress' | 'not_started';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="badge" [class]="'badge-' + status">
      {{ getLabel() }}
    </span>
  `,
  styles: [`
    .badge {
      display: inline-flex;
      align-items: center;
      padding: 4px 10px;
      font-size: 12px;
      font-weight: 500;
      border-radius: 12px;
      white-space: nowrap;
    }

    .badge-draft {
      background: #f1f5f9;
      color: #64748b;
    }

    .badge-pending {
      background: #fef3c7;
      color: #d97706;
    }

    .badge-approved, .badge-completed {
      background: #dcfce7;
      color: #16a34a;
    }

    .badge-rejected, .badge-not_started {
      background: #fee2e2;
      color: #dc2626;
    }

    .badge-in_progress {
      background: #dbeafe;
      color: #2563eb;
    }
  `]
})
export class StatusBadgeComponent {
  @Input() status: BadgeStatus = 'draft';

  private labels: Record<BadgeStatus, string> = {
    'draft': '草稿',
    'pending': '審核中',
    'approved': '已核發',
    'rejected': '已駁回',
    'completed': '已完成',
    'in_progress': '進行中',
    'not_started': '未開始'
  };

  getLabel(): string {
    return this.labels[this.status] || this.status;
  }
}
