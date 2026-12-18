import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Menu, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Badge } from "@/components/ui/badge";
import { SERVICES, CONTACTS, NAV_LINKS } from "@/data/siteData";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "glass-panel shadow-float border-b" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-section flex h-16 items-center justify-between gap-4">
        <Link to="/#hero" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-float">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-lg font-extrabold text-foreground">Чистый Дом</span>
            <span className="text-[11px] font-semibold text-muted-foreground">химчистка ковров и мебели</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Основная навигация">
          {NAV_LINKS.slice(0, 3).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-secondary hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent text-sm font-semibold text-foreground/80 hover:bg-secondary hover:text-primary data-[state=open]:bg-secondary data-[state=open]:text-primary">
                  Ещё
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[420px] gap-1 p-2">
                    {NAV_LINKS.slice(3).map((link) => (
                      <NavigationMenuLink
                        key={link.href}
                        asChild
                        className="rounded-md px-3 py-2 hover:bg-secondary"
                      >
                        <a href={link.href} className="block text-sm font-semibold text-foreground/90">
                          {link.label}
                        </a>
                      </NavigationMenuLink>
                    ))}
                    <div className="mt-2 border-t pt-2">
                      <p className="px-3 pb-1 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                        Услуги
                      </p>
                      {SERVICES.slice(0, 4).map((s) => (
                        <NavigationMenuLink
                          key={s.id}
                          asChild
                          className="rounded-md px-3 py-1.5 hover:bg-secondary"
                        >
                          <a href="#services" className="block text-sm text-foreground/80">
                            {s.title} <span className="text-muted-foreground">— {s.price}</span>
                          </a>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="hidden md:inline-flex">
            с 8:00 до 22:00
          </Badge>
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
            <a href={CONTACTS.phoneHref}>
              <Phone className="mr-1.5 h-4 w-4 text-primary" />
              {CONTACTS.phone}
            </a>
          </Button>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#booking">Записаться</a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Открыть меню">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" /> Чистый Дом
                </SheetTitle>
                <SheetDescription>Навигация по сайту и быстрый заказ</SheetDescription>
              </SheetHeader>
              <nav className="mt-2 flex flex-col gap-1 px-4" aria-label="Мобильная навигация">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="rounded-md px-3 py-2.5 text-sm font-semibold text-foreground/90 transition-colors hover:bg-secondary"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="mt-4 flex flex-col gap-2 px-4">
                <Button asChild variant="outline">
                  <a href={CONTACTS.phoneHref}>
                    <Phone className="mr-2 h-4 w-4 text-primary" /> {CONTACTS.phone}
                  </a>
                </Button>
                <Button asChild>
                  <a href="#booking">Записаться на чистку</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
