import { useState } from "react";
import { Gift, Clock4, Star } from "lucide-react";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { SITE } from "@/data/siteData";

export default function LoyaltySection() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState("");

  return (
    <section id="loyalty" className="py-16 sm:py-20">
      <div className="container-section">
        <Card2>
          <div className="grid gap-8 p-8 lg:grid-cols-2 lg:items-center lg:p-12">
            <div>
              <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
                Программа лояльности
              </Badge>
              <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
                Каждая чистка — выгоднее
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Участвуйте в программе «Чистый Дом+»: копите баллы с каждого заказа и тратьте их
                на скидки. Регистрация — за 30 секунд.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  { icon: Gift, text: "5% от суммы заказа возвращается баллами" },
                  { icon: Star, text: "1 балл = 1 рубль при следующем заказе" },
                  { icon: Clock4, text: "Баллы действуют 12 месяцев" },
                ].map((row) => (
                  <div key={row.text} className="flex items-center gap-3 text-sm font-semibold">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-primary">
                      <row.icon className="h-5 w-5" />
                    </span>
                    {row.text}
                  </div>
                ))}
              </div>

              <Drawer open={open} onOpenChange={setOpen}>
                <DrawerTrigger asChild>
                  <Button size="lg" className="mt-7">Вступить в программу</Button>
                </DrawerTrigger>
                <DrawerContent>
                  <div className="mx-auto w-full max-w-sm pb-8">
                    <DrawerHeader>
                      <DrawerTitle>Регистрация в «Чистый Дом+»</DrawerTitle>
                      <DrawerDescription>
                        Укажите телефон — пришлём личный кабинет в SMS.
                      </DrawerDescription>
                    </DrawerHeader>
                    <div className="space-y-4 px-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="loyalty-phone">Телефон</Label>
                        <Input
                          id="loyalty-phone"
                          type="tel"
                          placeholder="+7 (___) ___-__-__"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                      <Button
                        className="w-full"
                        onClick={() => {
                          if (!phone.trim()) return;
                          toast({
                            title: "Вы в программе!",
                            description: "Ссылка на личный кабинет отправлена по SMS.",
                          });
                          setPhone("");
                          setOpen(false);
                        }}
                      >
                        Зарегистрироваться
                      </Button>
                      <Separator />
                      <p className="text-center text-xs text-muted-foreground">
                        Участие бесплатное. {SITE.name} не передаёт данные третьим лицам.
                      </p>
                    </div>
                  </div>
                </DrawerContent>
              </Drawer>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-primary to-[hsl(174_72%_38%)] p-8 text-primary-foreground shadow-float-lg">
              <p className="font-heading text-sm font-bold uppercase tracking-wider opacity-80">
                Ваша карта клиента
              </p>
              <p className="mt-6 font-heading text-4xl font-extrabold">Чистый Дом+</p>
              <div className="mt-8 flex items-end justify-between">
                <div>
                  <p className="text-xs opacity-80">Балльный баланс</p>
                  <p className="font-heading text-2xl font-extrabold">350 баллов</p>
                </div>
                <div className="text-right">
                  <p className="text-xs opacity-80">Статус</p>
                  <p className="font-heading text-lg font-extrabold">Серебро</p>
                </div>
              </div>
              <p className="mt-6 text-xs opacity-70">**** **** 2761</p>
            </div>
          </div>
        </Card2>
      </div>
    </section>
  );
}

function Card2({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-3xl border bg-card shadow-float">{children}</div>
  );
}
