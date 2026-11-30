import React from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'
import NavLink from './NavLink'

const NavContainer = styled.div`
  bottom: 0;
  left: 0;
  position: absolute;
  top: 0;

  @media (max-width: 60em) {
    display: none;
  }
`

const LinkItem = styled.li`
  color: rgba(0, 0, 0, 0.65);
  font-weight: 500;
  letter-spacing: 0.02em;
  margin-left: 4em;
  position: relative;
  transition: color 150ms cubic-bezier(0.39, 0.58, 0.57, 1);
  user-select: none;
  white-space: nowrap;

  &:last-child {
    margin-left: 0;
  }

  &:hover,
  &:focus-within {
    color: inherit;
  }
`

const StyledNav = styled.nav`
  align-items: center;
  display: flex;
  height: 100vh;
  justify-content: center;
  left: 0;
  opacity: ${({ $isReady }) => ($isReady ? 1 : 0)};
  pointer-events: ${({ $isReady }) => ($isReady ? 'initial' : 'none')};
  position: sticky;
  top: 0;
  transform: translateY(${({ $isReady }) => ($isReady ? 0 : -30)}px);
  transition:
    opacity 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94),
    transform 750ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
  width: 60px;
  z-index: 100;

  &:focus-within {
    opacity: 1;
    pointer-events: auto;
    transform: none;
    transition: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

const LinkRow = styled.ul`
  display: inline-flex;
  flex-direction: row-reverse;
  list-style: none;
  transform: rotate(-90deg);
`

function Nav({ isReady, links, visibilityArray }) {
  return (
    <NavContainer>
      <StyledNav aria-label="Projects" $isReady={isReady}>
        <LinkRow>
          {links.map((link, i) => (
            <LinkItem key={link.id} className="f7 ttu tracked">
              <NavLink id={link.id} lineWidth={visibilityArray[i]}>
                {link.name}
              </NavLink>
            </LinkItem>
          ))}
        </LinkRow>
      </StyledNav>
    </NavContainer>
  )
}

Nav.propTypes = {
  links: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      name: PropTypes.string,
    })
  ),
  visibilityArray: PropTypes.arrayOf(PropTypes.number),
}

export default Nav
