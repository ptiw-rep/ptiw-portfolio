import { Mail, MapPin } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";

export function HeroSection() {
  function scrollToSection(sectionId: string) {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="py-16 sm:py-20 lg:py-24 text-center bg-linear-to-br from-background to-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl sm:text-4xl mb-12 text-center">
            Modem Software & AI Backend Engineer
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Modem (R&D) & SDLC AI Engineer
          </p>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8">
            <Badge variant="secondary" className="text-sm">
              CPP
            </Badge>
            <Badge variant="secondary" className="text-sm">
              Data Path
            </Badge>
            <Badge variant="secondary" className="text-sm">
              System Software
            </Badge>
            <Badge variant="secondary" className="text-sm">
              Python
            </Badge>
            <Badge variant="secondary" className="text-sm">
              Agentic AI
            </Badge>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => scrollToSection("about")}
            >
              Learn More
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto hidden"
              onClick={() => scrollToSection("contact")}
            >
              <Mail className="mr-2 h-4 w-4" />
              Contact Me
            </Button>
          </div>

          {/* 1. Added max-w-lg and mx-auto to prevent boxes from stretching too wide */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
            {/* Box 1: Email */}
            <Card>
              {/* 2. Changed pt-6 to py-3 px-4 to make the box vertically shorter and compact */}
              <CardContent className="py-3 px-4 flex items-center justify-center gap-3">
                <Mail className="h-5 w-5 text-muted-foreground shrink-0" />
                <span className="break-all text-sm sm:text-base">
                  tiwari14paras@gmail.com
                </span>
              </CardContent>
            </Card>

            {/* Box 2: Location */}
            <Card>
              <CardContent className="py-3 px-4 flex items-center justify-center gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground shrink-0" />
                <span className="text-sm sm:text-base">
                  Bangalore, KA - India
                </span>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
