import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import {
  OrderDetailResponse,
  OrderStatus,
  GarmentStatus,
  PaymentMethod,
  PaymentStatus,
  getOrderStatusDisplayName,
  getGarmentStatusDisplayName
} from '@laundry/common';

export default function OrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<OrderDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  const loadOrder = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const result: OrderDetailResponse = await api.get(`/orders/${id}`);
      setOrder(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrder();
  }, [id]);

  const handlePay = async () => {
    if (!order) return;
    setPaying(true);
    try {
      await api.post(`/orders/${id}/pay`, {
        method: PaymentMethod.PREPAID,
        amount: order.pricing.pendingAmount
      });
      alert('支付成功');
      loadOrder();
    } catch (e: any) {
      alert(e.message || '支付失败');
    } finally {
      setPaying(false);
    }
  };

  const handleCancel = async () => {
    if (!order) return;
    if (!confirm('确定要取消此订单吗？')) return;
    try {
      await api.post(`/orders/${id}/cancel`, { reason: '用户取消' });
      alert('取消成功');
      loadOrder();
    } catch (e: any) {
      alert(e.message || '取消失败');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 40 }}>加载中...</div>;
  }

  if (!order) {
    return <div className="empty-state">订单不存在</div>;
  }

  const getStatusColor = (s: OrderStatus) => {
    if ([OrderStatus.PENDING_PAYMENT].includes(s)) return 'tag-warning';
    if ([OrderStatus.COMPLETED, OrderStatus.DELIVERED].includes(s)) return 'tag-success';
    if ([OrderStatus.CANCELLED].includes(s)) return 'tag-default';
    if ([OrderStatus.EXCEPTION].includes(s)) return 'tag-danger';
    return 'tag-primary';
  };

  return (
    <div>
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
          color: 'white'
        }}
      >
        <div className="row-between">
          <div className="text-lg font-semibold">订单状态</div>
          <span
            className="tag"
            style={{
              background: 'rgba(255,255,255,0.2)',
              color: 'white'
            }}
          >
            {getOrderStatusDisplayName(order.status)}
          </span>
        </div>
        <div style={{ marginTop: 8, opacity: 0.9, fontSize: 13 }}>
          订单号：{order.orderNo}
        </div>
      </div>

      <div className="card">
        <div className="card-title">衣物明细</div>
        {order.garments.map(g => (
          <div key={g.id} style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0' }}>
            <div className="row-between mb-4">
              <div style={{ fontWeight: 500 }}>
                {g.category} × {g.quantity}
              </div>
              <span className={`tag ${getStatusColor(order.status as any)}`}>
                {getGarmentStatusDisplayName(g.status)}
              </span>
            </div>
            <div className="text-sm text-secondary">
              材质：{g.material} | 工艺：{g.processes.join('、')}
            </div>
            {g.tagNumber && (
              <div className="text-sm text-primary-color mt-4">
                挂牌号：{g.tagNumber}
              </div>
            )}
            <div className="row-between mt-8">
              <span className="text-sm text-secondary">单价 ¥{g.unitPrice}</span>
              <span className="text-danger font-medium">¥{g.finalPrice}</span>
            </div>
            {g.photos.length > 0 && (
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                {g.photos.slice(0, 4).map((p, i) => (
                  <div
                    key={i}
                    style={{
                      width: 60,
                      height: 60,
                      background: '#f0f0f0',
                      borderRadius: 4,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20
                    }}
                  >
                    📷
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-title">费用明细</div>
        <div className="price-row text-secondary">
          <span>衣物费用</span>
          <span>¥{order.pricing.subTotal}</span>
        </div>
        {order.pricing.memberDiscount > 0 && (
          <div className="price-row text-success">
            <span>会员优惠</span>
            <span>-¥{order.pricing.memberDiscount}</span>
          </div>
        )}
        {order.pricing.couponDiscount > 0 && (
          <div className="price-row text-success">
            <span>优惠券</span>
            <span>-¥{order.pricing.couponDiscount}</span>
          </div>
        )}
        {order.pricing.urgentFee > 0 && (
          <div className="price-row text-secondary">
            <span>加急费</span>
            <span>+¥{order.pricing.urgentFee}</span>
          </div>
        )}
        <div className="price-row text-secondary">
          <span>取件费</span>
          <span>{order.pricing.pickupFee === 0 ? '免费' : `¥${order.pricing.pickupFee}`}</span>
        </div>
        <div className="price-row text-secondary">
          <span>送件费</span>
          <span>{order.pricing.deliveryFee === 0 ? '免费' : `¥${order.pricing.deliveryFee}`}</span>
        </div>
        <div className="divider" />
        <div className="row-between">
          <span className="text-lg font-semibold">合计</span>
          <div style={{ textAlign: 'right' }}>
            <div className="text-xl font-semibold text-danger">¥{order.pricing.totalAmount}</div>
            {order.pricing.pendingAmount > 0 && (
              <div className="text-sm text-warning">待支付 ¥{order.pricing.pendingAmount}</div>
            )}
          </div>
        </div>
      </div>

      {order.pickupAppointment && (
        <div className="card">
          <div className="card-title">取件信息</div>
          <div className="text-sm mb-4">地址：{order.pickupAppointment.address}</div>
          <div className="text-sm">时段：{order.pickupAppointment.timeSlot}</div>
        </div>
      )}

      {order.deliveryAppointment && (
        <div className="card">
          <div className="card-title">送件信息</div>
          <div className="text-sm mb-4">地址：{order.deliveryAppointment.address}</div>
          <div className="text-sm">时段：{order.deliveryAppointment.timeSlot}</div>
        </div>
      )}

      <div className="card">
        <div className="card-title">订单进度</div>
        {order.statusHistory.slice().reverse().map((h, i) => (
          <div key={i} className="timeline-item">
            <div className={`timeline-dot ${i === 0 ? 'active' : ''}`} />
            <div className="timeline-content">
              <div className={i === 0 ? 'font-medium' : 'text-secondary'}>
                {getOrderStatusDisplayName(h.status)}
              </div>
              <div className="text-sm text-tertiary">
                {new Date(h.timestamp).toLocaleString()}
              </div>
              {h.remark && (
                <div className="text-sm text-secondary mt-4">{h.remark}</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bottom-bar">
        {order.status === OrderStatus.PENDING_PAYMENT && (
          <>
            <button className="btn btn-outline" style={{ flex: 1 }} onClick={handleCancel}>
              取消订单
            </button>
            <button className="btn btn-primary" style={{ flex: 2 }} onClick={handlePay} disabled={paying}>
              {paying ? '支付中...' : `立即支付 ¥${order.pricing.pendingAmount}`}
            </button>
          </>
        )}
        {order.status !== OrderStatus.PENDING_PAYMENT && order.status !== OrderStatus.COMPLETED && (
          <button
            className="btn btn-primary btn-block"
            onClick={() => navigate(`/orders/${id}/track`)}
          >
            查看洗涤进度
          </button>
        )}
        {(order.status === OrderStatus.DELIVERED || order.status === OrderStatus.COMPLETED) && (
          <button
            className="btn btn-primary btn-block"
            onClick={() => navigate(`/orders/${id}/review`)}
          >
            {order.review ? '查看评价' : '去评价'}
          </button>
        )}
      </div>
    </div>
  );
}
