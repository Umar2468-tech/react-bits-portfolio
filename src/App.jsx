import PillNav from './components/PillNav';
import logo from './assets/logo.jpg';
import RotatingText from './components/RotatingText'



const App = () => {

  return (
    <>
      {/* Navbar always at the top */}
      <header className="w-full fixed top-0 left-0 z-50 bg-white shadow-sm">
        <PillNav
          logo={logo}
          logoAlt="Company Logo"
          items={[
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Services', href: '/services' },
            { label: 'Contact', href: '/contact' }
          ]}
          activeHref="/"
          className="custom-nav"
          ease="power2.easeOut"
          baseColor="#000000"
          pillColor="#ffffff"
          hoveredPillTextColor="#ffffff"
          pillTextColor="#000000"
        />
      </header>

      {/* Rotating text below the navbar */}
      <main className="pt-24 flex justify-center items-center flex-col">
        <RotatingText
          texts={['React', 'Bits', 'Is', 'Cool!']}
          mainClassName="px-2 sm:px-2 md:px-3 bg-cyan-300 text-black overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg"
          staggerFrom={"last"}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-120%" }}
          staggerDuration={0.025}
          splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
          transition={{ type: "spring", damping: 30, stiffness: 400 }}
          rotationInterval={2000}
        />
      </main>
    </>

  )
}

export default App