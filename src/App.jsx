import { useEffect, useState } from 'react'
import { elements } from './config.js'
import { Awakening, ElementToggle, Header, Hero } from './components/Hero.jsx'
import { Characters, Lore, Statement, WorldMap } from './components/sections.jsx'
import { Footer, Store } from './components/Store.jsx'

export default function App() {
  const [element, setElement] = useState(elements[0].id)
  const { color } = elements.find((e) => e.id === element)

  useEffect(() => {
    document.documentElement.style.setProperty('--element', color)
  }, [color])

  return (
    <>
      <Header />
      <main>
        <Hero color={color} />
        <Awakening />
        <Statement />
        <Lore />
        <Characters />
        <WorldMap />
        <Store />
      </main>
      <Footer />
      <ElementToggle value={element} onChange={setElement} />
    </>
  )
}
