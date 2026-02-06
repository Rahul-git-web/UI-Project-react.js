import { ArrowUpRight } from "lucide-react";

const LeftText = () => {
  return (
    <div className="h-full flex flex-col justify-between w-full md:w-1/4 p-6">
      <div>
        <h3 className="text-5xl leading-[1.1] font-semibold">
          Prospective <br />
          <span className="bg-gray-100 rounded-full inline-block">
  customer
</span>

          <br />
          segmentation
        </h3>

        <p className="text-2xl mt-6 text-gray-800">
          Depending on customer <br />
          satisfaction and access <br />
          to banking products, potential target audience can be divided <br />
          into three groups
        </p>
      </div>

      <div className="self-start cursor-pointer hover:scale-110 transition-transform duration-300">
        <ArrowUpRight size={48} />
      </div>
    </div>
  );
};

export default LeftText;
