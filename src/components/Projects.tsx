
import { ExternalLink, Github, Info, FileText } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const projects = [
  {
    title: "🤖 Auto PR Review System",
    description: "An intelligent, microservices-based automated code review system that leverages AI to analyze GitHub Pull Requests in real-time. Provides comprehensive code analysis including style checks, bug detection, performance optimization suggestions, and best practice recommendations.",
    features: [
      "AI-powered automated PR analysis with Groq LLM integration",
      "Microservices architecture with FastAPI Gateway and Django backend",
      "Asynchronous task processing using Celery and Redis",
      "Real-time code analysis for style, bugs, performance, and best practices",
      "Support for both public and private GitHub repositories",
      "Persistent result storage with task tracking and status monitoring",
      "RESTful API design with comprehensive error handling",
      "Scalable architecture supporting concurrent PR analyses"
    ],
    technologies: [
      "Python", 
      "Django 5.1.5", 
      "FastAPI", 
      "Celery 5.4.0", 
      "Redis 5.2.1", 
      "Groq API", 
      "GitHub API", 
      "SQLite",
      "Django REST Framework",
      "httpx"
    ],
    links: {
      github: null,
      live: null,
      documentation: "/PROJECT_DOCUMENTATION.md"
    },
    period: "2024"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 flex items-center">
          <span className="text-primary mr-2"></span> Featured Projects
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="project-card h-full flex flex-col">
              <CardContent className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <span className="text-xs text-muted-foreground">{project.period}</span>
                </div>
                
                <p className="text-muted-foreground mb-4">
                  {project.description}
                </p>
                
                <div className="mb-4">
                  <h4 className="font-medium mb-2 flex items-center">
                    <Info className="h-4 w-4 mr-1" /> Key Features
                  </h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    {project.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, idx) => (
                    <Badge key={idx} variant="outline" className="bg-secondary/50">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              
              <CardFooter className="p-6 pt-0 border-t flex justify-end gap-3">
                <TooltipProvider>
                  {project.links.github && (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <a 
                          href={project.links.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-2 rounded-full hover:bg-secondary transition-colors"
                        >
                          <Github className="h-5 w-5" />
                        </a>
                      </TooltipTrigger>
                      <TooltipContent>View source code</TooltipContent>
                    </Tooltip>
                  )}
                  
                  {project.links.live && (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <a 
                          href={project.links.live} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-2 rounded-full hover:bg-secondary transition-colors"
                        >
                          <ExternalLink className="h-5 w-5" />
                        </a>
                      </TooltipTrigger>
                      <TooltipContent>View live project</TooltipContent>
                    </Tooltip>
                  )}

                  {project.links.documentation && (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <a 
                          href={project.links.documentation} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-2 rounded-full hover:bg-secondary transition-colors"
                        >
                          <FileText className="h-5 w-5" />
                        </a>
                      </TooltipTrigger>
                      <TooltipContent>View documentation</TooltipContent>
                    </Tooltip>
                  )}
                </TooltipProvider>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
