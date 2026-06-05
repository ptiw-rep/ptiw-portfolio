import { MapPinCheckInside, Calendar } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";

export function WorkExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl sm:text-4xl mb-12 text-center">
            Work Experience
          </h2>
          <div className="space-y-6 sm:space-y-8">
            
            {/* Card 1: Associate Staff Engineer */}
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-lg sm:text-xl">
                      Associate Staff Engineer
                    </CardTitle>
                    <CardDescription className="text-base">
                      Samsung Semiconductor (SSIR)
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPinCheckInside className="h-4 w-4" />
                    <span>Bangalore, India</span>
                    <Calendar className="h-4 w-4" />
                    <span>April 2025 - Present</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm sm:text-base mb-4">
                  <li>
                    • <b>Telephony Framework Development (Ongoing):</b> Developing an oFono equivalent middleware enabling communication between Linux applications (Application Processor) and the RIL Modem, facilitating interaction with Modem Control Level applications on the Control Processor; automated requirement gathering using call flow based Code RAG (isolated setup) and AI pipelines to generate SRS, reducing an estimated 3 month effort to 2 weeks.
                  </li>
                  <li>
                    • <b>SE Agent Platform:</b> Designed and built an AI agent system integrating heterogeneous legacy and AI tools, with a scalable microservices based agentic backend for client-server interaction using the AG-UI protocol; led end-to-end backend design, implementation, and testing (G-ADK on FastAPI), implemented SSO authentication and Nginx based load balancing, and mentored an intern (6 months) on frontend and middleware (CopilotKit) integration.
                  </li>
                  <li>
                    • <b>Jira Lens:</b> Developed a Jenkins and HTTP based analysis tool for custom, user instruction oriented insights on Jira issues; implemented secure Jira REST API integration, intelligent user query to JQL conversion via custom context engineering, and a data pipeline transforming Jira issues into context rich analysis queries, with automated scheduling and email notifications.
                  </li>
                  <li>
                    • <b>Horizontal Expansion Detection:</b> Developed a custom RAG based Horizontal Expansion detection system across Perforce branches, using incremental sync for description index updates and embeddings-based similarity search with reranking to identify relevant changelists; integrated P4 REST APIs, ChromaDB, and local CL metadata processing for efficient generation, storage, and retrieval.
                  </li>
                </ul>
                {/* Added mb-6 here for bottom spacing */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <Badge variant="outline">Linux</Badge>
                  <Badge variant="outline">Python</Badge>
                  <Badge variant="outline">RAG</Badge>
                  <Badge variant="outline">FastAPI</Badge>
                  <Badge variant="outline">G-ADK</Badge>
                  <Badge variant="outline">CopilotKit</Badge>
                  <Badge variant="outline">Jenkins</Badge>
                  <Badge variant="outline">ChromaDB</Badge>
                  <Badge variant="outline">Perforce</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Card 2: Engineer (Korea) */}
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-lg sm:text-xl">
                      Engineer
                    </CardTitle>
                    <CardDescription className="text-base">
                      Samsung Semiconductor (DSK)
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPinCheckInside className="h-4 w-4" />
                    <span>Gyeonggi-do, Korea</span>
                    <Calendar className="h-4 w-4" />
                    <span>September 2024 - November 2024</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm sm:text-base mb-4">
                  <li>
                    • <b>AI Platform Development:</b> Designed and developed an AI system providing a unified interface for session based multimodal LLM and RAG interactions; implemented a microservices based backend using FastAPI and MongoDB, including token based session management and a centralized feedback service.
                  </li>
                </ul>
                {/* Added mb-6 here for bottom spacing */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <Badge variant="outline">Python</Badge>
                  <Badge variant="outline">FastAPI</Badge>
                  <Badge variant="outline">MongoDB</Badge>
                  <Badge variant="outline">LLM</Badge>
                  <Badge variant="outline">RAG</Badge>
                  <Badge variant="outline">Microservices</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Card 3: Engineer (Bangalore) */}
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-lg sm:text-xl">
                      Engineer
                    </CardTitle>
                    <CardDescription className="text-base">
                      Samsung Semiconductor (SSIR)
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPinCheckInside className="h-4 w-4" />
                    <span>Bangalore, India</span>
                    <Calendar className="h-4 w-4" />
                    <span>August 2023 - March 2025</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm sm:text-base mb-4">
                  <li>
                    • <b>IMS Service Commercial Development:</b> Implemented IMS service features for Automotive and Android platform, addressing dual stack networking, multi-operator support, IPC design, and IMS registration issues while managing end-to-end requirements, development, testing, and integration.
                  </li>
                  <li>
                    • <b>UT over GTest Framework:</b> As part of a team effort, set up the unit testing framework and integrated it with the CMake based build system using GTest, improving test coverage from 0% to over 90% functional coverage and 85% line coverage.
                  </li>
                  <li>
                    • <b>Seat Plus Plus:</b> Streamlit and Postgres based Seat Management Application, initially developed as a PoC during ramp up; improved for production and replaced the existing FMS System for 4 floors across SSIR.
                  </li>
                </ul>
                {/* Added mb-6 here for bottom spacing */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <Badge variant="outline">C++</Badge>
                  <Badge variant="outline">Android</Badge>
                  <Badge variant="outline">GTest</Badge>
                  <Badge variant="outline">CMake</Badge>
                  <Badge variant="outline">Streamlit</Badge>
                  <Badge variant="outline">PostgreSQL</Badge>
                  <Badge variant="outline">IPC</Badge>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </section>
  );
}