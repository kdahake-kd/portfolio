
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

const About = () => {
  const [tab, setTab] = useState<"about" | "education">("about");

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 flex items-center">
          <span className="text-primary mr-2"></span> About Me
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-3 space-y-4">
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setTab("about")}
                className={`px-4 py-2 font-medium transition-all ${
                  tab === "about"
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                About
              </button>
              <button
                onClick={() => setTab("education")}
                className={`px-4 py-2 font-medium transition-all ${
                  tab === "education"
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Education
              </button>
            </div>

            {tab === "about" && (
              <div className="space-y-4 animate-fadeIn">
                <p>
                  Hello! I'm Kiran, a Python Backend Developer with a strong passion for building scalable, 
                  reliable, and intelligent backend systems. My journey in technology began during my Diploma and 
                  continued through my Bachelor’s where I discovered my love for solving real-world problems through clean,
                   efficient code.
                </p>
                
                <p>
                  Currently, I am working as a Backend Developer Intern at Markytics.ai, where I contribute to building AI-driven solutions
                   for banks and financial institutions. My work includes developing AI agents, crafting high-quality prompts, and building 
                   robust backend services using Django, FastAPI, Starlette, and PostgreSQL. I also get to work across multiple areas—from 
                   API development to AI automation—which helps me grow every day.
                </p>
                
                <p>
                  My expertise lies in backend technologies like Python, Django, and AWS, but I'm also 
                  comfortable working with Data Engineering and Data Analytics  when needed.
                </p>
                
                <p>
                  Outside of my internship, I work on personal and freelance projects. 
                  I’m always excited about learning new technologies, exploring AI-driven solutions, and 
                  contributing to projects that create meaningful impact.
                </p>
              </div>
            )}

            {tab === "education" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-l-2 border-primary pl-4">
                  <h3 className="font-semibold text-lg">Bachelor of Engineering, Information Technology</h3>
                  <p className="text-muted-foreground">Vishwakarma Institute of Information Technology</p>
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-sm text-muted-foreground">Oct 2022 - May 2025</p>
                    <Badge>CGPA: 8.9</Badge>
                  </div>
                </div>
                
                <div className="border-l-2 border-primary pl-4">
                  <h3 className="font-semibold text-lg">Diploma in Information Technology</h3>
                  <p className="text-muted-foreground">Government Polytechnic Nashik</p>
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-sm text-muted-foreground">Aug 2019 - May 2022</p>
                    <Badge>Percentage: 92.69%</Badge>
                  </div>
                </div>
                
                {/* <div className="border-l-2 border-primary pl-4">
                  <h3 className="font-semibold text-lg">Achievements</h3>
                  <ul className="list-disc list-inside text-muted-foreground mt-2">
                    <li>Winner – Mindquisitive Hackathon among 75+ groups</li>
                  </ul>
                </div> */}
              </div>
            )}
          </div>

          <div className="md:col-span-2">
            <div className="relative group">
              <div className="absolute -inset-1 bg-primary/30 rounded-lg blur-sm group-hover:blur md:opacity-75 transition duration-300"></div>
              <div className="relative bg-background rounded-lg p-6 border">
                <div className="text-3xl font-mono font-semibold mb-6">const techStack = [</div>
                <ul className="flex flex-wrap gap-2 mb-6">
                  <li className="skill-tag">Python</li>
                  <li className="skill-tag">Django</li>
                  <li className="skill-tag">PostgreSQL</li>
                  <li className="skill-tag">Ai Agent</li>
                  <li className="skill-tag">FastAPI</li>
                  <li className="skill-tag">Celery</li>
                  <li className="skill-tag">Docker</li>
                  <li className="skill-tag">Starlette</li>
                  <li className="skill-tag">Git</li>
                  <li className="skill-tag">Flask</li>
                  <li className="skill-tag">Redis</li>
                </ul>
                <div className="text-3xl font-mono font-semibold">];</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
