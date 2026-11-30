import React from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'
import { useReducedMotion } from 'framer-motion'
import { animated, useSpring } from '@react-spring/web'

const StyledNavLink = styled.a`
  color: inherit;
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  position: relative;
`

const Line = styled(animated.span)`
  background: currentColor;
  bottom: calc(50% - 0.7rem);
  display: block;
  height: 0.085rem;
  position: absolute;
  transform-origin: ${({ $lineWidth }) => ($lineWidth > 0 ? 'right' : 'left')};
  width: 100%;
`

function NavLink({ children, id, lineWidth = 0 }) {
  const reducedMotion = useReducedMotion()
  const props = useSpring({
    immediate: Boolean(reducedMotion),
    transform: `matrix(${lineWidth / 100}, 0, 0, 1, 0, 0)`,
  })

  function handleClick(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const target = document.getElementById(id)
    if (!target || reducedMotion) return

    event.preventDefault()
    window.scrollTo({
      behavior: 'smooth',
      left: 0,
      top: target.offsetTop + window.innerHeight,
    })
  }

  return (
    <StyledNavLink href={`#${id}`} onClick={handleClick}>
      {children}
      <Line aria-hidden="true" $lineWidth={lineWidth} style={props} />
    </StyledNavLink>
  )
}

NavLink.propTypes = {
  children: PropTypes.any.isRequired,
  id: PropTypes.string.isRequired,
  lineWidth: PropTypes.number,
}

export default NavLink
