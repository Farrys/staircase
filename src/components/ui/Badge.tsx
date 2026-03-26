import type { OrderStatus } from '@/types';

const styles: Record<OrderStatus, string> = {
  new: 'bg-blue-100 text-blue-700',
  processing: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-sky-100 text-sky-700',
  production: 'bg-orange-100 text-orange-700',
  ready: 'bg-violet-100 text-violet-700',
  installed: 'bg-indigo-100 text-indigo-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const labels: Record<OrderStatus, string> = {
  new: 'Новый',
  processing: 'В обработке',
  confirmed: 'Подтверждён',
  production: 'В производстве',
  ready: 'Готов к установке',
  installed: 'Установлен',
  completed: 'Завершён',
  cancelled: 'Отменён',
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>{labels[status]}</span>;
}

export const ORDER_STATUS_LABELS = labels;
