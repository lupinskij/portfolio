import Link from 'next/link'
import React from 'react'
import styled from 'styled-components'
import Image from 'components/Image'

import giphy from './images/giphy.gif'
import screen from './images/screen.png'

const StyledWrap = styled.div`
  border-radius: 10px;
  font-size: 0;
  overflow: hidden;
  position: relative;
`

const StyledTitle = styled.h1`
  color: white;
  left: 50%;
  position: absolute;
  text-align: center;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 999;
`

const StyledImage = styled(Image)`
  height: 100%;
  width: 100%;
`

const StyledScreen = styled.div`
  background-image: url(${screen.src});
  background-repeat: repeat;
  background-position: left top;
  display: block;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  width: 100%;
  z-index: 1;
`

const FourOhFour = () => (
  <div className="h-100 min-vh-100 pt6 mt3 pb5 relative">
    <div className="wrap-single">
      <div className="relative overflow-hidden">
        <StyledTitle className="fw6 tracked-tighten">
          Page not found &nbsp; :(
        </StyledTitle>
        <StyledWrap>
          <StyledScreen />
          <StyledImage image={giphy.src} alt="404: Not Found" />
        </StyledWrap>
      </div>
      <div className="tc pt5">
        <Link href="/" className="f6 fw5 link dim ba ph3 pv2 dib nowrap black">
          Back to Home
        </Link>
      </div>
    </div>
    <div className="f6 fw5 tc tracked lh-double">
      Jeff Lupinski &copy; {new Date().getFullYear()}. All Rights Reserved.
    </div>
  </div>
)

export default FourOhFour
