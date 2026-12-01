import { useState } from 'react'
import Header from './Header'

import './App.css'
import Conteiners from './Conteiners'
import Footer from './Footer'

function App() {
  const [count, setCount] = useState(0)


  return (
    <>
      <Header />
      <h1>Jauns virsraksts</h1>
      <img className='img-center' src="https://picsum.photos/400" alt="ok"/>

      <Conteiners>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus dolor dolore sed error quo perferendis? Eveniet exercitationem quos dignissimos odit quia error iste enim voluptate mollitia vel, architecto neque omnis.</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus dolor dolore sed error quo perferendis? Eveniet exercitationem quos dignissimos odit quia error iste enim voluptate mollitia vel, architecto neque omnis.</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus dolor dolore sed error quo perferendis? Eveniet exercitationem quos dignissimos odit quia error iste enim voluptate mollitia vel, architecto neque omnis.</p>
      </Conteiners>
      <Footer />
    </>
  )
}

export default App
