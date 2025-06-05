import React from 'react';
import { Outlet } from 'react-router';

const AuthLayout = () => {
    
    return (
        <div className='w-11/12 mx-auto my-16 bg-gray-800 lg:min-h-screen p-8 rounded-2xl'>
         
         <main className='flex justify-center lg:mt-20' >
         <Outlet></Outlet>
         </main>
            
        </div>
    );
};

export default AuthLayout;