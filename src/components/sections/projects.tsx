import { Github } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { Link } from "../ui/link";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl sm:text-4xl mb-12 text-center">Projects</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle className="text-lg text-center">web-md</CardTitle>
                <CardDescription className="text-center">
                  Web to Markdown converter
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col pb-4">
                <p className="text-sm text-muted-foreground mb-4 flex-1">
                  A high-performance FastAPI service that converts web pages
                  into clean, structured Markdown. It uses Playwright for
                  headless rendering to handle JavaScript-heavy sites, with
                  built-in asset localization.
                </p>
                <div className="flex flex-wrap gap-2 mb-4 justify-center">
                  <Badge variant="secondary">Python</Badge>
                  <Badge variant="secondary">FastAPI</Badge>
                  <Badge variant="secondary">Playwright</Badge>
                  <Badge variant="secondary">Markdown</Badge>
                </div>
                <div className="flex justify-center mt-4">
                  <Link
                    href="https://github.com/ptiw-rep/web-md"
                    className="text-xs px-3 py-1.5"
                  >
                    <Github className="mr-1.5 h-3.5 w-3.5" />
                    Code
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle className="text-lg text-center">
                  RAG-n-Rock
                </CardTitle>
                <CardDescription className="text-center">
                  RAG chat application
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col pb-4">
                <p className="text-sm text-muted-foreground mb-4 flex-1">
                  A lightweight, production-ready RAG chat application. Upload
                  files, ask questions, and get context-aware answers powered by
                  local LLMs using hybrid retrieval and vector databases.
                </p>
                <div className="flex flex-wrap gap-2 mb-4 justify-center">
                  <Badge variant="secondary">Python</Badge>
                  <Badge variant="secondary">FastAPI</Badge>
                  <Badge variant="secondary">LangChain</Badge>
                  <Badge variant="secondary">ChromaDB</Badge>
                  <Badge variant="secondary">Ollama</Badge>
                </div>
                <div className="flex justify-center mt-4">
                  <Link
                    href="https://github.com/ptiw-rep/rag-n-rock"
                    className="text-xs px-3 py-1.5"
                  >
                    <Github className="mr-1.5 h-3.5 w-3.5" />
                    Code
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle className="text-lg text-center">TDD Agent</CardTitle>
                <CardDescription className="text-center">
                  AI-powered TDD workflow
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col pb-4">
                <p className="text-sm text-muted-foreground mb-4 flex-1">
                  An AI-powered Test-Driven Development workflow using LangGraph
                  and Ollama. Features automated planning, test generation
                  before implementation, and human-in-the-loop checkpoints.
                </p>
                <div className="flex flex-wrap gap-2 mb-4 justify-center">
                  <Badge variant="secondary">Python</Badge>
                  <Badge variant="secondary">LangGraph</Badge>
                  <Badge variant="secondary">Ollama</Badge>
                  <Badge variant="secondary">AI</Badge>
                </div>
                <div className="flex justify-center mt-4">
                  <Link
                    href="https://github.com/ptiw-rep/tdd-agent"
                    className="text-xs px-3 py-1.5"
                  >
                    <Github className="mr-1.5 h-3.5 w-3.5" />
                    Code
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
