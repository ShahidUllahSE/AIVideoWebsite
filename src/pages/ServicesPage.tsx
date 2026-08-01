import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Button, Container } from '@/components/ui'
import { useAuthModal } from '@/features/auth'
import {
  AI_SERVICES,
  APP_NAME,
  PIPELINE_STEPS,
  ROUTES,
} from '@/constants'
import serviceSpeech from '@/assets/landing/service-speech.jpg'
import serviceMotion from '@/assets/landing/service-motion.jpg'
import serviceAsmr from '@/assets/landing/service-asmr.jpg'
import serviceCaptions from '@/assets/landing/service-captions.jpg'
import serviceNaming from '@/assets/landing/service-naming.jpg'
import serviceRender from '@/assets/landing/service-render.jpg'

const SERVICE_IMAGES = {
  speech: {
    src: serviceSpeech,
    alt: 'AI timeline showing speech waveform and transcript',
  },
  motion: {
    src: serviceMotion,
    alt: 'Film-strip timeline with markers on motion peaks',
  },
  asmr: {
    src: serviceAsmr,
    alt: 'Hands unboxing a product with AI motion overlays',
  },
  captions: {
    src: serviceCaptions,
    alt: 'Phone preview with burned-in social captions',
  },
  naming: {
    src: serviceNaming,
    alt: 'Editor panel suggesting an AI title and filename',
  },
  render: {
    src: serviceRender,
    alt: 'Export complete screen with downloadable MP4',
  },
} as const

const Page = styled.div`
  padding: 7rem 0 ${({ theme }) => theme.space['4xl']};
  background:
    radial-gradient(
      ellipse 70% 40% at 0% 0%,
      ${({ theme }) => theme.colors.primarySoft} 0%,
      transparent 55%
    ),
    ${({ theme }) => theme.colors.background};
`

const Hero = styled.div`
  max-width: 40rem;
  margin-bottom: ${({ theme }) => theme.space['3xl']};
`

const Eyebrow = styled.p`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.space.sm};
`

const Title = styled.h1`
  font-size: clamp(2.2rem, 4vw, 3.2rem);
  margin-bottom: ${({ theme }) => theme.space.md};
`

const Lead = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  margin-bottom: ${({ theme }) => theme.space.xl};
  line-height: 1.6;
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.md};
`

const Block = styled.section`
  margin-bottom: ${({ theme }) => theme.space['3xl']};
`

const BlockHeader = styled.div`
  max-width: 36rem;
  margin-bottom: ${({ theme }) => theme.space['2xl']};
`

const BlockTitle = styled.h2`
  font-size: clamp(1.6rem, 3vw, 2.15rem);
  margin-bottom: ${({ theme }) => theme.space.sm};
`

const BlockLead = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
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
  background: ${({ theme }) => theme.colors.surface};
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
  padding: ${({ theme }) => theme.space.xl};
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
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  line-height: 1.55;
  margin-bottom: ${({ theme }) => theme.space.md};
`

const DetailList = styled.ul`
  display: grid;
  gap: ${({ theme }) => theme.space.sm};
`

const Detail = styled.li`
  position: relative;
  padding-left: 1rem;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.ink};
  line-height: 1.45;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.55em;
    width: 0.35rem;
    height: 0.35rem;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primary};
  }
`

const PipelineGrid = styled.ol`
  display: grid;
  gap: ${({ theme }) => theme.space.md};
  list-style: none;
  padding: 0;
  margin: 0;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(4, 1fr);
  }
`

const PipelineCard = styled.li`
  padding: ${({ theme }) => theme.space.xl};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.surface};
`

const PipelineStep = styled.span`
  display: inline-block;
  margin-bottom: ${({ theme }) => theme.space.md};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.primary};
`

const PipelineTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  margin-bottom: ${({ theme }) => theme.space.sm};
`

const PipelineText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
`

const CtaBand = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.xl};
  padding: ${({ theme }) => theme.space['2xl']};
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.navy};
  color: ${({ theme }) => theme.colors.white};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`

const CtaCopy = styled.div`
  max-width: 32rem;
`

const CtaTitle = styled.h2`
  font-size: clamp(1.5rem, 2.5vw, 1.9rem);
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: ${({ theme }) => theme.space.sm};
`

const CtaText = styled.p`
  color: ${({ theme }) => theme.colors.textOnDarkMuted};
  line-height: 1.55;
`

const CtaActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.md};
  flex-shrink: 0;
`

const LightButton = styled(Button)`
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.navy};
  border-color: ${({ theme }) => theme.colors.white};

  &:hover {
    background: ${({ theme }) => theme.colors.elevated};
    border-color: ${({ theme }) => theme.colors.elevated};
  }
`

const GhostButton = styled(Button)`
  background: transparent;
  color: ${({ theme }) => theme.colors.white};
  border-color: rgba(255, 255, 255, 0.35);

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.6);
  }
`

export function ServicesPage() {
  const { openAuth } = useAuthModal()

  return (
    <Page>
      <Container>
        <Hero>
          <Eyebrow>AI services</Eyebrow>
          <Title>What {APP_NAME} actually does to your video</Title>
          <Lead>
            From speech and motion analysis to captions, naming, and export —
            each service is built for social-ready cuts without a manual
            timeline.
          </Lead>
          <Actions>
            <Button type="button" onClick={() => openAuth('register')}>
              Start editing
            </Button>
            <Button as={Link} to={ROUTES.pricing} $variant="secondary">
              View pricing
            </Button>
          </Actions>
        </Hero>

        <Block>
          <BlockHeader>
            <BlockTitle>Core AI services</BlockTitle>
            <BlockLead>
              Six capabilities that power talking-head, rapid-cut, and
              ASMR/unboxing modes.
            </BlockLead>
          </BlockHeader>
          <Grid>
            {AI_SERVICES.map((service, index) => {
              const image = SERVICE_IMAGES[service.id]
              return (
                <Card key={service.id}>
                  <Photo>
                    <img src={image.src} alt={image.alt} />
                  </Photo>
                  <Body>
                    <Index>0{index + 1}</Index>
                    <CardTitle>{service.title}</CardTitle>
                    <CardText>{service.text}</CardText>
                    <DetailList>
                      {service.details.map((detail) => (
                        <Detail key={detail}>{detail}</Detail>
                      ))}
                    </DetailList>
                  </Body>
                </Card>
              )
            })}
          </Grid>
        </Block>

        <Block>
          <BlockHeader>
            <BlockTitle>How jobs move through the AI</BlockTitle>
            <BlockLead>
              Every upload follows the same pipeline — analyze, edit, render.
            </BlockLead>
          </BlockHeader>
          <PipelineGrid>
            {PIPELINE_STEPS.map((step, index) => (
              <PipelineCard key={step.status}>
                <PipelineStep>0{index + 1}</PipelineStep>
                <PipelineTitle>{step.status}</PipelineTitle>
                <PipelineText>{step.detail}</PipelineText>
              </PipelineCard>
            ))}
          </PipelineGrid>
        </Block>

        <CtaBand>
          <CtaCopy>
            <CtaTitle>Ready to put these services to work?</CtaTitle>
            <CtaText>
              Create an account, pick a plan, and turn your next raw clip into a
              finished social-ready MP4.
            </CtaText>
          </CtaCopy>
          <CtaActions>
            <LightButton type="button" onClick={() => openAuth('register')}>
              Get started free
            </LightButton>
            <GhostButton as={Link} to={ROUTES.features} $variant="secondary">
              See all features
            </GhostButton>
          </CtaActions>
        </CtaBand>
      </Container>
    </Page>
  )
}
