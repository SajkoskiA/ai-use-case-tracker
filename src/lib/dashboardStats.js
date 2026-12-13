import { AI_TOOLS, STATUSES } from './constants'

const IN_USE = STATUSES[2]

// numeric columns can arrive as strings or null
export function toHours(value) {
  return Number(value) || 0
}

// at most 1 decimal: 12 -> "12", 12.5 -> "12.5", 12.34 -> "12.3"
export function formatHours(value) {
  return String(Math.round(toHours(value) * 10) / 10)
}

// Total hours saved per week, In use only
export function totalHoursInUse(useCases) {
  return useCases
    .filter((uc) => uc.status === IN_USE)
    .reduce((sum, uc) => sum + toHours(uc.hours_saved_per_week), 0)
}

// Number of use cases per status, all four statuses (0 when none)
export function countByStatus(useCases) {
  return STATUSES.map((status) => ({
    status,
    count: useCases.filter((uc) => uc.status === status).length,
  }))
}

// Hours per week by department, In use only, biggest first. Rows add up to the total.
export function hoursByDepartment(useCases) {
  const totals = {}
  for (const uc of useCases) {
    if (uc.status !== IN_USE) continue
    const name = uc.departments?.name ?? 'No department'
    totals[name] = (totals[name] ?? 0) + toHours(uc.hours_saved_per_week)
  }
  return Object.entries(totals)
    .map(([department, hours]) => ({ department, hours }))
    .sort((a, b) => b.hours - a.hours)
}

// Use cases per AI tool (all statuses), with the In use hours next to it, most used first
export function topTools(useCases) {
  return AI_TOOLS.map((tool) => {
    const ofTool = useCases.filter((uc) => uc.ai_tool === tool)
    return { tool, count: ofTool.length, hours: totalHoursInUse(ofTool) }
  })
    .filter((row) => row.count > 0)
    .sort((a, b) => b.count - a.count || b.hours - a.hours)
}
