import './no-gallery.css'
import Loader from './components/Loader.jsx'
import Ticker from './components/Ticker.jsx'
import Navbar from './components/Navbar.jsx'
import TeenGuide from './components/TeenGuide.jsx'
import Hero from './components/Hero.jsx'
import StaticBand from './components/StaticBand.jsx'
import Film from './components/Film.jsx'
import About from './components/About.jsx'
import Resources from './components/Resources.jsx'
import Members from './components/Members.jsx'
import Join from './components/Join.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Loader />
      <Ticker />
      <Navbar />
      <TeenGuide />
      <Hero />
      <StaticBand />
      <Film />
      <About />
      <Resources />
      <Members />
      <Join />
      <Footer />
    </>
  )
}

export default App
