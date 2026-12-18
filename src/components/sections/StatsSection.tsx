import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Sparkles, Timer, Users, ThumbsUp } from "lucide-react";
import { IMAGES } from "@/data/siteData";

const stats = [
  { icon: Sparkles, value: "18 400+", label: "выполненных заказов" },
  { icon: Timer, value: "2 часа", label: "среднее время выезда" },
  { icon: Users, value: "12", label: "мастеров в команде" },
  { icon: ThumbsUp, value: "98%", label: "положительных отзывов" },
];

export default function StatsSection() {
  return (
    <section id="stats" className="relative overflow-hidden py-16 sm:py-20">
      <img
        src={IMAGES.aboutInterior}
        alt="Чистая современная гостиная"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-deep/85" />
      <div className="container-section relative z-10">
        <div className="mx-auto max-w-2xl text-center text-deep-foreground">
          <Badge variant="secondary" className="mb-4 border border-primary/30 bg-primary/15 text-primary">
            Факты
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Цифры, за которыми — чистые дома
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Tooltip key={s.label}>
              <TooltipTrigger asChild>
                <Card className="border-deep-foreground/10 bg-deep-foreground/5 text-deep-foreground transition-all duration-300 hover:bg-deep-foreground/10">
                  <CardContent className="pt-6 text-center">
                    <s.icon className="mx-auto h-7 w-7 text-primary" />
                    <p className="mt-3 font-heading text-3xl font-extrabold">{s.value}</p>
                    <Separator className="my-3 bg-deep-foreground/10" />
                    <p className="text-xs text-deep-foreground/70">{s.label}</p>
                  </CardContent>
                </Card>
              </TooltipTrigger>
              <TooltipContent>Показатель №{i + 1} за 2026 год</TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>
    </section>
  );
}
