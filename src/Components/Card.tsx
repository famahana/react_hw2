interface CardProps{
    image:string
    title:string
    text:string
    height:string
    width:string
    color:string
}

const Card = ({image,title,text,height,width,color}:CardProps)=>{
    return <div style={{width:width,height:height,backgroundColor:color,display:"flex",borderRadius:"8px",padding:"15px",}}>
        <div style={{width:"50%",height:"50%"}}>
            <div style={{}}><h1>{title}</h1></div>
            <div style={{}}>{text}</div>
            <div style={{paddingTop:"20px",}}><button style={{}}>Детальніше</button></div>
            

        </div>

        <div style={{width:"70%",height:"100%",marginLeft:"auto"}}>
             <img src={image} alt=""style={{width:"100%",height:"100%"}} />
        </div>
    </div>

}
export default Card