import Head from 'next/head'

const siteTitle = 'Jeff Lupinski — Digital Designer'
const siteDescription =
  'Jeff Lupinski is an independent designer that focuses on digital experiences and products from Denver, Colorado.'

export default function SEO({
  canonical,
  description = siteDescription,
  keywords = [],
  shareImage,
  title = siteTitle,
}) {
  return (
    <Head>
      <title>{title}</title>
      {canonical && <link rel="canonical" href={canonical} />}
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      {canonical && <meta property="og:url" content={canonical} />}
      {shareImage && (
        <>
          <meta property="og:image" content={shareImage.url} />
          <meta property="og:image:width" content={shareImage.width} />
          <meta property="og:image:height" content={shareImage.height} />
          <meta property="og:image:alt" content={shareImage.alt} />
          <meta name="twitter:image" content={shareImage.url} />
          <meta name="twitter:image:alt" content={shareImage.alt} />
        </>
      )}
      <meta
        name="twitter:card"
        content={shareImage ? 'summary_large_image' : 'summary'}
      />
      <meta name="twitter:creator" content="@lupinskij" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}
    </Head>
  )
}
