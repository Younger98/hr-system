# HR 目願清單系統 - Angular 專案

## 專案結構

```
hr-system/
├── src/
│   ├── app/
│   │   ├── core/                    # 核心服務
│   │   │   ├── services/
│   │   │   │   ├── wishlist.service.ts
│   │   │   │   ├── goal-setting.service.ts
│   │   │   │   ├── auth.service.ts
│   │   │   │   └── api.service.ts
│   │   │   ├── guards/
│   │   │   └── interceptors/
│   │   ├── shared/                  # 共用元件
│   │   │   ├── components/
│   │   │   │   ├── sidebar/
│   │   │   │   ├── header/
│   │   │   │   ├── table/
│   │   │   │   ├── pagination/
│   │   │   │   ├── status-badge/
│   │   │   │   ├── button/
│   │   │   │   ├── input/
│   │   │   │   ├── select/
│   │   │   │   ├── modal/
│   │   │   │   ├── search-bar/
│   │   │   │   └── dropdown-filter/
│   │   │   ├── pipes/
│   │   │   └── directives/
│   │   ├── pages/                  # 頁面元件
│   │   │   ├── wishlist/
│   │   │   ├── goal-setting/
│   │   │   ├── performance-appraisal/
│   │   │   ├── pip/
│   │   │   ├── potential-assessment/
│   │   │   ├── promotion/
│   │   │   ├── questionnaire/
│   │   │   ├── operation-manual/
│   │   │   ├── contact-window/
│   │   │   ├── announcement/
│   │   │   ├── notification/
│   │   │   └── competency-profile/
│   │   ├── models/                 # 資料模型
│   │   │   ├── wishlist.model.ts
│   │   │   ├── goal.model.ts
│   │   │   ├── user.model.ts
│   │   │   └── index.ts
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── assets/
│   ├── environments/
│   ├── styles.scss
│   └── index.html
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## 安裝

```bash
npm install
ng serve
```

## 共用 API

### Status Badge 狀態
- `pending` - 審核中
- `approved` - 已核發
- `rejected` - 已駁回
- `draft` - 草稿

### 權限角色
- `subordinate` - 部屬
- `manager` - 主管
- `hr` - 人資單位
