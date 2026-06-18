# XPlan System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build XPlan, a mobile-only fitness training system with 8 pages, 3 dark color themes, localStorage persistence, and no backend.

**Architecture:** React 18 + TypeScript + Vite SPA with HashRouter. CSS Modules for scoped styling, CSS custom properties for theming. All user data in localStorage via typed helper functions. Static exercise/diet data in JSON files under `src/data/`.

**Tech Stack:** React 18, TypeScript 5, Vite 5, React Router v6 (HashRouter), CSS Modules

## Global Constraints

- Mobile viewport only: max-width 430px, centered on desktop
- `border-radius: 0` on all elements — no rounded corners anywhere
- No gradients (`background: linear-gradient(...)` banned)
- No emoji in any text or icon
- No `:hover` CSS rules — no hover effects
- Three dark themes: `green` (#00FF66), `orange` (#FF6B00), `pink` (#FF4088), all on `#0D0D0D` background
- All styles via CSS Modules, no third-party UI library
- Icons rendered as inline SVG or CSS shapes, never emoji
- Password validation: min 6 characters, no Chinese characters, symbols allowed

---

## File Structure

```
xplan/
  index.html
  package.json
  tsconfig.json
  tsconfig.node.json
  vite.config.ts
  public/
    login-bg.jpg  (placeholder, replaced by Unsplash URL in code)
  src/
    main.tsx
    App.tsx
    App.module.css
    index.css           (global resets + CSS variables + theme)
    vite-env.d.ts
    
    types/
      index.ts          (all TypeScript interfaces)
      
    data/
      exercises.json    (56 exercises across 7 body parts)
      cardio.json       (13 cardio options)
      
    utils/
      storage.ts        (typed localStorage read/write helpers)
      dietCalculator.ts (BMI + calorie + macro formulas)
      
    context/
      ThemeContext.tsx   (theme state + provider)
      
    components/
      BottomNav/
        BottomNav.tsx
        BottomNav.module.css
      Layout/
        Layout.tsx
        Layout.module.css
      Calendar/
        Calendar.tsx
        Calendar.module.css
      CountdownTimer/
        CountdownTimer.tsx
        CountdownTimer.module.css
        
    pages/
      LoginPage/
        LoginPage.tsx
        LoginPage.module.css
      HomePage/
        HomePage.tsx
        HomePage.module.css
      ExercisesPage/
        ExercisesPage.tsx
        ExercisesPage.module.css
      TodayPage/
        TodayPage.tsx
        TodayPage.module.css
      PlanPage/
        PlanPage.tsx
        PlanPage.module.css
      DietPage/
        DietPage.tsx
        DietPage.module.css
      MePage/
        MePage.tsx
        MePage.module.css
      ProgressPage/
        ProgressPage.tsx
        ProgressPage.module.css
      RecordsPage/
        RecordsPage.tsx
        RecordsPage.module.css
```

---

### Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`, `src/main.tsx`, `src/vite-env.d.ts`

**Interfaces:**
- Produces: Runnable Vite + React + TypeScript project shell

- [ ] **Step 1: Initialize Vite project**

```bash
cd /Users/inlove/XPlan_System
npm create vite@latest xplan -- --template react-ts
```

- [ ] **Step 2: Install dependencies**

```bash
cd /Users/inlove/XPlan_System/xplan
npm install react-router-dom
npm install
```

Expected: `node_modules/` created, no errors.

- [ ] **Step 3: Verify project runs**

```bash
npm run dev
```

Expected: Dev server starts at `http://localhost:5173`, shows default Vite page.

---

### Task 2: Global Styles and Theme System

**Files:**
- Create: `src/index.css`

**Interfaces:**
- Produces: CSS custom properties on `:root`, `[data-theme]` variants, global reset, mobile constrain
- Later tasks reference `--bg`, `--surface`, `--text`, `--text-secondary`, `--border`, `--accent`

- [ ] **Step 1: Write global styles**

Create `src/index.css`:

```css
/* === RESET === */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  border-radius: 0;
}

html, body, #root {
  height: 100%;
  width: 100%;
  overflow-x: hidden;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #000;
  color: var(--text);
  -webkit-font-smoothing: antialiased;
}

/* === MOBILE CONSTRAIN === */
#root {
  max-width: 430px;
  margin: 0 auto;
  background: var(--bg);
  min-height: 100vh;
  position: relative;
}

/* === THEME: SHARED DARK BASE === */
:root {
  --bg: #0D0D0D;
  --surface: #1A1A1A;
  --surface-light: #222222;
  --text: #FFFFFF;
  --text-secondary: #999999;
  --border: #333333;
  --danger: #FF4444;
  --success: #00CC66;
}

/* === THEME: ACCENT COLORS === */
[data-theme="green"] {
  --accent: #00FF66;
  --accent-dim: rgba(0, 255, 102, 0.15);
}

[data-theme="orange"] {
  --accent: #FF6B00;
  --accent-dim: rgba(255, 107, 0, 0.15);
}

[data-theme="pink"] {
  --accent: #FF4088;
  --accent-dim: rgba(255, 64, 136, 0.15);
}

/* === UTILITY === */
button {
  cursor: pointer;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
}

input {
  border: none;
  outline: none;
  background: none;
  color: inherit;
  font: inherit;
}

a {
  color: inherit;
  text-decoration: none;
}

/* === SCROLLBAR === */
::-webkit-scrollbar {
  width: 4px;
}
::-webkit-scrollbar-track {
  background: var(--bg);
}
::-webkit-scrollbar-thumb {
  background: var(--border);
}
```

- [ ] **Step 2: Update main.tsx to import global styles**

Read `src/main.tsx`, then edit to ensure `import './index.css'` is the first import:

```tsx
import './index.css'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

- [ ] **Step 3: Verify CSS loads**

Run `npm run dev` and confirm browser shows black background, white text, constrained to 430px.

---

### Task 3: Types and Static Data Files

**Files:**
- Create: `src/types/index.ts`, `src/data/exercises.json`, `src/data/cardio.json`

**Interfaces:**
- Produces: TypeScript interfaces used by all pages, static JSON data for exercises and cardio
- Later tasks import: `Exercise`, `BodyPart`, `MyExercises`, `TrainingRecord`, `UserData`, `AppData`
- Later tasks import: `exercisesData` from `src/data/exercises.json`

- [ ] **Step 1: Write TypeScript types**

Create `src/types/index.ts`:

```ts
export type BodyPart = 'chest' | 'back' | 'shoulder' | 'leg' | 'arm' | 'abs' | 'core';

export interface Exercise {
  name: string;
  description: string;
  difficulty: number; // 1-5, higher = harder
  recommend: boolean; // recommended for beginners
}

export type MyExercises = Record<BodyPart, string[]>;

export interface TrainingRecord {
  parts: BodyPart[];
  exercises: string[];
  cardio?: string;
  completed: boolean;
  timestamp: string; // ISO string
}

export type TrainingRecords = Record<string, TrainingRecord>; // keyed by "YYYY-MM-DD"

export interface PersonalRecords {
  benchPress: string;
  squat: string;
  deadlift: string;
}

export interface UserData {
  phone: string;
  password: string; // stored as-is for local-only use
}

export type ThemeColor = 'green' | 'orange' | 'pink';

export interface AppData {
  user: UserData | null;
  myExercises: MyExercises;
  trainingRecords: TrainingRecords;
  personalRecords: PersonalRecords;
  themeColor: ThemeColor;
}
```

- [ ] **Step 2: Write exercises data**

Create `src/data/exercises.json`:

```json
{
  "chest": [
    { "name": "杠铃卧推", "description": "仰卧平板凳，双手握杠铃，下放至胸前推起。发展胸大肌整体厚度。", "difficulty": 3, "recommend": true },
    { "name": "上斜哑铃卧推", "description": "上斜凳30-45度，哑铃推举。强化上胸肌群。", "difficulty": 3, "recommend": true },
    { "name": "哑铃飞鸟", "description": "仰卧平板凳，双臂弧形展开合拢。拉伸胸肌外沿。", "difficulty": 2, "recommend": true },
    { "name": "双杠臂屈伸", "description": "双杠支撑，身体前倾下放推起。发展下胸和三头肌。", "difficulty": 4, "recommend": true },
    { "name": "绳索夹胸", "description": "龙门架高位滑轮，双手向胸前交叉夹紧。孤立胸肌中缝。", "difficulty": 2, "recommend": true },
    { "name": "下斜卧推", "description": "下斜凳-15度，杠铃推举。强化下胸肌群。", "difficulty": 3, "recommend": false },
    { "name": "器械推胸", "description": "坐姿器械推胸机，调整座椅高度，前推。适合新手掌握发力。", "difficulty": 1, "recommend": false },
    { "name": "俯卧撑", "description": "双手撑地与肩同宽，身体挺直下放推起。徒手训练胸肌基础动作。", "difficulty": 1, "recommend": false }
  ],
  "back": [
    { "name": "引体向上", "description": "正握单杠，身体悬垂向上拉至下巴过杠。发展背部宽度。", "difficulty": 4, "recommend": true },
    { "name": "杠铃划船", "description": "俯身45度，杠铃沿大腿方向上提至腹部。发展背阔肌厚度。", "difficulty": 3, "recommend": true },
    { "name": "高位下拉", "description": "坐姿，宽握横杆下拉至锁骨位置。替代引体向上的器械动作。", "difficulty": 2, "recommend": true },
    { "name": "哑铃单臂划船", "description": "单膝跪凳，单手持哑铃上提至腰侧。孤立单侧背部。", "difficulty": 2, "recommend": true },
    { "name": "坐姿绳索划船", "description": "坐姿，V柄拉至腹部，背部收紧。发展中背厚度。", "difficulty": 2, "recommend": true },
    { "name": "硬拉", "description": "站姿，杠铃沿小腿上拉至站立。全身复合动作，重点练下背。", "difficulty": 5, "recommend": false },
    { "name": "T杠划船", "description": "T型杠铃俯身划船，强化中背部肌群。", "difficulty": 3, "recommend": false },
    { "name": "直臂下压", "description": "龙门架直臂将横杆下压至大腿。孤立背阔肌。", "difficulty": 2, "recommend": false }
  ],
  "shoulder": [
    { "name": "哑铃推举", "description": "坐姿，哑铃从肩部推至头顶。发展三角肌前中束。", "difficulty": 3, "recommend": true },
    { "name": "侧平举", "description": "站姿，哑铃从体侧抬至肩高。孤立三角肌中束，增宽肩部。", "difficulty": 2, "recommend": true },
    { "name": "杠铃推举", "description": "站姿或坐姿，杠铃从锁骨推至头顶。发展肩部整体力量。", "difficulty": 4, "recommend": true },
    { "name": "俯身飞鸟", "description": "俯身，哑铃从下方展至体侧。训练三角肌后束。", "difficulty": 2, "recommend": true },
    { "name": "绳索面拉", "description": "龙门架绳索拉向面部，肘部外展。强化后束和肩袖肌群。", "difficulty": 2, "recommend": true },
    { "name": "阿诺德推举", "description": "哑铃从胸前旋转推至头顶。完整刺激三角肌各束。", "difficulty": 3, "recommend": false },
    { "name": "杠铃前平举", "description": "站姿，杠铃从大腿前抬至肩高。训练三角肌前束。", "difficulty": 1, "recommend": false },
    { "name": "器械推肩", "description": "坐姿器械推肩机，调整座椅，上推。新手友好。", "difficulty": 1, "recommend": false }
  ],
  "leg": [
    { "name": "杠铃深蹲", "description": "杠铃置于斜方肌上，下蹲至大腿平行地面站起。下肢训练核心动作。", "difficulty": 4, "recommend": true },
    { "name": "腿举", "description": "坐姿腿举机，蹬板推出至腿伸直。大重量安全练腿。", "difficulty": 2, "recommend": true },
    { "name": "罗马尼亚硬拉", "description": "微屈膝，杠铃沿腿部下放至小腿中段。训练腘绳肌和臀部。", "difficulty": 3, "recommend": true },
    { "name": "保加利亚分腿蹲", "description": "后脚置凳上，前腿下蹲至90度。单侧训练提高平衡和力量。", "difficulty": 3, "recommend": true },
    { "name": "腿弯举", "description": "俯卧腿弯举机，小腿向后弯曲。孤立训练腘绳肌。", "difficulty": 1, "recommend": true },
    { "name": "箭步蹲", "description": "双手持哑铃，交替前跨下蹲。发展腿部力量和稳定性。", "difficulty": 2, "recommend": false },
    { "name": "腿屈伸", "description": "坐姿腿屈伸机，小腿前踢。孤立训练股四头肌。", "difficulty": 1, "recommend": false },
    { "name": "哈克深蹲", "description": "哈克深蹲机，靠背下蹲站起。对腰椎友好的深蹲变式。", "difficulty": 2, "recommend": false }
  ],
  "arm": [
    { "name": "杠铃弯举", "description": "站姿，杠铃从大腿弯举至肩前。训练肱二头肌。", "difficulty": 2, "recommend": true },
    { "name": "绳索下压", "description": "龙门架高位，绳索下压至手臂伸直。训练肱三头肌。", "difficulty": 1, "recommend": true },
    { "name": "锤式弯举", "description": "哑铃对握，交替弯举。训练肱肌和前臂。", "difficulty": 2, "recommend": true },
    { "name": "窄距卧推", "description": "窄握杠铃卧推，肘部贴近身体。重点训练肱三头肌。", "difficulty": 3, "recommend": true },
    { "name": "哑铃交替弯举", "description": "坐姿，哑铃交替向上弯举。孤立训练二头肌。", "difficulty": 1, "recommend": true },
    { "name": "仰卧臂屈伸", "description": "仰卧，EZ杠铃从额头上方推起。训练三头肌长头。", "difficulty": 3, "recommend": false },
    { "name": "集中弯举", "description": "坐姿，手肘抵膝内侧，哑铃单臂弯举。孤立二头肌。", "difficulty": 1, "recommend": false },
    { "name": "双杠臂屈伸", "description": "双杠上身体垂直下放推起。自重训练三头肌。", "difficulty": 4, "recommend": false }
  ],
  "abs": [
    { "name": "卷腹", "description": "仰卧屈膝，肩胛骨离地卷起。基础腹直肌训练。", "difficulty": 1, "recommend": true },
    { "name": "平板支撑", "description": "前臂撑地，身体保持直线。核心稳定性和耐力训练。", "difficulty": 1, "recommend": true },
    { "name": "悬垂举腿", "description": "悬挂于单杠，双腿伸直上抬至90度。训练下腹部。", "difficulty": 4, "recommend": true },
    { "name": "俄罗斯转体", "description": "坐姿后倾，双手持重物左右转体。训练腹斜肌。", "difficulty": 2, "recommend": true },
    { "name": "仰卧抬腿", "description": "仰卧，双腿并拢直腿上抬下落。训练下腹肌。", "difficulty": 2, "recommend": true },
    { "name": "器械卷腹", "description": "坐姿腹肌训练器，身体前屈。加重腹肌训练。", "difficulty": 1, "recommend": false },
    { "name": "侧身平板", "description": "单侧前臂撑地，身体侧向直线。训练腹斜肌和稳定性。", "difficulty": 2, "recommend": false },
    { "name": "伐木式", "description": "龙门架绳索从高至低斜拉，类似伐木动作。训练腹斜肌。", "difficulty": 2, "recommend": false }
  ],
  "core": [
    { "name": "鸟狗式", "description": "四足跪姿，对侧手脚交替伸展。核心稳定性训练。", "difficulty": 1, "recommend": true },
    { "name": "死虫式", "description": "仰卧，对侧手脚交替伸展下落。核心控制力训练。", "difficulty": 1, "recommend": true },
    { "name": "瑞士球平板支撑", "description": "前臂置于瑞士球上做平板支撑。不稳定平面增加核心挑战。", "difficulty": 3, "recommend": true },
    { "name": "农夫行走", "description": "双手持大重量哑铃，身体挺直行走。核心抗侧屈能力。", "difficulty": 2, "recommend": true },
    { "name": "跪姿滑轮卷腹", "description": "龙门架高位，跪姿下卷身体。腹部抗阻训练。", "difficulty": 2, "recommend": true },
    { "name": "龙旗", "description": "仰卧抓握固定物，身体直线上抬。高阶核心力量训练。", "difficulty": 5, "recommend": false },
    { "name": "药球砸地", "description": "站姿，药球从头顶大力砸向地面。爆发力核心训练。", "difficulty": 2, "recommend": false },
    { "name": "帕罗夫推", "description": "侧对龙门架，双手持绳索前推。抗旋转核心训练。", "difficulty": 2, "recommend": false }
  ]
}
```

- [ ] **Step 3: Write cardio data**

Create `src/data/cardio.json`:

```json
[
  "慢跑",
  "跳绳",
  "骑行",
  "动感单车",
  "游泳",
  "划船机",
  "椭圆机",
  "羽毛球",
  "篮球",
  "足球",
  "网球",
  "HIIT",
  "楼梯机"
]
```

- [ ] **Step 4: Commit**

```bash
git add src/types/ src/data/
git commit -m "feat: add types and static exercise/cardio data"
```

---

### Task 4: Storage Utilities

**Files:**
- Create: `src/utils/storage.ts`

**Interfaces:**
- Produces: `getStorageItem<T>(key)` returns `T | null`, `setStorageItem<T>(key, value)` saves to localStorage
- Produces: `getAppData()` returns full `AppData` with defaults, `saveAppData(data)` persists
- Later tasks import: `getStorageItem`, `setStorageItem`, `getAppData`, `saveAppData`

- [ ] **Step 1: Write storage utility**

Create `src/utils/storage.ts`:

```ts
import type { AppData, MyExercises, PersonalRecords, TrainingRecords, ThemeColor, UserData } from '../types';

const STORAGE_KEY = 'xplan_data';

export function getStorageItem<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function setStorageItem<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

const defaultMyExercises: MyExercises = {
  chest: [],
  back: [],
  shoulder: [],
  leg: [],
  arm: [],
  abs: [],
  core: [],
};

const defaultTrainingRecords: TrainingRecords = {};

const defaultPersonalRecords: PersonalRecords = {
  benchPress: '',
  squat: '',
  deadlift: '',
};

export function getAppData(): AppData {
  const stored = getStorageItem<AppData>(STORAGE_KEY);
  if (stored) return stored;
  return {
    user: null,
    myExercises: defaultMyExercises,
    trainingRecords: defaultTrainingRecords,
    personalRecords: defaultPersonalRecords,
    themeColor: 'green',
  };
}

export function saveAppData(data: AppData): void {
  setStorageItem(STORAGE_KEY, data);
}

export function saveUser(user: UserData): void {
  const data = getAppData();
  data.user = user;
  saveAppData(data);
}

export function clearUser(): void {
  const data = getAppData();
  data.user = null;
  saveAppData(data);
}

export function isLoggedIn(): boolean {
  const data = getAppData();
  return data.user !== null;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/utils/storage.ts
git commit -m "feat: add localStorage utility functions"
```

---

### Task 5: ThemeContext + Diet Calculator

**Files:**
- Create: `src/context/ThemeContext.tsx`
- Create: `src/utils/dietCalculator.ts`

**Interfaces:**
- Produces: `ThemeProvider` React component with `useTheme()` hook returning `{ theme, setTheme }`
- Produces: `calculateDiet(weight, height)` returning diet plans object
- Later tasks import: `useTheme` from `../context/ThemeContext`
- Later tasks import: `calculateDiet` from `../utils/dietCalculator`

- [ ] **Step 1: Write ThemeContext**

Create `src/context/ThemeContext.tsx`:

```tsx
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { ThemeColor } from '../types';
import { getAppData, saveAppData } from '../utils/storage';

interface ThemeContextValue {
  theme: ThemeColor;
  setTheme: (t: ThemeColor) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'green',
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeColor>(() => {
    return getAppData().themeColor;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const setTheme = (t: ThemeColor) => {
    setThemeState(t);
    const data = getAppData();
    data.themeColor = t;
    saveAppData(data);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
```

- [ ] **Step 2: Write diet calculator**

Create `src/utils/dietCalculator.ts`:

```ts
export interface DietResult {
  bmi: number;
  bmiLabel: string;
  maintainCalories: number;
  plans: {
    muscle: { calories: number; protein: number; carbs: number; fat: number; description: string };
    fatLoss: { calories: number; protein: number; carbs: number; fat: number; description: string };
    weightLoss: { calories: number; protein: number; carbs: number; fat: number; description: string };
    maintain: { calories: number; protein: number; carbs: number; fat: number; description: string };
  };
}

export function calculateDiet(weightKg: number, heightCm: number): DietResult {
  const heightM = heightCm / 100;
  const bmi = parseFloat((weightKg / (heightM * heightM)).toFixed(1));

  let bmiLabel = '';
  if (bmi < 18.5) bmiLabel = '偏瘦';
  else if (bmi < 24) bmiLabel = '正常';
  else if (bmi < 28) bmiLabel = '偏胖';
  else bmiLabel = '肥胖';

  const maintainCalories = Math.round((weightKg * 24 * 1.2 + 200) / 50) * 50;

  return {
    bmi,
    bmiLabel,
    maintainCalories,
    plans: {
      muscle: {
        calories: maintainCalories + 400,
        protein: Math.round(weightKg * 2.0),
        carbs: Math.round((maintainCalories + 400) * 0.50 / 4),
        fat: Math.round((maintainCalories + 400) * 0.25 / 9),
        description: '每日热量盈余约400大卡，蛋白质按每公斤体重2.0克计算。建议分5-6餐进食，训练后30分钟内补充碳水+蛋白质。',
      },
      fatLoss: {
        calories: maintainCalories - 400,
        protein: Math.round(weightKg * 2.2),
        carbs: Math.round((maintainCalories - 400) * 0.35 / 4),
        fat: Math.round((maintainCalories - 400) * 0.30 / 9),
        description: '每日热量缺口约400大卡，保持高蛋白防止肌肉流失。碳水集中在训练前后摄入。',
      },
      weightLoss: {
        calories: maintainCalories - 600,
        protein: Math.round(weightKg * 1.8),
        carbs: Math.round((maintainCalories - 600) * 0.30 / 4),
        fat: Math.round((maintainCalories - 600) * 0.30 / 9),
        description: '较大热量缺口，优先保证蛋白质摄入。建议配合有氧运动，每天至少30分钟。',
      },
      maintain: {
        calories: maintainCalories,
        protein: Math.round(weightKg * 1.5),
        carbs: Math.round(maintainCalories * 0.45 / 4),
        fat: Math.round(maintainCalories * 0.25 / 9),
        description: '维持当前体重和体态。均衡三大营养素，保持规律训练即可。',
      },
    },
  };
}
```

- [ ] **Step 3: Commit**

```bash
git add src/context/ThemeContext.tsx src/utils/dietCalculator.ts
git commit -m "feat: add ThemeContext and diet calculator"
```

---

### Task 6: Login Page

**Files:**
- Create: `src/pages/LoginPage/LoginPage.tsx`
- Create: `src/pages/LoginPage/LoginPage.module.css`

**Interfaces:**
- Consumes: `getAppData`, `saveUser` from `../utils/storage`
- Produces: Login/Register form, on success navigates to `/home`

- [ ] **Step 1: Write LoginPage CSS**

Create `src/pages/LoginPage/LoginPage.module.css`:

```css
.container {
  height: 100vh;
  max-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.bgImage {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  z-index: 1;
}

.card {
  position: relative;
  z-index: 2;
  width: calc(100% - 48px);
  max-width: 340px;
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 32px 24px;
}

.title {
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 4px;
  text-align: center;
  color: var(--accent);
  margin-bottom: 8px;
}

.subtitle {
  font-size: 13px;
  color: var(--text-secondary);
  text-align: center;
  letter-spacing: 2px;
  margin-bottom: 32px;
}

.tabs {
  display: flex;
  border-bottom: 2px solid var(--border);
  margin-bottom: 24px;
}

.tab {
  flex: 1;
  text-align: center;
  padding: 10px 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--text-secondary);
  letter-spacing: 2px;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: none;
}

.tabActive {
  color: var(--accent);
  border-bottom-color: var(--accent);
}

.inputGroup {
  margin-bottom: 16px;
}

.inputLabel {
  display: block;
  font-size: 12px;
  color: var(--text-secondary);
  letter-spacing: 1px;
  margin-bottom: 6px;
}

.input {
  width: 100%;
  padding: 12px;
  font-size: 16px;
  background: var(--bg);
  border: 1px solid var(--border);
  color: var(--text);
  letter-spacing: 1px;
}

.input:focus {
  border-color: var(--accent);
}

.btn {
  width: 100%;
  padding: 14px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 3px;
  background: var(--accent);
  color: #000;
  border: none;
  margin-top: 8px;
}

.error {
  color: var(--danger);
  font-size: 12px;
  margin-top: 8px;
  text-align: center;
  letter-spacing: 1px;
}
```

- [ ] **Step 2: Write LoginPage component**

Create `src/pages/LoginPage/LoginPage.tsx`:

```tsx
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAppData, saveAppData } from '../../utils/storage';
import styles from './LoginPage.module.css';

const BG_URL = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80';

export default function LoginPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const validatePassword = (pw: string): string | null => {
    if (pw.length < 6) return 'Password must be at least 6 characters';
    if (/[一-鿿]/.test(pw)) return 'Password cannot contain Chinese characters';
    return null;
  };

  const validatePhone = (ph: string): string | null => {
    if (!/^1[3-9]\d{9}$/.test(ph)) return 'Please enter a valid phone number';
    return null;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const phoneErr = validatePhone(phone);
    if (phoneErr) { setError(phoneErr); return; }

    const pwErr = validatePassword(password);
    if (pwErr) { setError(pwErr); return; }

    const data = getAppData();

    if (mode === 'register') {
      if (data.user) {
        setError('An account already exists on this device');
        return;
      }
      data.user = { phone, password };
      saveAppData(data);
      navigate('/home');
    } else {
      if (!data.user) {
        setError('No account found, please register first');
        return;
      }
      if (data.user.phone !== phone || data.user.password !== password) {
        setError('Incorrect phone number or password');
        return;
      }
      navigate('/home');
    }
  };

  return (
    <div className={styles.container}>
      <img className={styles.bgImage} src={BG_URL} alt="" />
      <div className={styles.overlay} />
      <div className={styles.card}>
        <h1 className={styles.title}>XPLAN</h1>
        <p className={styles.subtitle}>TRAINING SYSTEM</p>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${mode === 'login' ? styles.tabActive : ''}`}
            onClick={() => { setMode('login'); setError(''); }}
          >
            LOGIN
          </button>
          <button
            className={`${styles.tab} ${mode === 'register' ? styles.tabActive : ''}`}
            onClick={() => { setMode('register'); setError(''); }}
          >
            REGISTER
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>PHONE</label>
            <input
              className={styles.input}
              type="tel"
              maxLength={11}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>PASSWORD</label>
            <input
              className={styles.input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 6 characters"
            />
          </div>
          {error && <p className={styles.error}>{error}</p>}
          <button className={styles.btn} type="submit">
            {mode === 'login' ? 'LOGIN' : 'REGISTER'}
          </button>
        </form>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/LoginPage/
git commit -m "feat: add login/register page with Unsplash background"
```

---

### Task 7: BottomNav + Layout Components

**Files:**
- Create: `src/components/BottomNav/BottomNav.tsx`
- Create: `src/components/BottomNav/BottomNav.module.css`
- Create: `src/components/Layout/Layout.tsx`
- Create: `src/components/Layout/Layout.module.css`

**Interfaces:**
- Produces: `BottomNav` with 5 tabs (Home/Exercises/Today/Diet/Me), uses SVG icons, highlights active route
- Produces: `Layout` wraps page content + BottomNav, applied to all pages except login
- Later tasks: `Layout` wraps `HomePage`, `ExercisesPage`, `TodayPage`, `DietPage`, `MePage`, `PlanPage`, `ProgressPage`, `RecordsPage`

- [ ] **Step 1: Write BottomNav CSS**

Create `src/components/BottomNav/BottomNav.module.css`:

```css
.nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 430px;
  height: 60px;
  display: flex;
  background: var(--surface);
  border-top: 1px solid var(--border);
  z-index: 100;
}

.tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: var(--text-secondary);
  font-size: 10px;
  letter-spacing: 1px;
  text-decoration: none;
  border: none;
  background: none;
  cursor: pointer;
}

.tabActive {
  color: var(--accent);
}

.icon {
  width: 22px;
  height: 22px;
}

.label {
  font-size: 10px;
  letter-spacing: 1px;
}
```

- [ ] **Step 2: Write BottomNav component**

Create `src/components/BottomNav/BottomNav.tsx`:

```tsx
import { NavLink } from 'react-router-dom';
import styles from './BottomNav.module.css';

const tabs = [
  { to: '/home', label: 'HOME', icon: 'home' },
  { to: '/exercises', label: 'EXERCISE', icon: 'dumbbell' },
  { to: '/today', label: 'TODAY', icon: 'today' },
  { to: '/diet', label: 'DIET', icon: 'food' },
  { to: '/me', label: 'ME', icon: 'user' },
];

function NavIcon({ type, active }: { type: string; active: boolean }) {
  const color = active ? 'var(--accent)' : 'var(--text-secondary)';
  switch (type) {
    case 'home':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case 'dumbbell':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
          <path d="M6.5 6.5h11v11H6.5z" />
          <rect x="2" y="6" width="4.5" height="12" rx="0" />
          <rect x="17.5" y="6" width="4.5" height="12" rx="0" />
          <line x1="6.5" y1="12" x2="2" y2="12" stroke={color} strokeWidth="2" />
          <line x1="17.5" y1="12" x2="22" y2="12" stroke={color} strokeWidth="2" />
        </svg>
      );
    case 'today':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="0" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <rect x="7" y="14" width="3" height="3" />
          <rect x="14" y="14" width="3" height="3" />
        </svg>
      );
    case 'food':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
          <line x1="6" y1="1" x2="6" y2="4" />
          <line x1="10" y1="1" x2="10" y2="4" />
          <line x1="14" y1="1" x2="14" y2="4" />
        </svg>
      );
    case 'user':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    default:
      return null;
  }
}

export default function BottomNav() {
  return (
    <nav className={styles.nav}>
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) =>
            `${styles.tab} ${isActive ? styles.tabActive : ''}`
          }
        >
          {({ isActive }) => (
            <>
              <NavIcon type={tab.icon} active={isActive} />
              <span className={styles.label}>{tab.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
```

- [ ] **Step 3: Write Layout CSS**

Create `src/components/Layout/Layout.module.css`:

```css
.page {
  padding-bottom: 72px; /* space for bottom nav */
  min-height: 100vh;
}

.pageHeader {
  padding: 16px 16px 12px;
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  background: var(--bg);
  z-index: 10;
}

.pageTitle {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 3px;
  color: var(--accent);
}

.pageContent {
  padding: 16px;
}
```

- [ ] **Step 4: Write Layout component**

Create `src/components/Layout/Layout.tsx`:

```tsx
import type { ReactNode } from 'react';
import BottomNav from '../BottomNav/BottomNav';
import styles from './Layout.module.css';

interface LayoutProps {
  title?: string;
  children: ReactNode;
}

export default function Layout({ title, children }: LayoutProps) {
  return (
    <div className={styles.page}>
      {title && (
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>{title}</h1>
        </div>
      )}
      <div className={styles.pageContent}>
        {children}
      </div>
      <BottomNav />
    </div>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/BottomNav/ src/components/Layout/
git commit -m "feat: add BottomNav and Layout components"
```

---

### Task 8: HomePage

**Files:**
- Create: `src/pages/HomePage/HomePage.tsx`
- Create: `src/pages/HomePage/HomePage.module.css`

**Interfaces:**
- Consumes: `Layout` from components
- Produces: 3 training direction cards that show modal on tap

- [ ] **Step 1: Write HomePage CSS**

Create `src/pages/HomePage/HomePage.module.css`:

```css
.cards {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 24px 20px;
}

.cardTitle {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 3px;
  color: var(--accent);
  margin-bottom: 8px;
}

.cardDesc {
  font-size: 13px;
  color: var(--text-secondary);
  letter-spacing: 1px;
  line-height: 1.6;
}

/* Modal */
.modalOverlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  z-index: 200;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.modal {
  width: 100%;
  max-width: 430px;
  background: var(--surface);
  border-top: 2px solid var(--accent);
  padding: 24px 16px 32px;
}

.modalTitle {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 3px;
  color: var(--accent);
  margin-bottom: 16px;
}

.modalSection {
  margin-bottom: 16px;
}

.modalSectionTitle {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 2px;
  color: var(--text);
  margin-bottom: 6px;
}

.modalText {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.7;
  letter-spacing: 1px;
}

.modalList {
  list-style: none;
  padding: 0;
}

.modalList li {
  font-size: 13px;
  color: var(--text-secondary);
  padding: 4px 0;
  padding-left: 16px;
  position: relative;
  letter-spacing: 1px;
}

.modalList li::before {
  content: '>';
  position: absolute;
  left: 0;
  color: var(--accent);
  font-weight: 700;
}

.closeBtn {
  width: 100%;
  padding: 14px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 3px;
  background: var(--accent);
  color: #000;
  border: none;
  margin-top: 16px;
}
```

- [ ] **Step 2: Write HomePage component**

Create `src/pages/HomePage/HomePage.tsx`:

```tsx
import { useState } from 'react';
import Layout from '../../components/Layout/Layout';
import styles from './HomePage.module.css';

interface PlanInfo {
  title: string;
  subtitle: string;
  desc: string;
  tips: string[];
  frequency: string;
}

const plans: Record<string, PlanInfo> = {
  muscle: {
    title: 'MUSCLE GAIN',
    subtitle: '增肌计划',
    desc: '以力量训练为核心，通过渐进超负荷刺激肌肉生长。适合希望增加肌肉量和力量的训练者。',
    frequency: '每周训练 4-6 天，每个部位每周训练 1-2 次',
    tips: [
      '每个动作 3-5 组，每组 6-12 次',
      '组间休息 60-90 秒',
      '保持热量盈余，每日多摄入 300-500 大卡',
      '蛋白质摄入至少每公斤体重 1.6-2.0 克',
      '复合动作优先（卧推、深蹲、硬拉、推举）',
      '确保充足睡眠，肌肉在休息时生长',
    ],
  },
  fatLoss: {
    title: 'FAT LOSS',
    subtitle: '减脂计划',
    desc: '力量训练配合有氧运动，在保持肌肉的同时减少体脂。适合希望降低体脂率、展现肌肉线条的训练者。',
    frequency: '每周训练 5-6 天，力量 3-4 次 + 有氧 2-3 次',
    tips: [
      '力量训练保持中等重量，组数适当增加',
      '有氧运动每次 30-45 分钟',
      '保持 300-500 大卡热量缺口',
      '高蛋白饮食防止肌肉流失',
      '碳水集中在训练前后',
      '每周测量体脂率追踪进度',
    ],
  },
  weightLoss: {
    title: 'WEIGHT LOSS',
    subtitle: '减肥计划',
    desc: '以有氧运动为主，配合基础力量训练。适合体重基数较大、希望快速降低体重的训练者。',
    frequency: '每周训练 5-6 天，力量 2-3 次 + 有氧 4-5 次',
    tips: [
      '有氧运动为主要消耗手段，每次 40-60 分钟',
      '力量训练以低重量高次数为主',
      '保持 500-700 大卡热量缺口',
      '严控油脂和精制碳水摄入',
      '每天饮水量不低于 2 升',
      '循序渐进，避免运动损伤',
    ],
  },
};

export default function HomePage() {
  const [activePlan, setActivePlan] = useState<string | null>(null);

  return (
    <Layout title="XPLAN">
      <div className={styles.cards}>
        {Object.entries(plans).map(([key, plan]) => (
          <div key={key} className={styles.card} onClick={() => setActivePlan(key)}>
            <h2 className={styles.cardTitle}>{plan.title}</h2>
            <p className={styles.cardDesc}>{plan.desc}</p>
          </div>
        ))}
      </div>

      {activePlan && (
        <div className={styles.modalOverlay} onClick={() => setActivePlan(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.modalTitle}>{plans[activePlan].title}</h2>
            <p className={styles.modalText}>{plans[activePlan].desc}</p>

            <div className={styles.modalSection}>
              <h3 className={styles.modalSectionTitle}>TRAINING FREQUENCY</h3>
              <p className={styles.modalText}>{plans[activePlan].frequency}</p>
            </div>

            <div className={styles.modalSection}>
              <h3 className={styles.modalSectionTitle}>TRAINING TIPS</h3>
              <ul className={styles.modalList}>
                {plans[activePlan].tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

            <button className={styles.closeBtn} onClick={() => setActivePlan(null)}>
              CLOSE
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/HomePage/
git commit -m "feat: add home page with training guidance and modals"
```

---

### Task 9: ExercisesPage

**Files:**
- Create: `src/pages/ExercisesPage/ExercisesPage.tsx`
- Create: `src/pages/ExercisesPage/ExercisesPage.module.css`

**Interfaces:**
- Consumes: `Layout`, exercises.json, `getAppData`, `saveAppData`, type `BodyPart`, `MyExercises`
- Produces: Tab-based exercise browser by body part, selection/deselection of exercises, badge showing selected count per part

- [ ] **Step 1: Write ExercisesPage CSS**

Create `src/pages/ExercisesPage/ExercisesPage.module.css`:

```css
.partTabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.partTab {
  padding: 8px 14px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 2px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text-secondary);
}

.partTabActive {
  background: var(--accent);
  color: #000;
  border-color: var(--accent);
}

.exerciseList {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.exerciseCard {
  display: flex;
  align-items: center;
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 14px 12px;
  gap: 12px;
}

.exerciseCardSelected {
  border-color: var(--accent);
  background: var(--accent-dim);
}

.exerciseInfo {
  flex: 1;
  min-width: 0;
}

.exerciseName {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 1px;
  color: var(--text);
  margin-bottom: 4px;
}

.exerciseDesc {
  font-size: 12px;
  color: var(--text-secondary);
  letter-spacing: 1px;
  line-height: 1.5;
}

.exerciseMeta {
  display: flex;
  gap: 8px;
  margin-top: 6px;
}

.tag {
  font-size: 10px;
  padding: 2px 6px;
  letter-spacing: 1px;
  border: 1px solid var(--border);
  color: var(--text-secondary);
}

.tagRecommend {
  border-color: var(--accent);
  color: var(--accent);
}

.checkBtn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--border);
  background: none;
  flex-shrink: 0;
}

.checkBtnSelected {
  border-color: var(--accent);
  background: var(--accent);
}

.checkIcon {
  color: var(--text-secondary);
  font-size: 18px;
  font-weight: 700;
}

.checkIconSelected {
  color: #000;
}

.guideBanner {
  background: var(--accent-dim);
  border: 1px solid var(--accent);
  padding: 14px;
  margin-bottom: 20px;
}

.guideText {
  font-size: 13px;
  color: var(--accent);
  letter-spacing: 1px;
  line-height: 1.6;
}

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--accent);
  color: #000;
  font-size: 10px;
  font-weight: 700;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  margin-left: 6px;
}
```

- [ ] **Step 2: Write ExercisesPage component**

Create `src/pages/ExercisesPage/ExercisesPage.tsx`:

```tsx
import { useState, useEffect } from 'react';
import Layout from '../../components/Layout/Layout';
import exercisesData from '../../data/exercises.json';
import { getAppData, saveAppData } from '../../utils/storage';
import type { BodyPart, Exercise, MyExercises } from '../../types';
import styles from './ExercisesPage.module.css';

const PART_LABELS: Record<BodyPart, string> = {
  chest: 'CHEST',
  back: 'BACK',
  shoulder: 'SHOULDER',
  leg: 'LEG',
  arm: 'ARM',
  abs: 'ABS',
  core: 'CORE',
};

const PART_ORDER: BodyPart[] = ['chest', 'back', 'shoulder', 'leg', 'arm', 'abs', 'core'];

export default function ExercisesPage() {
  const [activePart, setActivePart] = useState<BodyPart>('chest');
  const [myExercises, setMyExercises] = useState<MyExercises>(getAppData().myExercises);

  useEffect(() => {
    const data = getAppData();
    data.myExercises = myExercises;
    saveAppData(data);
  }, [myExercises]);

  const exercises: Exercise[] = (exercisesData as Record<BodyPart, Exercise[]>)[activePart] || [];

  const toggleExercise = (name: string) => {
    setMyExercises((prev) => {
      const current = prev[activePart];
      if (current.includes(name)) {
        return { ...prev, [activePart]: current.filter((n) => n !== name) };
      }
      return { ...prev, [activePart]: [...current, name] };
    });
  };

  const selectedCount = myExercises[activePart].length;

  return (
    <Layout title="EXERCISES">
      <div className={styles.guideBanner}>
        <p className={styles.guideText}>
          Select 3-5 exercises for each body part. Your selected exercises will appear in the training checklist.
        </p>
      </div>

      <div className={styles.partTabs}>
        {PART_ORDER.map((part) => {
          const count = myExercises[part].length;
          return (
            <button
              key={part}
              className={`${styles.partTab} ${activePart === part ? styles.partTabActive : ''}`}
              onClick={() => setActivePart(part)}
            >
              {PART_LABELS[part]}
              {count > 0 && <span className={styles.badge}>{count}</span>}
            </button>
          );
        })}
      </div>

      <div className={styles.exerciseList}>
        {exercises.map((ex) => {
          const isSelected = myExercises[activePart].includes(ex.name);
          return (
            <div
              key={ex.name}
              className={`${styles.exerciseCard} ${isSelected ? styles.exerciseCardSelected : ''}`}
            >
              <div className={styles.exerciseInfo}>
                <div className={styles.exerciseName}>{ex.name}</div>
                <div className={styles.exerciseDesc}>{ex.description}</div>
                <div className={styles.exerciseMeta}>
                  <span className={styles.tag}>DIFFICULTY {'*'.repeat(ex.difficulty)}</span>
                  {ex.recommend && <span className={`${styles.tag} ${styles.tagRecommend}`}>RECOMMENDED</span>}
                </div>
              </div>
              <button
                className={`${styles.checkBtn} ${isSelected ? styles.checkBtnSelected : ''}`}
                onClick={() => toggleExercise(ex.name)}
              >
                <span className={isSelected ? styles.checkIconSelected : styles.checkIcon}>
                  {isSelected ? 'X' : '+'}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </Layout>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/ExercisesPage/
git commit -m "feat: add exercises page with body part tabs and selection"
```

---

### Task 10: TodayPage

**Files:**
- Create: `src/pages/TodayPage/TodayPage.tsx`
- Create: `src/pages/TodayPage/TodayPage.module.css`

**Interfaces:**
- Consumes: `Layout`, cardio.json, BodyPart type
- Produces: Date display, multi-select strength parts, multi-select cardio, apply button navigates to `/plan`

- [ ] **Step 1: Write TodayPage CSS**

Create `src/pages/TodayPage/TodayPage.module.css`:

```css
.dateDisplay {
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 16px;
  margin-bottom: 20px;
}

.dateLabel {
  font-size: 11px;
  color: var(--text-secondary);
  letter-spacing: 2px;
  margin-bottom: 4px;
}

.dateValue {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 3px;
  color: var(--text);
}

.section {
  margin-bottom: 24px;
}

.sectionTitle {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 3px;
  color: var(--accent);
  margin-bottom: 10px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--border);
}

.chipGrid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  padding: 10px 16px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 2px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text-secondary);
}

.chipSelected {
  background: var(--accent);
  color: #000;
  border-color: var(--accent);
}

.applyBtn {
  width: 100%;
  padding: 16px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 4px;
  background: var(--accent);
  color: #000;
  border: none;
  margin-top: 8px;
}
```

- [ ] **Step 2: Write TodayPage component**

Create `src/pages/TodayPage/TodayPage.tsx`:

```tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import cardioOptions from '../../data/cardio.json';
import { getAppData, saveAppData } from '../../utils/storage';
import type { BodyPart } from '../../types';
import styles from './TodayPage.module.css';

const STRENGTH_PARTS: { key: BodyPart; label: string }[] = [
  { key: 'chest', label: 'CHEST' },
  { key: 'back', label: 'BACK' },
  { key: 'shoulder', label: 'SHOULDER' },
  { key: 'leg', label: 'LEG' },
  { key: 'abs', label: 'ABS' },
  { key: 'arm', label: 'ARM' },
  { key: 'core', label: 'CORE' },
];

export default function TodayPage() {
  const [selectedParts, setSelectedParts] = useState<BodyPart[]>([]);
  const [selectedCardio, setSelectedCardio] = useState<string>('');
  const navigate = useNavigate();

  const togglePart = (part: BodyPart) => {
    setSelectedParts((prev) =>
      prev.includes(part) ? prev.filter((p) => p !== part) : [...prev, part]
    );
  };

  const today = new Date();
  const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const dayName = dayNames[today.getDay()];

  const handleApply = () => {
    if (selectedParts.length === 0) return;
    const data = getAppData();
    const myExs = selectedParts.flatMap((part) => data.myExercises[part] || []);
    const record = {
      parts: selectedParts,
      exercises: myExs,
      cardio: selectedCardio || undefined,
      completed: false,
      timestamp: new Date().toISOString(),
    };
    data.trainingRecords[dateStr] = record;
    saveAppData(data);
    navigate('/plan');
  };

  return (
    <Layout title="TODAY">
      <div className={styles.dateDisplay}>
        <div className={styles.dateLabel}>{dayName}</div>
        <div className={styles.dateValue}>{dateStr}</div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>STRENGTH TRAINING</h2>
        <div className={styles.chipGrid}>
          {STRENGTH_PARTS.map(({ key, label }) => (
            <button
              key={key}
              className={`${styles.chip} ${selectedParts.includes(key) ? styles.chipSelected : ''}`}
              onClick={() => togglePart(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>CARDIO TRAINING</h2>
        <div className={styles.chipGrid}>
          <button
            className={`${styles.chip} ${selectedCardio === '' ? styles.chipSelected : ''}`}
            onClick={() => setSelectedCardio('')}
          >
            NONE
          </button>
          {cardioOptions.map((c) => (
            <button
              key={c}
              className={`${styles.chip} ${selectedCardio === c ? styles.chipSelected : ''}`}
              onClick={() => setSelectedCardio(selectedCardio === c ? '' : c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <button className={styles.applyBtn} onClick={handleApply}>
        START TRAINING
      </button>
    </Layout>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/TodayPage/
git commit -m "feat: add today's training page with strength and cardio selection"
```

---

### Task 11: CountdownTimer + PlanPage

**Files:**
- Create: `src/components/CountdownTimer/CountdownTimer.tsx`
- Create: `src/components/CountdownTimer/CountdownTimer.module.css`
- Create: `src/pages/PlanPage/PlanPage.tsx`
- Create: `src/pages/PlanPage/PlanPage.module.css`

**Interfaces:**
- Consumes: `Layout`, `CountdownTimer`, `getAppData`, `saveAppData`
- Produces: Exercise checklist with checkboxes, countdown timer for rest intervals, submit button

- [ ] **Step 1: Write CountdownTimer CSS**

Create `src/components/CountdownTimer/CountdownTimer.module.css`:

```css
.timer {
  background: var(--surface);
  border: 2px solid var(--accent);
  padding: 20px;
  text-align: center;
  margin-bottom: 20px;
}

.timerLabel {
  font-size: 11px;
  color: var(--text-secondary);
  letter-spacing: 3px;
  margin-bottom: 8px;
}

.timerValue {
  font-size: 48px;
  font-weight: 700;
  letter-spacing: 4px;
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}

.timerValueRunning {
  animation: none;
}

.timerControls {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 12px;
}

.timerBtn {
  padding: 10px 20px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 2px;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text);
}

.timerBtnActive {
  background: var(--accent);
  color: #000;
  border-color: var(--accent);
}
```

- [ ] **Step 2: Write CountdownTimer component**

Create `src/components/CountdownTimer/CountdownTimer.tsx`:

```tsx
import { useState, useEffect, useRef, useCallback } from 'react';
import styles from './CountdownTimer.module.css';

interface CountdownTimerProps {
  onComplete?: () => void;
}

const PRESETS = [30, 60, 90, 120];

export default function CountdownTimer({ onComplete }: CountdownTimerProps) {
  const [seconds, setSeconds] = useState(60);
  const [remaining, setRemaining] = useState(60);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setRunning(false);
  }, []);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setRemaining((prev) => {
          if (prev <= 1) {
            stop();
            onComplete?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return stop;
  }, [running, stop, onComplete]);

  const start = () => {
    if (remaining <= 0) setRemaining(seconds);
    setRunning(true);
  };

  const reset = () => {
    stop();
    setRemaining(seconds);
  };

  const pickPreset = (s: number) => {
    stop();
    setSeconds(s);
    setRemaining(s);
  };

  const fmt = (n: number) => {
    const m = Math.floor(n / 60);
    const s = n % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className={styles.timer}>
      <div className={styles.timerLabel}>REST TIMER</div>
      <div className={`${styles.timerValue} ${running ? styles.timerValueRunning : ''}`}>
        {fmt(remaining)}
      </div>
      <div className={styles.timerControls}>
        {PRESETS.map((s) => (
          <button
            key={s}
            className={`${styles.timerBtn} ${seconds === s && !running ? styles.timerBtnActive : ''}`}
            onClick={() => pickPreset(s)}
          >
            {s}S
          </button>
        ))}
      </div>
      <div className={styles.timerControls} style={{ marginTop: 8 }}>
        {running ? (
          <button className={styles.timerBtn} onClick={stop}>STOP</button>
        ) : (
          <button className={`${styles.timerBtn} ${styles.timerBtnActive}`} onClick={start}>START</button>
        )}
        <button className={styles.timerBtn} onClick={reset}>RESET</button>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Write PlanPage CSS**

Create `src/pages/PlanPage/PlanPage.module.css`:

```css
.checklist {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}

.checkItem {
  display: flex;
  align-items: center;
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 14px 12px;
  gap: 12px;
}

.checkItemDone {
  border-color: var(--accent);
  opacity: 0.6;
}

.checkBox {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--border);
  flex-shrink: 0;
  font-weight: 700;
  font-size: 14px;
  color: var(--text-secondary);
}

.checkBoxDone {
  border-color: var(--accent);
  background: var(--accent);
  color: #000;
}

.checkName {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 1px;
}

.checkNameDone {
  text-decoration: line-through;
  color: var(--text-secondary);
}

.cardioTag {
  background: var(--accent-dim);
  border: 1px solid var(--accent);
  padding: 12px;
  margin-bottom: 20px;
}

.cardioLabel {
  font-size: 11px;
  color: var(--text-secondary);
  letter-spacing: 2px;
  margin-bottom: 3px;
}

.cardioValue {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 2px;
  color: var(--accent);
}

.emptyState {
  text-align: center;
  padding: 40px 20px;
  color: var(--text-secondary);
}

.emptyText {
  font-size: 14px;
  letter-spacing: 1px;
  line-height: 1.8;
  margin-bottom: 16px;
}

.emptyLink {
  display: inline-block;
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 2px;
  background: var(--accent);
  color: #000;
}

.submitBtn {
  width: 100%;
  padding: 16px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 4px;
  background: var(--accent);
  color: #000;
  border: none;
}
```

- [ ] **Step 4: Write PlanPage component**

Create `src/pages/PlanPage/PlanPage.tsx`:

```tsx
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import CountdownTimer from '../../components/CountdownTimer/CountdownTimer';
import { getAppData, saveAppData } from '../../utils/storage';
import styles from './PlanPage.module.css';

export default function PlanPage() {
  const navigate = useNavigate();
  const today = new Date();
  const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const data = getAppData();
  const record = data.trainingRecords[dateStr];

  const [checkedExercises, setCheckedExercises] = useState<Set<string>>(new Set());

  const exercises = useMemo(() => {
    if (!record) return [];
    return record.exercises || [];
  }, [record]);

  if (!record || exercises.length === 0) {
    return (
      <Layout title="TRAINING PLAN">
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>
            No exercises selected for today.<br />
            Please go to the Exercises page to select your training exercises first.
          </p>
          <button className={styles.emptyLink} onClick={() => navigate('/exercises')}>
            SELECT EXERCISES
          </button>
        </div>
      </Layout>
    );
  }

  const toggleCheck = (name: string) => {
    setCheckedExercises((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const allChecked = exercises.every((ex) => checkedExercises.has(ex));

  const handleSubmit = () => {
    const data = getAppData();
    if (data.trainingRecords[dateStr]) {
      data.trainingRecords[dateStr].completed = true;
    }
    saveAppData(data);
    navigate('/progress');
  };

  return (
    <Layout title="TRAINING PLAN">
      <CountdownTimer />

      {record.cardio && (
        <div className={styles.cardioTag}>
          <div className={styles.cardioLabel}>CARDIO</div>
          <div className={styles.cardioValue}>{record.cardio}</div>
        </div>
      )}

      <div className={styles.checklist}>
        {exercises.map((ex) => {
          const done = checkedExercises.has(ex);
          return (
            <div key={ex} className={`${styles.checkItem} ${done ? styles.checkItemDone : ''}`}>
              <button
                className={`${styles.checkBox} ${done ? styles.checkBoxDone : ''}`}
                onClick={() => toggleCheck(ex)}
              >
                {done ? 'X' : ''}
              </button>
              <span className={`${styles.checkName} ${done ? styles.checkNameDone : ''}`}>
                {ex}
              </span>
            </div>
          );
        })}
      </div>

      <button className={styles.submitBtn} onClick={handleSubmit}>
        {allChecked ? 'SUBMIT' : `${checkedExercises.size}/${exercises.length} COMPLETED`}
      </button>
    </Layout>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/CountdownTimer/ src/pages/PlanPage/
git commit -m "feat: add countdown timer and training plan checklist page"
```

---

### Task 12: DietPage

**Files:**
- Create: `src/pages/DietPage/DietPage.tsx`
- Create: `src/pages/DietPage/DietPage.module.css`

**Interfaces:**
- Consumes: `Layout`, `calculateDiet` from utils
- Produces: Weight/height input form, BMI display, 4 diet plan tabs

- [ ] **Step 1: Write DietPage CSS**

Create `src/pages/DietPage/DietPage.module.css`:

```css
.form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 24px;
}

.formRow {
  display: flex;
  gap: 12px;
}

.inputGroup {
  flex: 1;
}

.inputLabel {
  display: block;
  font-size: 12px;
  color: var(--text-secondary);
  letter-spacing: 1px;
  margin-bottom: 6px;
}

.input {
  width: 100%;
  padding: 12px;
  font-size: 16px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text);
  letter-spacing: 1px;
}

.input:focus {
  border-color: var(--accent);
}

.calcBtn {
  width: 100%;
  padding: 14px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 3px;
  background: var(--accent);
  color: #000;
  border: none;
}

.resultCard {
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 16px;
  margin-bottom: 16px;
}

.bmiRow {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 12px;
}

.bmiLabel {
  font-size: 12px;
  color: var(--text-secondary);
  letter-spacing: 2px;
}

.bmiValue {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 2px;
  color: var(--accent);
}

.maintainCal {
  font-size: 13px;
  color: var(--text-secondary);
  letter-spacing: 1px;
}

.planTabs {
  display: flex;
  border-bottom: 2px solid var(--border);
  margin-bottom: 16px;
}

.planTab {
  flex: 1;
  text-align: center;
  padding: 10px 4px;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  letter-spacing: 1px;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
}

.planTabActive {
  color: var(--accent);
  border-bottom-color: var(--accent);
}

.planContent {
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 16px;
}

.macroRow {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.macroItem {
  text-align: center;
  flex: 1;
}

.macroValue {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 1px;
  color: var(--accent);
}

.macroUnit {
  font-size: 11px;
  color: var(--text-secondary);
  display: block;
}

.macroLabel {
  font-size: 10px;
  color: var(--text-secondary);
  letter-spacing: 1px;
  margin-top: 2px;
}

.planDesc {
  font-size: 12px;
  color: var(--text-secondary);
  letter-spacing: 1px;
  line-height: 1.7;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
}
```

- [ ] **Step 2: Write DietPage component**

Create `src/pages/DietPage/DietPage.tsx`:

```tsx
import { useState, type FormEvent } from 'react';
import Layout from '../../components/Layout/Layout';
import { calculateDiet, type DietResult } from '../../utils/dietCalculator';
import styles from './DietPage.module.css';

type PlanType = 'muscle' | 'fatLoss' | 'weightLoss' | 'maintain';

const PLAN_LABELS: Record<PlanType, string> = {
  muscle: 'MUSCLE GAIN',
  fatLoss: 'FAT LOSS',
  weightLoss: 'WEIGHT LOSS',
  maintain: 'MAINTAIN',
};

export default function DietPage() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState<DietResult | null>(null);
  const [activePlan, setActivePlan] = useState<PlanType>('muscle');

  const handleCalc = (e: FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!w || !h || w <= 0 || h <= 0) return;
    setResult(calculateDiet(w, h));
  };

  const plan = result?.plans[activePlan];

  return (
    <Layout title="DIET">
      <form className={styles.form} onSubmit={handleCalc}>
        <div className={styles.formRow}>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>WEIGHT (KG)</label>
            <input
              className={styles.input}
              type="number"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="70"
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>HEIGHT (CM)</label>
            <input
              className={styles.input}
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="175"
            />
          </div>
        </div>
        <button className={styles.calcBtn} type="submit">CALCULATE</button>
      </form>

      {result && (
        <>
          <div className={styles.resultCard}>
            <div className={styles.bmiRow}>
              <span className={styles.bmiLabel}>BMI</span>
              <span className={styles.bmiValue}>{result.bmi}</span>
            </div>
            <span className={styles.maintainCal}>
              STATUS: {result.bmiLabel} | MAINTAIN: {result.maintainCalories} KCAL/DAY
            </span>
          </div>

          <div className={styles.planTabs}>
            {(Object.keys(PLAN_LABELS) as PlanType[]).map((key) => (
              <button
                key={key}
                className={`${styles.planTab} ${activePlan === key ? styles.planTabActive : ''}`}
                onClick={() => setActivePlan(key)}
              >
                {PLAN_LABELS[key]}
              </button>
            ))}
          </div>

          {plan && (
            <div className={styles.planContent}>
              <div className={styles.macroRow}>
                <div className={styles.macroItem}>
                  <span className={styles.macroValue}>{plan.calories}</span>
                  <span className={styles.macroUnit}>KCAL</span>
                  <div className={styles.macroLabel}>CALORIES</div>
                </div>
                <div className={styles.macroItem}>
                  <span className={styles.macroValue}>{plan.protein}</span>
                  <span className={styles.macroUnit}>g</span>
                  <div className={styles.macroLabel}>PROTEIN</div>
                </div>
                <div className={styles.macroItem}>
                  <span className={styles.macroValue}>{plan.carbs}</span>
                  <span className={styles.macroUnit}>g</span>
                  <div className={styles.macroLabel}>CARBS</div>
                </div>
                <div className={styles.macroItem}>
                  <span className={styles.macroValue}>{plan.fat}</span>
                  <span className={styles.macroUnit}>g</span>
                  <div className={styles.macroLabel}>FAT</div>
                </div>
              </div>
              <p className={styles.planDesc}>{plan.description}</p>
            </div>
          )}
        </>
      )}
    </Layout>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/DietPage/
git commit -m "feat: add diet advice page with BMI calculator and 4 diet plans"
```

---

### Task 13: MePage + RecordsPage

**Files:**
- Create: `src/pages/MePage/MePage.tsx`
- Create: `src/pages/MePage/MePage.module.css`
- Create: `src/pages/RecordsPage/RecordsPage.tsx`
- Create: `src/pages/RecordsPage/RecordsPage.module.css`

**Interfaces:**
- Consumes: `Layout`, `useTheme`, `getAppData`, `saveAppData`
- Produces: Me page with navigation entries + theme switch; Records page for big three input

- [ ] **Step 1: Write MePage CSS**

Create `src/pages/MePage/MePage.module.css`:

```css
.menuList {
  display: flex;
  flex-direction: column;
  gap: 1px;
  background: var(--border);
}

.menuItem {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--surface);
  padding: 18px 16px;
  border: none;
  color: var(--text);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 2px;
  text-align: left;
  cursor: pointer;
}

.menuArrow {
  color: var(--text-secondary);
  font-size: 14px;
}

.sectionTitle {
  font-size: 11px;
  color: var(--text-secondary);
  letter-spacing: 3px;
  padding: 20px 0 10px;
}

.themeRow {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}

.themeBtn {
  flex: 1;
  padding: 12px 0;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 2px;
  background: var(--surface);
  border: 2px solid var(--border);
  color: var(--text-secondary);
  text-align: center;
}

.themeBtnActive {
  border-color: var(--accent);
  color: var(--accent);
}

.themeSwatch {
  display: inline-block;
  width: 12px;
  height: 12px;
  margin-right: 6px;
  vertical-align: middle;
}

.logoutBtn {
  width: 100%;
  padding: 14px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 3px;
  background: none;
  border: 1px solid var(--danger);
  color: var(--danger);
  margin-top: 24px;
}
```

- [ ] **Step 2: Write MePage component**

Create `src/pages/MePage/MePage.tsx`:

```tsx
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { useTheme } from '../../context/ThemeContext';
import { clearUser } from '../../utils/storage';
import type { ThemeColor } from '../../types';
import styles from './MePage.module.css';

const THEMES: { key: ThemeColor; label: string; color: string }[] = [
  { key: 'green', label: 'GREEN', color: '#00FF66' },
  { key: 'orange', label: 'ORANGE', color: '#FF6B00' },
  { key: 'pink', label: 'PINK', color: '#FF4088' },
];

export default function MePage() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  const handleLogout = () => {
    clearUser();
    navigate('/login');
  };

  return (
    <Layout title="ME">
      <div className={styles.menuList}>
        <button className={styles.menuItem} onClick={() => navigate('/records')}>
          PERSONAL RECORDS
          <span className={styles.menuArrow}>&gt;</span>
        </button>
        <button className={styles.menuItem} onClick={() => navigate('/progress')}>
          PROGRESS TRACKING
          <span className={styles.menuArrow}>&gt;</span>
        </button>
      </div>

      <div className={styles.sectionTitle}>THEME COLOR</div>
      <div className={styles.themeRow}>
        {THEMES.map((t) => (
          <button
            key={t.key}
            className={`${styles.themeBtn} ${theme === t.key ? styles.themeBtnActive : ''}`}
            onClick={() => setTheme(t.key)}
          >
            <span
              className={styles.themeSwatch}
              style={{ background: t.color }}
            />
            {t.label}
          </button>
        ))}
      </div>

      <button className={styles.logoutBtn} onClick={handleLogout}>
        LOGOUT
      </button>
    </Layout>
  );
}
```

- [ ] **Step 3: Write RecordsPage CSS**

Create `src/pages/RecordsPage/RecordsPage.module.css`:

```css
.form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.inputGroup {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.inputLabel {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 2px;
  color: var(--text);
}

.input {
  padding: 14px;
  font-size: 18px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text);
  letter-spacing: 1px;
}

.input:focus {
  border-color: var(--accent);
}

.saveBtn {
  width: 100%;
  padding: 16px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 4px;
  background: var(--accent);
  color: #000;
  border: none;
  margin-top: 8px;
}
```

- [ ] **Step 4: Write RecordsPage component**

Create `src/pages/RecordsPage/RecordsPage.tsx`:

```tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { getAppData, saveAppData } from '../../utils/storage';
import styles from './RecordsPage.module.css';

export default function RecordsPage() {
  const navigate = useNavigate();
  const data = getAppData();
  const [bench, setBench] = useState(data.personalRecords.benchPress);
  const [squat, setSquat] = useState(data.personalRecords.squat);
  const [deadlift, setDeadlift] = useState(data.personalRecords.deadlift);

  const handleSave = () => {
    const d = getAppData();
    d.personalRecords = { benchPress: bench, squat, deadlift };
    saveAppData(d);
    navigate('/me');
  };

  return (
    <Layout title="PERSONAL RECORDS">
      <div className={styles.form}>
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>BENCH PRESS</label>
          <input
            className={styles.input}
            value={bench}
            onChange={(e) => setBench(e.target.value)}
            placeholder="e.g. 100kg"
          />
        </div>
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>SQUAT</label>
          <input
            className={styles.input}
            value={squat}
            onChange={(e) => setSquat(e.target.value)}
            placeholder="e.g. 140kg"
          />
        </div>
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>DEADLIFT</label>
          <input
            className={styles.input}
            value={deadlift}
            onChange={(e) => setDeadlift(e.target.value)}
            placeholder="e.g. 180kg"
          />
        </div>
        <button className={styles.saveBtn} onClick={handleSave}>SAVE</button>
      </div>
    </Layout>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/pages/MePage/ src/pages/RecordsPage/
git commit -m "feat: add Me page with theme switch and Records page"
```

---

### Task 14: Calendar + ProgressPage

**Files:**
- Create: `src/components/Calendar/Calendar.tsx`
- Create: `src/components/Calendar/Calendar.module.css`
- Create: `src/pages/ProgressPage/ProgressPage.tsx`
- Create: `src/pages/ProgressPage/ProgressPage.module.css`

**Interfaces:**
- Consumes: `Layout`, `getAppData`, `TrainingRecords`, `BodyPart`
- Produces: Month calendar with colored dots on training days, training history list

- [ ] **Step 1: Write Calendar CSS**

Create `src/components/Calendar/Calendar.module.css`:

```css
.calendar {
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 12px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.monthLabel {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 3px;
  color: var(--accent);
}

.navBtn {
  padding: 6px 10px;
  font-size: 16px;
  font-weight: 700;
  color: var(--text);
  background: var(--bg);
  border: 1px solid var(--border);
}

.weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: 6px;
}

.weekday {
  text-align: center;
  font-size: 10px;
  color: var(--text-secondary);
  letter-spacing: 1px;
  padding: 4px 0;
}

.grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
}

.day {
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  position: relative;
  color: var(--text-secondary);
}

.dayActive {
  color: var(--text);
}

.dayToday {
  color: var(--accent);
  font-weight: 700;
}

.dayEmpty {
  visibility: hidden;
}

.dot {
  width: 6px;
  height: 6px;
  background: var(--accent);
  margin-top: 2px;
}

.dotMultiple {
  width: 100%;
  display: flex;
  gap: 2px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 2px;
}

.miniDot {
  width: 4px;
  height: 4px;
  background: var(--accent);
}
```

- [ ] **Step 2: Write Calendar component**

Create `src/components/Calendar/Calendar.tsx`:

```tsx
import { useState } from 'react';
import type { TrainingRecords } from '../../types';
import styles from './Calendar.module.css';

interface CalendarProps {
  records: TrainingRecords;
}

const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

export default function Calendar({ records }: CalendarProps) {
  const [viewDate, setViewDate] = useState(new Date());
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const monthLabel = `${year}-${String(month + 1).padStart(2, '0')}`;

  const cells: React.ReactNode[] = [];
  for (let i = 0; i < firstDayOfWeek; i++) {
    cells.push(<div key={`empty-${i}`} className={styles.dayEmpty} />);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const record = records[dateStr];
    const isToday = dateStr === todayStr;
    const hasTraining = !!record;

    cells.push(
      <div
        key={d}
        className={`${styles.day} ${hasTraining ? styles.dayActive : ''} ${isToday ? styles.dayToday : ''}`}
      >
        <span>{d}</span>
        {hasTraining && record.parts.length > 0 && (
          <div className={styles.dotMultiple}>
            {record.parts.slice(0, 3).map((p) => (
              <span key={p} className={styles.miniDot} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={styles.calendar}>
      <div className={styles.header}>
        <button className={styles.navBtn} onClick={prevMonth}>&lt;</button>
        <span className={styles.monthLabel}>{monthLabel}</span>
        <button className={styles.navBtn} onClick={nextMonth}>&gt;</button>
      </div>
      <div className={styles.weekdays}>
        {WEEKDAYS.map((w) => (
          <div key={w} className={styles.weekday}>{w}</div>
        ))}
      </div>
      <div className={styles.grid}>{cells}</div>
    </div>
  );
}
```

- [ ] **Step 3: Write ProgressPage CSS**

Create `src/pages/ProgressPage/ProgressPage.module.css`:

```css
.historyTitle {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 3px;
  color: var(--accent);
  margin: 20px 0 10px;
}

.historyList {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.historyItem {
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 14px;
}

.historyDate {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 2px;
  color: var(--text);
  margin-bottom: 6px;
}

.historyParts {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.historyTag {
  font-size: 10px;
  padding: 3px 8px;
  background: var(--accent-dim);
  color: var(--accent);
  letter-spacing: 1px;
  border: 1px solid var(--accent);
}

.historyDone {
  opacity: 0.5;
}
```

- [ ] **Step 4: Write ProgressPage component**

Create `src/pages/ProgressPage/ProgressPage.tsx`:

```tsx
import Layout from '../../components/Layout/Layout';
import Calendar from '../../components/Calendar/Calendar';
import { getAppData } from '../../utils/storage';
import styles from './ProgressPage.module.css';

const PART_LABELS: Record<string, string> = {
  chest: 'CHEST',
  back: 'BACK',
  shoulder: 'SHOULDER',
  leg: 'LEG',
  arm: 'ARM',
  abs: 'ABS',
  core: 'CORE',
};

export default function ProgressPage() {
  const data = getAppData();
  const records = data.trainingRecords;
  const entries = Object.entries(records).sort((a, b) => b[0].localeCompare(a[0]));

  return (
    <Layout title="PROGRESS">
      <Calendar records={records} />

      {entries.length > 0 && (
        <>
          <h2 className={styles.historyTitle}>TRAINING HISTORY</h2>
          <div className={styles.historyList}>
            {entries.map(([date, record]) => (
              <div
                key={date}
                className={`${styles.historyItem} ${record.completed ? '' : styles.historyDone}`}
              >
                <div className={styles.historyDate}>
                  {date} {record.completed ? '[DONE]' : '[NOT DONE]'}
                </div>
                <div className={styles.historyParts}>
                  {record.parts.map((part) => (
                    <span key={part} className={styles.historyTag}>
                      {PART_LABELS[part] || part}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {entries.length === 0 && (
        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px 0', letterSpacing: '1px', fontSize: '13px' }}>
          No training records yet. Start your first training session.
        </p>
      )}
    </Layout>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/Calendar/ src/pages/ProgressPage/
git commit -m "feat: add calendar component and progress tracking page"
```

---

### Task 15: App.tsx Routing Integration

**Files:**
- Modify: `src/App.tsx`
- Create: `src/App.module.css`

**Interfaces:**
- Consumes: All pages, `ThemeProvider`, `HashRouter`
- Produces: Complete app with routing and auth guard

- [ ] **Step 1: Write App.module.css**

Create `src/App.module.css`:

```css
.app {
  min-height: 100vh;
  background: var(--bg);
}
```

- [ ] **Step 2: Write App.tsx with routing**

Read existing `src/App.tsx`, then overwrite:

```tsx
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { isLoggedIn } from './utils/storage';
import LoginPage from './pages/LoginPage/LoginPage';
import HomePage from './pages/HomePage/HomePage';
import ExercisesPage from './pages/ExercisesPage/ExercisesPage';
import TodayPage from './pages/TodayPage/TodayPage';
import PlanPage from './pages/PlanPage/PlanPage';
import DietPage from './pages/DietPage/DietPage';
import MePage from './pages/MePage/MePage';
import ProgressPage from './pages/ProgressPage/ProgressPage';
import RecordsPage from './pages/RecordsPage/RecordsPage';
import styles from './App.module.css';

function AuthGuard({ children }: { children: React.ReactNode }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <ThemeProvider>
      <div className={styles.app}>
        <HashRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/home" element={<AuthGuard><HomePage /></AuthGuard>} />
            <Route path="/exercises" element={<AuthGuard><ExercisesPage /></AuthGuard>} />
            <Route path="/today" element={<AuthGuard><TodayPage /></AuthGuard>} />
            <Route path="/plan" element={<AuthGuard><PlanPage /></AuthGuard>} />
            <Route path="/diet" element={<AuthGuard><DietPage /></AuthGuard>} />
            <Route path="/me" element={<AuthGuard><MePage /></AuthGuard>} />
            <Route path="/progress" element={<AuthGuard><ProgressPage /></AuthGuard>} />
            <Route path="/records" element={<AuthGuard><RecordsPage /></AuthGuard>} />
            <Route path="*" element={<Navigate to={isLoggedIn() ? '/home' : '/login'} replace />} />
          </Routes>
        </HashRouter>
      </div>
    </ThemeProvider>
  );
}
```

- [ ] **Step 3: Build and verify**

```bash
cd /Users/inlove/XPlan_System/xplan
npm run build
```

Expected: Build succeeds with no TypeScript errors.

- [ ] **Step 4: Run dev server and test**

```bash
npm run dev
```

Manually verify:
- Login page loads with Unsplash background
- Register a user, confirm redirect to home
- Navigate all 5 bottom tabs
- Select exercises on Exercises page
- Create a training session on Today page
- Check training plan page shows selected exercises
- Test countdown timer
- Submit training and check Progress page
- Test diet calculator
- Test theme switch on Me page
- Test Personal Records save/load
- Refresh browser, verify data persists

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx src/App.module.css
git commit -m "feat: add routing, auth guard, and app integration"
```

---

### Task 16: Polish and Final Verification

**Files:**
- Modify: All CSS files (design constraint audit)
- Modify: `index.html` (meta viewport, title)

**Interfaces:**
- Produces: Production-ready build passing all design constraints

- [ ] **Step 1: Update index.html**

Read `index.html`, ensure it has proper mobile meta tags:

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <meta name="theme-color" content="#0D0D0D" />
    <title>XPlan</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 2: Audit design constraints**

Verify across all CSS files:
```bash
cd /Users/inlove/XPlan_System/xplan
grep -r "border-radius" src/ | grep -v ": 0" | grep -v ":0"
grep -r "linear-gradient\|radial-gradient" src/
grep -r ":hover" src/
grep -r "emoji" src/
```

Expected: No results for gradients, hover, emoji. border-radius only shows "0" values.

- [ ] **Step 3: Full build check**

```bash
npm run build
```

Expected: Zero errors, zero warnings.

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "chore: polish mobile meta tags and final verification"
```
