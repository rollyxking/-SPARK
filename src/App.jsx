import useMarket from './hooks/useMarket.js'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Ticker from './components/Ticker.jsx'
import About from './components/About.jsx'
import TokenInfo from './components/TokenInfo.jsx'
import Market from './components/Market.jsx'
import HowToBuy from './components/HowToBuy.jsx'
import Roadmap from './components/Roadmap.jsx'
import Community from './components/Community.jsx'
import Toolkit from './components/Toolkit.jsx'
import Faq from './components/Faq.jsx'
import Announcements from './components/Announcements.jsx'
import Footer from './components/Footer.jsx'
import MobileBar from './components/MobileBar.jsx'
import Chrome from './components/Chrome.jsx'

export default function App() {
  const market = useMarket()
  return (
    <>
      <Chrome />
      <Nav />
      <main id="top">
        <Hero />
        <Ticker market={market} />
        <About />
        <TokenInfo />
        <Market market={market} />
        <HowToBuy />
        <Roadmap />
        <Community />
        <Toolkit />
        <Faq />
        <Announcements />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
