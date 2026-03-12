import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  GoalSetting, 
  GoalSearchFilter, 
  GoalCompletionStats,
  ApiResponse,
  Pagination 
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class GoalSettingService {
  private http = inject(HttpClient);
  private apiUrl = '/api/goal-setting';

  /**
   * 取得目標設定清單
   */
  getGoalList(filter: GoalSearchFilter & { page: number; pageSize: number }): Observable<ApiResponse<GoalSetting[]>> {
    return this.http.get<ApiResponse<GoalSetting[]>>(this.apiUrl, { params: filter as any });
  }

  /**
   * 取得目標設定詳情
   */
  getGoalById(id: number): Observable<ApiResponse<GoalSetting>> {
    return this.http.get<ApiResponse<GoalSetting>>(`${this.apiUrl}/${id}`);
  }

  /**
   * 取得目標完成率統計
   */
  getCompletionStats(filter: GoalSearchFilter): Observable<ApiResponse<GoalCompletionStats[]>> {
    return this.http.get<ApiResponse<GoalCompletionStats[]>>(`${this.apiUrl}/stats/completion`, { 
      params: filter as any 
    });
  }

  /**
   * 建立目標設定
   */
  createGoal(data: Partial<GoalSetting>): Observable<ApiResponse<GoalSetting>> {
    return this.http.post<ApiResponse<GoalSetting>>(this.apiUrl, data);
  }

  /**
   * 更新目標設定
   */
  updateGoal(id: number, data: Partial<GoalSetting>): Observable<ApiResponse<GoalSetting>> {
    return this.http.put<ApiResponse<GoalSetting>>(`${this.apiUrl}/${id}`, data);
  }

  /**
   * 提交目標設定
   */
  submitGoal(id: number): Observable<ApiResponse<GoalSetting>> {
    return this.http.post<ApiResponse<GoalSetting>>(`${this.apiUrl}/${id}/submit`, {});
  }

  /**
   * 核准目標設定
   */
  approveGoal(id: number, remark?: string): Observable<ApiResponse<GoalSetting>> {
    return this.http.post<ApiResponse<GoalSetting>>(`${this.apiUrl}/${id}/approve`, { remark });
  }

  /**
   * 駁回目標設定
   */
  rejectGoal(id: number, remark: string): Observable<ApiResponse<GoalSetting>> {
    return this.http.post<ApiResponse<GoalSetting>>(`${this.apiUrl}/${id}/reject`, { remark });
  }

  /**
   * 匯出目標設定清單
   */
  exportGoals(filter: GoalSearchFilter): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/export`, { 
      params: filter as any,
      responseType: 'blob' 
    });
  }

  // ============== 篩選選項 ==============

  getYears(): { label: string; value: string }[] {
    const currentYear = new Date().getFullYear();
    return [
      { label: String(currentYear), value: String(currentYear) },
      { label: String(currentYear - 1), value: String(currentYear - 1) },
      { label: String(currentYear - 2), value: String(currentYear - 2) }
    ];
  }

  getRegions(): { label: string; value: string }[] {
    return [
      { label: '全部地區', value: '' },
      { label: '台灣區', value: 'tw' },
      { label: '中國區', value: 'cn' },
      { label: '海外區', value: 'overseas' }
    ];
  }

  getBusinessGroups(): { label: string; value: string }[] {
    return [
      { label: '全部', value: '' },
      { label: 'JCDU10', value: 'JCDU10' },
      { label: 'JCDU20', value: 'JCDU20' },
      { label: 'JCDU30', value: 'JCDU30' },
      { label: 'JCDU40', value: 'JCDU40' },
      { label: 'JCDU50', value: 'JCDU50' }
    ];
  }

  getLaborTypes(): { label: string; value: string }[] {
    return [
      { label: '全部', value: '' },
      { label: '正職', value: 'regular' },
      { label: '約聘', value: 'contract' },
      { label: '派遣', value: 'dispatch' }
    ];
  }

  getProbationStatuses(): { label: string; value: string }[] {
    return [
      { label: '全部', value: '' },
      { label: '試用期滿', value: 'passed' },
      { label: '試用中', value: 'ongoing' }
    ];
  }
}
