import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { IMAGES } from "@/data/siteData";

export default function CtaSection() {
  const { toast } = useToast();
  const [phone, setPhone] = useState("");

  return (
    <section id="cta" className="py-16 sm:py-20">
      <div className="container-section">
        <Card className="relative overflow-hidden border-0">
          <img
            src={IMAGES.ctaWorker}
            alt="Мастер за работой"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/85 to-deep/60" />
          <CardContent className="relative z-10 py-14 text-deep-foreground sm:px-12">
            <div className="max-w-xl">
              <Badge variant="secondary" className="border border-primary/30 bg-primary/20 text-primary">
                Скидка 10% новым клиентам
              </Badge>
              <h2 className="mt-4 font-heading text-3xl font-extrabold sm:text-4xl">
                Чистота уже сегодня
              </h2>
              <p className="mt-3 leading-relaxed text-deep-foreground/80">
                Оставьте номер — перезвоним за 15 минут, подберём удобное время и забронируем
                скидку 10% на первый заказ.
              </p>
              <form
                className="mt-6 flex flex-col gap-3 sm:flex-row"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!phone.trim()) return;
                  toast({
                    title: "Номер получен!",
                    description: "Перезвоним в течение 15 минут и забронируем скидку.",
                  });
                  setPhone("");
                }}
              >
                <Input
                  type="tel"
                  placeholder="+7 (___) ___-__-__"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-12 flex-1 border-deep-foreground/20 bg-card/95 text-foreground"
                  required
                />
                <Button type="submit" size="lg" className="h-12">
                  Получить скидку
                </Button>
              </form>
              <p className="mt-3 text-xs text-deep-foreground/60">
                Не звоним без предупреждения и не передаём номер третьим лицам.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
