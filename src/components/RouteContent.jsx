import { useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

export default function RouteContent({ className }) {
  const main = useRef(null)
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const animation = main.current.animate(
      [
        { opacity: 0.25, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 320, easing: 'cubic-bezier(.22,.68,.16,1)' },
    )
    return () => animation.cancel()
  }, [pathname])
  return (
    <main ref={main} className={className}>
      <Outlet />
    </main>
  )
}
