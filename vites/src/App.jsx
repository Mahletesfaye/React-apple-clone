import './App.css'
import './css/bootstrap.css'
import './css/styles.css'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import SectionOne from './components/SectionOne/SectionOne.jsx'
import SectionTwo from './components/SectionTwo/SectionTwo.jsx'
import SectionThree from './components/SectionThree/SectionThree.jsx'
import SectionFour from './components/SectionFour/SectionFour.jsx'
import SectionFive from './components/SectionFive/SectionFive.jsx'
import SectionSix from './components/SectionSix/SectionSix.jsx'
import SectionSeven from './components/SectionSeven/SectionSeven.jsx'

function App() {
  return (
    <>
      <Header />
      <SectionOne />
      <SectionTwo />
      <SectionThree />
      <SectionFour />
      <SectionFive />
      <SectionSix/>
      <SectionSeven/>
      <Footer />
    </>
  )
}

export default App
