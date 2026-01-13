/* eslint-disable @next/next/no-img-element */
import { AIDoctorAgents } from "@/shared/list";
import React from "react";
import DoctorAgentCard from "./doctorAgentCard";

const doctorAgentList = () => {
  const AiDoctor = AIDoctorAgents;
  return (
    <div className="mt-10">
        <h3 className="font-bold text-xl">AI Specialist Doctor Agent</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 mt-5">
        {AiDoctor.map((agent) => (
          <div key={agent.id}>
            <DoctorAgentCard doctor={agent}/>
          </div>
        ))}
      </div>
    </div>
  );
};

export default doctorAgentList;
