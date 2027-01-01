import { describe, expect, it } from 'vitest'
import { demoState, emptyState } from '../src/data/demo'
import { defaultPlan } from '../src/data/plans'
import { applyRows, changedPaths, toEntries } from '../src/lib/entries'
import type { AppState } from '../src/types'

const full = (): AppState => ({
  ...demoState('2027-01-01', 'dark', { gender: 'female', goal: 'slim' }),
  plans: { 'female-slim': defaultPlan('female-slim') },
  ticks: { '2027-01-01': { a: 2 } },
  foodLog: { '2027-01-01': [{ id: 'f', meal: 'lunch', name: 'Cơm', amount: '1 bát', kcal: 200, protein: 4, carb: 44, fat: 0 }] },
})
const rowsOf = (s: AppState) => [...toEntries(s)].map(([path, value]) => ({ path, value: JSON.parse(JSON.stringify(value)) }))

describe('đồng bộ', () => {
  it('chia ra rồi ghép lại thì giữ nguyên dữ liệu', () => {
    const state = full()
    expect(applyRows(emptyState(), rowsOf(state).reverse())).toEqual(state)
    expect(applyRows(state, rowsOf(state))).toBe(state)
  })
  it('chỉ ghi nhận đúng mục đã đổi, kể cả khi xóa', () => {
    const a = full()
    expect(changedPaths(a, { ...a, water: { ...a.water, '2027-01-02': 250 } })).toEqual(['water/2027-01-02'])
    expect(changedPaths(a, { ...a, sessions: a.sessions.slice(1) })).toEqual([`sessions/${a.sessions[0]!.id}`])
    expect(changedPaths(a, { ...a, plans: { 'female-slim': undefined } })).toEqual(['plans/female-slim'])
    expect(changedPaths(a, structuredClone(a))).toEqual([])
  })
  it('hai máy sửa hai mục khác nhau thì giữ cả hai', () => {
    const base = full()
    const phone: AppState = { ...base, weights: [...base.weights.slice(0, -1), { date: '2027-01-01', kg: 53 }] }
    const pc: AppState = { ...base, water: { '2027-01-01': 1500 }, sessions: base.sessions.slice(1) }
    const sent = changedPaths(base, pc).map((path) => ({ path, value: toEntries(pc).get(path) ?? null }))
    const merged = applyRows(phone, sent)
    expect(merged.weights.at(-1)).toEqual({ date: '2027-01-01', kg: 53 })
    expect(merged.water).toEqual({ '2027-01-01': 1500 })
    expect(merged.sessions).toHaveLength(base.sessions.length - 1)
  })
  it('bỏ qua mục lạ từ phiên bản mới hơn của app', () => {
    const state = full()
    expect(applyRows(state, [{ path: 'khac/1', value: 1 }])).toEqual(state)
  })
})
