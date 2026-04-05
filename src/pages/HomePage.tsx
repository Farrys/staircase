import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  TimerReset,
  Hammer,
  BadgeCheck,
  ArrowRight,
  MessageCircleMore,
  Layers3,
  PaintBucket,
  Ruler,
  Truck,
} from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Card } from '@/components/ui/Card';
import { getButtonClassName } from '@/components/ui/Button';
import { useGallery } from '@/hooks/useGallery';
import { useReviews } from '@/hooks/useReviews';

const benefits = [
  { icon: BadgeCheck, title: 'Опыт', text: 'Производим лестницы под интерьер и конструктив дома, а не по шаблону.' },
  { icon: ShieldCheck, title: 'Гарантия', text: 'Прозрачная смета, официальная гарантия и сопровождение после монтажа.' },
  { icon: TimerReset, title: 'Сроки', text: 'Даём понятный график: замер, проект, производство, установка.' },
  { icon: Hammer, title: 'Материалы', text: 'Металл, дерево, стекло, комбинированные ограждения и премиальная отделка.' },
];

const tiers = [
  { title: 'Эконом', price: 'от 220 000 ₸', text: 'Практичное решение для дачи и частного дома, без лишних опций.' },
  { title: 'Стандарт', price: 'от 360 000 ₸', text: 'Оптимальный баланс дизайна, удобства и материалов для ежедневной эксплуатации.' },
  { title: 'Премиум', price: 'от 620 000 ₸', text: 'Дизайнерские проекты, сложные каркасы, стекло, подсветка и индивидуальная отделка.' },
];

const process = [
  { icon: MessageCircleMore, title: 'Заявка и консультация', text: 'Получаете предварительный расчёт, подбор модели и рекомендации по бюджету.' },
  { icon: Ruler, title: 'Замер и 3D-концепция', text: 'Выезжаем на объект, уточняем геометрию, материалы и безопасность прохода.' },
  { icon: Layers3, title: 'Производство', text: 'Собираем каркас, подготавливаем отделку, ограждение и инженерные опции.' },
  { icon: Truck, title: 'Монтаж и сдача', text: 'Устанавливаем лестницу, проверяем узлы, передаём проект и рекомендации по уходу.' },
];

const faqs = [
  {
    q: 'Когда лучше заказывать лестницу?',
    a: 'Лучше обращаться после понимания чистовых отметок и габаритов проёма. Но предварительный расчёт и консультацию можно получить уже на стадии проекта.',
  },
  {
    q: 'Сколько занимает изготовление?',
    a: 'Срок зависит от сложности. Типовые решения рассчитываются быстрее, а дизайнерские и комбинированные проекты требуют больше времени на производство и отделку.',
  },
  {
    q: 'Можно ли сделать проект под конкретный интерьер?',
    a: 'Да. Мы подбираем форму, материал, цвет, ограждение, подсветку и отделку под стиль помещения и сценарий эксплуатации.',
  },
];

function GallerySkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }, (_, index) => (
        <Card key={index} className="overflow-hidden p-0">
          <div className="h-56 w-full animate-pulse bg-brand-light" />
          <div className="space-y-3 p-5">
            <div className="h-5 w-2/3 animate-pulse rounded bg-brand-light" />
            <div className="h-4 w-full animate-pulse rounded bg-brand-light" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-brand-light" />
          </div>
        </Card>
      ))}
    </div>
  );
}

function ReviewsSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {Array.from({ length: 3 }, (_, index) => (
        <Card key={index} className="min-h-[220px]">
          <div className="h-6 w-24 animate-pulse rounded bg-brand-light" />
          <div className="mt-4 h-5 w-1/2 animate-pulse rounded bg-brand-light" />
          <div className="mt-2 h-4 w-1/3 animate-pulse rounded bg-brand-light" />
          <div className="mt-5 space-y-2">
            <div className="h-4 w-full animate-pulse rounded bg-brand-light" />
            <div className="h-4 w-full animate-pulse rounded bg-brand-light" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-brand-light" />
          </div>
        </Card>
      ))}
    </div>
  );
}

export default function HomePage() {
  const { items, loading: galleryLoading } = useGallery(6);
  const { reviews, loading: reviewsLoading } = useReviews('approved', 3);

  return (
    <PageWrapper>
      <section className="grid items-center gap-10 py-10 lg:grid-cols-[1.15fr,0.85fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">Замер • Проект • Производство • Монтаж</p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">Лестницы на заказ для частных домов и коммерческих пространств</h1>
          <p className="mt-5 max-w-2xl text-lg text-text-secondary">Сайт объединяет сильные стороны лидеров ниши: подробный подбор типа лестницы, быстрый предварительный расчёт, понятные ценовые уровни, каталог материалов и удобные каналы связи.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/calculator" className={getButtonClassName()}>Рассчитать стоимость</Link>
            <Link to="/gallery" className={getButtonClassName({ variant: 'outline' })}>Смотреть работы</Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Card><p className="text-3xl font-extrabold text-brand">15 мин</p><p className="mt-2 text-sm text-text-secondary">на предварительный расчёт</p></Card>
            <Card><p className="text-3xl font-extrabold text-brand">300+</p><p className="mt-2 text-sm text-text-secondary">реализованных сценариев по материалам и формам</p></Card>
            <Card><p className="text-3xl font-extrabold text-brand">5 лет</p><p className="mt-2 text-sm text-text-secondary">расширенная гарантия и сервис</p></Card>
          </div>
        </div>
        <div className="rounded-3xl bg-brand p-8 text-white shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-wide text-white/70">Быстрый старт</p>
          <h2 className="mt-3 text-2xl font-bold">Получите 3 сценария расчёта: эконом, стандарт и премиум</h2>
          <p className="mt-3 text-sm text-white/80">Мы поможем понять, на чём можно сэкономить, а где лучше не снижать бюджет ради безопасности и ресурса лестницы.</p>
          <div className="mt-6 grid gap-4">
            {tiers.map((tier) => (
              <div key={tier.title} className="rounded-2xl bg-white/10 p-4">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-semibold">{tier.title}</h3>
                  <span className="text-sm font-semibold">{tier.price}</span>
                </div>
                <p className="mt-2 text-sm text-white/80">{tier.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="mb-6 grid gap-6 lg:grid-cols-[0.7fr,1.3fr]">
          <div>
            <h2 className="text-2xl font-bold">Почему заказчикам удобно работать с нами</h2>
            <p className="mt-3 text-text-secondary">Мы объединили каталог решений, быструю консультацию, калькулятор и портфолио, чтобы путь от идеи до монтажа был понятным и быстрым.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title}>
                  <Icon className="h-8 w-8 text-brand" />
                  <h3 className="mt-4 font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-text-secondary">{item.text}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Последние работы</h2>
          <Link to="/gallery" className="inline-flex items-center gap-2 text-sm font-semibold text-brand">Смотреть все <ArrowRight className="h-4 w-4" /></Link>
        </div>
        {galleryLoading ? (
          <GallerySkeleton />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {items.map((item) => (
              <Card key={item.id} className="flex h-full flex-col overflow-hidden p-0">
                <img
                  src={item.image_url}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  width={720}
                  height={448}
                  sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
                  className="h-56 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-bold">{item.title}</h3>
                    {item.price && <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">от {Number(item.price).toLocaleString('ru-RU')} ₸</span>}
                  </div>
                  <p className="mt-2 flex-1 text-sm text-text-secondary">{item.description || 'Индивидуальный проект лестницы.'}</p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section className="py-10">
        <div className="mb-6 flex items-center gap-3">
          <PaintBucket className="h-6 w-6 text-brand" />
          <h2 className="text-2xl font-bold">Как строится работа над проектом</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {process.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={step.title}>
                <div className="flex items-center justify-between">
                  <Icon className="h-8 w-8 text-brand" />
                  <span aria-hidden="true" className="text-2xl font-extrabold text-brand/80">0{index + 1}</span>
                </div>
                <h3 className="mt-4 font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{step.text}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="py-10">
        <h2 className="mb-6 text-2xl font-bold">Отзывы клиентов</h2>
        {reviewsLoading ? (
          <ReviewsSkeleton />
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            {reviews.map((review) => (
              <Card key={review.id} className="h-full min-h-[220px]">
                <div className="text-lg text-brand">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</div>
                <h3 className="mt-3 font-bold">{review.author_name}</h3>
                <p className="mt-1 text-xs text-text-secondary">{new Date(review.created_at).toLocaleDateString('ru-RU')}</p>
                <p className="mt-3 text-sm text-text-secondary">{review.text}</p>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-6 py-10 lg:grid-cols-[1.1fr,0.9fr]">
        <Card>
          <h2 className="text-2xl font-bold">Частые вопросы перед заказом</h2>
          <div className="mt-6 space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl bg-brand-light p-4">
                <h3 className="font-semibold">{faq.q}</h3>
                <p className="mt-2 text-sm text-text-secondary">{faq.a}</p>
              </div>
            ))}
          </div>
        </Card>
        <section className="rounded-3xl bg-brand px-8 py-10 text-white">
          <h2 className="text-3xl font-bold">Готовы обсудить ваш проект?</h2>
          <p className="mt-3 max-w-2xl text-white/80">Перейдите в калькулятор, подберите конфигурацию и оставьте заявку. Также можно открыть онлайн-поддержку в правом нижнем углу и задать вопрос менеджеру.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link to="/calculator" className={getButtonClassName({ variant: 'secondary' })}>Перейти к калькулятору</Link>
            <Link to="/contacts" className={getButtonClassName({ variant: 'outline', className: 'border-white/30 bg-transparent text-white hover:border-white hover:text-white' })}>Связаться с нами</Link>
          </div>
        </section>
      </section>
    </PageWrapper>
  );
}
