import NextImage, { getImageProps } from 'next/image'
import { SimpleImg } from 'react-simple-img'

export default function Image({
  image,
  alt,
  loading,
  sizes = '100vw',
  placeholder = true,
  style,
  ...props
}) {
  if (typeof image === 'string') {
    return (
      <img src={image} alt={alt} loading={loading} style={style} {...props} />
    )
  }

  if (loading === 'eager') {
    return (
      <NextImage
        src={image}
        alt={alt}
        loading={loading}
        sizes={sizes}
        {...props}
        style={{ display: 'block', width: '100%', height: 'auto', ...style }}
      />
    )
  }

  const {
    props: { src, srcSet, width, height },
  } = getImageProps({ src: image, alt, sizes })
  const preview =
    placeholder === true ? image.blurDataURL || '#EBEBEB' : placeholder

  return (
    <SimpleImg
      {...props}
      alt={alt}
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      applyAspectRatio
      placeholder={preview}
      animationDuration={0.8}
      imgStyle={{
        display: 'block',
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        ...style,
      }}
    />
  )
}
