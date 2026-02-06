import ImageContainer from "./ImageContainer";
import LeftText from "./LeftText";

const Center = (props) => {
  return (
    <div className=" h-[90vh] flex gap-8 items-center pb-17 pt-1 px-7">
      <LeftText />
      <ImageContainer user={props.user} />
    </div>
  );
};

export default Center;
