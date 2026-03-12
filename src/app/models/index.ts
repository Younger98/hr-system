// ============================================
// Models - 資料模型
// ============================================

// -------------------- Wishlist --------------------
export interface WishlistItem {
  id: number;
  seq: number;
  name: string;
  category: WishlistCategory;
  applicant: string;
  applicantId: string;
  applyDate: string;
  status: WishlistStatus;
  approver?: string;
  approveDate?: string;
  remark?: string;
}

export type WishlistCategory = 
  | 'training'    // 教育訓練
  | 'software'    // 軟體工具
  | 'hardware'    // 硬體設備
  | 'other';      // 其他

export type WishlistStatus = 
  | 'draft'       // 草稿
  | 'pending'     // 審核中
  | 'approved'    // 已核發
  | 'rejected';   // 已駁回

export interface WishlistFilter {
  year?: string;
  category?: WishlistCategory;
  status?: WishlistStatus;
  keyword?: string;
  page: number;
  pageSize: number;
}

// -------------------- Goal Setting --------------------
export interface GoalSetting {
  id: number;
  year: string;
  employeeId: string;
  employeeName: string;
  department: string;
  businessGroup: string;
  managerId: string;
  managerName: string;
  goals: Goal[];
  status: GoalStatus;
  submitDate?: string;
  approveDate?: string;
}

export interface Goal {
  id: number;
  content: string;
  category: GoalCategory;
  weight: number;
  kpi?: string;
  progress: number;
  status: 'not_started' | 'in_progress' | 'completed';
}

export type GoalCategory = 
  | 'personal'    // 個人發展
  | 'team'        // 團隊目標
  | 'project'     // 專案目標
  | 'business';   // 業務目標

export type GoalStatus = 
  | 'draft'
  | 'pending'
  | 'approved'
  | 'rejected';

export interface GoalCompletionStats {
  unitName: string;
  completedCount: number;
  incompleteCount: number;
  completionRate: number;
}

export interface GoalSearchFilter {
  year: string;
  region?: string;
  businessGroup?: string;
  department?: string;
  employeeId?: string;
  employeeName?: string;
  managerId?: string;
  laborType?: string;
  probationStatus?: string;
  formType?: string;
}

// -------------------- User & Auth --------------------
export interface User {
  id: string;
  name: string;
  email: string;
  department: string;
  role: UserRole;
  permissions: Permission[];
}

export type UserRole = 
  | 'subordinate'    // 部屬
  | 'manager'         // 主管
  | 'hr';             // 人資單位

export interface Permission {
  resource: string;
  actions: ('read' | 'write' | 'approve' | 'delete')[];
}

// -------------------- Common --------------------
export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  pagination?: Pagination;
}

export interface DropdownOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}
