import { apiDelay } from './client'
import { authApi } from './authApi'
import type {
  CreateProjectInput,
  ProjectStatus,
  VideoProject,
} from '@/types/app'
import { PROJECT_STATUS_FLOW } from '@/types/app'

const PROJECTS_KEY = 'clipai_projects'

/** Session-only blob previews (not persisted) */
const previewUrls = new Map<string, string>()

function readAll(): VideoProject[] {
  try {
    return JSON.parse(localStorage.getItem(PROJECTS_KEY) ?? '[]') as VideoProject[]
  } catch {
    return []
  }
}

function writeAll(projects: VideoProject[]) {
  const serializable = projects.map(({ previewUrl: _p, ...rest }) => rest)
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(serializable))
}

function withPreview(project: VideoProject): VideoProject {
  const url = previewUrls.get(project.id)
  return url ? { ...project, previewUrl: url } : project
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60)
}

function suggestTitle(filename: string, mode: string) {
  const base = filename.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')
  const modeLabel =
    mode === 'talking-head'
      ? 'Talking Head'
      : mode === 'rapid-cut'
        ? 'Rapid Cut'
        : 'ASMR Unboxing'
  return `${base || 'Untitled'} — ${modeLabel}`.slice(0, 80)
}

function suggestFilename(title: string) {
  return `${slugify(title) || 'export'}.mp4`
}

export const projectsApi = {
  async list(userId: string): Promise<VideoProject[]> {
    await apiDelay(250)
    return readAll()
      .filter((p) => p.userId === userId)
      .map(withPreview)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
  },

  async get(id: string, userId: string): Promise<VideoProject | null> {
    await apiDelay(150)
    const project = readAll().find((p) => p.id === id && p.userId === userId)
    return project ? withPreview(project) : null
  },

  async create(userId: string, input: CreateProjectInput): Promise<VideoProject> {
    await apiDelay(600)
    const now = new Date().toISOString()
    const generatedTitle =
      input.title?.trim() ||
      suggestTitle(input.file.name, input.mode)
    const id = crypto.randomUUID()
    const previewUrl = URL.createObjectURL(input.file)
    previewUrls.set(id, previewUrl)

    const project: VideoProject = {
      id,
      userId,
      title: generatedTitle,
      originalFilename: input.file.name,
      fileSize: input.file.size,
      durationSeconds: input.durationSeconds,
      mimeType: input.file.type || 'video/mp4',
      mode: input.mode,
      options: input.options,
      status: 'Uploaded',
      generatedTitle,
      outputFilename: suggestFilename(generatedTitle),
      createdAt: now,
      updatedAt: now,
      previewUrl,
    }

    const all = readAll()
    all.push(project)
    writeAll(all)
    return withPreview(project)
  },

  async update(
    id: string,
    userId: string,
    patch: Partial<
      Pick<VideoProject, 'title' | 'generatedTitle' | 'outputFilename' | 'status' | 'errorMessage'>
    >,
  ): Promise<VideoProject> {
    await apiDelay(200)
    const all = readAll()
    const idx = all.findIndex((p) => p.id === id && p.userId === userId)
    if (idx < 0) throw new Error('Project not found.')
    all[idx] = {
      ...all[idx],
      ...patch,
      updatedAt: new Date().toISOString(),
    }
    if (patch.generatedTitle) {
      all[idx].title = patch.generatedTitle
      all[idx].outputFilename = suggestFilename(patch.generatedTitle)
    }
    writeAll(all)
    return withPreview(all[idx])
  },

  async remove(id: string, userId: string): Promise<void> {
    await apiDelay(250)
    const url = previewUrls.get(id)
    if (url) {
      URL.revokeObjectURL(url)
      previewUrls.delete(id)
    }
    writeAll(readAll().filter((p) => !(p.id === id && p.userId === userId)))
  },

  /**
   * Mock processing pipeline. Replace with webhook/polling against real API.
   * Deducts an edit credit only on Completed.
   */
  async startProcessing(
    id: string,
    userId: string,
    onStatus: (status: ProjectStatus) => void,
  ): Promise<VideoProject> {
    const user = await authApi.getSession()
    if (!user || user.id !== userId) throw new Error('Not signed in.')
    if (user.billingStatus === 'canceled') {
      throw new Error('Subscription canceled. Reactivate a plan to process.')
    }
    if (user.planId !== 'unlimited' && user.remainingEdits <= 0) {
      throw new Error('No edit credits remaining. Upgrade your plan.')
    }

    let project = await this.update(id, userId, { status: 'Queued', errorMessage: undefined })
    onStatus('Queued')

    for (const status of PROJECT_STATUS_FLOW.slice(1, -1)) {
      await apiDelay(900)
      project = await this.update(id, userId, { status })
      onStatus(status)
    }

    // Simulated random failure ~8%
    if (Math.random() < 0.08) {
      project = await this.update(id, userId, {
        status: 'Failed',
        errorMessage: 'Rendering timed out. You can retry without losing a credit.',
      })
      onStatus('Failed')
      return project
    }

    await apiDelay(900)
    await authApi.useEditCredit()
    project = await this.update(id, userId, { status: 'Completed' })
    onStatus('Completed')
    return project
  },

  async retry(id: string, userId: string, onStatus: (s: ProjectStatus) => void) {
    const project = await this.get(id, userId)
    if (!project) throw new Error('Project not found.')
    if (project.status !== 'Failed') throw new Error('Only failed jobs can be retried.')
    return this.startProcessing(id, userId, onStatus)
  },
}
