import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Lightbulb, Shield, Sparkles, Layers3, SplitSquareVertical, Landmark, WandSparkles, ArrowRight } from 'lucide-react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import {
  calculatePrice,
  DEFAULT_CALCULATOR_PARAMS,
  FINISH_LABELS,
  MATERIAL_LABELS,
  MODEL_LABELS,
  OPTION_LABELS,
  RAILING_LABELS,
  SHAPE_LABELS,
} from '@/lib/calculator';
import { useAuth } from '@/hooks/useAuth';
import type { CalculatorParams, FinishType, Material, RailingType, StairModel, StairShape } from '@/types';

const modelMeta: { key: StairModel; icon: typeof Layers3; desc: string }[] = [
  { key: 'classic', icon: Layers3, desc: 'Практичная классика для прямых и поворотных решений.' },
  { key: 'mono', icon: SplitSquareVertical, desc: 'Современный открытый каркас с лёгким визуальным весом.' },
  { key: 'zigzag', icon: Landmark, desc: 'Выразительный металлический косоур для акцентных интерьеров.' },
  { key: 'console', icon: WandSparkles, desc: 'Эффект парящей лестницы для современных пространств.' },
];

const shapeMeta: StairShape[] = ['straight', 'l_shaped', 'u_shaped', 'spiral'];
const railingMeta: RailingType[] = ['wooden', 'metal', 'glass', 'combo'];
const finishMeta: FinishType[] = ['basic', 'premium', 'designer'];

export default function CalculatorPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const initial = (location.state as CalculatorParams | null) ?? DEFAULT_CALCULATOR_PARAMS;
  const [params, setParams] = useState<CalculatorParams>({ ...DEFAULT_CALCULATOR_PARAMS, ...initial });
  const result = useMemo(() => calculatePrice(params), [params]);

  const goToOrder = () => {
    if (user) return navigate('/orders/new', { state: { params, result } });
    sessionStorage.setItem('pendingOrderParams', JSON.stringify({ params, result }));
    navigate('/auth');
  };

  return (
    <PageWrapper>
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold">Калькулятор стоимости лестницы</h1>
        <p className="mt-3 text-text-secondary">Сделали страницу ближе к коммерческим калькуляторам из отрасли: можно выбрать модель, форму, материал, ограждение, отделку и дополнительные опции, а итог обновляется сразу.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1.35fr,0.85fr]">
        <div className="space-y-6">
          <Card>
            <h2 className="text-xl font-bold">1. Выберите материал</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {(['wood', 'metal', 'glass'] as Material[]).map((material) => (
                <button
                  key={material}
                  className={`rounded-2xl border p-5 text-left transition ${params.material === material ? 'border-brand bg-brand-light' : 'border-border hover:border-brand'}`}
                  onClick={() => setParams((prev) => ({ ...prev, material }))}
                >
                  <h3 className="font-bold">{MATERIAL_LABELS[material]}</h3>
                  <p className="mt-2 text-sm text-text-secondary">Индивидуальное исполнение под размеры объекта.</p>
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-bold">2. Конструктив и форма</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {modelMeta.map(({ key, icon: Icon, desc }) => (
                <button
                  key={key}
                  className={`rounded-2xl border p-5 text-left transition ${params.stair_model === key ? 'border-brand bg-brand-light' : 'border-border hover:border-brand'}`}
                  onClick={() => setParams((prev) => ({ ...prev, stair_model: key }))}
                >
                  <Icon className="h-6 w-6 text-brand" />
                  <h3 className="mt-3 font-bold">{MODEL_LABELS[key]}</h3>
                  <p className="mt-2 text-sm text-text-secondary">{desc}</p>
                </button>
              ))}
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-4">
              {shapeMeta.map((shape) => (
                <button
                  key={shape}
                  className={`rounded-2xl border px-4 py-4 text-sm font-semibold transition ${params.stair_shape === shape ? 'border-brand bg-brand-light text-brand' : 'border-border text-text-secondary hover:border-brand hover:text-brand'}`}
                  onClick={() => setParams((prev) => ({ ...prev, stair_shape: shape }))}
                >
                  {SHAPE_LABELS[shape]}
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-bold">3. Количество ступеней</h2>
              <span className="rounded-full bg-brand-light px-3 py-1 text-sm font-semibold text-brand">{params.steps_count}</span>
            </div>
            <input
              type="range"
              min={5}
              max={30}
              value={params.steps_count}
              onChange={(e) => setParams((prev) => ({ ...prev, steps_count: Number(e.target.value) }))}
              className="w-full accent-brand"
            />
            <div className="mt-3 flex justify-between text-xs text-text-secondary">
              <span>5 ступеней</span>
              <span>30 ступеней</span>
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-bold">4. Ограждение и отделка</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {railingMeta.map((railing) => (
                <button
                  key={railing}
                  className={`rounded-2xl border px-4 py-4 text-left transition ${params.railing_type === railing ? 'border-brand bg-brand-light' : 'border-border hover:border-brand'}`}
                  onClick={() => setParams((prev) => ({ ...prev, railing_type: railing }))}
                >
                  <h3 className="font-semibold">{RAILING_LABELS[railing]}</h3>
                </button>
              ))}
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {finishMeta.map((finish) => (
                <button
                  key={finish}
                  className={`rounded-2xl border px-4 py-4 text-left transition ${params.finish_type === finish ? 'border-brand bg-brand-light' : 'border-border hover:border-brand'}`}
                  onClick={() => setParams((prev) => ({ ...prev, finish_type: finish }))}
                >
                  <h3 className="font-semibold">{FINISH_LABELS[finish]}</h3>
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-bold">5. Дополнительные опции</h2>
            <div className="mt-6 space-y-4">
              {([
                { key: 'lighting', label: OPTION_LABELS.lighting, Icon: Lightbulb },
                { key: 'smart_light', label: OPTION_LABELS.smart_light, Icon: Sparkles },
                { key: 'extended_warranty', label: OPTION_LABELS.extended_warranty, Icon: Shield },
              ] as const).map(({ key, label, Icon }) => {
                const typedKey = key as keyof CalculatorParams;
                return (
                  <label key={key} className="flex cursor-pointer items-center justify-between rounded-2xl border border-border p-4">
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-brand" />
                      <span className="font-medium">{label}</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={Boolean(params[typedKey])}
                      onChange={(e) => setParams((prev) => ({ ...prev, [typedKey]: e.target.checked }))}
                      className="h-5 w-5 rounded accent-brand"
                    />
                  </label>
                );
              })}
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <label className="rounded-2xl border border-border p-4">
                <span className="text-sm font-medium text-text-primary">Этажность монтажа</span>
                <select
                  value={params.installation_floor ?? 2}
                  onChange={(e) => setParams((prev) => ({ ...prev, installation_floor: Number(e.target.value) as 1 | 2 | 3 }))}
                  className="mt-2 w-full rounded-xl border border-border px-4 py-3 outline-none focus:border-brand"
                >
                  <option value={1}>1 уровень / антресоль</option>
                  <option value={2}>2 этажа</option>
                  <option value={3}>3 этажа и более</option>
                </select>
              </label>
              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-border p-4">
                <div>
                  <p className="font-medium">Нужен бесплатный выезд замерщика</p>
                  <p className="mt-1 text-sm text-text-secondary">Оставим отметку для менеджера при оформлении заказа</p>
                </div>
                <input
                  type="checkbox"
                  checked={params.needs_measurement !== false}
                  onChange={(e) => setParams((prev) => ({ ...prev, needs_measurement: e.target.checked }))}
                  className="h-5 w-5 rounded accent-brand"
                />
              </label>
            </div>
          </Card>
        </div>

        <Card className="h-fit lg:sticky lg:top-24">
          <h2 className="text-xl font-bold">Итоговый расчёт</h2>
          <div className="mt-4 rounded-2xl bg-brand-light p-4 text-sm">
            <p className="font-semibold text-text-primary">{MODEL_LABELS[params.stair_model ?? 'classic']}</p>
            <p className="mt-1 text-text-secondary">{SHAPE_LABELS[params.stair_shape ?? 'straight']} • {RAILING_LABELS[params.railing_type ?? 'wooden']}</p>
          </div>
          <div className="mt-6 space-y-4 text-sm">
            <div className="flex items-center justify-between"><span>Базовая цена</span><span className="font-semibold">{result.base_price.toLocaleString('ru-RU')} ₸</span></div>
            <div className="flex items-center justify-between"><span>Конструктив</span><span className="font-semibold">{result.model_cost.toLocaleString('ru-RU')} ₸</span></div>
            <div className="flex items-center justify-between"><span>Форма лестницы</span><span className="font-semibold">{result.shape_cost.toLocaleString('ru-RU')} ₸</span></div>
            <div className="flex items-center justify-between"><span>Стоимость ступеней</span><span className="font-semibold">{result.steps_cost.toLocaleString('ru-RU')} ₸</span></div>
            <div className="flex items-center justify-between"><span>Ограждение</span><span className="font-semibold">{result.railing_cost.toLocaleString('ru-RU')} ₸</span></div>
            <div className="flex items-center justify-between"><span>Отделка</span><span className="font-semibold">{result.finish_cost.toLocaleString('ru-RU')} ₸</span></div>
            <div className="flex items-center justify-between"><span>Опции</span><span className="font-semibold">{result.options_cost.toLocaleString('ru-RU')} ₸</span></div>
            <div className="border-t border-border pt-4"><div className="flex items-center justify-between text-lg font-bold"><span>Итого</span><span className="text-brand">{result.total.toLocaleString('ru-RU')} ₸</span></div></div>
          </div>
          <div className="mt-6 space-y-3 rounded-2xl border border-border p-4 text-sm text-text-secondary">
            <p>• Предварительная смета обновляется мгновенно.</p>
            <p>• Точный расчёт делаем после замера и подтверждения отделки.</p>
            <p>• Можно сразу передать конфигурацию в заказ.</p>
          </div>
          <Button className="mt-6" fullWidth onClick={goToOrder}>Оформить заказ <ArrowRight className="h-4 w-4" /></Button>
        </Card>
      </div>
    </PageWrapper>
  );
}
