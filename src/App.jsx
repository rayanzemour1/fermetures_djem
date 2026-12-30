import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Dock from './components/Dock'

export default function App() {
  const [service, setService] = useState('')

  // reflet : la lumière suit la souris sur la surface survolée
  const reflet = (e) => {
    const el = e.target.closest('.verre')
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  const choisir = (nom) => {
    setService(nom)
    document.querySelector('#contact')?.scrollIntoView()
  }

  return (
    <div onPointerMove={reflet}>
      <div className="fond" aria-hidden="true"><i /><i /><i /></div>
      <Header />
      <main>
        <Hero />
        <Services choisir={choisir} />
        <WhyUs />
        <Contact service={service} setService={setService} />
      </main>
      <Footer />
      <Dock />
    </div>
  )
}
