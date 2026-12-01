 
 const style= {
            display:'flex',
            justifyContent:'center',
            maxWidth:'1200px',
            margin:'20px auto',
            padding:'0px 20px',
            gap:'20px'
    }
function Conteiners({children}) {
   



    return ( 
        <div className="container" style={style}>
            {children}
        </div>
    );
}

export default Conteiners;