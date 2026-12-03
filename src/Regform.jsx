function Regform() {
    return ( 
    <>
    <form action="" method='POST'>
               <label htmlFor="name">Jūsu vārds</label>
              <input type="text" name="name" id="name" />   
               <label htmlFor="email">Epasts</label>
              <input type="email" name="email" id="email" />   

              <label htmlFor="username">Lietotājvārds</label>
              <input type="text" name="username" id="username" />

              <label htmlFor="password">Parole:</label>
              <input type="password" name="password" id="password" />
              
              <label htmlFor="password">Parole vēlreiz:</label>
              <input type="password" name="password_repeat" id="password_repeat" />
    </form>
    </> );
}

export default Regform;