import { useEffect, useState } from 'react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { Card } from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';
import { supabase } from '@/lib/supabase';

interface DashboardStats {
  newOrders: number;
  inProgress: number;
  completed: number;
  pendingReviews: number;
  users: number;
  unprocessedMessages: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    const load = async () => {
      const [newOrders, inProgress, completed, pendingReviews, users, unprocessedMessages] = await Promise.all([
        supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'new'),
        supabase.from('orders').select('*', { count: 'exact', head: true }).in('status', ['processing', 'confirmed', 'production', 'ready', 'installed']),
        supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'completed'),
        supabase.from('reviews').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('users').select('*', { count: 'exact', head: true }),
        supabase.from('messages').select('*', { count: 'exact', head: true }).eq('is_processed', false),
      ]);

      setStats({
        newOrders: newOrders.count ?? 0,
        inProgress: inProgress.count ?? 0,
        completed: completed.count ?? 0,
        pendingReviews: pendingReviews.count ?? 0,
        users: users.count ?? 0,
        unprocessedMessages: unprocessedMessages.count ?? 0,
      });
    };
    void load();
  }, []);

  const cards = stats ? [
    ['Новые заказы', stats.newOrders],
    ['Заказы в работе', stats.inProgress],
    ['Завершённые заказы', stats.completed],
    ['Отзывы на модерации', stats.pendingReviews],
    ['Пользователи', stats.users],
    ['Необработанные обращения', stats.unprocessedMessages],
  ] : [];

  return (
    <PageWrapper>
      <div className="grid gap-8 lg:grid-cols-[260px,1fr]">
        <AdminSidebar />
        <div>
          <h1 className="mb-6 text-3xl font-bold">Панель администратора</h1>
          {!stats ? <Spinner /> : <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{cards.map(([label, value]) => <Card key={String(label)}><p className="text-sm text-text-secondary">{label}</p><p className="mt-4 text-3xl font-extrabold text-brand">{value}</p></Card>)}</div>}
        </div>
      </div>
    </PageWrapper>
  );
}
