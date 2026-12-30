import { useEffect, useRef } from 'react'

export const jouer = (el) => el.classList.add('joue')

// chaque carte démarre pour elle-même quand elle arrive à l'écran
export default function useJouer(selecteur, seuil = 0.5) {
  const ref = useRef(null)
  useEffect(() => {
    const vue = new IntersectionObserver((entrees) => {
      entrees.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) jouer(target)
        else target.classList.remove('joue')
      })
    }, { threshold: seuil })
    ref.current.querySelectorAll(selecteur).forEach((el) => vue.observe(el))
    return () => vue.disconnect()
  }, [selecteur, seuil])
  return ref
}

// permet de rejouer au prochain survol
export const finir = (e) => {
  const el = e.currentTarget
  if (!el.getAnimations({ subtree: true }).some((a) => a.playState === 'running' && a.effect.getTiming().iterations !== Infinity)) el.classList.remove('joue')
}
