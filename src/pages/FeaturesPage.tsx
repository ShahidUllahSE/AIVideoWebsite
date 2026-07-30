import styled from 'styled-components'
import { Button, Container } from '@/components/ui'
import { useAuthModal } from '@/features/auth'
import { AI_SERVICES, EDITING_MODES, EDIT_OPTIONS } from '@/constants'

const Page = styled.div`
  padding: 7rem 0 ${({ theme }) => theme.space['4xl']};
`

const Hero = styled.div`
  max-width: 40rem;
  margin-bottom: ${({ theme }) => theme.space['3xl']};
`

const Eyebrow = styled.p`
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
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
`

const Block = styled.section`
  margin-bottom: ${({ theme }) => theme.space['3xl']};
`

const BlockTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  margin-bottom: ${({ theme }) => theme.space.lg};
`

const Grid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.md};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(3, 1fr);
  }
`

const Card = styled.article`
  padding: ${({ theme }) => theme.space.xl};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.surface};
`

const CardTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  margin-bottom: ${({ theme }) => theme.space.sm};
`

const CardText = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`

const OptionGrid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.md};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(2, 1fr);
  }
`

export function FeaturesPage() {
  const { openAuth } = useAuthModal()

  return (
    <Page>
      <Container>
        <Hero>
          <Eyebrow>Product features</Eyebrow>
          <Title>Everything you need to ship social-ready cuts</Title>
          <Lead>
            Modes, toggles, status tracking, and downloads — built for the MVP
            workflow from upload to export.
          </Lead>
          <Button type="button" onClick={() => openAuth('register')}>
            Create your account
          </Button>
        </Hero>

        <Block>
          <BlockTitle>AI services</BlockTitle>
          <Grid>
            {AI_SERVICES.map((service) => (
              <Card key={service.title}>
                <CardTitle>{service.title}</CardTitle>
                <CardText>{service.text}</CardText>
              </Card>
            ))}
          </Grid>
        </Block>

        <Block>
          <BlockTitle>Editing modes</BlockTitle>
          <Grid>
            {EDITING_MODES.map((mode) => (
              <Card key={mode.id}>
                <CardTitle>{mode.name}</CardTitle>
                <CardText>{mode.summary}</CardText>
              </Card>
            ))}
          </Grid>
        </Block>

        <Block>
          <BlockTitle>Editing options</BlockTitle>
          <OptionGrid>
            {EDIT_OPTIONS.map((option) => (
              <Card key={option.title}>
                <CardTitle>{option.title}</CardTitle>
                <CardText>{option.text}</CardText>
              </Card>
            ))}
          </OptionGrid>
        </Block>
      </Container>
    </Page>
  )
}
