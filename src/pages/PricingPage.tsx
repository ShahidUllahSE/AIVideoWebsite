import styled from 'styled-components'
import { Pricing } from '@/features/landing'

const Page = styled.div`
  padding-top: 4.5rem;
  background: ${({ theme }) => theme.colors.background};
`

export function PricingPage() {
  return (
    <Page>
      <Pricing />
    </Page>
  )
}
