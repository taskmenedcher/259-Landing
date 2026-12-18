import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { REVIEWS_SEED, SITE } from "@/data/siteData";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Оценка ${rating} из 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-4 w-4 ${n <= rating ? "fill-accent text-accent" : "text-muted-foreground/30"}`}
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-secondary/40 py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Клиенты говорят
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Что о нас пишут клиенты
          </h2>
        </div>

        <Carousel className="mx-auto mt-12 w-full max-w-3xl">
          <CarouselContent>
            {REVIEWS_SEED.map((review) => (
              <CarouselItem key={review.id} className="basis-full md:basis-1/2">
                <Card className="flex h-full flex-col">
                  <CardContent className="flex flex-1 flex-col pt-6">
                    <Quote className="h-7 w-7 text-primary/40" />
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/85">
                      «{review.text}»
                    </p>
                    <Separator className="my-4" />
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border-2 border-secondary">
                        <AvatarImage src={review.avatar} alt={review.author} />
                        <AvatarFallback>{review.author.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-bold">{review.author}</p>
                        <p className="text-xs text-muted-foreground">{review.date}</p>
                      </div>
                      <Stars rating={review.rating} />
                    </div>
                    <Badge variant="secondary" className="mt-3 w-fit text-[11px]">
                      {review.service}
                    </Badge>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Средняя оценка {SITE.reviewsAvg} на основе {SITE.reviewsCount} отзывов
        </p>
      </div>
    </section>
  );
}
