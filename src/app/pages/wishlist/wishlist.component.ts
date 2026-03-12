import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WishlistService } from '../../../core/services/wishlist.service';
import { WishlistItem, WishlistFilter, WishlistStatus, WishlistCategory } from '../../../models';
import { TableComponent, TableColumn, TableAction } from '../../shared/components/table/table.component';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    TableComponent, 
    PaginationComponent,
    StatusBadgeComponent
  ],
  template: `
    <div class="wishlist-page">
      <!-- 搜尋區域 -->
      <div class="search-section">
        <div class="search-form">
          <div class="form-row">
            <div class="form-group">
              <label>年度</label>
              <select [(ngModel)]="filter.year">
                <option value="">全部</option>
                <option value="2026">2026</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
              </select>
            </div>

            <div class="form-group">
              <label>類別</label>
              <select [(ngModel)]="filter.category">
                <option value="">全部</option>
                <option value="training">教育訓練</option>
                <option value="software">軟體工具</option>
                <option value="hardware">硬體設備</option>
                <option value="other">其他</option>
              </select>
            </div>

            <div class="form-group">
              <label>狀態</label>
              <select [(ngModel)]="filter.status">
                <option value="">全部</option>
                <option value="draft">草稿</option>
                <option value="pending">審核中</option>
                <option value="approved">已核發</option>
                <option value="rejected">已駁回</option>
              </select>
            </div>

            <div class="form-group flex-grow">
              <label>關鍵字</label>
              <input 
                type="text" 
                [(ngModel)]="filter.keyword" 
                placeholder="請輸入關鍵字..."
              />
            </div>

            <div class="form-group">
              <label>&nbsp;</label>
              <button class="btn btn-primary" (click)="search()">
                🔍 搜尋
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 列表區域 -->
      <div class="table-section">
        <app-table
          [columns]="columns"
          [data]="wishlistData()"
          [actions]="tableActions"
          emptyText="請輸入資訊以進行搜尋"
          (actionClick)="onAction($event)"
        ></app-table>

        <app-pagination
          [total]="total()"
          [pageSize]="filter.pageSize"
          [currentPage]="filter.page"
          (pageChange)="onPageChange($event)"
          (pageSizeChange)="onPageSizeChange($event)"
        ></app-pagination>
      </div>
    </div>
  `,
  styles: [`
    .wishlist-page {
      padding: 24px;
    }

    .search-section {
      background: #fff;
      padding: 20px;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
      margin-bottom: 24px;
    }

    .form-row {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      align-items: flex-end;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .form-group.flex-grow {
      flex: 1;
      min-width: 200px;
    }

    .form-group label {
      font-size: 13px;
      font-weight: 500;
      color: #475569;
    }

    .form-group select,
    .form-group input {
      padding: 8px 12px;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      font-size: 14px;
      min-width: 120px;
    }

    .form-group input {
      width: 100%;
    }

    .form-group select:focus,
    .form-group input:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-primary {
      background: #3b82f6;
      color: #fff;
    }

    .btn-primary:hover {
      background: #2563eb;
    }

    .table-section {
      background: #fff;
      border-radius: 8px;
      padding: 16px;
    }
  `]
})
export class WishlistComponent implements OnInit {
  private wishlistService = inject(WishlistService);

  wishlistData = signal<WishlistItem[]>([]);
  total = signal(0);
  loading = signal(false);

  filter: WishlistFilter = {
    year: '',
    category: undefined,
    status: undefined,
    keyword: '',
    page: 1,
    pageSize: 20
  };

  columns: TableColumn[] = [
    { key: 'seq', label: '序號', width: '80px' },
    { key: 'name', label: '項目', width: '200px' },
    { key: 'categoryName', label: '類別', width: '120px' },
    { key: 'applicant', label: '申請人', width: '120px' },
    { key: 'applyDate', label: '申請日期', width: '120px', type: 'date' },
    { key: 'status', label: '狀態', width: '100px', type: 'status' },
    { key: 'actions', label: '動作', width: '180px', type: 'action', align: 'center' }
  ];

  tableActions: TableAction[] = [
    { label: '審核', action: 'approve', color: 'primary' },
    { label: '查看', action: 'view', color: 'success' }
  ];

  ngOnInit(): void {
    // 可選擇初始載入
  }

  search(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading.set(true);
    this.wishlistService.getWishlist(this.filter).subscribe({
      next: (res) => {
        this.wishlistData.set(res.data);
        this.total.set(res.pagination?.total || 0);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  onPageChange(page: number): void {
    this.filter.page = page;
    this.loadData();
  }

  onPageSizeChange(size: number): void {
    this.filter.pageSize = size;
    this.filter.page = 1;
    this.loadData();
  }

  onAction(event: { row: WishlistItem; action: string }): void {
    const { row, action } = event;
    
    switch (action) {
      case 'approve':
        // 開啟審核 modal
        console.log('審核', row);
        break;
      case 'view':
        // 開啟查看 modal
        console.log('查看', row);
        break;
    }
  }
}
