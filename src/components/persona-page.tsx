
"use client";

import Image from "next/image";
import {
  Github,
  Linkedin,
  Mail,
  User,
  Briefcase,
  Building,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const portfolioItems = [
  {
    title: "Pantree Chrome Extension",
    description: "A Chrome extension to help manage pantry items and reduce food waste. Published on the Chrome Web Store.",
    imageUrl: "/pantree.jpeg",
    imageHint: "technology abstract",
    tags: ["Chrome Extension", "React", "JavaScript"],
    link: "https://chromewebstore.google.com/detail/pantree/fpoeoakglgbcnlggndmbjmaekpjahgdn?pli=1",
  },
  {
    title: "Forecaster App",
    description: "A forecasting software to analyze historical performance and generate future projections on monthly mortgage closing amounts.",
    imageUrl: "/forecaster.jpeg",
    imageHint: "data visualization",
    tags: ["Vercel", "Next.js", "Data Analysis"],
    link: "https://forecaster-livid.vercel.app/",
  },
];

const experiences = [
  {
    role: "Product Manager Intern",
    company: "Pine Financial",
    date: "May 2025 - Aug 2025",
    description: [
      <>
        Pine is a mortgage lender and a real-estate platform that revamped the mortgage market in Canada through its digital-first process; analyzed deals totalling <strong>$25 million</strong> in mortgages daily.
      </>,
      <>
        Constructed Python scripts to pull users automatically from the Wealthsimple database into Pine&apos;s CRM, saving <strong>2 man hours daily</strong>.
      </>,
      <>
        Performed feature QA and <strong>regression testing</strong> for Pine Homes - a home browsing software, identifying bugs pre-launch and ensuring seamless user experience across web and mobile interfaces.
      </>,
      <>
        Developed a fully-fledged <strong>forecasting software</strong> independently over the summer, enabling the team to analyze historical performance and generate future projections on the company&apos;s monthly mortgage closing amount: <a href="https://forecaster-livid.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-primary underline">https://forecaster-livid.vercel.app/</a>
      </>
    ]
  },
  {
    role: "IT Product Manager Intern",
    company: "First National Financial",
    date: "May 2024 - Aug 2024",
    description: [
      "Collaborated closely with engineering and design teams to deliver product updates on time for 350k users.",
      "Developed and implemented comprehensive test plans for four new software features, ensuring adherence to initial requirements.",
      "Worked with UX/UI teams to redesign the user interface, reducing user friction and decreasing support requests by 60%.",
      "Validated feature hypothesis using usability testing and delivering requirements to design and engineering."
    ]
  },
  {
    role: "Chief Growth Officer/Co-Founder",
    company: "Homiis Inc.",
    date: "Mar 2023 - Feb 2024",
    description: [
      "Founded Homiis to connect young adults with each other to help find a roommate while providing properties for rent.",
      "Shaped company's long-term strategic plan to enter new markets, boosting revenue by 50% and increasing sign-ups from 50 to 700.",
      "Automated sales processes using Salesforce, reducing manual data entry and increasing efficiency by 50%."
    ]
  }
];

const carouselImages = [
  "/IMG_3955.jpeg",
  "/IMG_8346.jpeg",
  "/IMG_3266.jpeg",
  "/IMG_1538.jpeg",
  "/IMG_2922.jpeg",
  "/IMG_4257.jpeg",
  "/IMG_4698.jpeg",
  "/IMG_6215.jpeg",
  "/IMG_7303.jpeg",
  "/IMG_7813.jpeg",
];


function AboutSection() {
  return (
    <section id="about" className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <Carousel className="w-full max-w-md mx-auto">
          <CarouselContent>
            {carouselImages.map((src, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card>
                    <CardContent className="flex aspect-square items-center justify-center p-0 overflow-hidden rounded-lg">
                      <Image 
                        src={src} 
                        alt={`Carousel image ${index + 1}`} 
                        width={500}
                        height={500}
                        className="object-cover w-full h-full"
                      />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      <Card className="transition-all duration-300 hover:shadow-lg">
        <CardHeader className="flex flex-row items-center gap-4">
          <User className="h-8 w-8 text-primary" />
          <div>
            <CardTitle className="text-2xl font-headline">About Me</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-base">
          <p>
            I am someone who loves learning, building, and working with others to make ideas come to life. Through my experiences in product management, strategy, and entrepreneurship, I have discovered how much I enjoy solving problems and collaborating with people from different backgrounds. I try to bring curiosity and positivity into everything I do, whether it is tackling a new challenge, supporting a teammate, or finding a creative way to get things done.
          </p>
          <p>
            Outside of work I am a big sports fan and you will usually find me cheering on the Toronto Maple Leafs or following McLaren in Formula 1. I enjoy playing guitar, staying active at the gym, and exploring new places whenever I get the chance to travel.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}


export function PersonaPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 md:py-12">
      <div className="grid grid-cols-1 gap-12">
        <header className="flex flex-col items-center text-center">
          <Avatar className="w-full max-w-[280px] h-auto">
            <AvatarImage src="/headshot.jpeg" alt="Manush Patel" />
            <AvatarFallback>MP</AvatarFallback>
          </Avatar>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl font-headline">
            Manush Patel
          </h1>
          <div className="mt-2 text-lg text-muted-foreground">
            <p>Commerce and Computer Science Student</p>
            <p>Queen's University</p>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button asChild>
              <a href="https://www.linkedin.com/in/manushpatel/" target="_blank" rel="noopener noreferrer">
                <Linkedin />
                LinkedIn
              </a>
            </Button>
            <Button asChild>
              <a href="https://github.com/ManushP12" target="_blank" rel="noopener noreferrer">
                <Github />
                GitHub
              </a>
            </Button>
            <Button asChild>
              <a href="mailto:manush1215@gmail.com" target="_blank" rel="noopener noreferrer">
                <Mail />
                Email
              </a>
            </Button>
            <Button asChild>
              <a href="/Manush_Resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileText />
                Resume
              </a>
            </Button>
          </div>
        </header>

        <AboutSection />
        
        <section id="experience">
           <h2 className="mb-8 flex items-center gap-3 text-3xl font-bold font-headline">
            <Building className="h-8 w-8 text-primary" />
            Professional Experience
          </h2>
          <div className="relative border-l-2 border-primary/20 pl-6 space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                <div className="absolute -left-[34px] top-1 h-4 w-4 rounded-full bg-primary" />
                <p className="text-sm font-semibold text-primary">{exp.date}</p>
                <h3 className="text-xl font-bold mt-1">{exp.role}</h3>
                <p className="text-md text-muted-foreground font-medium">{exp.company}</p>
                <ul className="mt-4 space-y-2 list-disc pl-5 text-muted-foreground">
                  {exp.description.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="projects">
           <h2 className="mb-6 flex items-center gap-3 text-3xl font-bold font-headline">
            <Briefcase className="h-8 w-8 text-primary" />
            Projects
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {portfolioItems.map((item, index) => (
              <a href={item.link} target="_blank" rel="noopener noreferrer" key={index}>
                <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                    data-ai-hint={item.imageHint}
                  />
                  <CardHeader>
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                  <CardFooter>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </CardFooter>
                </Card>
              </a>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
