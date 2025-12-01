import AnimatedContent from "@/components/AnimatedContent"

export default function EducationSection() {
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
                    <div className="text-white">
                        <h1 className="text-center md:text-left text-2xl md:text-3xl mb-4">
                            <span>
                                Education
                            </span>
                        </h1>
                    </div>
                    <div className='text-white'>
                        <div className='w-2xs md:w-full mx-auto flex justify-between py-4 border-b-2 border-indigo-500'>
                            <div>
                                <p className='text-xs md:text-lg tracking-tight'>Kasetsart University</p>
                                <p className='text-[10px] md:text-sm text-gray-300'>Bachelor of Computer Science</p>
                            </div>
                            <div className='flex items-center'>
                                <p className='tracking-tight text-xs md:text-sm'>2011 - 2016</p>
                            </div>
                        </div>
                        <div className='w-2xs md:w-full mx-auto flex justify-between py-4'>
                            <div>
                                <p className='text-xs md:text-lg tracking-tight'>Debsirin School</p>
                                <p className='text-[10px] md:text-sm text-gray-300'>High School</p>
                            </div>
                            <div className='flex items-center'>
                                <p className='tracking-tight text-xs md:text-sm'>2005 - 2011</p>
                            </div>
                        </div>
                    </div>
                </section >
            </AnimatedContent >
        </>
    )
}