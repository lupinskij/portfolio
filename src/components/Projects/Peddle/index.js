import React from 'react'
import Image from 'components/Image'
import peddleHeroToy from 'images/peddle-hero-toy.png'
import peddleMobile from 'images/peddle-mobile.png'
import peddlePickup from 'images/peddle-pickup.png'
import peddleLibrary from 'images/peddle-library.png'
import peddleSystem from 'images/peddle-system.png'

const Peddle = () => (
  <div className="project pl5-l">
    <Image
      image={peddleHeroToy}
      className="banner-wrap"
      alt="Peddle hero screens"
    />
    <div className="wrap-pres">
      <h6 className="f5 fw5 tracked p-break">
        003 &nbsp; &nbsp; &nbsp; Peddle
      </h6>
      <p>
        Peddle, the largest automotive recycler in the United States, processes
        70,000 to 90,000 vehicles per month, embracing the value in even the
        most broken-down cars. With their innovative approach, Peddle enables
        customers to sell their used vehicles and receive payment immediately.
      </p>
      <p>
        Our team led a product redesign for Peddle, and developed a scalable
        design system. This system was implemented across Peddle’s various
        business areas, ensuring a consistent and seamless user experience.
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
            <li>Ivan Alonso</li>
            <li>Celine Thibault</li>
            <li>Dave Knöph</li>
          </ul>
        </div>
      </div>
    </div>
    <div className="block wrap-single">
      <div className="pr-video-wrap overflow-hidden relative">
        <video
          src="/peddle-desktop.mp4"
          className="pr-video"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
      <div className="pr-asset pr-video-wrap overflow-hidden relative">
        <video
          src="/peddle-screens.mp4"
          className="pr-video"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
      <Image
        image={peddleMobile}
        className="img-wrap project-image-spaced"
        alt="Peddle mobile screens"
      />
      <Image
        image={peddlePickup}
        className="img-wrap project-image-spaced"
        alt="Peddle mobile pickup screen"
      />
      <Image
        image={peddleLibrary}
        className="img-wrap project-image-spaced"
        alt="Peddle design library"
      />
      <Image
        image={peddleSystem}
        className="img-wrap project-image-spaced"
        alt="Peddle design system"
      />
    </div>
  </div>
)

export default Peddle
