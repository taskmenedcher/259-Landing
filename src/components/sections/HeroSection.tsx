import { ArrowRight, Calculator, CheckCircle2, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { HERO, IMAGES } from "@/data/siteData";

export default function HeroSection() {
  return (
    <section id="hero" className="bg-hero-mesh relative overflow-hidden pb-16 pt-10 sm:pt-16">
      <div className="pointer-events-none absolute inset-0 bg-bubble-pattern opacity-60" aria-hidden />
      <div className="container-section relative grid items-center gap-12 lg:grid-cols-2">
        <div className="animate-fade-up">
          <Badge variant="secondary" className="mb-5 gap-1.5 px-3 py-1.5 text-xs">
            <Droplets className="h-3.5 w-3.5 text-primary" />
            {HERO.badge}
          </Badge>
          <h1 className="font-heading text-4xl font-extrabold leading-[1.15] sm:text-5xl lg:text-6xl">
            {HERO.title.replace(HERO.titleAccent, "")}
            <span className="text-gradient-aqua">{HERO.titleAccent}</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {HERO.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="animate-pulse-ring group">
              <a href="#booking">
                {HERO.primaryCta}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#pricing">
                <Calculator className="mr-2 h-4 w-4" />
                {HERO.secondaryCta}
              </a>
            </Button>
          </div>

          <ul className="mt-7 flex flex-col gap-2.5">
            {HERO.trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-sm font-semibold text-foreground/85">
                <CheckCircle2 className="h-5 w-5 text-success" />
                {point}
              </li>
            ))}
          </ul>

          <Separator className="my-7" />

          <div className="grid grid-cols-3 gap-4">
            {HERO.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-2xl font-extrabold text-primary sm:text-3xl">
                  {stat.value}
                  <span className="text-base font-bold">{stat.suffix}</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: "150ms" }}>
          <div className="relative overflow-hidden rounded-3xl shadow-float-lg">
            <img
              src={IMAGES.heroMain}
              alt="Мастер чистит диван профессиональным экстрактором"
              className="aspect-[4/3] w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/50 via-transparent to-transparent" />
          </div>

          <div className="animate-float-soft absolute -left-4 bottom-10 hidden rounded-2xl bg-card p-4 shadow-float sm:block">
            <div className="flex items-center gap-3">
              <Avatar className="h-11 w-11 border-2 border-secondary">
                <AvatarImage src={IMAGES.heroBadge} alt="Мастер Анна" />
                <AvatarFallback>АС</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-bold">Анна, мастер</p>
                <p className="text-xs text-muted-foreground">приедет сегодня к 15:00</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-3 -top-4 sm:right-6 sm:-top-5">
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 shadow-float">
                  <span className="font-heading text-lg font-extrabold text-accent-foreground">98%</span>
                  <span className="text-xs font-bold text-accent-foreground/80">довольных клиентов</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>По опросу 1 200 клиентов за 2026 год</TooltipContent>
            </Tooltip>
          </div>

          <img
            src={IMAGES.heroSecondary}
            alt="Мягкий чистый ковёр крупным планом"
            className="absolute -bottom-8 -right-6 hidden w-44 rounded-2xl border-4 border-card object-cover shadow-float-lg md:block"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
