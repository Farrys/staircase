import { useState } from 'react';
import toast from 'react-hot-toast';
import { Mail, MapPin, Phone, Clock4, MessageCircleMore, Headset } from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Card } from '@/components/ui/Card';
import { Input, Textarea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { supabase } from '@/lib/supabase';
import { isEmail, minLength } from '@/lib/validators';

export default function ContactsPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', text: '' });
  const [sending, setSending] = useState(false);

  const submit = async () => {
    if (!minLength(form.name, 2) || !isEmail(form.email) || !minLength(form.text, 5)) {
      toast.error('Проверьте корректность заполнения формы');
      return;
    }

    setSending(true);
    const { error } = await supabase.functions.invoke('contact-message', {
      body: form,
    });
    setSending(false);
    if (error) return toast.error(error.message);
    toast.success('Сообщение успешно отправлено');
    setForm({ name: '', email: '', phone: '', text: '' });
  };

  return (
    <PageWrapper>
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold">Контакты и поддержка</h1>
        <p className="mt-2 text-text-secondary">На странице есть классическая форма обратной связи и онлайн-поддержка через плавающее окно в правом нижнем углу. Так пользователь может либо оставить подробную заявку, либо быстро задать вопрос менеджеру.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
        <div className="space-y-6">
          <Card>
            <h2 className="text-xl font-bold">Контактные данные</h2>
            <div className="mt-6 space-y-5 text-sm text-text-secondary">
              <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-brand" /> +7 (777) 123-45-67</p>
              <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-brand" /> info@stairs-pro.kz</p>
              <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-brand" /> г. Алматы, ул. Примерная, 12</p>
              <p className="flex items-center gap-3"><Clock4 className="h-5 w-5 text-brand" /> Пн–Пт: 09:00–18:00, онлайн-поддержка ежедневно до 21:00</p>
            </div>
          </Card>
          <Card>
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-brand-light p-3"><Headset className="h-6 w-6 text-brand" /></div>
              <div>
                <h2 className="text-xl font-bold">Онлайн техподдержка</h2>
                <p className="mt-2 text-sm text-text-secondary">Небольшое окно онлайн-поддержки доступно на всех страницах. В нём можно быстро отправить вопрос, запросить обратный звонок или предварительный расчёт.</p>
                <p className="mt-3 text-sm font-medium text-brand">Кнопка чата закреплена в правом нижнем углу сайта.</p>
              </div>
            </div>
          </Card>
        </div>
        <Card>
          <div className="flex items-center gap-3">
            <MessageCircleMore className="h-6 w-6 text-brand" />
            <h2 className="text-xl font-bold">Форма обратной связи</h2>
          </div>
          <div className="mt-6 space-y-4">
            <Input label="Имя" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
            <Input label="Email" type="email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
            <Input label="Телефон" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
            <Textarea label="Сообщение" value={form.text} onChange={(e) => setForm((prev) => ({ ...prev, text: e.target.value }))} />
            <Button fullWidth loading={sending} onClick={() => void submit()}>Отправить</Button>
          </div>
        </Card>
      </div>
    </PageWrapper>
  );
}
