import { Link, NavLink, Outlet } from 'react-router-dom'
import styled from 'styled-components'
import { Button } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import { PLANS, ROUTES } from '@/constants'

const Shell = styled.div`
  min-height: 100vh;
  display: grid;
  background:
    radial-gradient(ellipse 50% 40% at 100% 0%, rgba(124, 58, 237, 0.07), transparent 55%),
    ${({ theme }) => theme.colors.background};

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 15.5rem 1fr;
  }
`

const Sidebar = styled.aside`
  display: none;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.md};
  padding: ${({ theme }) => theme.space.xl};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    display: flex;
    position: sticky;
    top: 0;
    height: 100vh;
  }
`

const Brand = styled(Link)`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: ${({ theme }) => theme.fontWeights.extrabold};
  letter-spacing: -0.045em;
  margin-bottom: ${({ theme }) => theme.space.sm};

  span {
    color: ${({ theme }) => theme.colors.primary};
  }
`

const Nav = styled.nav`
  display: grid;
  gap: 0.25rem;
`

const SideLink = styled(NavLink)`
  padding: 0.7rem 0.9rem;
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.textMuted};
  transition:
    background ${({ theme }) => theme.transitions.fast},
    color ${({ theme }) => theme.transitions.fast};

  &.active {
    background: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.primary};
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
  }

  &:hover:not(.active) {
    color: ${({ theme }) => theme.colors.ink};
    background: ${({ theme }) => theme.colors.elevated};
  }
`

const PlanBox = styled.div`
  margin-top: auto;
  padding: ${({ theme }) => theme.space.lg};
  border-radius: ${({ theme }) => theme.radii.lg};
  background:
    linear-gradient(160deg, ${({ theme }) => theme.colors.navy}, #2e1065);
  color: ${({ theme }) => theme.colors.white};
`

const PlanLabel = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textOnDarkMuted};
  margin-bottom: ${({ theme }) => theme.space.xs};
`

const PlanValue = styled.p`
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  font-size: ${({ theme }) => theme.fontSizes.md};
  margin-bottom: ${({ theme }) => theme.space.xs};
`

const PlanEdits = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.primaryMuted};
`

const Main = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
`

const TopBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.md};
  padding: ${({ theme }) => `${theme.space.md} ${theme.space.lg}`};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: color-mix(in srgb, ${({ theme }) => theme.colors.surface} 92%, transparent);
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 10;

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    padding: ${({ theme }) => `${theme.space.md} ${theme.space['2xl']}`};
  }
`

const MobileBrand = styled(Link)`
  font-weight: ${({ theme }) => theme.fontWeights.extrabold};
  letter-spacing: -0.03em;

  span {
    color: ${({ theme }) => theme.colors.primary};
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    visibility: hidden;
  }
`

const UserMeta = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.sm};
`

const Avatar = styled.span`
  display: none;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.primarySoft};
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.bold};

  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    display: grid;
  }
`

const UserName = styled.span`
  display: none;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    display: inline;
  }
`

const Content = styled.main`
  flex: 1;
  padding: ${({ theme }) => theme.space.lg};
  max-width: 72rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    padding: ${({ theme }) => theme.space['2xl']};
  }
`

const MobileNav = styled.nav`
  display: flex;
  gap: ${({ theme }) => theme.space.sm};
  overflow-x: auto;
  padding: ${({ theme }) => `${theme.space.sm} ${theme.space.lg}`};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    display: none;
  }
`

const MobileLink = styled(NavLink)`
  flex-shrink: 0;
  padding: 0.45rem 0.8rem;
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};

  &.active {
    background: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.primary};
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
  }
`

const links = [
  { to: ROUTES.dashboard, label: 'Dashboard' },
  { to: ROUTES.newProject, label: 'New project' },
  { to: ROUTES.subscription, label: 'Subscription' },
  { to: ROUTES.account, label: 'Account' },
]

export function AppShell() {
  const { user, logout } = useAuth()
  const planName =
    PLANS.find((p) => p.id === user?.planId)?.name ?? user?.planId ?? '—'
  const editsLabel =
    user?.planId === 'unlimited'
      ? 'Unlimited edits'
      : `${user?.remainingEdits ?? 0} edits left`
  const initial = (user?.name?.trim()?.[0] ?? 'U').toUpperCase()

  return (
    <Shell>
      <Sidebar>
        <Brand to={ROUTES.home}>
          Clip<span>AI</span>
        </Brand>
        <Nav>
          {links.map((link) => (
            <SideLink
              key={link.to}
              to={link.to}
              end={link.to === ROUTES.dashboard}
            >
              {link.label}
            </SideLink>
          ))}
        </Nav>
        <PlanBox>
          <PlanLabel>Current plan</PlanLabel>
          <PlanValue>{planName}</PlanValue>
          <PlanEdits>{editsLabel}</PlanEdits>
        </PlanBox>
        <Button
          type="button"
          $variant="secondary"
          onClick={() => void logout()}
        >
          Sign out
        </Button>
      </Sidebar>
      <Main>
        <TopBar>
          <MobileBrand to={ROUTES.home}>
            Clip<span>AI</span>
          </MobileBrand>
          <UserMeta>
            <Avatar aria-hidden>{initial}</Avatar>
            <UserName>{user?.name}</UserName>
            <Button as={Link} to={ROUTES.newProject}>
              Upload video
            </Button>
            <Button type="button" $variant="ghost" onClick={() => void logout()}>
              Sign out
            </Button>
          </UserMeta>
        </TopBar>
        <MobileNav>
          {links.map((link) => (
            <MobileLink key={link.to} to={link.to}>
              {link.label}
            </MobileLink>
          ))}
        </MobileNav>
        <Content>
          <Outlet />
        </Content>
      </Main>
    </Shell>
  )
}
