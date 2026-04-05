import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Images } from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { EmptyState } from '@/components/ui/EmptyState';
import { Spinner } from '@/components/ui/Spinner';
import { supabase } from '@/lib/supabase';
import type { GalleryItem, Material } from '@/types';

const initialForm = {
  title: '',
  category: 'wood' as Material,
  description: '',
  price: '',
  image_url: '',
};

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [form, setForm] = useState(initialForm);
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('gallery').select('*').order('created_at', { ascending: false });
    if (error) toast.error(error.message);
    setItems(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    void load();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(initialForm);
    setFile(null);
    setOpen(true);
  };

  const openEdit = (item: GalleryItem) => {
    setEditing(item);
    setForm({
      title: item.title,
      category: item.category,
      description: item.description ?? '',
      price: item.price ? String(item.price) : '',
      image_url: item.image_url,
    });
    setFile(null);
    setOpen(true);
  };

  const save = async () => {
    setSaving(true);
    let imageUrl = form.image_url;

    if (file) {
      const fileName = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
      const { error: uploadError } = await supabase.storage.from('gallery').upload(fileName, file, { upsert: true });
      if (uploadError) {
        setSaving(false);
        return toast.error(uploadError.message);
      }
      const { data } = supabase.storage.from('gallery').getPublicUrl(fileName);
      imageUrl = data.publicUrl;
    }

    const payload = {
      title: form.title,
      category: form.category,
      description: form.description || null,
      price: form.price ? Number(form.price) : null,
      image_url: imageUrl,
    };

    const query = editing ? supabase.from('gallery').update(payload).eq('id', editing.id) : supabase.from('gallery').insert(payload);
    const { error } = await query;
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success(editing ? 'Работа обновлена' : 'Работа добавлена');
    setOpen(false);
    await load();
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from('gallery').delete().eq('id', id);
    if (error) return toast.error(error.message);
    toast.success('Работа удалена');
    await load();
  };

  return (
    <PageWrapper>
      <div className="grid gap-8 lg:grid-cols-[260px,1fr]">
        <AdminSidebar />
        <div>
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-3xl font-bold">Управление галереей</h1>
            <Button onClick={openCreate}>Добавить работу</Button>
          </div>
          {loading ? <Spinner /> : items.length === 0 ? <EmptyState icon={Images} title="Работы в галерее не добавлены" action={<Button onClick={openCreate}>Добавить первую работу</Button>} /> : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <Card key={item.id} className="flex h-full flex-col overflow-hidden p-0">
                  <img src={item.image_url} alt={item.title} className="h-56 w-full object-cover" />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm text-text-secondary">{item.description || 'Описание отсутствует'}</p>
                    <p className="mt-3 text-sm font-semibold text-brand">{item.price ? `${Number(item.price).toLocaleString('ru-RU')} ₸` : 'Цена по запросу'}</p>
                    <div className="mt-auto pt-4 grid grid-cols-2 gap-3">
                      <Button variant="outline" fullWidth className="min-w-0" onClick={() => openEdit(item)}>Редактировать</Button>
                      <Button variant="danger" fullWidth className="min-w-0" onClick={() => void remove(item.id)}>Удалить</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal open={open} title={editing ? 'Редактировать работу' : 'Добавить работу'} onClose={() => setOpen(false)}>
        <div className="space-y-4">
          <Input label="Название" value={form.title} onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))} />
          <label className="block space-y-2">
            <span className="text-sm font-medium">Категория</span>
            <select className="w-full rounded-xl border border-border px-4 py-3 outline-none focus:border-brand" value={form.category} onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value as Material }))}>
              <option value="wood">Дерево</option>
              <option value="metal">Металл</option>
              <option value="glass">Стекло</option>
            </select>
          </label>
          <Textarea label="Описание" value={form.description} onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))} />
          <Input label="Цена" type="number" value={form.price} onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))} />
          <Input label="URL изображения" value={form.image_url} onChange={(e) => setForm((prev) => ({ ...prev, image_url: e.target.value }))} />
          <label className="block space-y-2">
            <span className="text-sm font-medium">Загрузка файла в Supabase Storage</span>
            <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          </label>
          <Button loading={saving} onClick={() => void save()}>{editing ? 'Сохранить' : 'Добавить'}</Button>
        </div>
      </Modal>
    </PageWrapper>
  );
}
