
const style ={
    figure:{
        width:'300px',
        padding:'20px',
        borderRadius:'10px',
        boxShadow:'0px 0px 10px black',
        marginTop:'30px'
        },
    img:{
        width:'100%',
        objectFit:'cover'
    },
    figcaption:{
        marginTop:'10px',
        fontSize:'1.2rem',
        textAlign:'center'
    }   

}


function Imgtext({url,text}) {
    return ( 
    <>
       <figure style={style.figure}>
            <img src={url} alt={text} style={style.img}/>
            <figcaption style={style.figcaption}>{text}</figcaption>
        </figure> 
    
    </> );
}

export default Imgtext;