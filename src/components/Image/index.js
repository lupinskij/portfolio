import NextImage from 'next/image'

export default function Image({ image, alt, ...props }) {
  if (typeof image === 'string') {
    return <img src={image} alt={alt} {...props} />
  }

  return (
    <NextImage
      src={image}
      alt={alt}
      sizes="100vw"
      {...props}
      style={{
        display: 'block',
        width: '100%',
        height: 'auto',
        ...props.style,
      }}
    />
  )
}
