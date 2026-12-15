import Image from 'next/image'
import { useEffect, useState } from 'react'

interface Props {
  cover: string
  title: string
  screenshots: string[]
  playing: boolean
}

export function ProjectPreview({ cover, title, screenshots, playing }: Props) {
  const [ready, setReady] = useState(false)
  const [index, setIndex] = useState(0)
  const frames = [
    cover,
    ...screenshots.filter((src) => src && src !== cover).slice(0, 4),
  ]
  const count = frames.length

  useEffect(() => {
    if (!playing || count < 2) {
      setReady(false)
      setIndex(0)
      return
    }

    const delay = window.setTimeout(() => setReady(true), 300)
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count)
    }, 2200)
    return () => {
      window.clearTimeout(delay)
      window.clearInterval(timer)
    }
  }, [playing, count])

  return (
    <>
      <Image alt={title} src={cover} layout="fill" objectFit="cover" />
      {playing && ready && count > 1 && (
        <>
          {frames.slice(1).map((src, i) => (
            <span
              key={i}
              className="previewFrame"
              style={{ opacity: index === i + 1 ? 1 : 0 }}
            >
              <Image
                alt=""
                src={src}
                layout="fill"
                sizes="(max-width: 768px) 90vw, 460px"
                objectFit="cover"
              />
            </span>
          ))}
          <span className="previewSteps" aria-hidden="true">
            {frames.map((_, i) => (
              <span key={i} className={i === index ? 'current' : undefined} />
            ))}
          </span>
        </>
      )}
    </>
  )
}
