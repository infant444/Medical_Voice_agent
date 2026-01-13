/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight } from "lucide-react";
type Props = {
  session: string;
};
const addNewSession = (session:Props) => {
  const [note,setNote]=useState<string>();
  return (
    <div>
      <Dialog>
        <DialogTrigger>
            <Button>{session.session}</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-left">Add Basic Details</DialogTitle>
            <DialogDescription asChild>
            <div className="">
              <h2 className="text-left">Add Symptoms or Any Other Details</h2>
              <Textarea 
              placeholder="Add Detail here..."
               className="h-[250px] mt-1"
               onChange={(e)=>setNote(e.target.value)}/>
            </div>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex justify-end gap-3">
            <DialogClose asChild>
            <Button variant={'outline'}>Cancel</Button>
            </DialogClose>
           
            <Button disabled={!note}>Next <ArrowRight className="mt-1"/></Button>

          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default addNewSession;
