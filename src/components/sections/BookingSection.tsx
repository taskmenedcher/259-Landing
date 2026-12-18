import { useState } from "react";
import { CalendarDays, Clock, MapPin, User } from "lucide-react";
import { ru } from "date-fns/locale";
import { format, addDays } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { BOOKING } from "@/data/siteData";

export default function BookingSection() {
  const { toast } = useToast();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [comment, setComment] = useState("");
  const [agreed, setAgreed] = useState(false);

  const disabledDays = (d: Date) => d.getTime() < new Date().setHours(0, 0, 0, 0);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !slot || !name.trim() || !phone.trim() || !service || !agreed) return;
    toast({
      title: "Заявка отправлена!",
      description: `${format(date, "d MMMM", { locale: ru })}, слот ${slot}. Перезвоним в течение 15 минут.`,
    });
    setName("");
    setPhone("");
    setService("");
    setComment("");
    setSlot(null);
    setAgreed(false);
  };

  return (
    <section id="booking" className="bg-secondary/40 py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Онлайн-запись
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">{BOOKING.title}</h2>
          <p className="mt-3 text-muted-foreground">{BOOKING.subtitle}</p>
        </div>

        <Card className="mx-auto mt-10 max-w-5xl shadow-float">
          <CardContent className="grid gap-8 p-6 lg:grid-cols-2 lg:p-8">
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-foreground/80">
                <CalendarDays className="h-4 w-4 text-primary" />
                Шаг 1. Выберите дату
              </div>
              <div className="mt-3 rounded-xl border bg-card p-2">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  locale={ru}
                  disabled={disabledDays}
                  defaultMonth={date}
                  fromDate={new Date()}
                  toDate={addDays(new Date(), 60)}
                />
              </div>
              <Alert className="mt-4">
                <Clock className="h-4 w-4" />
                <AlertTitle>Свободные слоты на сегодня</AlertTitle>
                <AlertDescription>{BOOKING.durationHint}</AlertDescription>
              </Alert>
            </div>

            <form onSubmit={submit} className="flex flex-col">
              <div className="flex items-center gap-2 text-sm font-bold text-foreground/80">
                <Clock className="h-4 w-4 text-primary" />
                Шаг 2. Выберите слот
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {BOOKING.timeSlots.map((s) => (
                  <button
                    key={s.time}
                    type="button"
                    disabled={!s.available}
                    onClick={() => setSlot(s.time)}
                    className={`rounded-lg border px-3 py-2.5 text-sm font-semibold transition-all ${
                      slot === s.time
                        ? "border-primary bg-primary text-primary-foreground shadow-float"
                        : s.available
                        ? "bg-card hover:border-primary hover:bg-secondary/60"
                        : "cursor-not-allowed border-dashed bg-muted/50 text-muted-foreground line-through"
                    }`}
                  >
                    {s.time}
                    {!s.available && <span className="ml-1 text-[10px]">занято</span>}
                  </button>
                ))}
              </div>

              <Separator className="my-5" />

              <div className="flex items-center gap-2 text-sm font-bold text-foreground/80">
                <User className="h-4 w-4 text-primary" />
                Шаг 3. Ваши данные
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="booking-name">Имя</Label>
                  <Input
                    id="booking-name"
                    placeholder="Ваше имя"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="booking-phone">Телефон</Label>
                  <Input
                    id="booking-phone"
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label>Услуга</Label>
                  <Select value={service} onValueChange={setService} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Что нужно почистить?" />
                    </SelectTrigger>
                    <SelectContent>
                      {BOOKING.serviceOptions.map((s) => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="booking-comment">Адрес и комментарий</Label>
                  <Input
                    id="booking-comment"
                    placeholder="Улица, дом, квартира, детали заказа"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </div>
              </div>

              <div className="mt-4 flex items-start space-x-2">
                <Checkbox id="booking-agree" checked={agreed} onCheckedChange={(c) => setAgreed(c === true)} />
                <Label htmlFor="booking-agree" className="text-xs font-normal text-muted-foreground">
                  Согласен(а) на обработку персональных данных
                </Label>
              </div>

              <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  {date && slot ? (
                    <span className="font-semibold text-foreground">
                      {format(date, "d MMMM", { locale: ru })}, {slot}
                    </span>
                  ) : (
                    <span>Выберите дату и слот</span>
                  )}
                </div>
                <Button type="submit" size="lg" disabled={!agreed} className="w-full sm:w-auto">
                  Забронировать
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="mx-auto mt-6 max-w-5xl">
          <ScrollArea orientation="horizontal" className="w-full whitespace-nowrap rounded-lg">
            <div className="flex gap-2 pb-2">
              {BOOKING.timeSlots.map((s) => (
                <Badge
                  key={s.time}
                  variant={s.available ? "secondary" : "outline"}
                  className={s.available ? "" : "text-muted-foreground/50 line-through"}
                >
                  {s.time}
                </Badge>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </section>
  );
}
