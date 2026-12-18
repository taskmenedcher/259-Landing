import { Link } from "react-router-dom";
import { Sparkles, Phone, Mail, MapPin, Clock } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CONTACTS, FOOTER_LINKS, SITE, SERVICES } from "@/data/siteData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-deep text-deep-foreground">
      <div className="container-section grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-heading text-lg font-extrabold">{SITE.name}</span>
              <span className="text-[11px] font-semibold text-deep-foreground/70">
                {SITE.tagline}
              </span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-deep-foreground/70">
            Работаем с {SITE.workSince} года. Более 18 400 чистых ковров, диванов и салонов
            автомобилей по Москве и области.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground border border-secondary/30">
              Гарантия 14 дней
            </Badge>
            <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground border border-secondary/30">
              Выезд за 2 часа
            </Badge>
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-deep-foreground/60">
            Услуги
          </h3>
          <ul className="mt-4 space-y-2.5">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <a href="#services" className="text-sm text-deep-foreground/80 transition-colors hover:text-primary">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-deep-foreground/60">
            Компания
          </h3>
          <ul className="mt-4 space-y-2.5">
            {FOOTER_LINKS.company.map((label) => (
              <li key={label}>
                <Link to="/" className="text-sm text-deep-foreground/80 transition-colors hover:text-primary">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-deep-foreground/60">
            Контакты
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-deep-foreground/80">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a href={CONTACTS.phoneHref} className="hover:text-primary">{CONTACTS.phone}</a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a href={`mailto:${CONTACTS.email}`} className="hover:text-primary">{CONTACTS.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{CONTACTS.address}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{CONTACTS.hours}</span>
            </li>
          </ul>
          <Button asChild size="sm" className="mt-5">
            <a href="#booking">Записаться на чистку</a>
          </Button>
        </div>
      </div>

      <Separator className="bg-deep-foreground/10" />

      <div className="container-section flex flex-col items-center justify-between gap-3 py-6 text-xs text-deep-foreground/60 sm:flex-row">
        <p>© {year} {SITE.name}. Все права защищены.</p>
        <p>{CONTACTS.districts}</p>
      </div>
    </footer>
  );
}
