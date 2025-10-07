import StaggeredMenu from './components/StaggeredMenu';
import logo from './assets/logo.jpg';
import RotatingText from './components/RotatingText';

const App = () => {
  const menuItems = [
    { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
    { label: 'About', ariaLabel: 'Learn about us', link: '/about' },
    { label: 'Services', ariaLabel: 'View our services', link: '/services' },
    { label: 'Contact', ariaLabel: 'Get in touch', link: '/contact' }
  ];

  const socialItems = [
    { label: 'Twitter', link: 'https://twitter.com' },
    { label: 'GitHub', link: 'https://github.com' },
    { label: 'LinkedIn', link: 'https://linkedin.com' }
  ];

  return (
    <>
      {/* Navbar container */}
      <header className="w-full fixed top-0 left-0 z-50 bg-[#1a1a1a] shadow-sm py-4 px-6">
        {/* Make StaggeredMenu full height but overlay-style */}
        <div className="relative">
          <div className="absolute top-0 left-0 h-screen w-full pointer-events-none">
            <StaggeredMenu
              position="right"
              items={menuItems}
              socialItems={socialItems}
              displaySocials={true}
              displayItemNumbering={true}
              menuButtonColor="#fff"
              openMenuButtonColor="#fff"
              changeMenuColorOnOpen={true}
              colors={['#B19EEF', '#5227FF']}
              logoUrl={logo}
              accentColor="#ff6b6b"
              onMenuOpen={() => console.log('Menu opened')}
              onMenuClose={() => console.log('Menu closed')}
            />
          </div>
        </div>
      </header>

      {/* Rotating text section */}
      <div className="flex flex-col items-start justify-start min-h-screen bg-gray-100 pt-[120px]">
        <h1>
          <span className="text-4xl font-bold text-gray-800 ml-10">I am a </span>
        </h1>
        <main className="flex justify-start items-start flex-col mx-10">
          <RotatingText
            texts={['Frontend Developer', 'Backend Developer', 'Fullstack Developer', 'UI/UX Designer']}
            mainClassName="px-2 sm:px-2 md:px-3 bg-cyan-300 text-black font-semibold text-[30px] overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg"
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
      </div>
    </>
  );
};

export default App;
