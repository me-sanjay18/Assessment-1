import Header from './components/Header.jsx'
import Profile from './components/Profile.jsx'
import JBord from './components/JBord.jsx'
import Footer from './components/Footer.jsx'

import {User} from './data.jsx'


function App(){
  return (
    <>
      <Header />
      <Profile user={User} />
      <JBord />
      <Footer />
    </>
  )
}

export default App