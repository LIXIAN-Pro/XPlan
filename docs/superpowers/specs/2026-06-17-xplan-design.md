# XPlan System Design Specification

Date: 2026-06-17
Status: Approved

## Overview

XPlan is a mobile-only fitness training system built with React + Vite + TypeScript. It runs entirely in the browser with localStorage for data persistence. No backend is required.

## Design Constraints

- Mobile viewport only (max-width: 430px centered on desktop for dev)
- No rounded corners (border-radius: 0 on all elements)
- No gradients
- No emoji
- No hover effects
- Three dark color themes: Black + Green, Black + Orange, Black + Pink

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | React 18 + TypeScript |
| Build | Vite |
| Routing | React Router v6 (HashRouter for static deployment) |
| State | React Context (theme) + localStorage (user data) |
| Styling | CSS Modules, no third-party UI library |
| Icons | CSS/SVG drawings, no emoji |

## Routes

| Route | Page | Description |
|-------|------|-------------|
| `/login` | Login/Register | Phone + password auth, Unsplash gym background |
| `/home` | Training Guidance | 3 direction cards: muscle gain, fat loss, weight loss |
| `/exercises` | Exercise Library | Browse by body part, select favorites per part (3-5 recommended) |
| `/today` | Today's Training | Multi-select strength parts + cardio, apply to generate plan |
| `/plan` | Training Checklist | Auto-loaded user exercises, interval countdown timer, submit |
| `/progress` | Progress Tracking | Calendar view with training history marks |
| `/diet` | Diet Advice | Height/weight input, 4 diet plans calculated |
| `/records` | Personal Records | Big three (bench press/squat/deadlift) records input |

## Bottom Navigation (5 Tabs)

Home | Exercises | Today | Diet | Me

"Me" page aggregates: records entry, progress tracking entry, theme color switch.

## localStorage Data Schema

```json
{
  "user": {
    "phone": "138xxxx",
    "isLoggedIn": true
  },
  "myExercises": {
    "chest": ["卧推", "上斜卧推", "哑铃飞鸟"],
    "back": ["引体向上", "划船"],
    "shoulder": [],
    "leg": ["深蹲", "腿举"],
    "arm": [],
    "abs": [],
    "core": []
  },
  "trainingRecords": {
    "2026-06-17": {
      "parts": ["chest", "arm"],
      "exercises": ["卧推", "上斜卧推"],
      "completed": true
    }
  },
  "personalRecords": {
    "benchPress": "100kg",
    "squat": "140kg",
    "deadlift": "180kg"
  },
  "themeColor": "green"
}
```

## Static Data (JSON files in src/data/)

- `exercises.json` — all exercises by body part, with descriptions and difficulty rating
- `cardio.json` — cardio exercise list
- `dietPlans.json` — diet plan templates

## Theme System

Three themes controlled by `data-theme` attribute on `<html>` element:

```css
:root {
  --bg: #0D0D0D;
  --surface: #1A1A1A;
  --text: #FFFFFF;
  --text-secondary: #999999;
  --border: #333333;
}
[data-theme="green"]  { --accent: #00FF66; }
[data-theme="orange"] { --accent: #FF6B00; }
[data-theme="pink"]   { --accent: #FF4088; }
```

## Core Business Logic

1. User must select preferred exercises per body part on the Exercises page before training
2. The Training Checklist page reads from localStorage to auto-populate
3. If no exercises selected, checklist page shows a prompt to go select exercises
4. Each training record is keyed by date and saved to localStorage
5. Calendar reads trainingRecords to display marks on relevant dates

## Component Tree (Key Components)

```
App
 +-- ThemeProvider (Context)
 +-- HashRouter
      +-- LoginPage
      +-- Layout (BottomNav)
      |    +-- HomePage
      |    +-- ExercisesPage
      |    |    +-- BodyPartTabs
      |    |    +-- ExerciseCard (selectable)
      |    +-- TodayPage
      |    |    +-- DateHeader
      |    |    +-- StrengthSelector (multi-select)
      |    |    +-- CardioSelector (multi-select)
      |    +-- PlanPage
      |    |    +-- ExerciseChecklist
      |    |    +-- CountdownTimer
      |    +-- DietPage
      |    +-- MePage
      |    +-- ProgressPage
      |    |    +-- CalendarView
      |    |    +-- TrainingHistory
      |    +-- RecordsPage
```

## Auth Flow

- Register: phone + password (min 6 chars, no Chinese, symbols allowed)
- Login: phone + password match check against localStorage
- No real auth — local verification only
- Password stored as-is (not hashed for local-only use)
