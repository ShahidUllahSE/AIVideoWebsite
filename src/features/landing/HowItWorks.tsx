import styled from 'styled-components'
import stepUpload from '@/assets/landing/step-upload.jpg'
import stepMode from '@/assets/landing/step-mode.jpg'
import stepDownload from '@/assets/landing/step-download.jpg'
import { Container } from '@/components/ui'

const STEPS = [
  {
    step: '01',
    title: 'Upload',
    text: 'Drop MP4, MOV, or WebM — up to 20 minutes of raw footage.',
    image: stepUpload,
  },
  {
    step: '02',
    title: 'Choose a mode',
    text: 'Talking-head, rapid-cut, or ASMR/unboxing — plus optional toggles.',
    image: stepMode,
  },
  {
    step: '03',
    title: 'Download',
    text: 'Preview the edit, tweak the AI title, export social-ready MP4.',
    image: stepDownload,
  },
] as const

const Section = styled.section`
  padding: ${({ theme }) => `${theme.space['3xl']} 0`};
  background: ${({ theme }) => theme.colors.surface};
  border-block: 1px solid ${({ theme }) => theme.colors.border};
`

const Header = styled.div`
  text-align: center;
  max-width: 36rem;
  margin: 0 auto ${({ theme }) => theme.space['2xl']};
`

const Eyebrow = styled.p`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.space.sm};
`

const Title = styled.h2`
  font-size: clamp(2rem, 4vw, 3rem);
  margin-bottom: ${({ theme }) => theme.space.md};
`

const Lead = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.lg};
`

const Grid = styled.ol`
  display: grid;
  gap: ${({ theme }) => theme.space.lg};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(3, 1fr);
  }
`

const Card = styled.li`
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.background};
  transition:
    transform ${({ theme }) => theme.transitions.normal},
    box-shadow ${({ theme }) => theme.transitions.normal};

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.md};
  }

  &:hover img {
    transform: scale(1.05);
  }
`

const Photo = styled.div`
  overflow: hidden;
  height: 11rem;
  background: ${({ theme }) => theme.colors.elevated};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }
`

const Body = styled.div`
  padding: ${({ theme }) => theme.space.xl};
`

const Step = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.25rem;
  height: 2.25rem;
  margin-bottom: ${({ theme }) => theme.space.md};
  padding: 0 0.55rem;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.primarySoft};
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
`

const CardTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  margin-bottom: ${({ theme }) => theme.space.sm};
`

const CardText = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`

export function HowItWorks() {
  return (
    <Section id="how">
      <Container>
        <Header>
          <Eyebrow>How to use</Eyebrow>
          <Title>From raw clip to social-ready export</Title>
          <Lead>
            Three clear steps — upload, choose an AI mode, download your edit.
          </Lead>
        </Header>
        <Grid>
          {STEPS.map((item) => (
            <Card key={item.step}>
              <Photo>
                <img src={item.image} alt="" />
              </Photo>
              <Body>
                <Step>{item.step}</Step>
                <CardTitle>{item.title}</CardTitle>
                <CardText>{item.text}</CardText>
              </Body>
            </Card>
          ))}
        </Grid>
      </Container>
    </Section>
  )
}
