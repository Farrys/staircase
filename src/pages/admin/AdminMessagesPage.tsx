import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Mailbox } from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { MessageTable } from '@/components/admin/MessageTable';
import { EmptyState } from '@/components/ui/EmptyState';
import { Spinner } from '@/components/ui/Spinner';
import { supabase } from '@/lib/supabase';
import type { Message } from '@/types';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'unprocessed' | 'all'>('unprocessed');

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('messages').select('*').order('created_at', { ascending: false });
    if (error) toast.error(error.message);
    setMessages(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    void load();
  }, []);

  const filtered = useMemo(() => filter === 'all' ? messages : messages.filter((item) => !item.is_processed), [messages, filter]);

  const markProcessed = async (message: Message) => {
    const { error } = await supabase.from('messages').update({ is_processed: true }).eq('id', message.id);
    if (error) return toast.error(error.message);
    toast.success('Сообщение отмечено как обработанное');
    await load();
  };

  return (
    <PageWrapper>
      <div className="grid gap-8 lg:grid-cols-[260px,1fr]">
        <AdminSidebar />
        <div>
          <h1 className="mb-6 text-3xl font-bold">Обращения</h1>
          <div className="mb-6 flex gap-3">
            <button className={`rounded-xl px-4 py-2 text-sm font-semibold ${filter === 'unprocessed' ? 'bg-brand text-white' : 'bg-brand-light text-brand'}`} onClick={() => setFilter('unprocessed')}>Необработанные</button>
            <button className={`rounded-xl px-4 py-2 text-sm font-semibold ${filter === 'all' ? 'bg-brand text-white' : 'bg-brand-light text-brand'}`} onClick={() => setFilter('all')}>Все</button>
          </div>
          {loading ? <Spinner /> : filtered.length === 0 ? <EmptyState icon={Mailbox} title="Сообщения не найдены" /> : <MessageTable messages={filtered} onMarkProcessed={(message) => void markProcessed(message)} />}
        </div>
      </div>
    </PageWrapper>
  );
}
