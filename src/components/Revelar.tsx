import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  /** Retraso en ms, para escalonar elementos de una misma fila. */
  retraso?: number
  as?: ElementType
  className?: string
}

/** Hace aparecer su contenido (fundido + desplazamiento) la primera vez que entra en pantalla. */
export default function Revelar({ children, retraso = 0, as: Tag = 'div', className = '' }: Props) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`revelar ${visible ? 'visible' : ''} ${className}`} style={{ '--retraso': `${retraso}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}
