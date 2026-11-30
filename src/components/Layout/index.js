import React from 'react'
import PropTypes from 'prop-types'
import Loader from '../Loader'

const Layout = ({ children }) => (
  <div>
    <Loader title="Jeff Lupinski ®" />
    <div className="grain" />
    <div style={{ margin: '0 auto', paddingTop: 0 }}>{children}</div>
  </div>
)

Layout.propTypes = {
  children: PropTypes.node.isRequired,
}

export default Layout
