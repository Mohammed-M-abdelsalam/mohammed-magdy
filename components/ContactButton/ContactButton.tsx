"use client";

import Magnet from "../Animations/Magnet/Magnet"

function ContactButton(){
    return (
        <>
            <Magnet className="w-full py-5" padding={100} disabled={false} magnetStrength={10}>
                <button className="btn w-full hover:bg-main-500">Contact Me</button>
            </Magnet>
        </>
    )
}

export default ContactButton