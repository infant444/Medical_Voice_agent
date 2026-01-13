/* eslint-disable @next/next/no-img-element */
/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import AddNewSession from "./addNewSession";

const HistoryList = () => {
  const [historyList, setHistoryList] = useState([]);
  return (
    <div className="mt-10">
      {historyList.length === 0 ? (
        <div className="w-full flex flex-col justify-center items-center border border-dashed rounded-2xl  p-7">
         <img src="./medical-assistance.png" alt="empty" width={170} height={170}/>
          <p className="text-2xl font-bold mt-5">No Recent Consultation</p>
          <p>{"It looks like you haven't consulted with any doctors yet."}</p>
          <AddNewSession session={"+ Start Consultation"}></AddNewSession>
        </div>
      ) : (
        <div>
          <p className="text-2xl font-bold mb-4">History List</p>
          <ul>
            {historyList.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default HistoryList;
