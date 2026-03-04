import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Section from "./components/Section";

import MarsVid from "./assets/Mars_vid.mp4";
import RocketLaunch from "./assets/Rocket_launch.mp4";
import Astronaut from "./assets/Astronaut.jpg";
import Starlink from "./assets/Starlink.mp4";
import SpaceTech from "./assets/Space_tech.jpg";
import Footer from "./components/Footer";

function App() {
    return (
        <>
           <Navbar/>

           <HeroSection
              title="MAKING LIFE MULTIPLANETARY"
              description="SpaceX was founded under the belief that a future where humanity is out exploring the stars is fundamentally more exciting than one where we are not."
              buttonText="EXPLORE➡"
              media={MarsVid}
              isVideo={true}
           />

           <Section
            title="REVOLUTIONIZING SPACE TECHNOLOGY"
            description="SpaceX's Starship spacecraft and Super Heavy rocket is a fully reusable transportation system desined to carry btoh crew and cargo to Earth orbit, the Moon, Mars and beyond."
            buttonText="LEARN MORE➡"
            media={SpaceTech}
            isVideo={false}
           />

           <Section
            title="WORLD'S LADING LAUNCH SERVICE PROVIDER"
            description="SpaceX leads the world in launches with its reliable, reusable rockets and is developing the fully and rapidly reusable rockets necessary to transform humanity's ability to acces space into something as routine as air travel."
            buttonText="RESERVE YOUR RIDE"
            media={RocketLaunch}
            isVideo={true}
           />

           <Section
            title="ADVANCING HUMAN SPACEFLIGHT"
            description="Since returning human soaceflight capabilities to the United States in 2020, SpaceX is helping build a new era where not just hundreds of people, but thousands and ultimately millions will be able to explore space."
            buttonText="JOIN A MISSION"
            media={Astronaut}
            isVideo={false}
           />

           <Section
            title="DELIVERING HIGH-SPEED INTERNET FROM SPACE"
            description="Starlink is the world's most advanced satellite constellation in low-Earth orbit, delivering reliable broadband internet capable of supporting streaming, online gaming, video calls and more."
            buttonText="ORDER NOW➡"
            media={Starlink}
            isVideo={true}
           />

    <Footer/>
        </>
    );
}

export default App;