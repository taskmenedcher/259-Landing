import { useState } from "react";
import { Star, Send, CheckCircle2 } from "lucide-react";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { REVIEWS_SEED } from "@/data/siteData";

interface ReviewRecord {
  id: string;
  author: string;
  date: string;
  rating: number;
  service: string;
  text: string;
  avatar?: string;
  recommend: boolean;
  speed: number;
}

export default function ReviewsSection() {
  const { toast } = useToast();
  const [reviews, setReviews] = useState<ReviewRecord[]>(REVIEWS_SEED.map((r) => ({ ...r, recommend: true, speed: 5 })));
  const [author, setAuthor] = useState("");
  const [service, setService] = useState("");
  const [rating, setRating] = useState(5);
  const [speed, setSpeed] = useState(5);
  const [text, setText] = useState("");
  const [recommend, setRecommend] = useState(true);
  const [agreed, setAgreed] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !service || !text.trim() || !agreed) return;
    const record: ReviewRecord = {
      id: `user-${Date.now()}`,
      author: author.trim(),
      date: new Date().toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" }),
      rating,
      service,
      text: text.trim(),
      recommend,
      speed,
    };
    setReviews((prev) => [record, ...prev]);
    setAuthor("");
    setService("");
    setRating(5);
    setSpeed(5);
    setText("");
    setAgreed(false);
    toast({
      title: "Спасибо за отзыв!",
      description: "Ваш отзыв опубликован в списке ниже.",
    });
  };

  return (
    <section id="reviews" className="py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Отзывы
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Поделитесь своим опытом
          </h2>
          <p className="mt-3 text-muted-foreground">
            Оставьте отзыв о нашей работе — это помогает нам становиться лучше.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <Card className="lg:col-span-2 shadow-float">
            <CardHeader>
              <CardTitle>Новый отзыв</CardTitle>
              <CardDescription>Все поля обязательны для публикации</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={submit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="review-name">Ваше имя</Label>
                  <Input
                    id="review-name"
                    placeholder="Например, Мария П."
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>Услуга</Label>
                  <Select value={service} onValueChange={setService} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите услугу" />
                    </SelectTrigger>
                    <SelectContent>
                      {["Диван", "Ковёр/ковролин", "Кресла/стулья", "Матрас", "Автосалон", "Шторы"].map((s) => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label>Оценка качества</Label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        aria-label={`Поставить ${n} звёзд`}
                        onClick={() => setRating(n)}
                        className="rounded-md p-0.5 transition-transform hover:scale-110"
                      >
                        <Star
                          className={`h-6 w-6 ${
                            n <= rating ? "fill-accent text-accent" : "text-muted-foreground/30"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label>Скорость работы: {speed}/5</Label>
                  <Slider
                    value={[speed]}
                    onValueChange={(v) => setSpeed(v[0])}
                    min={1}
                    max={5}
                    step={1}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="review-text">Ваш отзыв</Label>
                  <Textarea
                    id="review-text"
                    placeholder="Расскажите, что понравилось или что можно улучшить..."
                    rows={4}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    required
                  />
                </div>

                <RadioGroup value={recommend ? "yes" : "no"} onValueChange={(v) => setRecommend(v === "yes")}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="rec-yes" />
                    <Label htmlFor="rec-yes" className="font-normal">Готов(а) рекомендовать</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="rec-no" />
                    <Label htmlFor="rec-no" className="font-normal">Пока не готов(а)</Label>
                  </div>
                </RadioGroup>

                <div className="flex items-start space-x-2">
                  <Checkbox id="review-agree" checked={agreed} onCheckedChange={(c) => setAgreed(c === true)} />
                  <Label htmlFor="review-agree" className="text-xs font-normal text-muted-foreground">
                    Согласен(а) на публикацию отзыва на сайте
                  </Label>
                </div>

                <Button type="submit" className="w-full" disabled={!agreed}>
                  <Send className="mr-2 h-4 w-4" />
                  Опубликовать отзыв
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="lg:col-span-3">
            <ScrollArea className="h-[640px] rounded-xl pr-4">
              <div className="space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="pt-5">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-10 w-10 border-2 border-secondary">
                          {review.avatar ? (
                            <AvatarImage src={review.avatar} alt={review.author} />
                          ) : null}
                          <AvatarFallback>{review.author.slice(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-bold">{review.author}</p>
                            <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map((n) => (
                                <Star
                                  key={n}
                                  className={`h-3.5 w-3.5 ${
                                    n <= review.rating ? "fill-accent text-accent" : "text-muted-foreground/30"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {review.date} · {review.service}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-foreground/85">{review.text}</p>
                          {review.recommend && (
                            <Badge variant="secondary" className="mt-2 gap-1 text-[11px]">
                              <CheckCircle2 className="h-3 w-3 text-success" />
                              Рекомендует
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
            <Separator className="mt-6" />
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Отзывы публикуются после модерации. Отзыв, отправленный сейчас, виден вам сразу.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
