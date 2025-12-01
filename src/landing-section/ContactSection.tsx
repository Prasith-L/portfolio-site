import AnimatedContent from "@/components/AnimatedContent"
import { useScreenSize } from "@/utils/useScreenSize"

import Lineicons from "@lineiconshq/react-lineicons"
import { Envelope1Bulk, LinkedinOutlined } from "@lineiconshq/free-icons"

export default function ContactSection() {
    const screenSize = useScreenSize().width;
    const isMobile = screenSize >= 768 ? false : true;

    return (
        <AnimatedContent
            distance={40}
            direction="vertical"
            reverse={false}
            duration={2}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            scale={1}
            threshold={0.2}
            delay={0.6}
        >
            <section className="w-xs md:w-xl mx-auto text-white">
                <h1 className="text-2xl md:text-3xl text-center mb-4">
                    Contact
                </h1>
                <div className={isMobile ? 'w-xs mx-auto text-center' : 'flex justify-between'}>
                    <p className='inline-flex items-center'>
                        <Lineicons icon={Envelope1Bulk} size={isMobile ? 24 : 32} className="mr-4" />
                        <span className="text-base md:text-xl">ps.lmtk@gmail.com</span>
                    </p>
                    <p>
                        <a href="https://www.linkedin.com/in/pslmtk/" className='inline-flex items-center' target="_blank">
                            <Lineicons icon={LinkedinOutlined} size={isMobile ? 24 : 32} className="mr-4" />
                            <span className="text-base md:text-xl">pslmtk</span>
                        </a>

                    </p>
                </div>
            </section >
        </AnimatedContent>
    )
}