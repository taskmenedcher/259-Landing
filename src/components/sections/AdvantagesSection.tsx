import { Clock, ShieldCheck, Leaf, Droplets, BadgePercent, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ADVANTAGES } from "@/data/siteData";

const iconMap: Record<string, typeof Clock> = {
  Clock,
  ShieldCheck,
  Leaf,
  Droplets,
  BadgePercent,
  Sparkles,
};

export default function AdvantagesSection() {
  return (
    <section id="advantages" className="bg-card py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Почему мы
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            6 причин доверить нам свой дом
          </h2>
        </div>

        <TooltipProvider delayDuration={200}>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGES.map((adv, i) => {
              const Icon = iconMap[adv.icon] ?? Sparkles;
              return (
                <Card
                  key={adv.title}
                  className="group relative overflow-hidden transition-all duration-300 hover:shadow-float"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-success opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <CardContent className="pt-6">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span className="inline-flex h-12 w-12 cursor-help items-center justify-center rounded-2xl bg-secondary text-primary transition-transform duration-300 group-hover:scale-110">
                          <Icon className="h-6 w-6" />
                        </span>
                      </TooltipTrigger>
                      <TooltipContent>Преимущество №{i + 1}</TooltipContent>
                    </Tooltip>
                    <h3 className="mt-4 font-heading text-lg font-bold">{adv.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {adv.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TooltipProvider>
      </div>
    </section>
  );
}
