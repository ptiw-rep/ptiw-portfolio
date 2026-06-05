import { Github, Linkedin } from "lucide-react";
import { Link } from "../ui/link";

export function AboutMeSection() {
    return (
        <section id="about" className="py-16 sm:py-20 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <h2 className="text-3xl sm:text-4xl mb-12 text-center">About Me</h2>
                    
                    {/* Removed the grid and added mx-auto with a max-width to center the content block */}
                    <div className="mx-auto max-w-3xl space-y-6">
                        <p className="text-base sm:text-lg">
                            Software Engineer working primarily in Modem Software (Application Layer) high-performance data intensive solutions.
                        </p>
                        <p className="text-base sm:text-lg">
                            Also experienced in backend technologies including Flask, FastAPI and Python, with a strong focus on microservices, RESTful APIs, Agentic AI, RAG Systems, and SDLC AI Automations.
                        </p>
                        <p className="text-base sm:text-lg">
                            Some exciting work items (ongoing) are Radio Services (Network Monitor, Network Manager, and Radio Settings) on Data Path (AP SW over Linux) for Automotive Solutions & SaaS for Hybrid Harness (custom implementation) based Code Review System.
                        </p>
                        
                        {/* Added justify-center to keep the links centered relative to the block */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="https://github.com/ptiw-rep">
                                <Github className="mr-2 h-4 w-4" /> GitHub
                            </Link>
                            <Link href="https://www.linkedin.com/in/tparas/">
                                <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}