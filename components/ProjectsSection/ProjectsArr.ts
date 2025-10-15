type Project = {
    title: string,
    body: string,
    tools: string[],
    category: string,
    img: string,
    link: string
}

const arr: Project[] =  [
    {   title: 'E-commerce Website', 
        body: 'I developed a responsive e-commerce website using React and Tailwind CSS. The project features product browsing, authentication, and wishlist management. TanStack Query was used for efficient data fetching, Formik for form handling, Swiper.js for interactive sliders, and Context API for managing global state.',
        tools: ['React', 'Tailwind', 'Tanstack Query', 'formik', 'swiper.js', 'contextApi'], 
        category: 'ecommerce', 
        img: '/images/projects/ecommerce.png', 
        link: 'https://easy-buy-eight.vercel.app/'
    },
]

export default arr