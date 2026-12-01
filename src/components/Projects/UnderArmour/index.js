import React from 'react'
import Image from 'components/Image'
import underarmourScreens from 'images/underarmour-screens.png'
import underarmourImage from 'images/underarmour-image.png'
import underarmourUsers from 'images/underarmour-users.png'
import underarmourWebShot from 'images/underarmour-web-shot.png'
import underarmourWires from 'images/underarmour-wires.png'

const UnderArmour = () => (
  <div className="project pl5-l">
    <Image
      image={underarmourScreens}
      className="banner-wrap"
      alt="Under Armour web screens"
    />
    <div className="wrap-pres">
      <h6 className="f5 fw5 tracked p-break">
        004 &nbsp; &nbsp; &nbsp; Under Armour
      </h6>
      <p>
        Under Armour partnered with us to redesign their B2B platform to meet
        rising demand for their products domestically and internationally. The
        active lifestyle brand aimed to enhance product discovery, browsing, and
        purchasing experiences for customers, local retailers, and wholesale
        partners across global markets.
      </p>
      <p>
        Leading the design, we executed a comprehensive redesign of the platform
        and implemented key elements of the performance brand, ensuring a
        cohesive digital experience across all markets.
      </p>
      <div className="flex">
        <div className="mr4 mr6-l">
          <p className="f7 fw5 p-break ttu tracked-loose o-50">Role</p>
          <ul className="f6 fw5 lh-double tracked">
            <li>Visual Design</li>
            <li>UI / UX Design</li>
            <li>Research</li>
            <li>User Testing</li>
            <li>Information Architecture</li>
            <li>Prototyping &amp; Concepts</li>
            <li>UI Development</li>
          </ul>
        </div>
        <div>
          <p className="f7 fw5 p-break ttu tracked-loose o-50">Collaborators</p>
          <ul className="f6 fw5 lh-double tracked">
            <li>Amy Rubino</li>
            <li>Matt Rossi</li>
          </ul>
        </div>
      </div>
    </div>
    <div className="block wrap-single">
      <Image
        image={underarmourImage}
        className="img-wrap"
        alt="Under Armour web screens"
      />
      <Image
        image={underarmourUsers}
        className="img-wrap project-image-spaced"
        alt="Under Armour web screens"
      />
      <Image
        image={underarmourWires}
        className="img-wrap project-image-spaced"
        alt="Under Armour web screens"
      />
      <Image
        image={underarmourWebShot}
        className="img-wrap project-image-spaced"
        alt="Under Armour web screens"
      />
    </div>
  </div>
)

export default UnderArmour
