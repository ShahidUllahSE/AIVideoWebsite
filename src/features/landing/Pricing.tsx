import styled from 'styled-components'
import { Button, Container } from '@/components/ui'
import { useAuthModal } from '@/features/auth'
import { PLANS } from '@/constants'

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
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  margin-bottom: ${({ theme }) => theme.space.sm};
`

const Title = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes['4xl']};
  margin-bottom: ${({ theme }) => theme.space.md};
`

const Lead = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
`

const Grid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.lg};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(4, 1fr);
  }
`

const Plan = styled.article<{ $featured?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.md};
  padding: ${({ theme }) => theme.space.xl};
  border-radius: ${({ theme }) => theme.radii.xl};
  border: 1px solid
    ${({ theme, $featured }) =>
      $featured ? theme.colors.primary : theme.colors.border};
  background: ${({ theme, $featured }) =>
    $featured ? theme.colors.primarySoft : theme.colors.background};
  box-shadow: ${({ theme, $featured }) =>
    $featured ? theme.shadows.md : 'none'};
`

const PlanName = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.xl};
`

const Price = styled.p`
  font-size: ${({ theme }) => theme.fontSizes['3xl']};
  font-weight: ${({ theme }) => theme.fontWeights.extrabold};
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.colors.ink};

  span {
    font-size: ${({ theme }) => theme.fontSizes.sm};
    font-weight: ${({ theme }) => theme.fontWeights.medium};
    color: ${({ theme }) => theme.colors.textMuted};
  }
`

const Edits = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.primary};
`

const Description = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: ${({ theme }) => theme.space.sm};
  flex: 1;
`

const Note = styled.p`
  margin-top: ${({ theme }) => theme.space.xl};
  text-align: center;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
`

export function Pricing() {
  const { openAuth } = useAuthModal()

  return (
    <Section id="pricing">
      <Container>
        <Header>
          <Eyebrow>Pricing</Eyebrow>
          <Title>Pricing plans for every creator</Title>
          <Lead>
            Simple monthly plans. One edit is used only after a successful
            render.
          </Lead>
        </Header>
        <Grid>
          {PLANS.map((plan) => {
            const featured = 'featured' in plan && Boolean(plan.featured)
            return (
              <Plan key={plan.id} $featured={featured}>
                <PlanName>{plan.name}</PlanName>
                <Price>
                  ${plan.price}
                  <span>/mo</span>
                </Price>
                <Edits>{plan.edits}</Edits>
                <Description>{plan.description}</Description>
                <Button
                  type="button"
                  onClick={() => openAuth('register')}
                  $variant={featured ? 'primary' : 'secondary'}
                >
                  Get started
                </Button>
              </Plan>
            )
          })}
        </Grid>
        <Note>Upgrade, downgrade, or cancel anytime. Billing via Stripe.</Note>
      </Container>
    </Section>
  )
}
