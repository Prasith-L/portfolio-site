import AnimatedContent from '@/components/AnimatedContent';
import LogoLoop from '@/components/LogoLoop';
import { skillNode } from '@/utils/tooltipRender';

export default function SkillSection() {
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
                                Skills & Tools
                            </span>
                        </h1>
                    </div>
                    <div className='text-white'>
                        <div>
                            {/* Basic horizontal loop */}
                            <LogoLoop
                                logos={skillNode()}
                                speed={20}
                                direction="left"
                                gap={20}
                                hoverSpeed={0}
                                logoHeight={80}
                                scaleOnHover
                                ariaLabel="Skills & Tools"
                            />
                        </div>
                    </div>
                </section >
            </AnimatedContent >
        </>
    )
}