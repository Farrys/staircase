import { useEffect, useState } from 'react';
import { Wrench } from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Card } from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { supabase } from '@/lib/supabase';
import type { Service } from '@/types';

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.from('services').select('*').eq('is_active', true).order('name');
      setServices(data ?? []);
      setLoading(false);
    };
    void load();
  }, []);

  return (
    <PageWrapper>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Услуги</h1>
        <p className="mt-2 text-text-secondary">Полный цикл работ по лестницам: от проектирования до монтажа и сервисного обслуживания.</p>
      </div>
      {loading ? <Spinner /> : services.length === 0 ? <EmptyState icon={Wrench} title="Активные услуги пока не добавлены" /> : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <Card key={service.id}>
              <h3 className="text-lg font-bold">{service.name}</h3>
              <p className="mt-3 text-sm text-text-secondary">{service.description}</p>
              <p className="mt-5 font-semibold text-brand">{service.price_from ? `от ${Number(service.price_from).toLocaleString('ru-RU')} ₸` : 'Цена по запросу'}</p>
            </Card>
          ))}
        </div>
      )}
    </PageWrapper>
  );
}
