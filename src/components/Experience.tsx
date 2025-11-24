
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const experiences = [
  {
    id: "markytics",
    company: "Markytics.Ai ",
    role: "Backend Developer ( Intern ) ",
    location: "Pune, MH",
    type: "Internship",
    period: "Oct 2025 - Present",
    responsibilities: [
      "Designed and improved prompt templates and LLM workflows, increasing response accuracy and reducing manual intervention.",
      "Implemented scalable REST APIs using Django, FastAPI, and Starlette, enabling high-performance async communication flows.",
      "Engineered backend logic for voice-call automation, customer follow-ups, and workflow updates integrated with enterprise banking systems.",
      "Led performance improvements for the Instas.ai AI agent, applying prompt engineering and backend workflow enhancements to increase accuracy from 64% to 93%, significantly improving customer interaction quality for banking use cases.",
    ],
    technologies: ["Python", "Django", "PostgreSQL", "FastAPI", "Starlette", "AI Agent", "Prompt Engineering"],
  },
  {
    id: "Stackie",
    company: "Stackie Software Solutions",
    role: "Backend Developer ( Intern )",
    location: "Pune, MH",
    type: "Internship",
    period: "Jan 2025 - Sept 2025",
    responsibilities: [
      "Implemented secure authentication and authorization workflows in Django, strengthening system security and improving user experience.",
      "Developed reusable Django and API modules, accelerating development for multiple internal projects and reducing implementation time by 20%.",
    ],
    technologies: ["Python", "Django", "MySQL", "RESTful APIs"],
  },
];

const Experience = () => {
  const [activeTab, setActiveTab] = useState("markytics");

  return (
    <section id="experience" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 flex items-center">
          <span className="text-primary mr-2"></span> Professional Experience
        </h2>

        <Tabs defaultValue="markytics" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-8 grid grid-cols-2 w-full max-w-md">
            {experiences.map((exp) => (
              <TabsTrigger key={exp.id} value={exp.id} className="text-sm md:text-base">
                {exp.company}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {experiences.map((exp) => (
            <TabsContent key={exp.id} value={exp.id} className="animate-fadeIn">
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold">{exp.role}</h3>
                      <p className="text-muted-foreground">{exp.company} | {exp.location}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline">{exp.type}</Badge>
                        <span className="text-sm text-muted-foreground">{exp.period}</span>
                      </div>
                    </div>
                    
                    <ul className="list-disc list-outside ml-5 space-y-3">
                      {exp.responsibilities.map((responsibility, idx) => (
                        <li key={idx} className="text-muted-foreground">
                          {responsibility}
                        </li>
                      ))}
                    </ul>
                    
                    <div className="mt-4">
                      <p className="font-medium mb-2">Technologies used:</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, idx) => (
                          <Badge key={idx} variant="secondary">{tech}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default Experience;
