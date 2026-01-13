"use client";


import { motion } from "motion/react";
import { FeatureBentoGrid } from "./FeatureBentoGrid";
import { getCurrentUser } from "@/lib/auth";
import { useState, useRef, useEffect } from "react";
import { AuthService } from "@/services/auth.service";
import { Button } from "./ui/button";

export default function HeroSection() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center">
      <Navbar />
      <div className="absolute inset-y-0 left-0 h-full w-px bg-neutral-200/80 dark:bg-neutral-800/80">
        <div className="absolute top-0 h-40 w-px bg-gradient-to-b from-transparent via-blue-500 to-transparent" />
      </div>
      <div className="absolute inset-y-0 right-0 h-full w-px bg-neutral-200/80 dark:bg-neutral-800/80">
        <div className="absolute h-40 w-px bg-gradient-to-b from-transparent via-blue-500 to-transparent" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px w-full bg-neutral-200/80 dark:bg-neutral-800/80">
        <div className="absolute mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
      </div>
      <div className="px-4 py-10 md:py-20">
        <h1 className="relative z-10 mx-auto max-w-4xl text-center text-2xl font-bold text-slate-700 md:text-4xl lg:text-7xl dark:text-slate-300">
          {"🩺Revolutionize Patient Care with AI Voice Agents"
            .split(" ")
            .map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.1,
                  ease: "easeInOut",
                }}
                className="mr-2 inline-block"
              >
                {word}
              </motion.span>
            ))}
        </h1>
        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            delay: 0.8,
          }}
          className="relative z-10 mx-auto max-w-xl py-4 text-center text-lg font-normal text-neutral-600 dark:text-neutral-400"
        >
          A smart, voice-enabled healthcare assistant that accurately captures patient symptoms, 
          stores medical history, streamlines clinical workflows using AI and follow-up care24/7.
        </motion.p>
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            delay: 1,
          }}
          className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <button className="w-60 transform rounded-lg bg-black px-6 py-2 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200" onClick={()=>{window.location.href="/dashboard"}}>
            Explore Now
          </button>
          <button className="w-60 transform rounded-lg border border-gray-300 bg-white px-6 py-2 font-medium text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100 dark:border-gray-700 dark:bg-black dark:text-white dark:hover:bg-gray-900">
            Contact Support
          </button>
        </motion.div>
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.3,
            delay: 1.2,
          }}
          className="relative z-10 mt-20 rounded-3xl border border-neutral-200 bg-neutral-100 p-4 shadow-md dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="w-full overflow-hidden rounded-xl border border-gray-300 dark:border-gray-700">
            <img
              src="https://assets.aceternity.com/pro/aceternity-landing.webp"
              alt="Landing page preview"
              className="aspect-[16/9] h-auto w-full object-cover"
              height={1000}
              width={1000}
            />
          </div>
        </motion.div>
        <FeatureBentoGrid></FeatureBentoGrid>
      </div>
    </div>
  );
}
 const generateInitialsImage=(name: string, size: number = 64, bgColor = '#525b66', textColor = '#ffffff')=> {
    // const initials = this.getInitials(name);
    const initials = getCurrentUser().full_name[0];
    console.log(getCurrentUser())
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
        <rect width="100%" height="100%" fill="${bgColor}"/>
        <text x="50%" y="60%" dy=".1em" text-anchor="middle" fill="${textColor}"
              font-family="Arial" font-size="${size / 2}" font-weight="bold">
          ${initials}
        </text>
      </svg>
    `;
    return 'data:image/svg+xml;base64,' + btoa(svg);
  }
  
const Navbar = () => {
 const user = getCurrentUser();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav className="flex w-full items-center justify-between border-b border-neutral-200 px-4 py-4 dark:border-neutral-800">
      <div className="flex items-center gap-2">
        <div className="size-7 rounded-full " >
          <img src="./logo.png" alt=""  className="rounded-full"/>
          </div>
        <h1 className="cursor-pointer text-2xl font-bold leading-relaxed">
          Nexira
        </h1>
      </div>

      {!user ? (
        <button
          onClick={() => (window.location.href = "/auth")}
          className="w-24 rounded-lg bg-black px-6 py-2 font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-black"
        >
          Login
        </button>
      ) : (
        <div className="relative" ref={menuRef}>
          {/* Avatar */}
         <div className="flex gap-1">
           <button onClick={() => setOpen(!open)}>
            <img
              src={generateInitialsImage(user.name)}
              alt="User avatar"
              className="h-8 w-8 rounded-full cursor-pointer"
            />
          </button>
          <button 
          className="w-35 rounded-lg bg-black px-6 py-2 font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-black cursor-pointer"
            onClick={() => {
              window.location.href = "/dashboard";
            }}>Dashboard</button>
         </div>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 mt-3 w-72 rounded-xl border bg-white shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
              {/* User Info */}
              <div className="flex items-center gap-3 px-4 py-3">
                <img
                  src={generateInitialsImage(user.full_name)}
                  className="h-10 w-10 rounded-full"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                    {user.full_name}
                  </p>
                  <p className="truncate text-xs text-gray-500">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="my-1 h-px bg-gray-200 dark:bg-neutral-800" />

          
              <button
                onClick={() => {
                 AuthService.logout()
                }}
                className="flex w-full items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-neutral-800"
              >
                 Sign out
              </button>


             
            </div>
          )}
        </div>
      )}
    </nav>
  );
};