import styled from 'styled-components'
import { Container } from '@/components/ui'
import serviceSpeech from '@/assets/landing/service-speech.jpg'
import serviceMotion from '@/assets/landing/service-motion.jpg'
import serviceAsmr from '@/assets/landing/service-asmr.jpg'
import serviceCaptions from '@/assets/landing/service-captions.jpg'
import serviceNaming from '@/assets/landing/service-naming.jpg'
import serviceRender from '@/assets/landing/service-render.jpg'

const SERVICES = [
  {
    title: 'Speech analysis',
    text: 'Transcripts, word timestamps, pause detection, and silence-based jump cuts.',
    image: serviceSpeech,
    alt: 'AI timeline showing speech waveform and transcript next to talking-head footage',
  },
  {
    title: 'Scene & motion AI',
    text: 'Detects activity, scene changes, and peaks to drive rapid-cut pacing.',
    image: serviceMotion,
    alt: 'Film-strip timeline with purple markers on motion peaks for rapid cuts',
  },
  {
    title: 'ASMR & product cues',
    text: 'Keeps reveals, hand motion, and important sounds for unboxing footage.',
    image: serviceAsmr,
    alt: 'Hands unboxing a product with AI motion and sound-peak overlays',
  },
  {
    title: 'Auto captions',
    text: 'Optional captions from speech with a standard social-ready style.',
    image: serviceCaptions,
    alt: 'Phone preview of a vertical video with burned-in captions',
  },
  {
    title: 'Smart naming',
    text: 'AI suggests a video title and clean output filename you can edit.',
    image: serviceNaming,
    alt: 'Editor panel suggesting an AI video title and filename',
  },
  {
    title: 'Render & export',
    text: 'Applies cuts, zooms, speed, and framing, then delivers downloadable MP4.',
    image: serviceRender,
    alt: 'Export complete screen with downloadable social-ready MP4',
  },
] as const

const Section = styled.section`
  padding: ${({ theme }) => `${theme.space['3xl']} 0`};
  background:
    radial-gradient(ellipse 80% 50% at 10% 0%, ${({ theme }) => theme.colors.primarySoft} 0%, transparent 55%),
    ${({ theme }) => theme.colors.surface};
  border-block: 1px solid ${({ theme }) => theme.colors.border};
`

const Header = styled.div`
  max-width: 40rem;
  margin-bottom: ${({ theme }) => theme.space['2xl']};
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
  font-size: clamp(1.85rem, 3.5vw, 2.75rem);
  margin-bottom: ${({ theme }) => theme.space.sm};
`

const Lead = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.lg};
`

const Grid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.lg};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(3, 1fr);
  }
`

const Card = styled.article`
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.background};
  transition:
    transform ${({ theme }) => theme.transitions.normal},
    box-shadow ${({ theme }) => theme.transitions.normal},
    border-color ${({ theme }) => theme.transitions.fast};

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.colors.primaryMuted};
    box-shadow: ${({ theme }) => theme.shadows.md};
  }

  &:hover img {
    transform: scale(1.05);
  }
`

const Photo = styled.div`
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: ${({ theme }) => theme.colors.elevated};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }
`

const Body = styled.div`
  padding: ${({ theme }) => `${theme.space.lg} ${theme.space.xl} ${theme.space.xl}`};
`

const Index = styled.span`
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
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.55;
`

export function AiServices() {
  return (
    <Section id="services">
      <Container>
        <Header>
          <Eyebrow>AI services</Eyebrow>
          <Title>What the AI actually does for your video</Title>
          <Lead>
            From analysis to export — speech, motion, captions, naming, and
            rendering, shown the way they appear in the product.
          </Lead>
        </Header>
        <Grid>
          {SERVICES.map((service, index) => (
            <Card key={service.title}>
              <Photo>
                <img src={service.image} alt={service.alt} />
              </Photo>
              <Body>
                <Index>0{index + 1}</Index>
                <CardTitle>{service.title}</CardTitle>
                <CardText>{service.text}</CardText>
              </Body>
            </Card>
          ))}
        </Grid>
      </Container>
    </Section>
  )
}
