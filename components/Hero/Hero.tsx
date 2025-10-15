import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import BlurText from "../Animations/BlurTextAnimation/BlurTextAnimation"
import { faArrowDown } from "@fortawesome/free-solid-svg-icons"
import Particles from "../Animations/ParticlesAnimation/Particles"

function Hero(){
    return(
        <div className="relative h-screen">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-4 items-center max-w-100 space-y-5">
                <h1 className="text-2xl md:text-3xl font-bold text-center">
                    <BlurText 
                        text="Building High-Performance Web Apps with cutting-Edge"
                        delay={100}
                        animateBy="words"
                        direction="bottom"
                        startDelay={2000}
                        className="block w-full text-center animation-delay-10000"
                    />
                    <span className="text-main-900 mt-4">
                        <BlurText 
                            text="Technology"
                            startDelay={3000}
                            animateBy="words"
                            direction="bottom"
                            className="block w-full text-center"
                        />
                    </span>
                </h1>
            </div>
            <div className="absolute bottom-50 left-1/2 -translate-x-1/2 z-10">
                <button className="btn"> <a href="#about"> <span className="mr-2">Get Started</span> <FontAwesomeIcon icon={faArrowDown} /> </a> </button>
            </div>
            <div style={{ width: '100%', height: '100%'}} className="relative z-0">
                <Particles
                    particleColors={['#ffffff', '#ffffff']}
                    particleCount={200}
                    particleSpread={10}
                    speed={0.1}
                    particleBaseSize={100}
                    moveParticlesOnHover={true}
                    alphaParticles={false}
                    disableRotation={false}
                />
            </div>
        </div>
    )
}

export default Hero