import { Hero } from '../sections/Hero'
import { LiveDemos } from '../sections/LiveDemos'
import { Websites } from '../sections/Websites'
import { Stack } from '../sections/Stack'
import { About } from '../sections/About'
import { Contact } from '../sections/Contact'

export function HomePage() {
  return (
    <>
      <Hero />
      <LiveDemos />
      <Websites />
      <Stack />
      <About />
      <Contact />
    </>
  )
}
