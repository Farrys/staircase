import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Headset, MessageCircle, Send, X, PhoneCall } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { isEmail, minLength } from '@/lib/validators';

const quickReplies = [
  'Хочу быстрый расчёт стоимости',
  'Нужен выезд замерщика',
  'Хочу консультацию по материалам',
];

export function FloatingSupportWidget() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', text: '' });

  const canSubmit = useMemo(
    () => minLength(form.name, 2) && isEmail(form.email) && minLength(form.text, 5),
    [form],
  );

  const submit = async () => {
    if (!canSubmit) {
      toast.error('Укажите имя, email и коротко опишите вопрос');
      return;
    }

    setSending(true);
    const { error } = await supabase.functions.invoke('contact-message', {
      body: { ...form, text: `[чат техподдержки] ${form.text}` },
    });
    setSending(false);
    if (error) return toast.error(error.message);

    toast.success('Сообщение отправлено в техподдержку');
    setForm({ name: '', email: '', phone: '', text: '' });
    setOpen(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div id="support-widget-panel" className="w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-3xl border border-border bg-white shadow-soft">
          <div className="flex items-center justify-between bg-brand px-5 py-4 text-white">
            <div>
              <p className="text-sm font-semibold">Онлайн техподдержка</p>
              <p className="text-xs text-white/80">Обычно отвечаем в течение 10–15 минут</p>
            </div>
            <button aria-label="Закрыть онлайн-поддержку" onClick={() => setOpen(false)} className="rounded-full p-2 transition hover:bg-white/10">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-4 p-5">
            <div className="rounded-2xl bg-brand-light p-4 text-sm text-text-secondary">
              <div className="mb-2 flex items-center gap-2 font-semibold text-text-primary">
                <Headset className="h-4 w-4 text-brand" /> Менеджер онлайн
              </div>
              Поможем с расчётом, выбором модели, материалами и сроками монтажа.
            </div>

            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => setForm((prev) => ({ ...prev, text: reply }))}
                  className="rounded-full border border-border px-3 py-2 text-xs font-medium text-text-secondary transition hover:border-brand hover:text-brand"
                >
                  {reply}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <Input label="Имя" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
              <Input label="Email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
              <Input label="Телефон" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
              <Textarea label="Ваш вопрос" value={form.text} onChange={(e) => setForm((prev) => ({ ...prev, text: e.target.value }))} className="min-h-24" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a href="tel:+77771234567" className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-text-primary transition hover:border-brand hover:text-brand">
                <PhoneCall className="h-4 w-4" /> Позвонить
              </a>
              <Button loading={sending} onClick={() => void submit()}>
                <Send className="h-4 w-4" /> Отправить
              </Button>
            </div>
          </div>
        </div>
      )}

      <button
        aria-controls="support-widget-panel"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-3 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-hover"
      >
        <MessageCircle className="h-5 w-5" /> Онлайн поддержка
      </button>
    </div>
  );
}
