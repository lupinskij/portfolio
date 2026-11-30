import React, { useEffect, useRef } from 'react'

export default function LottieNoSSR({ loadData, aspectRatio }) {
  const container = useRef(null)
  const animation = useRef(null)

  useEffect(() => {
    let active = true
    const element = container.current

    async function loadAnimation() {
      try {
        const [{ default: lottie }, { default: animationData }] =
          await Promise.all([import('lottie-web'), loadData()])

        if (!active) return

        animation.current = lottie.loadAnimation({
          animationData,
          container: element,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          rendererSettings: { preserveAspectRatio: 'xMidYMid slice' },
        })
      } catch (error) {
        if (active)
          console.error('Unable to load the 7-Eleven animation', error)
      }
    }

    let observer
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting || !active) return
          observer.disconnect()
          void loadAnimation()
        },
        { rootMargin: '1000px 0px' }
      )
      observer.observe(element)
    } else {
      void loadAnimation()
    }

    return () => {
      active = false
      observer?.disconnect()
      animation.current?.destroy()
      animation.current = null
    }
  }, [loadData])

  function togglePlayback() {
    if (animation.current?.isPaused) {
      animation.current.play()
    } else {
      animation.current?.pause()
    }
  }

  return (
    <div
      ref={container}
      role="button"
      aria-label="Toggle animation playback"
      tabIndex={0}
      onClick={togglePlayback}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          togglePlayback()
        }
      }}
      style={{
        width: '100%',
        height: '100%',
        aspectRatio,
        overflow: 'hidden',
        margin: '0 auto',
      }}
    />
  )
}
