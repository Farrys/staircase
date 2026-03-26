import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import { isEmail, minLength } from '@/lib/validators';

type Tab = 'login' | 'register';

export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { session } = useAuth();
  const [tab, setTab] = useState<Tab>('login');
  const [login, setLogin] = useState({ email: '', password: '' });
  const [register, setRegister] = useState({ full_name: '', email: '', password: '', passwordConfirm: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session) {
      const pending = sessionStorage.getItem('pendingOrderParams');
      if (pending) {
        const parsed = JSON.parse(pending);
        sessionStorage.removeItem('pendingOrderParams');
        navigate('/orders/new', { state: parsed });
        return;
      }
      navigate((location.state as { from?: string } | null)?.from ?? '/profile');
    }
  }, [location.state, navigate, session]);

  const signIn = async () => {
    if (!isEmail(login.email) || !minLength(login.password, 6)) {
      toast.error('Введите корректные email и пароль');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword(login);
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success('Вход выполнен');
  };

  const signUp = async () => {
    if (!minLength(register.full_name, 2) || !isEmail(register.email)) return toast.error('Проверьте введённые данные');
    if (register.password !== register.passwordConfirm) return toast.error('Пароли не совпадают');
    if (!minLength(register.password, 6)) return toast.error('Пароль должен быть не короче 6 символов');

    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email: register.email,
      password: register.password,
      options: {
        data: { full_name: register.full_name },
      },
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success('Регистрация выполнена. Подтвердите email.');
    setTab('login');
  };

  return (
    <PageWrapper>
      <div className="mx-auto max-w-md">
        <Card>
          <div className="mb-6 flex rounded-2xl bg-brand-light p-1">
            <button className={`flex-1 rounded-xl px-4 py-2 ${tab === 'login' ? 'bg-white shadow' : ''}`} onClick={() => setTab('login')}>Вход</button>
            <button className={`flex-1 rounded-xl px-4 py-2 ${tab === 'register' ? 'bg-white shadow' : ''}`} onClick={() => setTab('register')}>Регистрация</button>
          </div>
          {tab === 'login' ? (
            <div className="space-y-4">
              <Input label="Email" type="email" value={login.email} onChange={(e) => setLogin((prev) => ({ ...prev, email: e.target.value }))} />
              <Input label="Пароль" type="password" value={login.password} onChange={(e) => setLogin((prev) => ({ ...prev, password: e.target.value }))} />
              <Button fullWidth loading={loading} onClick={() => void signIn()}>Войти</Button>
            </div>
          ) : (
            <div className="space-y-4">
              <Input label="Имя" value={register.full_name} onChange={(e) => setRegister((prev) => ({ ...prev, full_name: e.target.value }))} />
              <Input label="Email" type="email" value={register.email} onChange={(e) => setRegister((prev) => ({ ...prev, email: e.target.value }))} />
              <Input label="Пароль" type="password" value={register.password} onChange={(e) => setRegister((prev) => ({ ...prev, password: e.target.value }))} />
              <Input label="Подтверждение пароля" type="password" value={register.passwordConfirm} onChange={(e) => setRegister((prev) => ({ ...prev, passwordConfirm: e.target.value }))} />
              <Button fullWidth loading={loading} onClick={() => void signUp()}>Зарегистрироваться</Button>
            </div>
          )}
        </Card>
      </div>
    </PageWrapper>
  );
}
