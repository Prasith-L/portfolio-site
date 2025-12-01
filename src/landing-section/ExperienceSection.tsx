import { useScreenSize } from '@/utils/useScreenSize';
import './ExperienceSection.css'
import AnimatedContent from '@/components/AnimatedContent';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger
} from '@/components/ui/accordion';
import workExperience from "../data/work-experience.json"

const workExperienceData = workExperience.data;

export default function ExperienceSection() {
    const screenSize = useScreenSize().width;
    const isMobile = screenSize >= 768 ? false : true;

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
                                Work Experience
                            </span>
                        </h1>
                    </div>
                    <div className='text-white'>
                        <Accordion
                            type="single"
                            collapsible
                            className="mx-auto w-2xs md:w-full">
                            {workExperienceData.map((workData, index) => (
                                <AccordionItem key={index} value={`item-${workData.id}`}>
                                    <AccordionTrigger className='accordion-trigger rounded-none'>
                                        <div className='w-full flex justify-between'>
                                            <div className='w-full  md:w-auto'>
                                                <p className='text-xs md:text-lg tracking-tight'>{workData.companyName}</p>
                                                {isMobile ? (
                                                    (<div className='flex justify-between'>
                                                        <p className='text-[10px] md:text-sm text-gray-300'>{workData.jobPosition}</p>
                                                        <p className='text-[10px] md:text-sm text-gray-300'>
                                                            {`${workData.startMonth} ${workData.startYear} - ${workData.endMonth} ${workData.endYear}`}
                                                        </p>
                                                    </div>)
                                                ) :
                                                    <p className='text-[10px] md:text-sm text-gray-300'>{workData.jobPosition}</p>
                                                }
                                            </div>
                                            <div className='flex items-center'>
                                                <p className='tracking-tight text-2xs md:text-sm'>
                                                    {isMobile ? (
                                                        <></>
                                                    ) :
                                                        (<>{`${workData.startMonth} ${workData.startYear} - ${workData.endMonth} ${workData.endYear}`}</>)
                                                    }
                                                </p>
                                            </div>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className='indent-4 text-gray-200 text-sm md:text-base bg-[#00000066]'>
                                        {workData.JobDetail.concat()}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </section >
            </AnimatedContent>
        </>
    )
}