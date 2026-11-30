import React from 'react'

import Layout from 'components/Layout'
import SEO from 'components/SEO'
import Header from 'components/Header'
import FourOhFour from 'components/FourOhFour'

const NotFoundPage = () => (
  <Layout>
    <SEO title="404: Not Found" />
    <Header />
    <FourOhFour />
  </Layout>
)

export default NotFoundPage
