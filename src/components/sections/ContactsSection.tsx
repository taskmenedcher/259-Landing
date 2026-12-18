import { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageSquare, Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { CONTACTS } from "@/data/siteData";

const SUBJECTS = ["Вопрос по услуге", "Расчёт стоимости", "Жалоба/замечание", "Сотрудничество", "Другое"];

export default function ContactsSection() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    toast({
      title: "Сообщение отправлено",
      description: "Мы ответим вам в течение 30 минут в рабочее время.",
    });
    setName("");
    setPhone("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <section id="contacts" className="py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Контакты
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Свяжитесь с нами удобным способом
          </h2>
          <p className="mt-3 text-muted-foreground">
            Ответим на вопросы, рассчитаем стоимость и подберём удобное время визита.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <Card>
              <CardContent className="space-y-4 pt-6">
                <a href={CONTACTS.phoneHref} className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-secondary/60">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">{CONTACTS.phone}</p>
                    <p className="text-xs text-muted-foreground">Звоните — ответим сразу</p>
                  </div>
                </a>
                <Separator />
                <a href={`https://wa.me/${CONTACTS.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-secondary/60">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/15 text-success">
                    <MessageSquare className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">WhatsApp {CONTACTS.whatsapp}</p>
                    <p className="text-xs text-muted-foreground">Пришлите фото — оценим работу</p>
                  </div>
                </a>
                <Separator />
                <a href={`mailto:${CONTACTS.email}`} className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-secondary/60">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">{CONTACTS.email}</p>
                    <p className="text-xs text-muted-foreground">Для писем и документов</p>
                  </div>
                </a>
                <Separator />
                <div className="flex items-center gap-3 p-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">{CONTACTS.address}</p>
                    <p className="text-xs text-muted-foreground">{CONTACTS.districts}</p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-center gap-3 p-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 text-accent-foreground">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">{CONTACTS.hours}</p>
                    <p className="text-xs text-muted-foreground">Без выходных и праздников</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="overflow-hidden rounded-2xl shadow-float">
              <img
                src="https://images.pexels.com/photos/12277201/pexels-photo-12277201.jpeg?auto=compress&cs=tinysrgb&w=1200&h=500&dpr=2"
                alt="Чистая современная гостиная после уборки"
                className="h-44 w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <Card className="shadow-float">
            <CardHeader>
              <CardTitle>Форма обратной связи</CardTitle>
              <CardDescription>Заполните форму — и мы сами вам позвоним</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={submit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-name">Ваше имя *</Label>
                    <Input id="contact-name" placeholder="Иван" value={name} onChange={(e) => setName(e.target.value)} required />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-phone">Телефон *</Label>
                    <Input id="contact-phone" type="tel" placeholder="+7 (___) ___-__-__" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contact-email">Email (необязательно)</Label>
                  <Input id="contact-email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Тема обращения</Label>
                  <Select value={subject} onValueChange={setSubject}>
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите тему" />
                    </SelectTrigger>
                    <SelectContent>
                      {SUBJECTS.map((s) => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contact-message">Сообщение *</Label>
                  <Textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Опишите ваш вопрос или задачу..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  <Send className="mr-2 h-4 w-4" />
                  Отправить сообщение
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
