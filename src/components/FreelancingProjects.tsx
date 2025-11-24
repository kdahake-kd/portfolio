import { useState } from "react";
import { ExternalLink, Github, Info, Users, Database, Code, Shield, BarChart3, X, Calendar, Building2 } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

const freelancingProjects = [
  {
    title: "🕉️ Devotee Caring System",
    subtitle: "Spiritual Progress Tracking Platform",
    description: "A comprehensive full-stack web application for ISKCON devotees to track daily, weekly, and monthly spiritual activities including chanting rounds, attendance, reading habits, and spiritual growth analytics.",
    category: "Full-Stack Development",
    client: "ISKCON Community",
    period: "2024",
    features: [
      "Daily activity tracking (hearing, reading, chanting rounds)",
      "Weekly progress calendar with visual indicators",
      "Monthly spiritual milestones and book completion tracking",
      "QR code quick entry system (no login required)",
      "Bhagavad-gītā shloka search with Sanskrit text",
      "Comprehensive spiritual growth dashboard with statistics",
      "Admin dashboard with analytics and devotee management",
      "Real-time filtering by date, week, month, or year"
    ],
    technologies: {
      backend: ["Django 4.1+", "Django REST Framework", "JWT Authentication", "PostgreSQL"],
      frontend: ["React 19.2", "Vite", "React Router DOM", "Recharts", "Axios"],
      tools: ["QR Code Generation", "File Upload", "Date-fns", "CORS"]
    },
    highlights: [
      "10,000+ lines of code",
      "30+ API endpoints",
      "20+ React components",
      "JWT-based authentication system",
      "Token-based QR code entry (1-year expiration)",
      "Interactive analytics with charts"
    ],
    stats: {
      components: "20+",
      endpoints: "30+",
      models: "4",
      linesOfCode: "10,000+"
    },
    links: {
      github: null,
      live: null,
      documentation: "/devotee_caring_system.md"
    }
  },
  {
    title: "📚 GoodLuck Library Seat Booking System",
    subtitle: "Library Management & Seat Booking Platform",
    description: "A comprehensive full-stack web application for managing library seat bookings, student registrations, and facility management. Digitized the manual booking process with real-time seat availability, OTP-based authentication, payment tracking, and an intuitive admin dashboard.",
    category: "Full-Stack Development",
    client: "Library Management Company",
    period: "2024",
    features: [
      "OTP-based mobile verification for secure authentication",
      "Dynamic seat booking system with real-time availability",
      "Multiple hall types (AC/Non-AC) and seat categories (VIP/Non-VIP)",
      "Location-based booking (multiple library locations)",
      "Monthly payment tracking and defaulter management",
      "Student complaint management system",
      "Interactive facilities showcase (8 key facilities)",
      "Comprehensive admin dashboard with Django admin panel"
    ],
    technologies: {
      backend: ["Django 4.1", "Django REST Framework", "JWT Authentication", "SQLite3"],
      frontend: ["React 19.1.0", "Vite 7.0.4", "React Router DOM 7.8.2", "Tailwind CSS 3.4.17"],
      tools: ["DRF Spectacular (Swagger)", "React Icons", "React Intersection Observer", "File Upload"]
    },
    highlights: [
      "Digital transformation from manual to digital booking",
      "80% reduction in booking time",
      "OTP-based secure mobile authentication",
      "Real-time seat availability checking",
      "Complete payment and defaulter tracking system",
      "Production-ready with API documentation"
    ],
    stats: {
      components: "15+",
      endpoints: "25+",
      models: "8",
      linesOfCode: "8,000+"
    },
    links: {
      github: null,
      live: null,
      documentation: "/LIBRARY_SEAT_BOOKING_PROJECT.md"
    }
  }
];

const FreelancingProjects = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const openProject = (index: number) => {
    setSelectedProject(index);
  };

  const closeProject = () => {
    setSelectedProject(null);
  };

  return (
    <section id="freelancing_projects" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4 flex items-center">
          <span className="text-primary mr-2">•</span> Freelancing Project Deliver
        </h2>
        
        <p className="text-muted-foreground mb-10 max-w-3xl">
          Real-world projects delivered for clients, showcasing full-stack development capabilities, 
          complex problem-solving, and production-ready solutions built from scratch.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {freelancingProjects.map((project, index) => (
            <Card 
              key={index} 
              className="project-card h-full flex flex-col border hover:border-primary/50 transition-all cursor-pointer hover:shadow-lg"
              onClick={() => openProject(index)}
            >
              <CardHeader className="pb-3 p-4">
                <div className="mb-2">
                  <CardTitle className="text-lg mb-1 line-clamp-2 leading-tight">{project.title}</CardTitle>
                  <CardDescription className="text-xs font-medium text-primary line-clamp-1">
                    {project.subtitle}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Users className="h-3 w-3" />
                  <span className="truncate">{project.client}</span>
                </div>
              </CardHeader>
              
              <CardContent className="flex-grow space-y-3 p-4 pt-0">
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                  {project.description}
                </p>
                
                <div className="grid grid-cols-2 gap-2 p-2 bg-muted/50 rounded text-xs">
                  <div className="flex items-center gap-1.5">
                    <Code className="h-3 w-3 text-primary flex-shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[10px] text-muted-foreground">Components</div>
                      <div className="font-semibold truncate">{project.stats.components}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Database className="h-3 w-3 text-primary flex-shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[10px] text-muted-foreground">Endpoints</div>
                      <div className="font-semibold truncate">{project.stats.endpoints}</div>
                    </div>
                  </div>
                </div>

                <div className="text-center pt-1">
                  <span className="text-xs text-primary font-medium">Click for details →</span>
                </div>
              </CardContent>
              
              <CardFooter className="pt-3 pb-4 px-4 border-t flex justify-between items-center">
                <Badge variant="secondary" className="text-[10px] px-2 py-0.5">
                  {project.category.split(' ')[0]}
                </Badge>
                <Badge variant="outline" className="text-[10px] px-2 py-0.5">
                  {project.period}
                </Badge>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-muted-foreground max-w-2xl mx-auto">
            These projects represent real-world solutions delivered to clients, demonstrating 
            end-to-end development capabilities from requirements gathering to deployment.
          </p>
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject !== null && (
        <Dialog open={selectedProject !== null} onOpenChange={closeProject}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-3xl mb-2">
                {freelancingProjects[selectedProject].title}
              </DialogTitle>
              <DialogDescription className="text-lg text-primary font-medium">
                {freelancingProjects[selectedProject].subtitle}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-4">
              {/* Project Info */}
              <div className="flex flex-wrap items-center gap-4 p-4 bg-secondary/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">{freelancingProjects[selectedProject].client}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span className="text-sm">{freelancingProjects[selectedProject].period}</span>
                </div>
                <span>•</span>
                <Badge variant="secondary">
                  {freelancingProjects[selectedProject].category}
                </Badge>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-semibold text-lg mb-2">Project Overview</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {freelancingProjects[selectedProject].description}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary" />
                  Key Features
                </h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  {freelancingProjects[selectedProject].features.map((feature, idx) => (
                    <li key={idx} className="leading-relaxed">{feature}</li>
                  ))}
                </ul>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Code className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Components</div>
                    <div className="font-semibold text-lg">{freelancingProjects[selectedProject].stats.components}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Database className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">API Endpoints</div>
                    <div className="font-semibold text-lg">{freelancingProjects[selectedProject].stats.endpoints}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Database Models</div>
                    <div className="font-semibold text-lg">{freelancingProjects[selectedProject].stats.models}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <BarChart3 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Lines of Code</div>
                    <div className="font-semibold text-lg">{freelancingProjects[selectedProject].stats.linesOfCode}</div>
                  </div>
                </div>
              </div>

              {/* Technology Stack */}
              <div>
                <h3 className="font-semibold text-lg mb-4">Technology Stack</h3>
                <div className="space-y-4">
                  <div>
                    <span className="text-sm font-medium text-muted-foreground">Backend:</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {freelancingProjects[selectedProject].technologies.backend.map((tech, idx) => (
                        <Badge key={idx} variant="outline" className="bg-background text-sm py-1 px-3">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-muted-foreground">Frontend:</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {freelancingProjects[selectedProject].technologies.frontend.map((tech, idx) => (
                        <Badge key={idx} variant="outline" className="bg-background text-sm py-1 px-3">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-muted-foreground">Tools & Libraries:</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {freelancingProjects[selectedProject].technologies.tools.map((tech, idx) => (
                        <Badge key={idx} variant="outline" className="bg-background text-sm py-1 px-3">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Highlights */}
              <div className="p-5 bg-primary/5 rounded-lg border border-primary/20">
                <h3 className="font-semibold text-lg mb-3">Project Highlights</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  {freelancingProjects[selectedProject].highlights.map((highlight, idx) => (
                    <li key={idx} className="leading-relaxed">{highlight}</li>
                  ))}
                </ul>
              </div>

              {/* Action Links */}
              <div className="flex flex-wrap gap-3 pt-4 border-t">
                {freelancingProjects[selectedProject].links.github && (
                  <Button asChild variant="outline">
                    <a 
                      href={freelancingProjects[selectedProject].links.github!} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Github className="h-4 w-4" />
                      View Source Code
                    </a>
                  </Button>
                )}
                {freelancingProjects[selectedProject].links.live && (
                  <Button asChild variant="outline">
                    <a 
                      href={freelancingProjects[selectedProject].links.live!} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <ExternalLink className="h-4 w-4" />
                      View Live Project
                    </a>
                  </Button>
                )}
                {freelancingProjects[selectedProject].links.documentation && (
                  <Button asChild>
                    <a 
                      href={freelancingProjects[selectedProject].links.documentation!} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Info className="h-4 w-4" />
                      View Documentation
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
};

export default FreelancingProjects;

