import Lineicons from '@lineiconshq/react-lineicons';
import {
    ReactOutlined,
    VuejsOutlined,
    AngularOutlined,
    JavascriptOutlined,
    TypescriptOutlined,
    TailwindcssOutlined,
    Bootstrap5SquareOutlined,
    Css3Outlined,
    PostmanOutlined,
    ViteOutlined,
    GitOutlined,
    VsCodeOutlined,
    AdobeOutlined,
    CanvaOutlined
} from '@lineiconshq/free-icons';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import type { JSX } from 'react';

export interface LogoLoopProps {
    node: JSX.Element,
    title?: string,
    href: string
}

const skillLogo: LogoLoopProps[] = [
    {
        node: <Lineicons icon={ReactOutlined} color='#f5f5f59a' size={42} />, title: "React", href: "https://react.dev"
    },
    {
        node: <Lineicons icon={VuejsOutlined} color='#f5f5f59a' size={42} />, title: "Vue.js", href: "https://vuejs.org"
    },
    {
        node: <Lineicons icon={AngularOutlined} color='#f5f5f59a' size={42} />, title: "Angular", href: "https://angular.dev"
    },
    {
        node: <Lineicons icon={JavascriptOutlined} color='#f5f5f59a' size={42} />, title: "Javascript", href: "https://www.w3schools.com/js"
    },
    {
        node: <Lineicons icon={TypescriptOutlined} color='#f5f5f59a' size={42} />, title: "Typescript", href: "https://www.typescriptlang.org"
    },
    {
        node: <Lineicons icon={TailwindcssOutlined} color='#f5f5f59a' size={42} />, title: "TailwindCSS", href: "https://tailwindcss.com"
    },
    {
        node: <Lineicons icon={Bootstrap5SquareOutlined} color='#f5f5f59a' size={42} />, title: "Bootstrap", href: "https://getbootstrap.com"
    },
    {
        node: <Lineicons icon={Css3Outlined} color='#f5f5f59a' size={42} />, title: "CSS, SCSS", href: "https://www.w3schools.com/css"
    },
    {
        node: <Lineicons icon={PostmanOutlined} color='#f5f5f59a' size={42} />, title: "Postman", href: "https://www.postman.com"
    },
    {
        node: <Lineicons icon={ViteOutlined} color='#f5f5f59a' size={42} />, title: "Vite", href: "https://vite.dev"
    },
    {
        node: <Lineicons icon={GitOutlined} color='#f5f5f59a' size={42} />, title: "GIT", href: "https://git-scm.com"
    },
    {
        node: <Lineicons icon={VsCodeOutlined} color='#f5f5f59a' size={42} />, title: "Visual Studio Code", href: "https://code.visualstudio.com"
    },
    {
        node: <Lineicons icon={AdobeOutlined} color='#f5f5f59a' size={42} />, title: "Adobe Photoshop", href: "https://www.adobe.com"
    },
    {
        node: <Lineicons icon={CanvaOutlined} color='#f5f5f59a' size={42} />, title: "Canva", href: "https://www.canva.com"
    },
];

function addNode(skillLogo: LogoLoopProps) {
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                {skillLogo.node}
            </TooltipTrigger>
            <TooltipContent side='bottom'>
                <p>{skillLogo.title}</p>
            </TooltipContent>
        </Tooltip >
    )
}

export function skillNode(): LogoLoopProps[] {
    skillLogo.map((skillData, index) => {
        skillLogo[index].node = addNode(skillData)
    })

    return skillLogo;
}