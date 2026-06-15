import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import {
  ClothingCategory,
  ClothingMaterial,
  WashProcess,
  UrgencyLevel,
  GarmentItemRequest,
  EstimatePriceResponse,
  CreateOrderRequest,
  PaymentMethod
} from '@laundry/common';

const CATEGORIES = [
  { value: ClothingCategory.SHIRT, label: '衬衫', icon: '👔' },
  { value: ClothingCategory.T_SHIRT, label: 'T恤', icon: '👕' },
  { value: ClothingCategory.SUIT, label: '西装', icon: '🤵' },
  { value: ClothingCategory.COAT, label: '大衣', icon: '🧥' },
  { value: ClothingCategory.JACKET, label: '外套', icon: '🧥' },
  { value: ClothingCategory.TROUSERS, label: '裤子', icon: '👖' },
  { value: ClothingCategory.SKIRT, label: '裙子', icon: '👗' },
  { value: ClothingCategory.DRESS, label: '连衣裙', icon: '👗' },
  { value: ClothingCategory.SWEATER, label: '毛衣', icon: '🧶' },
  { value: ClothingCategory.BED_SHEET, label: '床单', icon: '🛏️' },
  { value: ClothingCategory.QUILT_COVER, label: '被罩', icon: '🛏️' },
  { value: ClothingCategory.DOWN_JACKET, label: '羽绒服', icon: '🧥' },
  { value: ClothingCategory.OTHER, label: '其他', icon: '🧺' }
];

const MATERIALS = [
  { value: ClothingMaterial.COTTON, label: '棉' },
  { value: ClothingMaterial.POLYESTER, label: '聚酯纤维' },
  { value: ClothingMaterial.WOOL, label: '羊毛' },
  { value: ClothingMaterial.SILK, label: '丝绸' },
  { value: ClothingMaterial.LINEN, label: '亚麻' },
  { value: ClothingMaterial.DOWN, label: '羽绒' },
  { value: ClothingMaterial.LEATHER, label: '皮革' },
  { value: ClothingMaterial.CASHMERE, label: '羊绒' },
  { value: ClothingMaterial.MIXED, label: '混纺' },
  { value: ClothingMaterial.UNKNOWN, label: '不详' }
];

const PROCESSES = [
  { value: WashProcess.WATER_WASH, label: '水洗', desc: '标准水洗' },
  { value: WashProcess.DRY_CLEAN, label: '干洗', desc: '专业干洗' },
  { value: WashProcess.IRON, label: '熨烫', desc: '高温熨烫' },
  { value: WashProcess.CARE, label: '护理', desc: '精致护理' },
  { value: WashProcess.STAIN_REMOVAL, label: '去渍', desc: '深度去渍', extra: 30 },
  { value: WashProcess.BLEACH, label: '漂白', desc: '衣物漂白', extra: 20 }
];

const URGENCY_OPTIONS = [
  { value: UrgencyLevel.NORMAL, label: '普通', desc: '3-5天送达', extra: 0 },
  { value: UrgencyLevel.URGENT, label: '加急', desc: '2天内送达', extra: '1.5倍' },
  { value: UrgencyLevel.SUPER_URGENT, label: '特急', desc: '24小时送达', extra: '2倍' }
];

interface GarmentForm {
  category: ClothingCategory;
  material: ClothingMaterial;
  processes: WashProcess[];
  quantity: number;
}

export default function OrderPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [garments, setGarments] = useState<GarmentForm[]>([]);
  const [urgency, setUrgency] = useState<UrgencyLevel>(UrgencyLevel.NORMAL);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.PREPAID);
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [addressId, setAddressId] = useState('');
  const [remark, setRemark] = useState('');
  const [estimating, setEstimating] = useState(false);
  const [estimate, setEstimate] = useState<EstimatePriceResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [currentGarment, setCurrentGarment] = useState<GarmentForm>({
    category: ClothingCategory.SHIRT,
    material: ClothingMaterial.COTTON,
    processes: [WashProcess.WATER_WASH],
    quantity: 1
  });

  const timeSlots = [
    '09:00-11:00',
    '11:00-13:00',
    '14:00-16:00',
    '16:00-18:00',
    '18:00-20:00'
  ];

  const today = new Date();
  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return d.toISOString().split('T')[0];
  });

  const handleAddGarment = () => {
    if (currentGarment.processes.length === 0) {
      alert('请至少选择一种洗涤工艺');
      return;
    }
    setGarments([...garments, { ...currentGarment }]);
    setCurrentGarment({
      category: ClothingCategory.SHIRT,
      material: ClothingMaterial.COTTON,
      processes: [WashProcess.WATER_WASH],
      quantity: 1
    });
  };

  const handleRemoveGarment = (index: number) => {
    setGarments(garments.filter((_, i) => i !== index));
  };

  const toggleProcess = (process: WashProcess) => {
    setCurrentGarment({
      ...currentGarment,
      processes: currentGarment.processes.includes(process)
        ? currentGarment.processes.filter(p => p !== process)
        : [...currentGarment.processes, process]
    });
  };

  const doEstimate = useMemo(() => async () => {
    if (garments.length === 0) return;
    setEstimating(true);
    try {
      const result: EstimatePriceResponse = await api.post('/orders/estimate', {
        garments: garments as GarmentItemRequest[],
        urgency,
        hasPickup: true,
        hasDelivery: true
      });
      setEstimate(result);
    } catch (e) {
      console.error(e);
    } finally {
      setEstimating(false);
    }
  }, [garments, urgency]);

  React.useEffect(() => {
    if (garments.length > 0 && step >= 2) {
      doEstimate();
    }
  }, [garments, urgency, step, doEstimate]);

  const canGoNext = () => {
    if (step === 1) return garments.length > 0;
    if (step === 2) return true;
    if (step === 3) return pickupDate && pickupTime && deliveryDate && deliveryTime;
    return false;
  };

  const handleSubmit = async () => {
    if (!canGoNext() || step < 3) {
      setStep(step + 1);
      return;
    }

    setSubmitting(true);
    try {
      const body: CreateOrderRequest = {
        garments: garments as GarmentItemRequest[],
        urgency,
        paymentMethod,
        pickupAppointment: {
          addressId: addressId || 'default-addr-1',
          timeSlot: { date: pickupDate, startTime: pickupTime.split('-')[0], endTime: pickupTime.split('-')[1] }
        },
        deliveryAppointment: {
          addressId: addressId || 'default-addr-1',
          timeSlot: { date: deliveryDate, startTime: deliveryTime.split('-')[0], endTime: deliveryTime.split('-')[1] }
        },
        customerRemark: remark
      };
      const result: any = await api.post('/orders', body);
      navigate(`/orders/${result.orderId}`);
    } catch (e: any) {
      alert(e.message || '下单失败');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="stepper">
        {[1, 2, 3].map(s => (
          <div key={s} className={`stepper-item ${step >= s ? 'active' : ''}`}>
            <div className="stepper-dot">{s}</div>
            <div className="stepper-label">{s === 1 ? '选择衣物' : s === 2 ? '选择服务' : '预约时间'}</div>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div>
          <div className="card">
            <div className="card-title">已选衣物 ({garments.length})</div>
            {garments.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 20, color: '#8c8c8c' }}>
                请添加需要洗涤的衣物
              </div>
            ) : (
              garments.map((g, i) => {
                const cat = CATEGORIES.find(c => c.value === g.category);
                const mat = MATERIALS.find(m => m.value === g.material);
                return (
                  <div key={i} className="row-between" style={{ padding: '12px 0', borderBottom: i < garments.length - 1 ? '1px solid #f0f0f0' : 'none' }}>
                    <div>
                      <div style={{ fontWeight: 500 }}>
                        {cat?.icon} {cat?.label} × {g.quantity}
                      </div>
                      <div className="text-sm text-secondary mt-4">
                        材质：{mat?.label} | 工艺：{g.processes.map(p => PROCESSES.find(x => x.value === p)?.label).join('、')}
                      </div>
                    </div>
                    <span className="text-danger text-sm" onClick={() => handleRemoveGarment(i)}>删除</span>
                  </div>
                );
              })
            )}
          </div>

          <div className="card">
            <div className="card-title">添加衣物</div>

            <div className="form-item">
              <label className="form-label">衣物品类</label>
              <div className="chip-group">
                {CATEGORIES.map(c => (
                  <div
                    key={c.value}
                    className={`chip ${currentGarment.category === c.value ? 'active' : ''}`}
                    onClick={() => setCurrentGarment({ ...currentGarment, category: c.value })}
                  >
                    {c.icon} {c.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="form-item">
              <label className="form-label">材质</label>
              <div className="chip-group">
                {MATERIALS.map(m => (
                  <div
                    key={m.value}
                    className={`chip ${currentGarment.material === m.value ? 'active' : ''}`}
                    onClick={() => setCurrentGarment({ ...currentGarment, material: m.value })}
                  >
                    {m.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="form-item">
              <label className="form-label">洗涤工艺（可多选）</label>
              <div className="chip-group">
                {PROCESSES.map(p => (
                  <div
                    key={p.value}
                    className={`chip ${currentGarment.processes.includes(p.value) ? 'active' : ''}`}
                    onClick={() => toggleProcess(p.value)}
                  >
                    {p.label}{p.extra ? `(+¥${p.extra})` : ''}
                  </div>
                ))}
              </div>
            </div>

            <div className="form-item">
              <label className="form-label">数量</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <button
                  className="btn btn-outline"
                  style={{ padding: '6px 16px' }}
                  onClick={() => setCurrentGarment({ ...currentGarment, quantity: Math.max(1, currentGarment.quantity - 1) })}
                >
                  -
                </button>
                <span style={{ fontSize: 18, fontWeight: 600, minWidth: 30, textAlign: 'center' }}>
                  {currentGarment.quantity}
                </span>
                <button
                  className="btn btn-outline"
                  style={{ padding: '6px 16px' }}
                  onClick={() => setCurrentGarment({ ...currentGarment, quantity: currentGarment.quantity + 1 })}
                >
                  +
                </button>
              </div>
            </div>

            <button className="btn btn-outline btn-block" onClick={handleAddGarment}>
              + 添加此衣物
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <div className="card">
            <div className="card-title">加急服务</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {URGENCY_OPTIONS.map(opt => (
                <div
                  key={opt.value}
                  className="row-between"
                  style={{
                    padding: 12,
                    border: `2px solid ${urgency === opt.value ? '#1890ff' : '#e8e8e8'}`,
                    borderRadius: 8,
                    cursor: 'pointer'
                  }}
                  onClick={() => setUrgency(opt.value)}
                >
                  <div>
                    <div style={{ fontWeight: 500 }}>{opt.label}</div>
                    <div className="text-sm text-secondary">{opt.desc}</div>
                  </div>
                  <div className="text-primary-color">
                    {typeof opt.extra === 'number' ? opt.extra === 0 ? '原价' : `+¥${opt.extra}` : opt.extra}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title">支付方式</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { value: PaymentMethod.PREPAID, label: '预付款', desc: '下单即支付' },
                { value: PaymentMethod.POSTPAID, label: '后付款', desc: '送达后支付' }
              ].map(opt => (
                <div
                  key={opt.value}
                  style={{
                    padding: 12,
                    border: `2px solid ${paymentMethod === opt.value ? '#1890ff' : '#e8e8e8'}`,
                    borderRadius: 8,
                    cursor: 'pointer'
                  }}
                  onClick={() => setPaymentMethod(opt.value)}
                >
                  <div style={{ fontWeight: 500 }}>{opt.label}</div>
                  <div className="text-sm text-secondary">{opt.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title">备注</div>
            <textarea
              className="form-input"
              placeholder="选填，如有特殊需求请备注"
              rows={3}
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              style={{ resize: 'none' }}
            />
          </div>

          {estimate && (
            <div className="card">
              <div className="card-title">预估费用</div>
              <div className="price-row text-secondary">
                <span>衣物费用</span>
                <span>¥{estimate.subTotal}</span>
              </div>
              {estimate.memberDiscount > 0 && (
                <div className="price-row text-success">
                  <span>会员优惠</span>
                  <span>-¥{estimate.memberDiscount}</span>
                </div>
              )}
              {estimate.urgentFee > 0 && (
                <div className="price-row text-secondary">
                  <span>加急费</span>
                  <span>+¥{estimate.urgentFee}</span>
                </div>
              )}
              <div className="price-row text-secondary">
                <span>取件费</span>
                <span>{estimate.pickupFee === 0 ? '免费' : `¥${estimate.pickupFee}`}</span>
              </div>
              <div className="price-row text-secondary">
                <span>送件费</span>
                <span>{estimate.deliveryFee === 0 ? '免费' : `¥${estimate.deliveryFee}`}</span>
              </div>
              <div className="divider" />
              <div className="row-between">
                <span className="text-lg font-semibold">合计</span>
                <span className="text-xl font-semibold text-danger">¥{estimate.totalAmount}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div>
          <div className="card">
            <div className="card-title">取件时间</div>
            <div className="form-item">
              <label className="form-label">日期</label>
              <div className="chip-group">
                {dates.map(d => (
                  <div
                    key={d}
                    className={`chip ${pickupDate === d ? 'active' : ''}`}
                    onClick={() => setPickupDate(d)}
                  >
                    {d.slice(5)}
                  </div>
                ))}
              </div>
            </div>
            <div className="form-item">
              <label className="form-label">时间段</label>
              <div className="chip-group">
                {timeSlots.map(t => (
                  <div
                    key={t}
                    className={`chip ${pickupTime === t ? 'active' : ''}`}
                    onClick={() => setPickupTime(t)}
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">送件时间</div>
            <div className="form-item">
              <label className="form-label">日期</label>
              <div className="chip-group">
                {dates.map(d => (
                  <div
                    key={d}
                    className={`chip ${deliveryDate === d ? 'active' : ''}`}
                    onClick={() => setDeliveryDate(d)}
                  >
                    {d.slice(5)}
                  </div>
                ))}
              </div>
            </div>
            <div className="form-item">
              <label className="form-label">时间段</label>
              <div className="chip-group">
                {timeSlots.map(t => (
                  <div
                    key={t}
                    className={`chip ${deliveryTime === t ? 'active' : ''}`}
                    onClick={() => setDeliveryTime(t)}
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">取送地址</div>
            <div
              style={{
                padding: 12,
                border: '1px solid #e8e8e8',
                borderRadius: 8,
                background: '#fafafa'
              }}
            >
              <div style={{ fontWeight: 500 }}>张三 138****8000</div>
              <div className="text-sm text-secondary mt-4">
                上海市浦东新区陆家嘴环路1000号
              </div>
            </div>
            <div
              className="text-primary-color text-sm mt-8"
              onClick={() => navigate('/addresses')}
            >
              + 管理地址
            </div>
          </div>

          {estimate && (
            <div className="card">
              <div className="row-between">
                <span className="text-lg font-semibold">订单金额</span>
                <span className="text-xl font-semibold text-danger">¥{estimate.totalAmount}</span>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="bottom-bar">
        {step > 1 && (
          <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setStep(step - 1)}>
            上一步
          </button>
        )}
        <button
          className="btn btn-primary"
          style={{ flex: step > 1 ? 2 : 1 }}
          onClick={handleSubmit}
          disabled={!canGoNext() || submitting || estimating}
        >
          {submitting ? '提交中...' : estimating ? '估价中...' : step >= 3 ? '提交订单' : '下一步'}
        </button>
      </div>
    </div>
  );
}
