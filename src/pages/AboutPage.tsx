import styled from 'styled-components'
import { Button, Container } from '@/components/ui'
import { useAuthModal } from '@/features/auth'
import { APP_NAME } from '@/constants'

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

const Grid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.lg};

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

const CardTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  margin-bottom: ${({ theme }) => theme.space.sm};
`

const CardText = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`

export function AboutPage() {
  const { openAuth } = useAuthModal()

  return (
    <Page>
      <Container>
        <Hero>
          <Eyebrow>About {APP_NAME}</Eyebrow>
          <Title>AI editing built for social creators</Title>
          <Lead>
            {APP_NAME} turns raw footage into Reels-ready exports using
            speech-aware, rapid-cut, and ASMR/unboxing modes — without a manual
            timeline.
          </Lead>
          <Button type="button" onClick={() => openAuth('register')}>
            Get started
          </Button>
        </Hero>
        <Grid>
          <Card>
            <CardTitle>Simple workflow</CardTitle>
            <CardText>
              Upload, choose a mode, toggle options, and download when rendering
              completes.
            </CardText>
          </Card>
          <Card>
            <CardTitle>Fair edit credits</CardTitle>
            <CardText>
              Successful renders use one edit. Failed jobs never touch your
              balance.
            </CardText>
          </Card>
          <Card>
            <CardTitle>Social-native output</CardTitle>
            <CardText>
              Export 9:16, 1:1, or 16:9 MP4 up to 1080p for Shorts, Reels, and
              TikTok.
            </CardText>
          </Card>
        </Grid>
      </Container>
    </Page>
  )
}
