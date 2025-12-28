"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import AuthForm from "@/components/authform";
import BrandPanel from "@/components/brandpanal";



export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");

  return (
    <div className="min-h-screen w-screen bg-gray-100 flex items-center justify-center">
      <div className="flex h-screen w-screen md:h-[90vh] md:w-[90vw] max-w-6xl overflow-hidden rounded-none md:rounded-2xl bg-white shadow-xl">
        <BrandPanel />

      
         <AnimatePresence mode="wait">
          <AuthForm
            mode={mode}
            toggle={() =>
              setMode(mode === "login" ? "signup" : "login")
            }
            
          />
        </AnimatePresence>
       
      </div>
    </div>
  );
}
