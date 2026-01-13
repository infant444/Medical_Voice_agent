/* eslint-disable @next/next/no-img-element */
"use client";

import { getCurrentUser } from '@/lib/auth';
import { AuthService } from '@/services/auth.service';
import React, { useEffect, useRef, useState } from 'react'
import { Menu,X } from 'lucide-react';

function AppHeader() {
  const menuOpition=[
    {
      id:1,
      name:"Home",
      path:"/home"
    },
     {
      id:2,
      name:"History",
      path:"/history"
    },
     {
      id:3,
      name:"Pricing",
      path:"/pricing"
    },
     {
      id:4,
      name:"profile",
      path:"/profile"
    },
  ];
   const user = getCurrentUser();
    const [open, setOpen] = useState(false);
      const menuRef = useRef<HTMLDivElement>(null);
      const [navOpen,setNavOpen]=useState(false);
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
    <div className="flex justify-between  items-center p-4 px-10 shadow md:px-20 lg-40">
      <div className="flex items-center gap-2">
        <div className="size-7 rounded-full " >
          <img src="./logo.png" alt=""  className="rounded-full"/>
          </div>
        <h1 className="cursor-pointer text-2xl font-bold leading-relaxed">
          Nexira
        </h1>
      </div>
      <div className='hidden md:flex gap-12 items-center mr-4 text-[1.2rem]   '>
        {menuOpition.map((item)=>{
          return(
            <div key={item.id} className="cursor-pointer hover:font-bold transition-all hover:border-b-2">
              <p>{item.name}</p>
            </div>
          )
        })}
      </div>
        <div className="relative" ref={menuRef}>
                 {/* Avatar */}
                <div className="flex gap-3">
                  <button onClick={() => setOpen(!open)}>
                  {user && <img
                     src={generateInitialsImage(user.name)}
                     alt="User avatar"
                     className="h-8 w-8 rounded-full cursor-pointer"
                   />}

                 </button>
                 <Menu className='flex md:hidden pointer-cursor mt-1' onClick={()=>setNavOpen(!navOpen)}/>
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
               {
        navOpen && (<div className='md:hidden block absolute bg-white w-1/2 h-full z-5 top-0 left-0 transition-all'>
          <div className='flex justify-end'>
          <X className=' m-2 cursor-pointer mb-10'  onClick={()=>setNavOpen(!navOpen)}/>

          </div>
      <div className='flex flex-col gap-12 items-center mr-4 text-[1.5rem] ' >
        {menuOpition.map((item)=>{
          return(
            <div key={item.id} className="cursor-pointer hover:font-bold transition-all hover:border-b-2">
              <p>{item.name}</p>
            </div>
          )
        })}
      </div>
               </div>)
               }
    </div>
  )
}

export default AppHeader