import { useCallback, useState, type DragEvent, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import {
  Button,
  ErrorText,
  Field,
  HelpText,
  Input,
  Select,
} from '@/components/ui'
import { useProjects } from '@/context/ProjectsContext'
import { ROUTES } from '@/constants'
import {
  DEFAULT_PROJECT_OPTIONS,
  type EditingModeId,
  type ProjectOptions,
} from '@/types/app'
import {
  formatBytes,
  formatDuration,
  validateVideoFile,
} from '@/utils/video'

const Title = styled.h1`
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  margin-bottom: ${({ theme }) => theme.space.sm};
`

const Lead = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: ${({ theme }) => theme.space['2xl']};
  max-width: 36rem;
`

const Layout = styled.form`
  display: grid;
  gap: ${({ theme }) => theme.space['2xl']};

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1.1fr 0.9fr;
    align-items: start;
  }
`

const Card = styled.section`
  padding: ${({ theme }) => theme.space.xl};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.surface};
`

const CardTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  margin-bottom: ${({ theme }) => theme.space.lg};
`

const Dropzone = styled.div<{ $active: boolean; $hasFile: boolean }>`
  display: grid;
  place-items: center;
  min-height: 12rem;
  padding: ${({ theme }) => theme.space.xl};
  border-radius: ${({ theme }) => theme.radii.lg};
  border: 2px dashed
    ${({ theme, $active, $hasFile }) =>
      $active || $hasFile ? theme.colors.primary : theme.colors.border};
  background: ${({ theme, $active }) =>
    $active ? theme.colors.primarySoft : theme.colors.background};
  text-align: center;
  cursor: pointer;
  transition:
    border-color ${({ theme }) => theme.transitions.fast},
    background ${({ theme }) => theme.transitions.fast};
`

const DropTitle = styled.p`
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  margin-bottom: ${({ theme }) => theme.space.sm};
`

const DropMeta = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
`

const HiddenInput = styled.input`
  display: none;
`

const ModeGrid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.sm};
`

const ModeOption = styled.label<{ $active: boolean }>`
  display: grid;
  gap: 0.25rem;
  padding: ${({ theme }) => theme.space.md};
  border-radius: ${({ theme }) => theme.radii.lg};
  border: 1px solid
    ${({ theme, $active }) =>
      $active ? theme.colors.primary : theme.colors.border};
  background: ${({ theme, $active }) =>
    $active ? theme.colors.primarySoft : theme.colors.background};
  cursor: pointer;

  input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }
`

const ToggleRow = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.md};
  padding: ${({ theme }) => theme.space.sm} 0;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:last-of-type {
    border-bottom: none;
  }
`

const Progress = styled.div`
  margin-top: ${({ theme }) => theme.space.md};
  height: 0.5rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.elevated};
  overflow: hidden;
`

const ProgressBar = styled.div<{ $value: number }>`
  height: 100%;
  width: ${({ $value }) => `${$value}%`};
  background: ${({ theme }) => theme.colors.primary};
  transition: width 0.2s ease;
`

const MODES: { id: EditingModeId; name: string; text: string }[] = [
  {
    id: 'talking-head',
    name: 'Talking-head',
    text: 'Speech, silence removal, jump cuts, captions.',
  },
  {
    id: 'rapid-cut',
    name: 'Rapid-cut',
    text: 'Motion and peaks for short-form energy.',
  },
  {
    id: 'asmr',
    name: 'ASMR & unboxing',
    text: 'Hands, reveals, and texture sounds.',
  },
]

export function NewProjectPage() {
  const navigate = useNavigate()
  const { create, process } = useProjects()
  const [file, setFile] = useState<File | null>(null)
  const [duration, setDuration] = useState(0)
  const [drag, setDrag] = useState(false)
  const [mode, setMode] = useState<EditingModeId>('talking-head')
  const [options, setOptions] = useState<ProjectOptions>(DEFAULT_PROJECT_OPTIONS)
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const onFile = useCallback(async (next: File | null) => {
    setError('')
    setFile(null)
    setDuration(0)
    if (!next) return
    const result = await validateVideoFile(next)
    if (!result.ok) {
      setError(result.error)
      return
    }
    setFile(next)
    setDuration(result.durationSeconds)
    if (!title) {
      setTitle(next.name.replace(/\.[^.]+$/, ''))
    }
  }, [title])

  const onDrop = (event: DragEvent) => {
    event.preventDefault()
    setDrag(false)
    const next = event.dataTransfer.files?.[0]
    if (next) void onFile(next)
  }

  const patchOptions = <K extends keyof ProjectOptions>(
    key: K,
    value: ProjectOptions[K],
  ) => {
    setOptions((prev) => ({ ...prev, [key]: value }))
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!file) {
      setError('Choose a video file to upload.')
      return
    }
    setBusy(true)
    setError('')
    setUploadProgress(15)
    try {
      // Mock upload progress tick
      for (const value of [35, 55, 75, 90]) {
        await new Promise((r) => setTimeout(r, 120))
        setUploadProgress(value)
      }
      const project = await create({
        file,
        durationSeconds: duration,
        mode,
        options,
        title: title.trim() || undefined,
      })
      setUploadProgress(100)
      void process(project.id)
      navigate(ROUTES.project(project.id))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <Title>New video project</Title>
      <Lead>
        Upload MP4, MOV, or WebM (max 2 GB / 20 min), choose a mode and options,
        then submit for AI processing.
      </Lead>

      <Layout onSubmit={(e) => void onSubmit(e)}>
        <div>
          <Card>
            <CardTitle>1. Upload source video</CardTitle>
            <Dropzone
              $active={drag}
              $hasFile={Boolean(file)}
              onDragEnter={(e) => {
                e.preventDefault()
                setDrag(true)
              }}
              onDragOver={(e) => e.preventDefault()}
              onDragLeave={() => setDrag(false)}
              onDrop={onDrop}
              onClick={() => document.getElementById('video-file')?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  document.getElementById('video-file')?.click()
                }
              }}
            >
              <div>
                <DropTitle>
                  {file ? file.name : 'Drag & drop or click to browse'}
                </DropTitle>
                <DropMeta>
                  {file
                    ? `${formatBytes(file.size)} · ${formatDuration(duration)}`
                    : 'MP4, MOV, WebM · up to 2 GB · 20 minutes max'}
                </DropMeta>
              </div>
            </Dropzone>
            <HiddenInput
              id="video-file"
              type="file"
              accept=".mp4,.mov,.webm,video/mp4,video/quicktime,video/webm"
              onChange={(e) => void onFile(e.target.files?.[0] ?? null)}
            />
            {busy && (
              <Progress>
                <ProgressBar $value={uploadProgress} />
              </Progress>
            )}
            {error && <ErrorText style={{ marginTop: '1rem' }}>{error}</ErrorText>}
          </Card>

          <Card style={{ marginTop: '1.5rem' }}>
            <CardTitle>2. Editing mode</CardTitle>
            <ModeGrid>
              {MODES.map((item) => (
                <ModeOption key={item.id} $active={mode === item.id}>
                  <input
                    type="radio"
                    name="mode"
                    checked={mode === item.id}
                    onChange={() => setMode(item.id)}
                  />
                  <strong>{item.name}</strong>
                  <DropMeta>{item.text}</DropMeta>
                </ModeOption>
              ))}
            </ModeGrid>
          </Card>
        </div>

        <div>
          <Card>
            <CardTitle>3. Project & options</CardTitle>
            <Field>
              Project title (optional)
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="AI can also name this after analysis"
              />
            </Field>

            <Field>
              Output aspect ratio
              <Select
                value={options.aspectRatio}
                onChange={(e) =>
                  patchOptions(
                    'aspectRatio',
                    e.target.value as ProjectOptions['aspectRatio'],
                  )
                }
              >
                <option value="9:16">9:16 vertical (default)</option>
                <option value="1:1">1:1 square</option>
                <option value="16:9">16:9 landscape</option>
              </Select>
            </Field>

            {mode === 'talking-head' && (
              <Field>
                Silence removal
                <Select
                  value={options.silenceSensitivity}
                  onChange={(e) =>
                    patchOptions(
                      'silenceSensitivity',
                      e.target.value as ProjectOptions['silenceSensitivity'],
                    )
                  }
                >
                  <option value="light">Light</option>
                  <option value="medium">Medium</option>
                  <option value="aggressive">Aggressive</option>
                </Select>
              </Field>
            )}

            {mode === 'rapid-cut' && (
              <Field>
                Pacing
                <Select
                  value={options.pacing}
                  onChange={(e) =>
                    patchOptions(
                      'pacing',
                      e.target.value as ProjectOptions['pacing'],
                    )
                  }
                >
                  <option value="normal">Normal</option>
                  <option value="fast">Fast</option>
                  <option value="very-fast">Very fast</option>
                </Select>
              </Field>
            )}

            <Field>
              Speed ramp
              <Select
                value={options.speedRamp}
                onChange={(e) =>
                  patchOptions(
                    'speedRamp',
                    e.target.value as ProjectOptions['speedRamp'],
                  )
                }
              >
                <option value="off">Off</option>
                <option value="light">Light</option>
                <option value="medium">Medium</option>
                <option value="aggressive">Aggressive</option>
              </Select>
            </Field>

            <Field>
              Keyframe preset
              <Select
                value={options.keyframePreset}
                onChange={(e) =>
                  patchOptions(
                    'keyframePreset',
                    e.target.value as ProjectOptions['keyframePreset'],
                  )
                }
                disabled={!options.keyframing}
              >
                <option value="slow-zoom-in">Slow zoom in</option>
                <option value="slow-zoom-out">Slow zoom out</option>
                <option value="speaker-punch-in">Speaker punch-in</option>
                <option value="product-reveal-zoom">Product-reveal zoom</option>
              </Select>
            </Field>

            {options.captions && (
              <Field>
                Caption position
                <Select
                  value={options.captionPosition}
                  onChange={(e) =>
                    patchOptions(
                      'captionPosition',
                      e.target.value as ProjectOptions['captionPosition'],
                    )
                  }
                >
                  <option value="bottom">Bottom</option>
                  <option value="top">Top</option>
                </Select>
              </Field>
            )}

            <ToggleRow>
              Automatic captions
              <input
                type="checkbox"
                checked={options.captions}
                onChange={(e) => patchOptions('captions', e.target.checked)}
              />
            </ToggleRow>
            <ToggleRow>
              Automatic keyframing
              <input
                type="checkbox"
                checked={options.keyframing}
                onChange={(e) => patchOptions('keyframing', e.target.checked)}
              />
            </ToggleRow>
            <ToggleRow>
              Keep original audio
              <input
                type="checkbox"
                checked={options.keepAudio}
                onChange={(e) => patchOptions('keepAudio', e.target.checked)}
              />
            </ToggleRow>
            <ToggleRow>
              Basic audio normalize
              <input
                type="checkbox"
                checked={options.audioNormalize}
                onChange={(e) =>
                  patchOptions('audioNormalize', e.target.checked)
                }
              />
            </ToggleRow>

            <HelpText style={{ marginTop: '1rem' }}>
              One successful render uses one edit credit. Failed jobs do not.
            </HelpText>

            <Button
              type="submit"
              disabled={busy || !file}
              style={{ width: '100%', marginTop: '1.25rem' }}
            >
              {busy ? 'Uploading…' : 'Submit for AI editing'}
            </Button>
          </Card>
        </div>
      </Layout>
    </div>
  )
}
