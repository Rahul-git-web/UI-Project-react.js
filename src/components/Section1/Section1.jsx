import Navbar from "./Navbar";
import Center from "./Center";

const Section1 = (props) => {
  return (
    <div className="h-screen w-full">
      <Navbar />
      <Center user={props.user} />
    </div>
  );
};

export default Section1;
