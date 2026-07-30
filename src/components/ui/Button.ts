import styled from 'styled-components'

export const Button = styled.button<{
  $variant?: 'primary' | 'secondary' | 'ghost' | 'light'
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space.sm};
  padding: 0.85rem 1.5rem;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid transparent;
  font-family: ${({ theme }) => theme.fonts.body};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  cursor: pointer;
  transition:
    background-color ${({ theme }) => theme.transitions.fast},
    border-color ${({ theme }) => theme.transitions.fast},
    color ${({ theme }) => theme.transitions.fast},
    box-shadow ${({ theme }) => theme.transitions.fast},
    transform ${({ theme }) => theme.transitions.fast};

  &:hover {
    transform: translateY(-1px);
  }

  ${({ theme, $variant = 'primary' }) => {
    switch ($variant) {
      case 'secondary':
        return `
          background: ${theme.colors.surface};
          color: ${theme.colors.ink};
          border-color: ${theme.colors.border};

          &:hover {
            border-color: ${theme.colors.primary};
            color: ${theme.colors.primary};
          }
        `
      case 'light':
        return `
          background: ${theme.colors.primarySoft};
          color: ${theme.colors.primary};
          border-color: transparent;

          &:hover {
            background: ${theme.colors.elevated};
            color: ${theme.colors.primaryHover};
          }
        `
      case 'ghost':
        return `
          background: transparent;
          color: ${theme.colors.textMuted};

          &:hover {
            color: ${theme.colors.text};
          }
        `
      default:
        return `
          background: ${theme.colors.primary};
          color: ${theme.colors.white};
          box-shadow: 0 8px 20px rgba(124, 58, 237, 0.28);

          &:hover {
            background: ${theme.colors.primaryHover};
          }
        `
    }
  }}
`
