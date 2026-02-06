import { ArrowRight } from "lucide-react";

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full bg-black/50">
      <h2 className="m-8 w-12 h-12 bg-white rounded-full flex items-center justify-center text-xl font-semibold">
        {props.cardNo}
      </h2>
      <div>
        <p className="p-12 text-lg mt-42 font-sans text-white leading-7">
          {props.intro}
        </p>

        <div className="flex justify-center text-white">
          <button  style={{backgroundColor: props.color}} className="px-6 py-1 text-2xl rounded-full cursor-pointer hover:scale-110 transition-all duration-300 hover:bg-blue-700">
            {props.tag}
          </button>
          <button style={{backgroundColor: props.color}} className="bottom-7 right-17 px-6 py-1 rounded-full cursor-pointer hover:scale-110 ml-3 flex items-center gap-1 transition-all duration-300 hover:bg-blue-700">
            <ArrowRight size={29} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
