import { LayoutDashboard, Package, MessageSquare, Images, Wrench, Star } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const items = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/orders', label: 'Заказы', icon: Package },
  { to: '/admin/reviews', label: 'Отзывы', icon: Star },
  { to: '/admin/messages', label: 'Обращения', icon: MessageSquare },
  { to: '/admin/gallery', label: 'Галерея', icon: Images },
  { to: '/admin/services', label: 'Услуги', icon: Wrench },
];

export function AdminSidebar() {
  return (
    <aside className="rounded-2xl border border-border bg-white p-4 shadow-soft">
      <nav className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              end={item.to === '/admin'}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive ? 'bg-brand text-white' : 'text-text-secondary hover:bg-brand-light hover:text-brand'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
