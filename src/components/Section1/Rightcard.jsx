
import RightCardContent from "./RightCardContent";

const Rightcard = (props) => {
  return (
    <div className="relative h-full shrink-0 w-80 rounded-4xl overflow-hidden">
      <img
        className="h-full w-full object-cover"
        src={props.img}
        alt="img"
      />
     <RightCardContent tag={props.tag} intro={props.intro} cardNo={props.cardNo} color={props.color} />
    </div>
  );
};

export default Rightcard;
