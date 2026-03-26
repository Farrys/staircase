import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { MessageSquareMore } from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { ReviewTable } from '@/components/admin/ReviewTable';
import { EmptyState } from '@/components/ui/EmptyState';
import { Spinner } from '@/components/ui/Spinner';
import { useReviews } from '@/hooks/useReviews';
import { supabase } from '@/lib/supabase';
import type { Review, ReviewStatus } from '@/types';

export default function AdminReviewsPage() {
  const { reviews, loading, refetch } = useReviews();
  const [tab, setTab] = useState<ReviewStatus>('pending');

  const filtered = useMemo(() => reviews.filter((review) => review.status === tab), [reviews, tab]);

  const updateStatus = async (review: Review, status: ReviewStatus) => {
    const { error } = await supabase.from('reviews').update({ status }).eq('id', review.id);
    if (error) return toast.error(error.message);
    toast.success('Статус отзыва обновлён');
    await refetch();
  };

  return (
    <PageWrapper>
      <div className="grid gap-8 lg:grid-cols-[260px,1fr]">
        <AdminSidebar />
        <div>
          <h1 className="mb-6 text-3xl font-bold">Модерация отзывов</h1>
          <div className="mb-6 flex flex-wrap gap-3">
            {[
              ['pending', 'На модерации'],
              ['approved', 'Одобрены'],
              ['rejected', 'Отклонены'],
            ].map(([value, label]) => (
              <button key={value} className={`rounded-xl px-4 py-2 text-sm font-semibold ${tab === value ? 'bg-brand text-white' : 'bg-brand-light text-brand'}`} onClick={() => setTab(value as ReviewStatus)}>{label}</button>
            ))}
          </div>
          {loading ? <Spinner /> : filtered.length === 0 ? <EmptyState icon={MessageSquareMore} title="Отзывов в этом разделе нет" /> : <ReviewTable reviews={filtered} onApprove={(review) => void updateStatus(review, 'approved')} onReject={(review) => void updateStatus(review, 'rejected')} />}
        </div>
      </div>
    </PageWrapper>
  );
}
