<<<<<<< HEAD
import React, { useEffect } from 'react' // Added useEffect here
import {
  Header,
  AMC,
  SevenEleven,
  Peddle,
  Footer,
  Hero,
  Layout,
  ScrollSection,
  SEO,
  UnderArmour,
} from 'components'
=======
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
>>>>>>> 60c6a55 (Migrate NextJS)
import NavController from 'components/Nav/NavController'

import Lenis from 'lenis'

const IndexPage = () => {
<<<<<<< HEAD
  // Initialize Lenis within a hook to safe-guard against Gatsby SSR build issues
=======
>>>>>>> 60c6a55 (Migrate NextJS)
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      autoToggle: true,
      anchors: true,
      allowNestedScroll: true,
      naiveDimensions: true,
      stopInertiaOnNavigate: true,
    })

<<<<<<< HEAD
    // Clean up the instance on component unmount
    return () => {
      lenis.destroy()
    }
  }, []) // Empty dependency array ensures this runs once when the page mounts
=======
    return () => {
      lenis.destroy()
    }
  }, [])
>>>>>>> 60c6a55 (Migrate NextJS)

  return (
    <Layout>
      <SEO
<<<<<<< HEAD
        title="Jeff Lupinski &mdash; Digital Designer"
=======
        title="Jeff Lupinski — Digital Designer"
>>>>>>> 60c6a55 (Migrate NextJS)
        keywords={[
          `Jeff Lupinski`,
          `Designer`,
          `Colorado`,
          `UX`,
          `UI`,
          `Digital Products`,
          `Digital Experiences`,
          `Interfaces`,
          `Interaction`,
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
