import type { BranchKey, PlanItem, WeekPlan } from '../types'

export interface PlanMeta {
  name: string
  summary: string
  reps: string
  /** Khoảng nghỉ khuyến nghị (giây), dùng cho đồng hồ nghỉ. */
  rest: [number, number]
}

export const PLAN_META: Record<BranchKey, PlanMeta> = {
  'male-bulk': { name: 'Nam, phát triển cơ to', summary: 'Push / Pull / Legs, thêm một buổi thân trên và một buổi thân dưới', reps: '6–12 lần', rest: [90, 120] },
  'male-bulk-single': { name: 'Nam, cơ to, mỗi buổi một nhóm cơ', summary: 'Ngực, lưng xô, vai, chân, tay, nghỉ cuối tuần', reps: '6–12 lần', rest: [90, 120] },
  'male-slim': { name: 'Nam, Slimfit', summary: 'Upper / Lower và toàn thân, có superset và HIIT cuối buổi', reps: '12–15 lần', rest: [45, 60] },
  'female-bulk': { name: 'Nữ, tập mông to', summary: 'Ba buổi mông đùi, hai buổi thân trên tạo dáng đồng hồ cát', reps: '8–12 lần', rest: [90, 90] },
  'female-slim': { name: 'Nữ, Slimfit', summary: 'Toàn thân và cơ lõi, kết hợp cardio kháng lực nhẹ', reps: '12–20 lần', rest: [30, 60] },
}

type Row = [exerciseId: string, sets: number, reps: string, weightKg: number, restSec: number, superset?: string]

const day = (title: string, focus: string, rows: Row[] = []) => ({ title, focus, rows })
const REST = (focus: string) => day('Nghỉ phục hồi', focus)

const SOURCE: Record<BranchKey, ReturnType<typeof day>[]> = {
  'male-bulk': [
    day('Push', 'Ngực, vai, tay sau', [
      ['bench-press', 4, '6–8', 60, 120],
      ['incline-db-press', 3, '8–10', 20, 90],
      ['overhead-press', 3, '6–8', 35, 120],
      ['lateral-raise', 3, '10–12', 8, 90],
      ['triceps-pushdown', 3, '10–12', 25, 90],
    ]),
    day('Pull', 'Lưng xô, tay trước', [
      ['deadlift', 3, '6', 90, 120],
      ['pull-up', 3, '6–8', 0, 120],
      ['barbell-row', 4, '8–10', 50, 120],
      ['face-pull', 3, '12', 15, 90],
      ['barbell-curl', 3, '8–10', 25, 90],
    ]),
    day('Legs', 'Đùi, mông, bắp chân', [
      ['squat', 4, '6–8', 80, 120],
      ['leg-press', 3, '10–12', 140, 120],
      ['leg-curl', 3, '10–12', 35, 90],
      ['calf-raise', 4, '10–12', 50, 90],
      ['hanging-knee-raise', 3, '12', 0, 90],
    ]),
    REST('Đi bộ nhẹ, ngủ đủ 7–8 tiếng'),
    day('Upper', 'Ngực trên, lưng dày, vai', [
      ['incline-db-press', 3, '8–10', 22, 120],
      ['cable-row', 3, '8–10', 50, 90],
      ['db-shoulder-press', 3, '8–10', 18, 90],
      ['lat-pulldown', 3, '10–12', 50, 90],
      ['pec-deck', 3, '10–12', 45, 90],
      ['hammer-curl', 3, '10–12', 12, 90],
      ['overhead-triceps', 3, '10–12', 18, 90],
    ]),
    day('Lower', 'Đùi sau, đùi trước, bụng', [
      ['rdl', 4, '8–10', 70, 120],
      ['bulgarian', 3, '8–10', 14, 120],
      ['leg-extension', 3, '10–12', 40, 90],
      ['calf-raise', 3, '12', 50, 90],
      ['cable-crunch', 3, '12', 30, 90],
    ]),
    REST('Giãn cơ 10–15 phút'),
  ],
  'male-bulk-single': [
    day('Ngực', 'Ngực giữa, ngực trên', [
      ['bench-press', 4, '6–8', 60, 120],
      ['incline-db-press', 4, '8–10', 20, 120],
      ['pec-deck', 4, '10–12', 45, 90],
      ['cable-crunch', 3, '12', 30, 90],
    ]),
    day('Lưng xô', 'Lưng rộng, lưng dày', [
      ['deadlift', 3, '6', 90, 120],
      ['pull-up', 3, '6–8', 0, 120],
      ['barbell-row', 4, '8–10', 50, 120],
      ['lat-pulldown', 3, '10–12', 50, 90],
      ['cable-row', 3, '8–10', 50, 90],
    ]),
    day('Vai', 'Vai trước, vai giữa, vai sau', [
      ['overhead-press', 4, '6–8', 35, 120],
      ['db-shoulder-press', 3, '8–10', 18, 90],
      ['lateral-raise', 4, '10–12', 8, 90],
      ['face-pull', 3, '12', 15, 90],
    ]),
    day('Chân', 'Đùi trước, đùi sau, mông, bắp chân', [
      ['squat', 4, '6–8', 80, 120],
      ['rdl', 3, '8–10', 70, 120],
      ['leg-press', 3, '10–12', 140, 120],
      ['leg-extension', 3, '10–12', 40, 90],
      ['leg-curl', 3, '10–12', 35, 90],
      ['calf-raise', 4, '10–12', 50, 90],
    ]),
    day('Tay và bụng', 'Tay trước, tay sau, bụng', [
      ['barbell-curl', 4, '8–10', 25, 90],
      ['triceps-pushdown', 4, '10–12', 25, 90],
      ['hammer-curl', 3, '10–12', 12, 90],
      ['overhead-triceps', 3, '10–12', 18, 90],
      ['hanging-knee-raise', 3, '12', 0, 90],
    ]),
    REST('Đi bộ nhẹ, ngủ đủ 7–8 tiếng'),
    REST('Giãn cơ 10–15 phút'),
  ],
  'male-slim': [
    day('Upper và superset', 'Ngực, lưng, vai', [
      ['incline-db-press', 3, '12–15', 16, 60, 'A'],
      ['cable-row', 3, '12–15', 40, 60, 'A'],
      ['db-shoulder-press', 3, '12–15', 12, 60, 'B'],
      ['lat-pulldown', 3, '12–15', 40, 60, 'B'],
      ['mountain-climber', 4, '30 giây', 0, 45],
    ]),
    day('Lower và HIIT', 'Đùi, mông, đốt mỡ cuối buổi', [
      ['goblet-squat', 4, '12–15', 20, 60],
      ['rdl', 3, '12–15', 45, 60],
      ['walking-lunge', 3, '12', 10, 60],
      ['leg-curl', 3, '15', 25, 45],
      ['burpee', 5, '30 giây', 0, 45],
    ]),
    REST('Đi bộ 20–30 phút nếu thấy khỏe'),
    day('Full Body A', 'Toàn thân, nhịp nhanh', [
      ['leg-press', 3, '15', 100, 60],
      ['push-up', 3, '12–15', 0, 45, 'A'],
      ['one-arm-row', 3, '12–15', 18, 45, 'A'],
      ['lateral-raise', 3, '15', 6, 45, 'B'],
      ['hammer-curl', 3, '12–15', 10, 45, 'B'],
      ['rowing-machine', 1, '10 phút', 0, 60],
    ]),
    day('Cardio và bụng', 'Đốt mỡ, nét bụng', [
      ['incline-walk', 1, '25 phút', 0, 60],
      ['cable-crunch', 3, '15', 25, 45],
      ['hanging-knee-raise', 3, '12–15', 0, 45],
      ['plank', 3, '45 giây', 0, 45],
    ]),
    day('Full Body B', 'Toàn thân và HIIT', [
      ['hip-thrust', 3, '12–15', 60, 60],
      ['pec-deck', 3, '12–15', 35, 60, 'A'],
      ['face-pull', 3, '15', 15, 60, 'A'],
      ['triceps-pushdown', 3, '15', 20, 45],
      ['mountain-climber', 5, '30 giây', 0, 45],
    ]),
    REST('Giãn cơ toàn thân'),
  ],
  'female-bulk': [
    day('Mông nặng', 'Mông, đùi trước', [
      ['hip-thrust', 4, '8–10', 50, 90],
      ['squat', 4, '8–10', 35, 90],
      ['bulgarian', 3, '8–10', 8, 90],
      ['hip-abduction', 3, '12', 35, 90],
    ]),
    day('Vai, lưng, ngực', 'Tạo khung trên, eo nhỏ hơn về thị giác', [
      ['lat-pulldown', 4, '8–12', 30, 90],
      ['incline-db-press', 4, '8–12', 8, 90],
      ['cable-row', 3, '10–12', 27, 90],
      ['db-shoulder-press', 3, '8–12', 7, 90],
      ['lateral-raise', 3, '12', 4, 90],
    ]),
    REST('Đi bộ nhẹ, giãn cơ hông'),
    day('Đùi sau và mông', 'Kéo giãn đùi sau, mông dưới', [
      ['rdl', 3, '8–10', 40, 90],
      ['leg-press', 3, '10–12', 80, 90],
      ['leg-curl', 3, '10–12', 20, 90],
      ['walking-lunge', 3, '10', 8, 90],
      ['calf-raise', 3, '12', 30, 90],
    ]),
    day('Thân trên và bụng', 'Lưng, ngực, vai giữa, tay sau', [
      ['one-arm-row', 3, '10–12', 10, 90],
      ['pec-deck', 4, '10–12', 18, 90],
      ['lateral-raise', 3, '12', 4, 90],
      ['overhead-triceps', 3, '12', 8, 90],
      ['plank', 3, '45 giây', 0, 90],
    ]),
    day('Mông nhẹ và vai sau', 'Mông, đùi trước, vai sau, bụng', [
      ['hip-thrust', 3, '12', 40, 90],
      ['cable-kickback', 3, '12', 8, 90],
      ['leg-extension', 3, '12', 22, 90],
      ['face-pull', 3, '12', 10, 90],
      ['cable-crunch', 3, '12', 18, 90],
    ]),
    REST('Ngủ đủ, ăn đủ đạm'),
  ],
  'female-slim': [
    day('Full Body A', 'Đùi thon, lưng gọn, ngực, tay sau', [
      ['goblet-squat', 3, '15', 10, 60],
      ['lat-pulldown', 3, '15', 22, 45],
      ['incline-db-press', 3, '12–15', 5, 60],
      ['triceps-pushdown', 3, '15–20', 10, 45],
      ['mountain-climber', 3, '30 giây', 0, 30],
    ]),
    day('Core và cardio', 'Eo, cơ lõi, đốt mỡ', [
      ['incline-walk', 1, '20 phút', 0, 60],
      ['dead-bug', 3, '12', 0, 30],
      ['plank', 3, '40 giây', 0, 45],
      ['cable-crunch', 3, '15–20', 12, 45],
    ]),
    day('Full Body B', 'Mông, ngực, lưng, vai', [
      ['rdl', 3, '15', 20, 60],
      ['push-up', 3, '12', 0, 60],
      ['cable-row', 3, '15', 20, 45],
      ['db-shoulder-press', 3, '12–15', 4, 60],
      ['hip-abduction', 3, '20', 25, 45],
    ]),
    REST('Giãn cơ hoặc yoga nhẹ'),
    day('Full Body C', 'Toàn thân, nhịp nhanh', [
      ['leg-press', 3, '15', 50, 60],
      ['walking-lunge', 3, '12', 5, 60],
      ['one-arm-row', 3, '15', 7, 45],
      ['lateral-raise', 3, '15', 3, 45, 'A'],
      ['overhead-triceps', 3, '15', 5, 45, 'A'],
      ['burpee', 4, '20 giây', 0, 45],
    ]),
    day('Cardio dốc và bụng', 'Đốt mỡ, bụng dưới, mông', [
      ['incline-walk', 1, '30 phút', 0, 60],
      ['hanging-knee-raise', 3, '12', 0, 45],
      ['glute-bridge', 3, '20', 0, 30],
      ['dead-bug', 3, '12', 0, 30],
    ]),
    REST('Nghỉ hoàn toàn'),
  ],
}

/** Trả về bản sao mới của giáo án gốc để người dùng chỉnh thoải mái. */
export function defaultPlan(branch: BranchKey): WeekPlan {
  return SOURCE[branch].map(({ title, focus, rows }, d) => ({
    title,
    focus,
    items: rows.map(([exerciseId, sets, reps, weightKg, restSec, superset], i): PlanItem => ({
      id: `${branch}-${d}-${i}`, exerciseId, sets, reps, weightKg, restSec, ...(superset ? { superset } : {}),
    })),
  }))
}
