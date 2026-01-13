import { Button } from "@/components/ui/button";
import { Doctor } from "@/content/model/doctor";
import { ArrowRight } from "lucide-react";
import React from "react";

type probs = {
  doctor: Doctor;
};
const doctorAgentCard = ({ doctor }: probs) => {
  return (
    <div className="hover:scale-103 transition-all">
      <img className="w-full h-[250px] object-cover rounded-xl" src={doctor.image} alt="" width={200} height={300} />
      <div>
       <h2 className="font-bold text-lg mt-1">{doctor.specialist}</h2> 
        <p className="line-clamp-2 mt-1 text-sm text-gray-500" >{doctor.description}</p>
        <Button className="w-full mt-2 cursor-pointer">Start Consultation <ArrowRight className="mt-1"/></Button>
      </div>
    </div>
  );
};

export default doctorAgentCard;
