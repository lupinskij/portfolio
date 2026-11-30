import React, { useEffect } from 'react'
import Header from 'components/Header'
import AMC from 'components/Projects/AMC'
import SevenEleven from 'components/Projects/SevenEleven'
import Peddle from 'components/Projects/Peddle'
import Footer from 'components/Footer'
import Hero from 'components/Hero'
import Layout from 'components/Layout'
import ScrollSection from 'components/ScrollSection'
import SEO from 'components/SEO'
import UnderArmour from 'components/Projects/UnderArmour'
import NavController from 'components/Nav/NavController'

import Lenis from 'lenis'

const IndexPage = () => {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      autoToggle: true,
      anchors: true,
      allowNestedScroll: true,
      naiveDimensions: true,
      stopInertiaOnNavigate: true,
    })

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <Layout>
      <SEO
        title="Jeff Lupinski — Digital Designer"
        canonical="https://jefflupinski.com/"
        shareImage={{
          url: 'https://jefflupinski.com/og_image.png',
          width: '1200',
          height: '630',
          alt: 'Jeff Lupinski. Designer and Art Director. Elevating brands through design shaped by quality and rigor.',
        }}
        keywords={[
          `Jeff Lupinski`,
          `Designer`,
          `Colorado`,
          `UX Designer`,
          `UI Designer`,
          `Digital Product Design`,
          `Digital Experience Design`,
          `Interface Design`,
          `Interaction Design`,
          `Design Direction`,
          `Art Direction`,
          `Creative Direction`,
        ]}
      />
      <Header />
      <Hero title="Independent Designer and Art Director currently living in Denver, Colorado." />
      <NavController>
        <ScrollSection>
          <AMC />
        </ScrollSection>
        <ScrollSection>
          <SevenEleven />
        </ScrollSection>
        <ScrollSection>
          <Peddle />
        </ScrollSection>
        <ScrollSection>
          <UnderArmour />
        </ScrollSection>
      </NavController>
      <Footer />
    </Layout>
  )
}

export default IndexPage
