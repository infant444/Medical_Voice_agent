import RequireAuth from '@/components/guard/auth.guard'
import React from 'react'
import HistoryList from './_components/historyList'
import { Button } from '@/components/ui/button'
import DoctorAgentList from './_components/doctorAgentList'
import AddNewSession from './_components/addNewSession'

function Dashboard() {
  return (
        <div>
          <div className="flex justify-between">
           <h2 className='font-bold text-xl'>My Dashboard</h2> 
          <AddNewSession session={"+ Consult with Doctor"}></AddNewSession>

          </div>
          <HistoryList/>
          <DoctorAgentList/>
        </div>        
  )
}

export default Dashboard