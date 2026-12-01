import React from 'react'
import Image from 'components/Image'
import amcTelevision from 'images/amc-television.png'
import amcScreens from 'images/amc-screens.png'
import amcTv from 'images/amc-tv.png'
import amcMobile from 'images/amc-mobile.png'
import amcMock from 'images/amc-mock.png'

const AMC = () => (
  <div className="project pl5-l">
    <Image
      image={amcTelevision}
      loading="eager"
      className="banner-wrap"
      alt="AMC web screens"
    />
    <div className="wrap-pres">
      <h6 className="f5 fw5 tracked p-break">
        001 &nbsp; &nbsp; &nbsp; AMC Premiere
      </h6>
      <p>
        While working with the team at Handsome, a holistic experience design
        agency, I helped lead the design for AMC Television Network’s Premiere
        streaming platform. Our collaboration with AMC resulted in a seamless
        experience across various OTT streaming devices, marking the network’s
        first direct-to-consumer content platform.
      </p>
      <p>
        We produced, evolved, and implemented system wide designs for AppleTV,
        FireTV, Roku, and XBOX. We also designed for iOS on both mobile and
        tablet.
      </p>
      <div className="flex">
        <div className="mr4 mr6-l">
          <p className="f7 fw5 p-break ttu tracked-loose o-50">Role</p>
          <ul className="f6 fw5 lh-double tracked">
            <li>Visual Design</li>
            <li>Product Design</li>
            <li>Prototyping</li>
            <li>Interaction Design</li>
            <li>Experience Design</li>
          </ul>
        </div>
        <div>
          <p className="f7 fw5 p-break ttu tracked-loose o-50">Collaborators</p>
          <ul className="f6 fw5 lh-double tracked">
            <li>Sam Thibault</li>
            <li>Adam Deutsch</li>
          </ul>
        </div>
      </div>
    </div>
    <div className="block wrap-single">
      <Image image={amcScreens} className="img-wrap" alt="AMC OTT screens" />
      <Image
        image={amcTv}
        className="img-wrap project-image-spaced"
        alt="AMC OTT screens"
      />
      <Image
        image={amcMobile}
        className="img-wrap project-image-spaced"
        alt="AMC mobile screens"
      />
      <Image
        image={amcMock}
        className="img-wrap project-image-spaced"
        alt="AMC OTT screens"
      />
    </div>
  </div>
)

export default AMC
