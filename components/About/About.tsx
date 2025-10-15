"use client"
import Image from "next/image"
import ContactButton from "../ContactButton/ContactButton"
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Autoplay } from 'swiper/modules';
import "swiper/css"
import "swiper/css/effect-fade"


function About(){
    return(
        <section id="about" className="container py-10">
            <div className="flex flex-col-reverse justify-center items-center md:flex-row gap-10 md:*:w-1/2">
                <article className="flex flex-col justify-center gap-5">
                    <h2 className="font-bold text-3xl text-main-900">Who is Mohammed Magdy?</h2>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quaes tae temporibus? Consequatur, perspiciatis. Consequatur, perspiciatis.
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quaes tae temporibus? Consequatur, perspiciatis. Consequatur, perspiciatis.
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quaes tae temporibus? Consequatur, perspiciatis. Consequatur, perspiciatis.
                    </p>
                    <div className="w-50">
                        <ContactButton />
                    </div>
                </article>
                <div className="w-full">
                    <Swiper 
                        className="w-100 max-w-full h-100 transform rotate-10 rounded-bl-[50%] rounded-2xl"
                        modules={[EffectFade, Autoplay]}
                        effect="fade"
                        fadeEffect={{ crossFade: true }}
                        speed={1000}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        loop={true}
                        slidesPerView={1}
                    >
                        {
                            Array.from({ length: 5 }).map((_, index) => (
                                <SwiperSlide key={index}>
                                    <Image src={`/images/p${index+1}.jpeg`} alt="personal" className="object-cover transform scale-100 hover:scale-110 duration-1000" fill />
                                </SwiperSlide>
                            ))
                        }
                    </Swiper>
                </div>
            </div>
        </section>
    ) 
}

export default About