import { Link, NavLink } from 'react-router-dom';
import { Menu, LogOut, Phone, MessageCircleMore } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button, getButtonClassName } from '@/components/ui/Button';

const links = [
  ['/', 'Главная'],
  ['/services', 'Услуги'],
  ['/gallery', 'Галерея'],
  ['/calculator', 'Калькулятор'],
  ['/reviews', 'Отзывы'],
  ['/contacts', 'Контакты'],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/90 backdrop-blur">
      <div className="border-b border-border/70 bg-brand-light">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-2 text-xs text-text-secondary">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-brand" /> +7 (777) 123-45-67</span>
            <span>Предварительный расчёт за 15 минут</span>
          </div>
          <Link to="/contacts" className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-brand">
            <MessageCircleMore className="h-3.5 w-3.5" /> Telegram / WhatsApp
          </Link>
        </div>
      </div>
      <div className="container-page flex items-center justify-between gap-4 py-4">
        <Link to="/" className="text-xl font-extrabold text-brand">Staircase Pro</Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `inline-flex min-h-[44px] items-center text-sm font-medium ${isActive ? 'text-brand' : 'text-text-secondary hover:text-brand'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <>
              {user.role === 'admin' && <Link to="/admin" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-brand">Админ</Link>}
              <Link to="/profile" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-text-primary">Профиль</Link>
              <Link to="/orders" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-text-primary">Мои заказы</Link>
              <Button variant="outline" onClick={() => void signOut()}><LogOut className="h-4 w-4" />Выйти</Button>
            </>
          ) : (
            <>
              <Link to="/calculator" className={getButtonClassName({ variant: 'outline' })}>Быстрый расчёт</Link>
              <Link to="/auth" className={getButtonClassName()}>Войти</Link>
            </>
          )}
        </div>
        <button
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="rounded-xl border border-border p-2 lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
      {open && (
        <div id="mobile-menu" className="border-t border-border bg-white lg:hidden">
          <div className="container-page flex flex-col gap-3 py-4">
            {links.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className="inline-flex min-h-[44px] items-center text-sm font-medium">{label}</NavLink>)}
            {user ? (
              <>
                <Link to="/profile" onClick={() => setOpen(false)} className="inline-flex min-h-[44px] items-center">Профиль</Link>
                <Link to="/orders" onClick={() => setOpen(false)} className="inline-flex min-h-[44px] items-center">Мои заказы</Link>
                {user.role === 'admin' && <Link to="/admin" onClick={() => setOpen(false)} className="inline-flex min-h-[44px] items-center">Админ</Link>}
                <Button variant="outline" onClick={() => void signOut()}>Выйти</Button>
              </>
            ) : (
              <>
                <Link to="/calculator" onClick={() => setOpen(false)} className={getButtonClassName({ variant: 'outline', fullWidth: true })}>Быстрый расчёт</Link>
                <Link to="/auth" onClick={() => setOpen(false)} className={getButtonClassName({ fullWidth: true })}>Войти</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
