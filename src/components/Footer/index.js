import Link from 'next/link'
import React from 'react'
import styled from 'styled-components'
import Image from 'components/Image'

const StyledImage = styled(Image)`
  margin: 0;
  max-width: 100%;
`

const Footer = () => (
  <footer id="about" className="footer bg-black">
    <div className="footer-intro mw-100 mw8-m center">
      <h3 className="f5 fw5 tracked p-break white mt6 pa2">
        000 &nbsp; &nbsp; &nbsp; Introduction
      </h3>
      <p className="footer-text white ws-normal normal mb0 mb4-ns pa2 fw5">
        I am a digital designer living in Denver, Colorado. With over a decade
        of creating interactive experiences, I lead, design, and help craft
        strategic&nbsp;solutions.
      </p>
    </div>

    <section className="footer-intro mw9 center ph3-ns f5 lh-extend tracked">
      <div className="cf ph2-ns">
        <div className="fl w-100 w-25-ns pa2">
          <h3 className="f7 fw5 ttu tracked-loose lh-double white-60">
            Information
          </h3>
        </div>
        <div className="fl w-100 w-25-ns pa2">
          <p className="white ma0">
            Jeff Lupinski
            <br />
            Interactive Designer
          </p>
          <p className="white ma0">
            <a
              href="mailto:hello@jefflupinski.com?subject=Saying%20hey%20%F0%9F%91%8B%20"
              className="white ma trans-link"
              data-color="light"
            >
              hello@jefflupinski.com
            </a>
          </p>
        </div>
        <div className="fl w-100 w-25-ns pa2">
          <p className="white ma0">
            39.7392° N, 104.9903° W
            <br />
            Denver, Colorado
          </p>
        </div>
        <div className="fl w-100 w-25-ns pa2">
          <p className="white ma0">
            <a
              href="/jeff-lupinski-resume.pdf"
              className="white ma trans-link"
              target="_blank"
              data-color="light"
              rel="noopener noreferrer"
            >
              Resume
            </a>
          </p>
        </div>
      </div>
    </section>

    <section className="footer-intro mw9 mb6-ns center ph3-ns f5 lh-extend tracked">
      <div className="cf ph2-ns">
        <div className="fl w-100 w-25-ns pa2">
          <h3 className="f7 fw5 ttu tracked-loose lh-double white-60">
            Profile
          </h3>
        </div>
        <div className="fl w-100 w-25-ns pa2">
          <p className="white mb1 ma0-ns">
            With over a decade of experience partnering alongside start-ups and
            global brands, product design has been the core of my career.
            Specializing in combining both aesthetics and functionality, I enjoy
            creating solutions for problems of all&nbsp;sizes.
          </p>
        </div>
        <div className="fl w-100 w-25-ns pa2">
          <p className="white mb1 ma0-ns">
            Focused on Interaction Design, User Interface and Experience Design,
            Visual Design, Art Direction, Product Design, Design Systems, and
            Front-end&nbsp;Development.
          </p>
        </div>
        <div className="fl w-100 w-25-ns pa2">
          <p className="des white mb1 ma0-ns">
            I’ve had the chance to work on a wide range of projects for brands
            in almost every vertical. Contributed and led teams, helping to
            bring projects from concept to&nbsp;fruition.
          </p>
        </div>
      </div>
    </section>

    <section className="grid ph3 ph4-m ph5-l mw9-l center pt5 pb6-l ph2-ns mb6 o-50">
      <div>
        <StyledImage image="/client-logos/logo-5.svg" alt="Marriott Bonvoy" />
      </div>
      <div>
        <StyledImage image="/client-logos/logo-14.svg" alt="Nike" />
      </div>
      <div>
        <StyledImage image="/client-logos/logo-11.svg" alt="Google" />
      </div>
      <div>
        <StyledImage image="/client-logos/logo-7.svg" alt="Taco Bell" />
      </div>
      <div>
        <StyledImage image="/client-logos/logo-3.svg" alt="Specialized" />
      </div>

      <div>
        <StyledImage image="/client-logos/logo-2.svg" alt="Salesforce" />
      </div>
      <div>
        <StyledImage image="/client-logos/logo-8.svg" alt="AT&T" />
      </div>
      <div>
        <StyledImage image="/client-logos/logo-6.svg" alt="Apple" />
      </div>
      <div>
        <StyledImage image="/client-logos/logo-1.svg" alt="Meta" />
      </div>
      <div>
        <StyledImage image="/client-logos/logo-15.svg" alt="CVS" />
      </div>

      <div>
        <StyledImage image="/client-logos/logo-12.svg" alt="Chubb" />
      </div>
      <div>
        <StyledImage image="/client-logos/logo-4.svg" alt="Under Armour" />
      </div>
      <div>
        <StyledImage image="/client-logos/logo-10.svg" alt="PayPal" />
      </div>
      <div>
        <StyledImage image="/client-logos/logo-13.svg" alt="Epic Games" />
      </div>
      <div>
        <StyledImage image="/client-logos/logo-9.svg" alt="YouTube" />
      </div>
    </section>

    <div className="mh4 mh5-l">
      <h2 className="f2 white mb5 dn db-ns normal">
        <span className="white-50">"</span>Hello, world.
        <span className="white-50">^n"</span>
      </h2>
    </div>
    <footer>
      <nav className="bt b--white-30 pv5 mh4 mh5-l flex-ns justify-between items-center white f7 fw5 tracked lh-double">
        <div className="self-start mb3 mb0-ns">
          <div>All Rights Reserved &copy; {new Date().getFullYear()}</div>
        </div>
        <ul>
          <li className="mb3 mb0-ns">
            <a
              href="https://www.linkedin.com/in/jefflupinski"
              className="white trans-link"
              target="_blank"
              data-color="light"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li className="mb3 mb0-ns">
            <a
              href="/jeff-lupinski-resume.pdf"
              className="white trans-link"
              target="_blank"
              data-color="light"
              rel="noopener noreferrer"
            >
              Resume
            </a>
          </li>
        </ul>
        <ul>
          <li className="mb3 mb0-ns">
            <a
              href="https://dribbble.com/jefflupinski"
              className="white trans-link"
              target="_blank"
              data-color="light"
              rel="noopener noreferrer"
            >
              Dribbble
            </a>
          </li>
          <li className="mb3 mb0-ns">
            <a
              href="https://github.com/lupinskij"
              className="white trans-link"
              target="_blank"
              data-color="light"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </li>
        </ul>
        <div className="self-start tr-ns">
          <i className="mr2 inline-flex relative">
            <svg
              width="12"
              height="12"
              viewBox="0 0 7 7"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.98562 2.74371L6.40862 3.32071L5.37342 2.2855L4.87279 1.68305L4.83885 1.70002L4.90673 2.85402L4.90673 8.55613L4.09214 8.55613L4.09214 2.85402L4.16002 1.70002L4.12608 1.68305L3.62545 2.2855L2.59025 3.32071L2.01325 2.74371L4.49944 0.257522L6.98562 2.74371Z"
                fill="#ffffff"
              />
            </svg>
          </i>
          <Link href="/" className="white trans-link" data-color="light">
            Back to top
          </Link>
        </div>
      </nav>
    </footer>
  </footer>
)

export default Footer
