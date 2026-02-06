import Rightcard from "./Rightcard"

const ImageContainer = (props) => {
  console.log(props.user);
  return (
    <div id="right" className='h-full flex flex-nowrap overflow-x-auto gap-5 p-5 w-3/4 '>
      {props.user.map(function(elem, index){
        return <Rightcard key={index} cardNo={elem.cardNo} img={elem.img} intro={elem.intro} tag={elem.tag} color={elem.color} />
      })}
    </div>
  )
}

export default ImageContainer  
