import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GoalSettingService } from '../../../core/services/goal-setting.service';
import { GoalSetting, GoalSearchFilter, GoalCompletionStats } from '../../../models';
import { TableComponent, TableColumn, TableAction } from '../../shared/components/table/table.component';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-goal-setting',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    TableComponent, 
    PaginationComponent,
    StatusBadgeComponent
  ],
  template: `
    <div class="goal-setting-page">
      <!-- 頂部篩選區域 -->
      <div class="filter-section">
        <div class="filter-header">
          <div class="region-tabs">
            @for (region of goalService.getRegions(); track region.value) {
              <button 
                class="region-tab"
                [class.active]="filter.region === region.value"
                (click)="filter.region = region.value"
              >
                {{ region.label }}
              </button>
            }
          </div>
        </div>

        <div class="filter-form">
          <div class="form-row">
            <div class="form-group">
              <label>年度</label>
              <select [(ngModel)]="filter.year">
                @for (year of goalService.getYears(); track year.value) {
                  <option [value]="year.value">{{ year.label }}</option>
                }
              </select>
            </div>

            <div class="form-group">
              <label>事業群(BG)</label>
              <select [(ngModel)]="filter.businessGroup">
                @for (bg of goalService.getBusinessGroups(); track bg.value) {
                  <option [value]="bg.value">{{ bg.label }}</option>
                }
              </select>
            </div>

            <div class="form-group">
              <label>部門</label>
              <input 
                type="text" 
                [(ngModel)]="filter.department" 
                placeholder="請輸入部門..."
              />
            </div>

            <div class="form-group">
              <label>員工 ID/職等</label>
              <input 
                type="text" 
                [(ngModel)]="filter.employeeId" 
                placeholder="請輸入..."
              />
            </div>

            <div class="form-group">
              <label>勞動類型</label>
              <select [(ngModel)]="filter.laborType">
                @for (type of goalService.getLaborTypes(); track type.value) {
                  <option [value]="type.value">{{ type.label }}</option>
                }
              </select>
            </div>

            <div class="form-group">
              <label>主管 ID</label>
              <input 
                type="text" 
                [(ngModel)]="filter.managerId" 
                placeholder="請輸入..."
              />
            </div>

            <div class="form-group">
              <label>試用狀態</label>
              <select [(ngModel)]="filter.probationStatus">
                @for (status of goalService.getProbationStatuses(); track status.value) {
                  <option [value]="status.value">{{ status.label }}</option>
                }
              </select>
            </div>

            <div class="form-group">
              <label>表單編號</label>
              <input 
                type="text" 
                [(ngModel)]="filter.formType" 
                placeholder="請輸入..."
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

      <!-- 內容區域 -->
      <div class="content-section">
        <div class="charts-row">
          <!-- 左：目標設定完成率圖表 -->
          <div class="chart-card">
            <h3 class="card-title">目標設定完成率</h3>
            <div class="bar-chart">
              @for (stat of completionStats(); track stat.unitName) {
                <div class="bar-item">
                  <span class="bar-label">{{ stat.unitName }}</span>
                  <div class="bar-container">
                    <div class="bar bar-completed" [style.width.%]="stat.completionRate"></div>
                    <span class="bar-value">{{ stat.completionRate }}%</span>
                  </div>
                  <div class="bar-legend">
                    <span class="legend-item completed">已完成 {{ stat.completedCount }}</span>
                    <span class="legend-item incomplete">未完成 {{ stat.incompleteCount }}</span>
                  </div>
                </div>
              }
            </div>
          </div>

          <!-- 右：完成進度表 -->
          <div class="chart-card">
            <h3 class="card-title">完成進度表</h3>
            <table class="progress-table">
              <thead>
                <tr>
                  <th>單位名稱</th>
                  <th>完成人數</th>
                  <th>未完成人數</th>
                  <th>完成率</th>
                  <th>總人數</th>
                </tr>
              </thead>
              <tbody>
                @for (stat of completionStats(); track stat.unitName) {
                  <tr>
                    <td>{{ stat.unitName }}</td>
                    <td>{{ stat.completedCount }}</td>
                    <td>{{ stat.incompleteCount }}</td>
                    <td>
                      <span class="rate" [class.high]="stat.completionRate >= 70">
                        {{ stat.completionRate }}%
                      </span>
                    </td>
                    <td>{{ stat.completedCount + stat.incompleteCount }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>

        <!-- 底部：詳細資料列表 -->
        <div class="detail-section">
          <div class="detail-header">
            <h3 class="card-title">詳細資料列表</h3>
            <button class="btn btn-outline" (click)="exportData()">
              ⬇️ 下載
            </button>
          </div>

          <app-table
            [columns]="detailColumns"
            [data]="goalList()"
            [actions]="tableActions"
            emptyText="請輸入資訊以進行搜尋"
          ></app-table>

          <app-pagination
            [total]="total()"
            [pageSize]="pageParams.pageSize"
            [currentPage]="pageParams.page"
            (pageChange)="onPageChange($event)"
            (pageSizeChange)="onPageSizeChange($event)"
          ></app-pagination>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .goal-setting-page {
      padding: 24px;
    }

    /* Filter Section */
    .filter-section {
      background: #fff;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
      margin-bottom: 24px;
      overflow: hidden;
    }

    .filter-header {
      padding: 12px 20px;
      border-bottom: 1px solid #e2e8f0;
    }

    .region-tabs {
      display: flex;
      gap: 8px;
    }

    .region-tab {
      padding: 8px 16px;
      border: none;
      background: transparent;
      color: #64748b;
      cursor: pointer;
      border-radius: 6px;
      font-size: 14px;
    }

    .region-tab:hover {
      background: #f1f5f9;
    }

    .region-tab.active {
      background: #3b82f6;
      color: #fff;
    }

    .filter-form {
      padding: 20px;
    }

    .form-row {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      align-items: flex-end;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .form-group label {
      font-size: 12px;
      font-weight: 500;
      color: #64748b;
    }

    .form-group select,
    .form-group input {
      padding: 6px 10px;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      font-size: 13px;
      min-width: 100px;
    }

    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      cursor: pointer;
    }

    .btn-primary {
      background: #3b82f6;
      color: #fff;
    }

    .btn-outline {
      background: #fff;
      border: 1px solid #e2e8f0;
      color: #475569;
    }

    /* Content Section */
    .charts-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-bottom: 24px;
    }

    .chart-card {
      background: #fff;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
      padding: 20px;
    }

    .card-title {
      font-size: 16px;
      font-weight: 600;
      color: #1e293b;
      margin: 0 0 16px 0;
    }

    /* Bar Chart */
    .bar-chart {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .bar-item {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .bar-label {
      font-size: 13px;
      font-weight: 500;
      color: #475569;
    }

    .bar-container {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .bar {
      height: 20px;
      border-radius: 4px;
      min-width: 4px;
      transition: width 0.3s;
    }

    .bar-completed {
      background: linear-gradient(90deg, #3b82f6, #60a5fa);
    }

    .bar-value {
      font-size: 12px;
      font-weight: 600;
      color: #1e293b;
      min-width: 40px;
    }

    .bar-legend {
      display: flex;
      gap: 12px;
      font-size: 11px;
    }

    .legend-item::before {
      content: '●';
      margin-right: 4px;
    }

    .legend-item.completed {
      color: #3b82f6;
    }

    .legend-item.incomplete {
      color: #22c55e;
    }

    /* Progress Table */
    .progress-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
    }

    .progress-table th,
    .progress-table td {
      padding: 10px 12px;
      text-align: left;
      border-bottom: 1px solid #f1f5f9;
    }

    .progress-table th {
      background: #f8fafc;
      font-weight: 600;
      color: #475569;
    }

    .rate {
      font-weight: 600;
      color: #f59e0b;
    }

    .rate.high {
      color: #22c55e;
    }

    /* Detail Section */
    .detail-section {
      background: #fff;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
      padding: 20px;
    }

    .detail-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }

    .detail-header .card-title {
      margin: 0;
    }

    @media (max-width: 1024px) {
      .charts-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class GoalSettingComponent implements OnInit {
  goalService = inject(GoalSettingService);

  completionStats = signal<GoalCompletionStats[]>([]);
  goalList = signal<GoalSetting[]>([]);
  total = signal(0);
  loading = signal(false);

  filter: GoalSearchFilter = {
    year: '2026',
    region: 'tw',
    businessGroup: '',
    department: '',
    employeeId: '',
    managerId: '',
    laborType: '',
    probationStatus: '',
    formType: ''
  };

  pageParams = {
    page: 1,
    pageSize: 20
  };

  detailColumns: TableColumn[] = [
    { key: 'year', label: '年度', width: '80px' },
    { key: 'businessGroup', label: 'BG', width: '80px' },
    { key: 'department', label: '部門' },
    { key: 'employeeId', label: '員工ID', width: '100px' },
    { key: 'employeeName', label: '姓名' },
    { key: 'payGroup', label: '支薪群' },
    { key: 'managerName', label: '直屬主管' },
    { key: 'status', label: '狀態', width: '100px', type: 'status' }
  ];

  tableActions: TableAction[] = [
    { label: '查看', action: 'view', color: 'primary' }
  ];

  ngOnInit(): void {
    this.loadStats();
    this.loadData();
  }

  search(): void {
    this.pageParams.page = 1;
    this.loadStats();
    this.loadData();
  }

  loadStats(): void {
    this.goalService.getCompletionStats(this.filter).subscribe({
      next: (res) => {
        this.completionStats.set(res.data);
      }
    });
  }

  loadData(): void {
    this.loading.set(true);
    this.goalService.getGoalList({
      ...this.filter,
      ...this.pageParams
    }).subscribe({
      next: (res) => {
        this.goalList.set(res.data);
        this.total.set(res.pagination?.total || 0);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  onPageChange(page: number): void {
    this.pageParams.page = page;
    this.loadData();
  }

  onPageSizeChange(size: number): void {
    this.pageParams.pageSize = size;
    this.pageParams.page = 1;
    this.loadData();
  }

  exportData(): void {
    this.goalService.exportGoals(this.filter).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `目標設定_${this.filter.year}.xlsx`;
        a.click();
        window.URL.revokeObjectURL(url);
      }
    });
  }
}
