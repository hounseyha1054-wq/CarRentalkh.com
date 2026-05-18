import { FaCar } from "react-icons/fa";
import { IoPerson } from "react-icons/io5";
import { RiCalendarScheduleLine } from "react-icons/ri";
import { IoTimerOutline } from "react-icons/io5";

function FactsSection() {
  return (
    <div className="bg-blue-600 py-16 px-6 text-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Facts in Numbers
          </h2>
          <p className="mt-4 text-blue-100 max-w-2xl mx-auto text-lg">
            Amet cras hac orci lacus. Faucibus ipsum arcu lectus nibh sapien bibendum ullamcorper in.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          
          <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 text-center hover:bg-white/20 transition-all duration-300">
            <FaCar className="text-5xl mx-auto mb-4 text-blue-200" />
            <h3 className="text-4xl font-bold mb-1">540+</h3>
            <p className="text-blue-100 text-lg">Cars</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 text-center hover:bg-white/20 transition-all duration-300">
            <IoPerson className="text-5xl mx-auto mb-4 text-blue-200" />
            <h3 className="text-4xl font-bold mb-1">20+</h3>
            <p className="text-blue-100 text-lg">Customers</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 text-center hover:bg-white/20 transition-all duration-300">
            <RiCalendarScheduleLine className="text-5xl mx-auto mb-4 text-blue-200" />
            <h3 className="text-4xl font-bold mb-1">25+</h3>
            <p className="text-blue-100 text-lg">Years</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 text-center hover:bg-white/20 transition-all duration-300">
            <IoTimerOutline className="text-5xl mx-auto mb-4 text-blue-200" />
            <h3 className="text-4xl font-bold mb-1">20M+</h3>
            <p className="text-blue-100 text-lg">Miles</p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default FactsSection;