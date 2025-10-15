import Image from "next/image"
import arr from "./ProjectsArr"
import Link from "next/link"


function ProjectsSection(){
    return(
        <section className="container">
            <h2 className="font-bold text-5xl"> All Projects </h2>
            <p className="mt-3">Browse our collection of projects</p>
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 gap-y-15 my-5">
                {

                    arr.map((item, index) =>(
                        <article key={index} className="group flex flex-col pb-5">
                            <div className="relative overflow-hidden h-90 rounded-t-4xl">
                                <Image src={item.img} alt="" className="object-cover group-hover:scale-110 group-hover:rotate-3 duration-1000" fill />
                            </div>
                            <div className="mt-3">
                                <h3 className="font-bold text-2xl">{item.title}</h3>
                                <p className="my-2">{item.body.slice(0, 100)}{item.body.length > 100 && "..."} </p>
                            </div>
                            <div className="flex items-center gap-5 mt-auto">
                                <Link href=""> <button className="btn">Read More</button> </Link>
                                <Link href={item.link} target="_blank"> <button className="btn bg-transparent border-1 border-main-500 hover:bg-main-500">Demo</button> </Link>
                            </div>
                        </article>
                    ))
                }
            </section>
        </section>
    )
}

export default ProjectsSection