"use client"

import { useEffect, useState } from "react";

function Loading() {
    const [isLoading, setLoading] = useState(true);
    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 2000);
    })

    if (!isLoading) {
        return null;
    }
    return (
        <div className="fixed top-0 left-0 right-0 bottom-0 flex items-center justify-center bg-black z-500">
            welcome...
        </div>
    );
}

export default Loading;