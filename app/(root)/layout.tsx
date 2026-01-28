import React from 'react'
import Sidebar from "@/components/Sidebar";
import Image from "next/image";
import Mobilenavbar from "@/components/Mobilenavbar";
const Layout = ({children}:{children:React.ReactNode}) => {
    const loggedIn ={firstname:'Harsh',lastname:'Rajput'};
    return (
        <main className="flex h-screen w-full font-inter ">
            <Sidebar user={loggedIn}></Sidebar>
            <div className="size-full flex flex-col">
                <div className="root-layout">
                    <Image src="/icons/logo.svg" alt="menu-icon"
                           width={30} height={30}/>
                    <div className="root-layout">
                        <Mobilenavbar/>
                    </div>
                </div>
                {children}
            </div>

        </main>
    )
}
export default Layout
