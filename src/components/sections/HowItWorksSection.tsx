import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { HOW_IT_WORKS } from "@/data/siteData";

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-deep py-16 text-deep-foreground sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4 bg-primary/15 text-primary border border-primary/30">
            Как мы работаем
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            4 простых шага до чистоты
          </h2>
        </div>

        <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="absolute left-0 right-0 top-8 hidden border-t-2 border-dashed border-deep-foreground/15 lg:block"
            aria-hidden
          />
          {HOW_IT_WORKS.map((step, i) => (
            <Card
              key={step.step}
              className="relative border-deep-foreground/10 bg-deep-foreground/5 text-deep-foreground transition-all duration-300 hover:bg-deep-foreground/10"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <CardContent className="pt-6">
                <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary font-heading text-lg font-extrabold text-primary-foreground shadow-float">
                  {step.step}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-deep-foreground/70">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Separator className="my-10 bg-deep-foreground/10" />

        <p className="text-center text-sm text-deep-foreground/60">
          Средний цикл от заявки до приёмки работы — один день. Срочный выезд возможен в течение 2 часов.
        </p>
      </div>
    </section>
  );
}
