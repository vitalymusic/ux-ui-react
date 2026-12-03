import reactIcon from './assets/react.svg';
import './Header.css'

function Header(){
   


    return (
        <header>
            <img src={reactIcon} alt="icon" className='logo rotate-center' />
            <div>
                <h1>Jauna React Lapa</h1>
                <h2>Mācos React</h2>
            </div>
            <button>Login</button>
           
        </header>
    )

}

export default Header