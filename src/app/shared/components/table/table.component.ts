import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface TableColumn {
  key: string;
  label: string;
  width?: string;
  sortable?: boolean;
  type?: 'text' | 'date' | 'number' | 'status' | 'action' | 'custom';
  align?: 'left' | 'center' | 'right';
}

export interface TableAction {
  label: string;
  icon?: string;
  action: string;
  color?: 'primary' | 'success' | 'danger' | 'warning';
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            @for (col of columns; track col.key) {
              <th 
                [style.width]="col.width"
                [style.text-align]="col.align || 'left'"
                [class.sortable]="col.sortable"
                (click)="col.sortable && sortBy(col.key)"
              >
                {{ col.label }}
                @if (col.sortable) {
                  <span class="sort-icon">
                    {{ getSortIcon(col.key) }}
                  </span>
                }
              </th>
            }
          </tr>
        </thead>
        <tbody>
          @if (data.length === 0) {
            <tr>
              <td [attr.colspan]="columns.length" class="empty-state">
                {{ emptyText }}
              </td>
            </tr>
          } @else {
            @for (row of data; track trackByFn ? trackByFn(row) : $index) {
              <tr [class.selected]="isSelected(row)" (click)="onRowClick(row)">
                @for (col of columns; track col.key) {
                  <td [style.text-align]="col.align || 'left'">
                    @switch (col.type) {
                      @case ('status') {
                        <app-status-badge [status]="row[col.key]"></app-status-badge>
                      }
                      @case ('date') {
                        {{ row[col.key] | date:'yyyy-MM-dd' }}
                      }
                      @case ('number') {
                        {{ row[col.key] | number }}
                      }
                      @case ('action') {
                        @if (actions.length > 0) {
                          <div class="action-buttons">
                            @for (act of actions; track act.action) {
                              <button 
                                class="action-btn"
                                [class]="'btn-' + (act.color || 'primary')"
                                (click)="onAction($event, row, act.action)"
                              >
                                {{ act.icon || '' }} {{ act.label }}
                              </button>
                            }
                          </div>
                        }
                      }
                      @default {
                        {{ row[col.key] }}
                      }
                    }
                  </td>
                }
              </tr>
            }
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .table-container {
      overflow-x: auto;
      background: #fff;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
    }

    .data-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 14px;
    }

    thead {
      background: #f8fafc;
    }

    th {
      padding: 12px 16px;
      font-weight: 600;
      color: #475569;
      border-bottom: 2px solid #e2e8f0;
      white-space: nowrap;
    }

    th.sortable {
      cursor: pointer;
    }

    th.sortable:hover {
      background: #f1f5f9;
    }

    .sort-icon {
      margin-left: 4px;
      font-size: 10px;
    }

    td {
      padding: 12px 16px;
      color: #1e293b;
      border-bottom: 1px solid #f1f5f9;
    }

    tr:hover {
      background: #f8fafc;
    }

    tr.selected {
      background: #eff6ff;
    }

    .empty-state {
      text-align: center;
      color: #94a3b8;
      padding: 48px 16px !important;
    }

    .action-buttons {
      display: flex;
      gap: 8px;
    }

    .action-btn {
      padding: 4px 12px;
      font-size: 12px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-primary {
      background: #3b82f6;
      color: #fff;
    }

    .btn-success {
      background: #22c55e;
      color: #fff;
    }

    .btn-danger {
      background: #ef4444;
      color: #fff;
    }

    .btn-warning {
      background: #f59e0b;
      color: #fff;
    }

    .action-btn:hover {
      opacity: 0.8;
    }
  `]
})
export class TableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() actions: TableAction[] = [];
  @Input() emptyText = '暂无資料';
  @Input() trackByFn?: (item: any) => any;

  @Output() rowClick = new EventEmitter<any>();
  @Output() actionClick = new EventEmitter<{ row: any; action: string }>();
  @Output() sortChange = new EventEmitter<{ key: string; direction: 'asc' | 'desc' }>();

  sortKey = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  selectedRow = signal<any>(null);

  getSortIcon(key: string): string {
    if (this.sortKey() !== key) return '⇅';
    return this.sortDirection() === 'asc' ? '↑' : '↓';
  }

  sortBy(key: string): void {
    if (this.sortKey() === key) {
      this.sortDirection.update(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      this.sortKey.set(key);
      this.sortDirection.set('asc');
    }
    this.sortChange.emit({ key, direction: this.sortDirection() });
  }

  isSelected(row: any): boolean {
    return this.selectedRow() === row;
  }

  onRowClick(row: any): void {
    this.selectedRow.set(row);
    this.rowClick.emit(row);
  }

  onAction(event: Event, row: any, action: string): void {
    event.stopPropagation();
    this.actionClick.emit({ row, action });
  }
}
