import { Clock3, Mail, MapPin, Phone, ShieldCheck, MessageCircleMore } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-brand-light">
      <div className="container-page grid gap-8 py-10 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <h3 className="text-lg font-bold text-brand">Staircase Pro</h3>
          <p className="mt-3 text-sm text-text-secondary">Изготавливаем лестницы под ключ: проект, замер, производство, покраска, монтаж и сервисное сопровождение.</p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-semibold text-brand">
            <ShieldCheck className="h-4 w-4" /> Гарантия на конструкцию и монтаж
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Контакты</h4>
          <div className="mt-3 space-y-2 text-sm text-text-secondary">
            <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand" /> +7 (777) 123-45-67</p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-brand" /> info@stairs-pro.kz</p>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand" /> г. Алматы, ул. Примерная, 12</p>
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Режим работы</h4>
          <div className="mt-3 space-y-2 text-sm text-text-secondary">
            <p className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-brand" /> Пн–Пт: 09:00–18:00</p>
            <p>Сб: 10:00–15:00</p>
            <p>Поддержка в чате: ежедневно до 21:00</p>
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Навигация</h4>
          <div className="mt-3 grid gap-2 text-sm text-text-secondary">
            <Link to="/calculator" className="inline-flex min-h-[44px] items-center hover:text-brand">Калькулятор</Link>
            <Link to="/gallery" className="inline-flex min-h-[44px] items-center hover:text-brand">Портфолио</Link>
            <Link to="/services" className="inline-flex min-h-[44px] items-center hover:text-brand">Услуги</Link>
            <Link to="/contacts" className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-brand"><MessageCircleMore className="h-4 w-4" /> Связаться с нами</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
