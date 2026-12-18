import { useEffect, useState } from 'react'

// Returns the id of the last section whose top has scrolled past `offset`,
// or 'home' while above all of them.
export function useActiveSection(ids, offset = 96) {
  const [active, setActive] = useState('home')
  const key = ids.join(',')

  useEffect(() => {
    const list = key ? key.split(',') : []

    function update() {
      let current = 'home'
      for (const id of list) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset) current = id
      }
      setActive(current)
    }

    const frame = requestAnimationFrame(update)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [key, offset])

  return active
}
