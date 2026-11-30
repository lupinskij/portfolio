import React from 'react'

import Layout from 'components/Layout'
import SEO from 'components/SEO'
import FourOhFour from 'components/FourOhFour'

const NotFoundPage = () => (
  <Layout>
    <SEO title="404: Not Found" />
    <FourOhFour />
  </Layout>
)

export default NotFoundPage
