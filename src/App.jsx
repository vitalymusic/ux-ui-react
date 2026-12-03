import { useState } from 'react'
import Header from './Header'

import './App.css'
import Conteiners from './Conteiners'
import Footer from './Footer'
import Imgtext from './ImgText'
import Dialogs from './Dialogs'

function App() {
  const [count, setCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const handleDialogOpen = ()=>{
      setIsOpen(true)

  }
  const handleDialogClose = ()=>{
      setIsOpen(false)
  }




  return (
    <>
      <Header openDialog={handleDialogOpen} />
      <h1>Jauns virsraksts</h1>
      <img className='img-center' src="https://picsum.photos/400" alt="ok" />

      <Conteiners>
        <div>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus dolor dolore sed error quo perferendis? Eveniet exercitationem quos dignissimos odit quia error iste enim voluptate mollitia vel, architecto neque omnis.</p>
            <Imgtext text="Pirmā bilde" url="https://picsum.photos/id/20/300" />
        </div>
        <div>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus dolor dolore sed error quo perferendis? Eveniet exercitationem quos dignissimos odit quia error iste enim voluptate mollitia vel, architecto neque omnis.</p>
          <Imgtext text="Otrā bilde" url="https://picsum.photos/id/22/300"/>
        </div>
        <div>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus dolor dolore sed error quo perferendis? Eveniet exercitationem quos dignissimos odit quia error iste enim voluptate mollitia vel, architecto neque omnis.</p>
          <Imgtext text="Trešā bilde" url="https://picsum.photos/id/24/300"/>
        </div>



      </Conteiners>
      <Footer />


      <Dialogs isOpen={isOpen} closeFunction={handleDialogClose}>


      </Dialogs>
    </>
  )
}

export default App
