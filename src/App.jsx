import { useState } from 'react'
import Header from './Header'

import './App.css'
import Conteiners from './Conteiners'
import Footer from './Footer'
import Imgtext from './ImgText'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <h1>Jauns virsraksts</h1>
      <img className='img-center' src="https://picsum.photos/400" alt="ok"/>

      <Conteiners>
           <div>
               <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus dolor dolore sed error quo perferendis? Eveniet exercitationem quos dignissimos odit quia error iste enim voluptate mollitia vel, architecto neque omnis.</p>
                 <Imgtext />
            </div> 
           <div>
               <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus dolor dolore sed error quo perferendis? Eveniet exercitationem quos dignissimos odit quia error iste enim voluptate mollitia vel, architecto neque omnis.</p>
                 <Imgtext />
            </div> 
           <div>
               <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus dolor dolore sed error quo perferendis? Eveniet exercitationem quos dignissimos odit quia error iste enim voluptate mollitia vel, architecto neque omnis.</p>
                 <Imgtext />
            </div> 
       
      
        
      </Conteiners>
      <Footer />
    </>
  )
}

export default App
