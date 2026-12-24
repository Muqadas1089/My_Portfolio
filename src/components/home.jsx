import Hero from '../homepages/hero'
import About from '../homepages/about'
import Skills from '../homepages/Skills'
import Projects from '../homepages/Projects'
import Experience from '../homepages/Experience'
import Contact from '../homepages/Contact'

const home = () => {
  return (
    <div>

        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
    </div>
  )
}

export default home