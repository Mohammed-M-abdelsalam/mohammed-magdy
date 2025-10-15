import Marquee from "react-fast-marquee";

function TitlesSlider(){
    return(
        <div className="py-20">
            <Marquee className="bg-main-400 text-main-900 font-serif text-3xl h-20 rotate-[-5deg]" direction="right" speed={50}>Web Development | UX&UI | Clean Code | Responsive Design | FrontEnd Development | State Management | SOLID Principles</Marquee>
        </div>
    )
}


export default TitlesSlider