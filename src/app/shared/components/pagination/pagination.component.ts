import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="pagination">
      <div class="pagination-info">
        總計 <strong>{{ total() }}</strong> 筆資料，
        第 <strong>{{ currentPage() }}</strong> / <strong>{{ totalPages() }}</strong> 頁
      </div>

      <div class="pagination-controls">
        <!-- First -->
        <button 
          class="page-btn" 
          [disabled]="currentPage() === 1"
          (click)="goToPage(1)"
        >
          ⟪
        </button>

        <!-- Previous -->
        <button 
          class="page-btn" 
          [disabled]="currentPage() === 1"
          (click)="goToPage(currentPage() - 1)"
        >
          ←
        </button>

        <!-- Page Numbers -->
        @for (page of visiblePages(); track page) {
          @if (page === -1) {
            <span class="page-ellipsis">...</span>
          } @else {
            <button 
              class="page-btn"
              [class.active]="currentPage() === page"
              (click)="goToPage(page)"
            >
              {{ page }}
            </button>
          }
        }

        <!-- Next -->
        <button 
          class="page-btn" 
          [disabled]="currentPage() === totalPages()"
          (click)="goToPage(currentPage() + 1)"
        >
          →
        </button>

        <!-- Last -->
        <button 
          class="page-btn" 
          [disabled]="currentPage() === totalPages()"
          (click)="goToPage(totalPages())"
        >
          ⟫
        </button>
      </div>

      <!-- Page Size -->
      <div class="page-size">
        <select [ngModel]="pageSize()" (ngModelChange)="onPageSizeChange($event)">
          <option [value]="10">10 筆/頁</option>
          <option [value]="20">20 筆/頁</option>
          <option [value]="50">50 筆/頁</option>
          <option [value]="100">100 筆/頁</option>
        </select>
      </div>
    </div>
  `,
  styles: [`
    .pagination {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 0;
      flex-wrap: wrap;
      gap: 16px;
    }

    .pagination-info {
      color: #64748b;
      font-size: 14px;
    }

    .pagination-info strong {
      color: #1e293b;
    }

    .pagination-controls {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .page-btn {
      min-width: 36px;
      height: 36px;
      padding: 0 8px;
      border: 1px solid #e2e8f0;
      background: #fff;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      color: #475569;
      transition: all 0.2s;
    }

    .page-btn:hover:not(:disabled) {
      background: #f1f5f9;
      border-color: #cbd5e1;
    }

    .page-btn.active {
      background: #3b82f6;
      border-color: #3b82f6;
      color: #fff;
    }

    .page-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .page-ellipsis {
      padding: 0 8px;
      color: #94a3b8;
    }

    .page-size select {
      padding: 8px 12px;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      font-size: 14px;
      color: #475569;
      background: #fff;
      cursor: pointer;
    }
  `]
})
export class PaginationComponent {
  @Input() total = 0;
  @Input() pageSize = 20;
  @Input() currentPage = 1;

  @Output() pageChange = new EventEmitter<number>();
  @Output() pageSizeChange = new EventEmitter<number>();

  totalPages = computed(() => Math.ceil(this.total / this.pageSize) || 1);
  
  visiblePages = computed(() => {
    const pages: number[] = [];
    const total = this.totalPages();
    const current = this.currentPage();
    const delta = 2;

    if (total <= 7) {
      for (let i = 1; i <= total; i++) pages.push(i);
    } else {
      pages.push(1);
      
      if (current > delta + 2) {
        pages.push(-1); // ellipsis
      }

      const start = Math.max(2, current - delta);
      const end = Math.min(total - 1, current + delta);
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (current < total - delta - 1) {
        pages.push(-1); // ellipsis
      }

      pages.push(total);
    }

    return pages;
  });

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages() && page !== this.currentPage) {
      this.currentPage = page;
      this.pageChange.emit(page);
    }
  }

  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.currentPage = 1;
    this.pageSizeChange.emit(size);
    this.pageChange.emit(1);
  }
}
