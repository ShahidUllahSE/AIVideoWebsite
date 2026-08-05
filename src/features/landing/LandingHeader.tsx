import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import styled from 'styled-components'
import { Button, Container } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import { useAuthModal } from '@/features/auth'
import { APP_NAME, NAV_LINKS, ROUTES } from '@/constants'

const HeaderRoot = styled.header<{ $solid: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  padding: ${({ theme }) => theme.space.md} 0;
  transition:
    background-color ${({ theme }) => theme.transitions.normal},
    border-color ${({ theme }) => theme.transitions.normal},
    color ${({ theme }) => theme.transitions.normal},
    box-shadow ${({ theme }) => theme.transitions.normal};

  ${({ $solid, theme }) =>
    $solid
      ? `
    background: color-mix(in srgb, ${theme.colors.white} 94%, transparent);
    backdrop-filter: blur(14px);
    border-bottom: 1px solid ${theme.colors.border};
    box-shadow: 0 8px 24px rgba(30, 27, 75, 0.06);
    color: ${theme.colors.ink};
  `
      : `
    background: transparent;
    border-bottom: 1px solid transparent;
    color: ${theme.colors.white};
  `}
`

const Inner = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.md};
`

const Brand = styled(Link)`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: ${({ theme }) => theme.fontWeights.extrabold};
  letter-spacing: -0.04em;
  color: inherit;
`

const Nav = styled.nav`
  display: none;
  align-items: center;
  gap: ${({ theme }) => theme.space.lg};

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    display: flex;
  }
`

const NavLink = styled(Link)<{ $solid: boolean }>`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ $solid, theme }) =>
    $solid ? theme.colors.textMuted : 'rgba(255, 255, 255, 0.82)'};

  &:hover {
    color: ${({ $solid, theme }) =>
      $solid ? theme.colors.primary : theme.colors.white};
  }
`

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.sm};
`

const LoginButton = styled.button`
  display: none;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: inherit;
  padding: 0.55rem 0.75rem;
  border: none;
  background: none;
  cursor: pointer;
  font-family: inherit;
  text-decoration: none;
  align-items: center;

  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    display: inline-flex;
  }

  &:hover {
    opacity: 0.85;
  }
`

const LoginLink = styled(Link)`
  display: none;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: inherit;
  padding: 0.55rem 0.75rem;
  align-items: center;

  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    display: inline-flex;
  }

  &:hover {
    opacity: 0.85;
  }
`

export function LandingHeader() {
  const { pathname } = useLocation()
  const { openAuth } = useAuthModal()
  const { user, logout } = useAuth()
  const isHome = pathname === ROUTES.home
  const [scrolled, setScrolled] = useState(false)
  const solid = !isHome || scrolled

  useEffect(() => {
    if (!isHome) {
      setScrolled(true)
      return
    }
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  return (
    <HeaderRoot $solid={solid}>
      <Inner>
        <Brand to={ROUTES.home}>{APP_NAME}</Brand>
        <Nav>
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} $solid={solid}>
              {link.label}
            </NavLink>
          ))}
        </Nav>
        <Actions>
          {user ? (
            <>
              <LoginLink to={ROUTES.dashboard}>Dashboard</LoginLink>
              <Button as={Link} to={ROUTES.newProject}>
                Upload
              </Button>
              <Button type="button" $variant="ghost" onClick={() => void logout()}>
                Sign out
              </Button>
            </>
          ) : (
            <>
              <LoginButton type="button" onClick={() => openAuth('login')}>
                Sign in
              </LoginButton>
              <Button type="button" onClick={() => openAuth('register')}>
                Get started
              </Button>
            </>
          )}
        </Actions>
      </Inner>
    </HeaderRoot>
  )
}
