function Loginform() {
    return ( 
    <>
    <form action="" method='POST'>
              <label htmlFor="username">Lietotājvārds</label>
              <input type="text" name="username" id="username" />
              <label htmlFor="password">Parole:</label>
              <input type="password" name="password" id="password" />
    </form>
    </> );
}

export default Loginform;