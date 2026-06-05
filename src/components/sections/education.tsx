import { BookOpenCheck, Calendar } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

export function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-20 lg:py-24 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl mb-12 text-center">
            Education
          </h2>

          {/* Grid container: 1 column on mobile, 2 columns on medium screens and up */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 justify-center">
            {/* First Card: NIT Tiruchirapalli */}
            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">
                  National Institute of Technology - Tiruchirapalli, India
                </CardTitle>
                <CardDescription className="text-base">
                  Master of Computer Applications
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <BookOpenCheck className="h-4 w-4" />
                    <span>GPA: 8.97</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>2020 - 2023</span>
                  </div>
                </div>
                <p className="text-sm sm:text-base">
                  {/* Add your description here */}
                </p>
              </CardContent>
            </Card>

            {/* Second Card: BHU */}
            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">
                  Institute of Science, Banaras Hindu University - Varanasi,
                  India
                </CardTitle>
                <CardDescription className="text-base">
                  Bachelor of Science (Hons) in Computer Science
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <BookOpenCheck className="h-4 w-4" />
                    <span>GPA: 8.73</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>2017 - 2020</span>
                  </div>
                </div>
                <p className="text-sm sm:text-base">
                  {/* Add your description here */}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
