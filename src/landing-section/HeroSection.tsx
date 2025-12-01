import AnimatedContent from '@/components/AnimatedContent'
import profileImg from '../assets/image/003.jpg'

const backgroundStyle = {
    backgroundImage: `url(${profileImg})`,
    backgroundPosition: `0% 100%`,
    backgroundSize: `160% 120%`
}

export default function HeroSection() {
    return (
        <>
            <AnimatedContent
                distance={120}
                direction="vertical"
                reverse={false}
                duration={2}
                ease="power3.out"
                initialOpacity={0}
                animateOpacity
                scale={1}
                threshold={0.4}
                delay={0.2}
            >
                <section className="w-xs md:w-xl mx-auto mb-16">
                    <div className="introduce text-white text-center">
                        <h1 className="text-xl md:text-4xl inline-flex items-center mb-8">
                            <div className="rounded-full size-12 md:size-20 mr-4" style={backgroundStyle}></div>
                            <span>
                                Prasith Lamuntrakool
                            </span>
                        </h1>
                        <p className='w-xs md:w-xl m-auto text-sm md:text-2xl md:tracking-tight md:text-justify'>
                            A Front-end Developer who genuinely enjoys turning creative designs into beautiful and functional user interfaces.
                            I love tackling problems to make sure the user experience is smooth and enjoyable.
                            With over 5 years of experience, I bring solid skills in modern JavaScript and frameworks like React, Vue, and Angular.
                            I'm always excited to build things that matter!
                        </p>
                    </div>
                </section >
            </AnimatedContent>
        </>
    )
}