import { useMemo, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';
import { useGallery } from '@/hooks/useGallery';
import type { GalleryItem, Material } from '@/types';

type Filter = 'all' | Material;

export default function GalleryPage() {
  const { items, loading } = useGallery();
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const filteredItems = useMemo(() => filter === 'all' ? items : items.filter((item) => item.category === filter), [filter, items]);

  return (
    <PageWrapper>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Галерея работ</h1>
          <p className="mt-2 text-text-secondary">Примеры выполненных проектов из дерева, металла и стекла.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {[['all', 'Все'], ['wood', 'Деревянные'], ['metal', 'Металлические'], ['glass', 'Стеклянные']].map(([value, label]) => (
            <Button key={value} variant={filter === value ? 'primary' : 'outline'} onClick={() => setFilter(value as Filter)}>{label}</Button>
          ))}
        </div>
      </div>
      {loading ? <Spinner /> : filteredItems.length === 0 ? (
        <Card className="flex flex-col items-center justify-center gap-3 py-14 text-center">
          <ImageOff className="h-12 w-12 text-text-secondary" />
          <p className="font-semibold">Работы пока не добавлены</p>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => (
            <Card key={item.id} className="cursor-pointer overflow-hidden p-0" onClick={() => setSelected(item)}>
              <img
                src={item.image_url}
                alt={item.title}
                loading="lazy"
                decoding="async"
                width={720}
                height={512}
                sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
                className="h-64 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{item.description || 'Описание отсутствует'}</p>
              </div>
            </Card>
          ))}
        </div>
      )}
      <Modal open={Boolean(selected)} title={selected?.title ?? ''} onClose={() => setSelected(null)}>
        {selected && (
          <div className="space-y-4">
            <img
              src={selected.image_url}
              alt={selected.title}
              decoding="async"
              width={1600}
              height={1200}
              className="max-h-[60vh] w-full rounded-2xl object-cover"
            />
            <p className="text-text-secondary">{selected.description || 'Описание отсутствует'}</p>
            <p className="font-semibold text-brand">{selected.price ? `${Number(selected.price).toLocaleString('ru-RU')} ₸` : 'Цена по запросу'}</p>
          </div>
        )}
      </Modal>
    </PageWrapper>
  );
}
