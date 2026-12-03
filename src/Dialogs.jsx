const dialogs = {
    overlay:{
        width:'100%',
        height:'100vh',
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        background:'rgba(0,0,0,0.4)',
        position:'fixed',
        top:'0px',
        left:'0px',
        zIndex:'100'
    },
    dialog:{
        width:'500px',
        background:'white',
        padding:'20px',
        borderRadius:'10px',
        position:'static'
    },
    dialogHeader:{
        textAlign:'right'
    },
    dialogContent:{

    },
    dialogFooter:{
        display:'flex',
        justyContent:'flex-end'
    }
}

function Dialogs({children,isOpen,closeFunction}) {
    
        if(isOpen !== true) return null 

        return (
        <div className="overlay"  style={dialogs.overlay}>
            <dialog  style={dialogs.dialog} open>
                <div className="dialogHeader" style={dialogs.dialogHeader}>Modālais logs
                    <button onClick={closeFunction}>x</button>
                </div>
                <div className="dialogContent" style={dialogs.dialogContent}>{children}</div>
                <div className="dialogFooter" style={dialogs.dialogFooter}>
                    <button onClick={closeFunction}>Aizvērt</button>
                    <button>Ielogoties</button>
                </div>
            </dialog>
        </div>

     );}

export default Dialogs;