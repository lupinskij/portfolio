import React from 'react'
import Image from 'components/Image'
import sevenelevenCheckout from 'images/seveneleven-checkout.png'
import sevenelevenScreens from 'images/seveneleven-screens.png'
import sevenelevenRobot from 'images/seveneleven-robot.png'
import sevenelevenSystem from 'images/seveneleven-system.png'
import sevenelevenCol2Alt from 'images/seveneleven-col2-alt.png'

import LottieNoSSR from './LottieNoSSR'
const loadHero = () => import('./lotties/heroyellow.json')
const loadRobot = () => import('./lotties/robot.json')
const loadLauncher = () => import('./lotties/launcher.json')

const SevenEleven = () => (
  <div className="project pl5-l">
    <div className="banner-wrap">
      <LottieNoSSR loadData={loadHero} aspectRatio="1600 / 1200" />
    </div>
    <div className="wrap-pres">
      <h6 className="f5 fw5 tracked p-break">
        002 &nbsp; &nbsp; &nbsp; <span className="nowrap">7-Eleven</span>
      </h6>
      <p>
        As the world’s first convenience store,{' '}
        <span className="nowrap">7-Eleven</span> has long been the leader in
        customer convenience. In recent years, they created an ecosystem of
        products designed to deliver fast, personalized convenience. They
        partnered with Raw Materials to design a unified platform that
        streamlined their diverse services into a one-stop solution for
        customers.
      </p>
      <p>
        The result was a new, cohesive experience with a fresh orderly look and
        feel, offering users a highly contextualized, seamless
        experience—anytime, anywhere.
      </p>
      <div className="flex">
        <div className="mr4 mr6-l">
          <p className="f7 fw5 p-break ttu tracked-loose o-50">Role</p>
          <ul className="f6 fw5 lh-double tracked">
            <li>Product Design</li>
            <li>Visual Design</li>
            <li>UI / UX Design</li>
            <li>Prototyping & Concepts</li>
            <li>Experience Design</li>
            <li>Interaction Design</li>
            <li>Design System</li>
          </ul>
        </div>
        <div>
          <p className="f7 fw5 p-break ttu tracked-loose o-50">Collaborators</p>
          <ul className="f6 fw5 lh-double tracked">
            <li>Steven Hanley</li>
            <li>Lee Simpson</li>
            <li>Ivan Alonso</li>
            <li>Anton Kolisynk</li>
            <li>Danny White</li>
          </ul>
        </div>
      </div>
    </div>
    <div className="block wrap-single">
      <Image
        image={sevenelevenScreens}
        className="img-wrap"
        alt="7-Eleven mobile application screens"
      />
      <div className="flex pr-asset">
        <div className="img-wrap flex-auto mr3-ns mr4-l w-100 w-50-ns">
          <LottieNoSSR loadData={loadLauncher} aspectRatio="784 / 1044" />
        </div>
        <div className="img-wrap flex-auto ml3-ns ml4-l w-100 w-50-ns">
          <Image
            image={sevenelevenCol2Alt}
            alt="7-Eleven mobile rewards screen"
          />
        </div>
      </div>
      <div className="pr-asset pr-video-wrap overflow-hidden relative">
        <video
          src="/seven.mp4"
          className="pr-video"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
      <div className="relative">
        <Image
          image={sevenelevenRobot}
          className="img-wrap project-image-spaced"
          alt="7-Eleven mobile application screens"
        />
        <div className="seveneleven-robot">
          <LottieNoSSR loadData={loadRobot} aspectRatio="590 / 564" />
        </div>
      </div>
      <Image
        image={sevenelevenCheckout}
        className="img-wrap project-image-spaced"
        alt="7-Eleven mobile design system"
      />
      <Image
        image={sevenelevenSystem}
        className="img-wrap project-image-spaced"
        alt="7-Eleven mobile design system"
      />
    </div>
  </div>
)

export default SevenEleven
