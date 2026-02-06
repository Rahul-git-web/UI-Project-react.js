import { TrendingDown } from 'lucide-react';

const Navbar = () => {
  return (
    <div className="flex items-center justify-between py-8 px-16">
      <h4 className="bg-black text-white px-6 py-1 rounded-full cursor-pointer transition-transform duration-300 hover:scale-105 text-sm">
        TARGET AUDIENCE
      </h4>
      <button className="bg-gray-200 px-4 py-1 rounded-full tracking-wider text-sm">
         <TrendingDown className="inline mr-2" />DIGITAL BANKING PLATFORM
      </button>
    </div>
  );
};

export default Navbar;
