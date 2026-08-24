import type { MetaFunction } from "react-router";
import { UIPanel } from "~/components/ui/UIPanel";
import {
    BookOpenIcon,
    ChatBubbleLeftRightIcon,
    BriefcaseIcon,
    NewspaperIcon,
    ShoppingCartIcon,
    RocketLaunchIcon,
    CodeBracketIcon,
    AcademicCapIcon,
    QuestionMarkCircleIcon,
    CubeTransparentIcon,
    UsersIcon,
    WrenchScrewdriverIcon
} from "@heroicons/react/24/outline";

export const meta: MetaFunction = () => {
    return [
        { title: "RoboCloud Hub | Robotics Learning Platform | Darsh Menon" },
        {
            name: "description",
            content: "RoboCloud Hub - A comprehensive robotics ecosystem platform featuring 475+ learning guides, DSA & interview prep, community forums, a job board, and a marketplace for robotics engineers and enthusiasts. Built by Darsh Menon."
        },
        { name: "keywords", content: "RoboCloud Hub, Robotics Platform, Robotics Jobs, Robotics Learning, Robotics Community, DSA Interview Prep, ROS 2, Autonomous Systems, Darsh Menon" },
        // Open Graph
        { property: "og:title", content: "RoboCloud Hub | Robotics Learning Platform" },
        { property: "og:description", content: "A comprehensive robotics ecosystem platform featuring learning paths, community forums, job board, and marketplace." },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://darshmenon.github.io/robocloud-hub" },
        { property: "og:image", content: "https://darshmenon.github.io/assets/seo/robocloud_preview_v2.png" },
        { property: "og:image:secure_url", content: "https://darshmenon.github.io/assets/seo/robocloud_preview_v2.png" },
        { property: "og:image:type", content: "image/png" },
        { property: "og:image:alt", content: "RoboCloud Hub Interface" },
        // Twitter Card
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "RoboCloud Hub | Robotics Learning Platform" },
        { name: "twitter:description", content: "A comprehensive robotics ecosystem platform featuring learning paths, community forums, and job board." },
        { name: "twitter:image", content: "https://darshmenon.github.io/assets/seo/robocloud_preview_v2.png" },
        { name: "twitter:image:alt", content: "RoboCloud Hub Dashboard Preview" },
        { property: "og:site_name", content: "RoboCloud Hub" },
        { name: "twitter:site", content: "@darsh_menon" },
        { name: "twitter:creator", content: "@darsh_menon" },
    ];
};

const features = [
    {
        title: "Learning Paths & Concepts Hub",
        description: "35+ structured concept tracks and 475+ in-depth guides covering ROS 2, Nav2, MoveIt 2, SLAM, computer vision, and modern robot learning (VLA, world models, and more).",
        status: "Live",
        Icon: BookOpenIcon
    },
    {
        title: "DSA & Interview Prep",
        description: "Coding practice by topic, company-specific mock interviews, flashcards, and spaced-repetition review built for robotics and software engineering interviews.",
        status: "Live",
        Icon: CodeBracketIcon
    },
    {
        title: "Quizzes, Flashcards & SRS",
        description: "5,000+ quiz questions, spaced-repetition flashcards, and a glossary of 1,600+ terms to drill robotics and CS fundamentals until they stick.",
        status: "Live",
        Icon: QuestionMarkCircleIcon
    },
    {
        title: "URDF Lab & 3D Viewer",
        description: "A 40+ model URDF catalog with an in-browser 3D lab: live inverse kinematics, motion planning, and drive/WASD control, plus upload your own robot model.",
        status: "Live",
        Icon: CubeTransparentIcon
    },
    {
        title: "Community & Reading Clubs",
        description: "Discussion boards, reading clubs, and a leaderboard to connect with robotics engineers, share projects, and collaborate on research.",
        status: "Live",
        Icon: ChatBubbleLeftRightIcon
    },
    {
        title: "Job Board",
        description: "Search and post the latest opportunities in robotics, automation, and autonomous systems from companies worldwide.",
        status: "Live",
        Icon: BriefcaseIcon
    },
    {
        title: "Marketplace",
        description: "Buy and sell robotics parts, sensors, actuators, and development kits from trusted sellers in the community.",
        status: "Live",
        Icon: ShoppingCartIcon
    },
    {
        title: "Project Showcase",
        description: "Showcase your robotics projects to the community and get feedback from experienced engineers.",
        status: "Live",
        Icon: RocketLaunchIcon
    },
    {
        title: "Interactive Robotics Tools",
        description: "83+ browser tools: unit converters, TF and costmap visualizers, and simulation-stack comparisons across ROS 2, RL, sim-to-real, and photoreal vision pipelines.",
        status: "Live",
        Icon: WrenchScrewdriverIcon
    }
];

export default function RoboCloudHub() {
    return (
        <div className="container mx-auto px-6 py-12 space-y-12">
            {/* JSON-LD Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "WebApplication",
                        "name": "RoboCloud Hub",
                        "description": "A comprehensive robotics ecosystem platform featuring learning paths, community forums, job board, and marketplace",
                        "url": "https://robocloud-dashboard.vercel.app/",
                        "applicationCategory": "EducationalApplication",
                        "operatingSystem": "Web",
                        "author": {
                            "@type": "Person",
                            "name": "Darsh Menon"
                        },
                        "offers": {
                            "@type": "Offer",
                            "price": "0",
                            "priceCurrency": "USD"
                        },
                        "dateModified": "2026-08-24",
                        "publisher": {
                            "@type": "Person",
                            "name": "Darsh Menon",
                            "url": "https://darshmenon.github.io"
                        }
                    })
                }}
            />

            <section className="space-y-6">
                <div className="flex items-center gap-4">
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-300 to-primary-500">
                        ROBOCLOUD HUB
                    </h1>
                    <span className="px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-sm font-medium">
                        Live
                    </span>
                </div>
                <p className="text-xl text-gray-300 max-w-3xl leading-relaxed">
                    The Future of Robotics Collaboration. A unified platform for learning, interview prep, jobs, and
                    career growth in the robotics industry &mdash; with 475+ in-depth guides, a job board, a marketplace,
                    and 14K+ monthly readers. Built with React, Node.js, and powered by a passionate community.
                </p>
                <a
                    href="https://robocloud-dashboard.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-8 py-4 bg-primary-800 hover:bg-primary-900 text-white rounded-full text-lg font-bold transition-all transform hover:scale-105 shadow-lg hover:shadow-primary-700/25"
                >
                    Visit RoboCloud Hub <span className="ml-2">→</span>
                </a>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature) => (
                    <UIPanel key={feature.title} className="h-full">
                        <div className="flex items-start justify-between mb-4">
                            <feature.Icon className="h-8 w-8 text-primary-400" />
                            <span className={`px-2 py-1 rounded text-xs font-medium ${feature.status === 'Live'
                                ? 'bg-green-500/20 text-green-400'
                                : 'bg-yellow-500/20 text-yellow-400'
                                }`}>
                                {feature.status}
                            </span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            {feature.description}
                        </p>
                    </UIPanel>
                ))}
            </div>

            {/* Stats Section */}
            <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {[
                    { label: "Monthly Readers", value: "14K+", Icon: UsersIcon },
                    { label: "Concept Tracks", value: "35+", Icon: BookOpenIcon },
                    { label: "In-Depth Guides", value: "475+", Icon: NewspaperIcon },
                    { label: "Glossary Terms", value: "1,600+", Icon: AcademicCapIcon },
                    { label: "Quiz Questions", value: "5,000+", Icon: QuestionMarkCircleIcon }
                ].map((stat) => (
                    <UIPanel key={stat.label} className="text-center">
                        <stat.Icon className="h-8 w-8 mx-auto mb-2 text-primary-400" />
                        <div className="text-2xl font-bold text-primary-400">{stat.value}</div>
                        <div className="text-sm text-gray-400">{stat.label}</div>
                    </UIPanel>
                ))}
            </section>

            <section className="mt-12 text-center">
                <p className="text-gray-400 max-w-2xl mx-auto">
                    RoboCloud Hub is my passion project to create a comprehensive ecosystem for robotics enthusiasts,
                    students, and professionals. Join our growing community today!
                </p>
            </section>
        </div>
    );
}
