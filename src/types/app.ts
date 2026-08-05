/** Domain types for the ClipAI app (ready to mirror API payloads). */

export type PlanId = 'basic' | 'standard' | 'pro' | 'unlimited'
export type BillingStatus = 'active' | 'past_due' | 'canceled' | 'none'

export type EditingModeId = 'talking-head' | 'rapid-cut' | 'asmr'

export type ProjectStatus =
  | 'Uploading'
  | 'Uploaded'
  | 'Queued'
  | 'Analyzing'
  | 'Preparing edit'
  | 'Rendering'
  | 'Completed'
  | 'Failed'

export type AspectRatio = '9:16' | '1:1' | '16:9'
export type SilenceSensitivity = 'light' | 'medium' | 'aggressive'
export type PacingLevel = 'normal' | 'fast' | 'very-fast'
export type SpeedRampLevel = 'off' | 'light' | 'medium' | 'aggressive'
export type CaptionPosition = 'bottom' | 'top'
export type KeyframePreset =
  | 'slow-zoom-in'
  | 'slow-zoom-out'
  | 'speaker-punch-in'
  | 'product-reveal-zoom'

export interface ProjectOptions {
  captions: boolean
  captionPosition: CaptionPosition
  aspectRatio: AspectRatio
  silenceSensitivity: SilenceSensitivity
  pacing: PacingLevel
  speedRamp: SpeedRampLevel
  keyframing: boolean
  keyframePreset: KeyframePreset
  keepAudio: boolean
  audioNormalize: boolean
}

export interface User {
  id: string
  name: string
  email: string
  planId: PlanId
  remainingEdits: number
  billingStatus: BillingStatus
  emailVerified: boolean
}

export interface VideoProject {
  id: string
  userId: string
  title: string
  originalFilename: string
  fileSize: number
  durationSeconds: number
  mimeType: string
  mode: EditingModeId
  options: ProjectOptions
  status: ProjectStatus
  generatedTitle: string
  outputFilename: string
  createdAt: string
  updatedAt: string
  errorMessage?: string
  /** Optional local object URL for mock preview (session only) */
  previewUrl?: string
}

export interface CreateProjectInput {
  file: File
  durationSeconds: number
  mode: EditingModeId
  options: ProjectOptions
  title?: string
}

export const DEFAULT_PROJECT_OPTIONS: ProjectOptions = {
  captions: true,
  captionPosition: 'bottom',
  aspectRatio: '9:16',
  silenceSensitivity: 'medium',
  pacing: 'fast',
  speedRamp: 'light',
  keyframing: true,
  keyframePreset: 'speaker-punch-in',
  keepAudio: true,
  audioNormalize: true,
}

export const PLAN_EDIT_QUOTA: Record<PlanId, number> = {
  basic: 50,
  standard: 100,
  pro: 200,
  unlimited: 9999,
}

export const UPLOAD_LIMITS = {
  maxBytes: 2 * 1024 * 1024 * 1024,
  maxDurationSeconds: 20 * 60,
  acceptMime: ['video/mp4', 'video/quicktime', 'video/webm'] as const,
  acceptExt: ['.mp4', '.mov', '.webm'] as const,
} as const

export const PROJECT_STATUS_FLOW: ProjectStatus[] = [
  'Queued',
  'Analyzing',
  'Preparing edit',
  'Rendering',
  'Completed',
]
