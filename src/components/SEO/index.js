import Head from 'next/head'

const siteTitle = 'Jeff Lupinski — Digital Designer'
const siteDescription =
  'Jeff Lupinski is an independent designer that focuses on digital experiences and products from Denver, Colorado.'

export default function SEO({
  description = siteDescription,
  keywords = [],
  title = siteTitle,
}) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:creator" content="@lupinskij" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}
    </Head>
  )
}
