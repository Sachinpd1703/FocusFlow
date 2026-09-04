export type TimerMode = "POMODORO" | "SHORT_BREAK" | "LONG_BREAK" | "STOPWATCH"

export type AmbientSound = "OFF" | "RAIN" | "OCEAN" | "WHITE_NOISE" | "FOREST"

export type FocusTheme = "WARM" | "DARK" | "MATCHA"

export interface FocusSessionLog {
  durationSeconds: number
  mode: TimerMode
  taskId?: string
  taskTitle?: string
  completedAt: Date
}

export const TIMER_PRESETS: Record<Exclude<TimerMode, "STOPWATCH">, number> = {
  POMODORO: 25 * 60,
  SHORT_BREAK: 5 * 60,
  LONG_BREAK: 15 * 60,
}
