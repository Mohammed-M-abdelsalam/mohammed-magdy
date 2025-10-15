import Slider from "../Slider/Slider";

function Skills(){
    return (
        <section id="skills" className="container py-40">
            <h2 className="text-3xl mb-10"><span className="text-main-900 text-5xl">T</span>echnologies I use in my work</h2>
            <Slider 
                arr={['/images/skills/bootstrap.png', '/images/skills/css.png', '/images/skills/git.png', '/images/skills/html5.png', '/images/skills/javascript.png', '/images/skills/react.png', '/images/skills/sass.png']}
            />
        </section>
    );
}

export default Skills