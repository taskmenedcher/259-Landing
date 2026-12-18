import { Star, BadgeCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { TEAM } from "@/data/siteData";

export default function TeamSection() {
  return (
    <section id="team" className="bg-card py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Команда
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Мастера, которым вы доверите свой дом
          </h2>
          <p className="mt-3 text-muted-foreground">
            Наведите на карточку, чтобы узнать специализацию мастера.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member) => (
            <Card key={member.name} className="group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-float">
              <CardContent className="pt-6 text-center">
                <HoverCard>
                  <HoverCardTrigger asChild>
                    <Avatar className="mx-auto h-24 w-24 cursor-pointer border-4 border-secondary transition-transform duration-300 group-hover:scale-105">
                      <AvatarImage src={member.avatar} alt={member.name} className="object-cover" />
                      <AvatarFallback className="bg-secondary font-heading text-xl font-extrabold text-primary">
                        {member.name.slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                  </HoverCardTrigger>
                  <HoverCardContent className="w-60">
                    <p className="text-sm font-bold">Специализация</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {member.specialties.join(", ")}
                    </p>
                  </HoverCardContent>
                </HoverCard>

                <h3 className="mt-4 flex items-center justify-center gap-1.5 font-heading text-base font-bold">
                  {member.name}
                  <BadgeCheck className="h-4 w-4 text-primary" />
                </h3>
                <p className="text-xs text-muted-foreground">{member.role}</p>
                <div className="mt-3 flex items-center justify-center gap-1.5">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="text-sm font-bold">{member.rating}</span>
                  <span className="text-xs text-muted-foreground">· {member.experience}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
