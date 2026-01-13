import React from 'react'
import AppHeader from './_components/header';
import RequireAuth from '@/components/guard/auth.guard';

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
        <AppHeader></AppHeader>
    <RequireAuth>
      <div className='px-10 md:px-20 lg:px-40 py-10'>
        {children}
      </div>
      
      </RequireAuth>
    </div>
  )
}

