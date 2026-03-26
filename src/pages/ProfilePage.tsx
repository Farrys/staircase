import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { UserRound } from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';
import { minLength } from '@/lib/validators';

export default function ProfilePage() {
  const { user, refreshProfile } = useAuth();
  const [form, setForm] = useState({ full_name: '', phone: '' });

  useEffect(() => {
    setForm({ full_name: user?.full_name ?? '', phone: user?.phone ?? '' });
  }, [user]);

  const save = async () => {
    if (!user) return;
    if (!minLength(form.full_name, 2)) return toast.error('Введите имя');
    const { error } = await supabase.from('users').update(form).eq('id', user.id);
    if (error) return toast.error(error.message);
    await refreshProfile();
    toast.success('Профиль сохранён');
  };

  return (
    <PageWrapper>
      <div className="mx-auto max-w-3xl">
        <Card>
          <div className="mb-6 flex items-center gap-3"><UserRound className="h-7 w-7 text-brand" /><h1 className="text-3xl font-bold">Профиль</h1></div>
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Имя" value={form.full_name} onChange={(e) => setForm((prev) => ({ ...prev, full_name: e.target.value }))} />
            <Input label="Телефон" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
            <Input label="Email" value={user?.email ?? ''} disabled />
          </div>
          <Button className="mt-6" onClick={() => void save()}>Сохранить</Button>
        </Card>
      </div>
    </PageWrapper>
  );
}
