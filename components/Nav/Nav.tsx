"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBars, faClose } from "@fortawesome/free-solid-svg-icons"
import Link from "next/link"
import { useState } from "react"
import ContactButton from "../ContactButton/ContactButton"
function Nav(){
    const [showNav, setShowNav] = useState(false)
    return(
        <>
            <div className="container flex justify-between items-center p-4 fixed z-100 top-5 left-0 right-0 px-10 bg-transparent backdrop-blur-xl border border-gray-600 rounded-full">
                <p className="font-bold">Mohammed Magdy</p>
                <button className="text-white text-2xl w-6" onClick={()=>{setShowNav(true)}}>
                    <FontAwesomeIcon icon={faBars} />
                </button>
            </div>
            
            <div className={(showNav ? "flex flex-col" : "hidden") + " w-full md:w-1/2 h-screen fixed z-100 right-0 bg-transparent backdrop-blur-xl border border-gray-600"}>
                <div className="px-10">
                    <h2 className="font-bold text-2xl my-20">Mohammed</h2>
                    <button className="absolute top-5 right-10" onClick={()=>{setShowNav(false)}}> <FontAwesomeIcon icon={faClose} /> </button>
                    <nav className="flex flex-col gap-8">
                        <Link href="#about">About</Link>
                        <Link href="#skills">Skills</Link>
                        <Link href="/">About</Link>
                        <Link href="/">About</Link>
                    </nav>
                    <div className="absolute bottom-30 right-10 left-10">
                        <ContactButton />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Nav