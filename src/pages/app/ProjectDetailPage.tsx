import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import styled from 'styled-components'
import {
  Button,
  ErrorText,
  Field,
  HelpText,
  Input,
} from '@/components/ui'
import { useProjects } from '@/context/ProjectsContext'
import { ROUTES } from '@/constants'
import {
  formatBytes,
  formatDuration,
  modeLabel,
  optionsSummary,
  statusTone,
} from '@/utils/video'

const Title = styled.h1`
  font-size: clamp(1.5rem, 3vw, 2rem);
  margin-bottom: ${({ theme }) => theme.space.sm};
`

const Lead = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: ${({ theme }) => theme.space.xl};
`

const Grid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.xl};

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1.2fr 0.8fr;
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
  margin-bottom: ${({ theme }) => theme.space.md};
`

const Badge = styled.span<{ $tone: 'neutral' | 'active' | 'ok' | 'bad' }>`
  display: inline-flex;
  padding: 0.3rem 0.65rem;
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  background: ${({ theme, $tone }) => {
    if ($tone === 'ok') return 'rgba(22, 163, 74, 0.12)'
    if ($tone === 'bad') return 'rgba(220, 38, 38, 0.1)'
    if ($tone === 'active') return theme.colors.primarySoft
    return theme.colors.elevated
  }};
  color: ${({ theme, $tone }) => {
    if ($tone === 'ok') return theme.colors.success
    if ($tone === 'bad') return theme.colors.error
    if ($tone === 'active') return theme.colors.primary
    return theme.colors.textMuted
  }};
`

const VideoBox = styled.div`
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: #111;
  aspect-ratio: 9 / 16;
  max-height: 28rem;
  margin: 0 auto;

  video {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }
`

const Meta = styled.dl`
  display: grid;
  gap: ${({ theme }) => theme.space.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`

const Row = styled.div`
  display: grid;
  grid-template-columns: 8rem 1fr;
  gap: ${({ theme }) => theme.space.sm};

  dt {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.sm};
  margin-top: ${({ theme }) => theme.space.lg};
`

const List = styled.ul`
  display: grid;
  gap: ${({ theme }) => theme.space.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
`

export function ProjectDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const {
    get,
    updateTitle,
    remove,
    process,
    retry,
    processingIds,
    refresh,
  } = useProjects()
  const project = get(id)
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const processing = processingIds.has(id)

  useEffect(() => {
    void refresh()
  }, [refresh, id])

  useEffect(() => {
    if (project) setTitle(project.generatedTitle || project.title)
  }, [project])

  if (!project) {
    return (
      <div>
        <Title>Project not found</Title>
        <Button as={Link} to={ROUTES.dashboard}>
          Back to dashboard
        </Button>
      </div>
    )
  }

  const tone = statusTone(project.status)

  const onSaveTitle = async () => {
    setError('')
    setSaved(false)
    try {
      await updateTitle(project.id, title.trim() || project.generatedTitle)
      setSaved(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save title.')
    }
  }

  const onDownload = () => {
    if (project.previewUrl) {
      const a = document.createElement('a')
      a.href = project.previewUrl
      a.download = project.outputFilename || 'export.mp4'
      a.click()
      return
    }
    // Fallback mock file when blob session expired
    const blob = new Blob(
      [`Mock export for ${project.outputFilename}. Wire download URL from API.`],
      { type: 'text/plain' },
    )
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = project.outputFilename.replace(/\.mp4$/i, '') + '.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  const onDelete = async () => {
    if (!confirm('Delete this project?')) return
    await remove(project.id)
    navigate(ROUTES.dashboard)
  }

  return (
    <div>
      <div style={{ marginBottom: '0.75rem' }}>
        <Button as={Link} to={ROUTES.dashboard} $variant="ghost">
          ← Dashboard
        </Button>
      </div>
      <Title>{project.generatedTitle || project.title}</Title>
      <Lead>
        <Badge $tone={tone}>{project.status}</Badge>
        {processing && (
          <span style={{ marginLeft: '0.75rem' }}>Processing…</span>
        )}
      </Lead>

      {error && <ErrorText>{error}</ErrorText>}
      {project.errorMessage && project.status === 'Failed' && (
        <ErrorText>{project.errorMessage}</ErrorText>
      )}

      <Grid>
        <Card>
          <CardTitle>Preview</CardTitle>
          {project.previewUrl ? (
            <VideoBox>
              <video
                src={project.previewUrl}
                controls
                playsInline
                poster=""
              />
            </VideoBox>
          ) : (
            <HelpText>
              Preview file is only available in this browser session after
              upload. Wire a server render URL here for production.
            </HelpText>
          )}
          {project.status === 'Completed' && (
            <HelpText style={{ marginTop: '1rem' }}>
              Mock preview uses the uploaded source. Real API returns the edited
              MP4.
            </HelpText>
          )}
        </Card>

        <div>
          <Card>
            <CardTitle>Project details</CardTitle>
            <Meta>
              <Row>
                <dt>Mode</dt>
                <dd>{modeLabel(project.mode)}</dd>
              </Row>
              <Row>
                <dt>Source</dt>
                <dd>{project.originalFilename}</dd>
              </Row>
              <Row>
                <dt>Size</dt>
                <dd>{formatBytes(project.fileSize)}</dd>
              </Row>
              <Row>
                <dt>Duration</dt>
                <dd>{formatDuration(project.durationSeconds)}</dd>
              </Row>
              <Row>
                <dt>Created</dt>
                <dd>{new Date(project.createdAt).toLocaleString()}</dd>
              </Row>
              <Row>
                <dt>Output file</dt>
                <dd>{project.outputFilename}</dd>
              </Row>
            </Meta>

            <Field style={{ marginTop: '1.25rem' }}>
              AI video title
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={project.status !== 'Completed' && project.status !== 'Failed' && project.status !== 'Uploaded'}
              />
            </Field>
            {saved && <HelpText>Title saved.</HelpText>}
            <Actions>
              <Button type="button" $variant="secondary" onClick={() => void onSaveTitle()}>
                Save title
              </Button>
              {(project.status === 'Uploaded' || project.status === 'Failed') &&
                !processing && (
                  <Button
                    type="button"
                    onClick={() =>
                      void (project.status === 'Failed'
                        ? retry(project.id)
                        : process(project.id))
                    }
                  >
                    {project.status === 'Failed' ? 'Retry processing' : 'Start processing'}
                  </Button>
                )}
              {project.status === 'Completed' && (
                <Button type="button" onClick={onDownload}>
                  Download MP4
                </Button>
              )}
              <Button type="button" $variant="ghost" onClick={() => void onDelete()}>
                Delete
              </Button>
            </Actions>
          </Card>

          <Card style={{ marginTop: '1rem' }}>
            <CardTitle>Selected options</CardTitle>
            <List>
              {optionsSummary(project.options).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </List>
          </Card>
        </div>
      </Grid>
    </div>
  )
}
