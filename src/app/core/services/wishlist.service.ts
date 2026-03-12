import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  WishlistItem, 
  WishlistFilter, 
  WishlistCategory,
  WishlistStatus,
  ApiResponse,
  Pagination 
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private http = inject(HttpClient);
  private apiUrl = '/api/wishlist';

  getWishlist(filter: WishlistFilter): Observable<ApiResponse<WishlistItem[]>> {
    return this.http.get<ApiResponse<WishlistItem[]>>(this.apiUrl, { params: filter as any });
  }

  getWishlistById(id: number): Observable<ApiResponse<WishlistItem>> {
    return this.http.get<ApiResponse<WishlistItem>>(`${this.apiUrl}/${id}`);
  }

  createWishlist(item: Partial<WishlistItem>): Observable<ApiResponse<WishlistItem>> {
    return this.http.post<ApiResponse<WishlistItem>>(this.apiUrl, item);
  }

  updateWishlist(id: number, item: Partial<WishlistItem>): Observable<ApiResponse<WishlistItem>> {
    return this.http.put<ApiResponse<WishlistItem>>(`${this.apiUrl}/${id}`, item);
  }

  deleteWishlist(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }

  approveWishlist(id: number, remark?: string): Observable<ApiResponse<WishlistItem>> {
    return this.http.post<ApiResponse<WishlistItem>>(`${this.apiUrl}/${id}/approve`, { remark });
  }

  rejectWishlist(id: number, remark: string): Observable<ApiResponse<WishlistItem>> {
    return this.http.post<ApiResponse<WishlistItem>>(`${this.apiUrl}/${id}/reject`, { remark });
  }

  // 取得分類選項
  getCategories(): { label: string; value: WishlistCategory }[] {
    return [
      { label: '教育訓練', value: 'training' },
      { label: '軟體工具', value: 'software' },
      { label: '硬體設備', value: 'hardware' },
      { label: '其他', value: 'other' }
    ];
  }

  // 取得狀態選項
  getStatuses(): { label: string; value: WishlistStatus }[] {
    return [
      { label: '草稿', value: 'draft' },
      { label: '審核中', value: 'pending' },
      { label: '已核發', value: 'approved' },
      { label: '已駁回', value: 'rejected' }
    ];
  }
}
