'use client';

import Image from "next/image";
import Marquee from "react-fast-marquee";

type Props = {
    arr?: string[],
    speed?: number,
    pauseOnHover?: boolean,
    direction?: 'left' | 'right',
    gradient?: boolean,
    gradientWidth?: number,
    gradientColor?: string
}
function Slider({arr=[], speed=100, pauseOnHover=true, direction='left', gradient=true, gradientWidth=100, gradientColor='black'} : Props) {
    if(arr.length === 0) return <></>;
    return (
        <>
            <Marquee
                className="h-40 overflow-hidden"
                gradient={gradient}
                gradientWidth={gradientWidth}
                gradientColor={gradientColor}
                speed={speed}
                pauseOnHover={pauseOnHover}
                direction={direction}
            >
                {
                    arr.map((item, index) => (
                        <Image key={index} src={item} alt="personal" className="object-cover mx-8 md:mx-10 transform scale-100 hover:scale-110 duration-1000" width={100} height={100} />
                    ))
                }
            </Marquee>

        </>
    );
}

export default Slider