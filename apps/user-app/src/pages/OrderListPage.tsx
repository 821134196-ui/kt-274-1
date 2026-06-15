import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Order, OrderStatus, getOrderStatusDisplayName } from '@laundry/common';

const STATUS_TABS = [
  { value: undefined, label: '全部' },
  { value: OrderStatus.PENDING_PAYMENT, label: '待支付' },
  { value: OrderStatus.PENDING_PICKUP, label: '待取件' },
  { value: OrderStatus.WASHING, label: '洗涤中' },
  { value: OrderStatus.READY_FOR_DELIVERY, label: '待送达' },
  { value: OrderStatus.COMPLETED, label: '已完成' }
];

export default function OrderListPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<OrderStatus | undefined>();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const result: any = await api.get('/orders', { params: { status, page: 1, pageSize: 20 } });
      setOrders(result?.list || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [status]);

  const getStatusTag = (s: OrderStatus) => {
    const colorMap: Record<string, string> = {
      [OrderStatus.PENDING_PAYMENT]: 'tag-warning',
      [OrderStatus.PENDING_PICKUP]: 'tag-primary',
      [OrderStatus.WASHING]: 'tag-primary',
      [OrderStatus.IRONING]: 'tag-primary',
      [OrderStatus.READY_FOR_DELIVERY]: 'tag-primary',
      [OrderStatus.DELIVERY_IN_PROGRESS]: 'tag-primary',
      [OrderStatus.DELIVERED]: 'tag-success',
      [OrderStatus.COMPLETED]: 'tag-success',
      [OrderStatus.CANCELLED]: 'tag-default',
      [OrderStatus.EXCEPTION]: 'tag-danger'
    };
    return colorMap[s] || 'tag-default';
  };

  return (
    <div>
      <div style={{ position: 'sticky', top: 0, background: 'white', zIndex: 10, margin: -16, marginBottom: 16, padding: '0 16px' }}>
        <div style={{ display: 'flex', overflowX: 'auto', padding: '12px 0', gap: 8 }}>
          {STATUS_TABS.map(tab => (
            <div
              key={tab.label}
              className={`chip ${status === tab.value ? 'active' : ''}`}
              style={{ whiteSpace: 'nowrap', margin: 0 }}
              onClick={() => setStatus(tab.value)}
            >
              {tab.label}
            </div>
          ))}
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}>加载中...</div>
      ) : orders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <div>暂无订单</div>
        </div>
      ) : (
        orders.map((order: any) => (
          <div
            key={order.id}
            className="card"
            onClick={() => navigate(`/orders/${order.id}`)}
          >
            <div className="row-between mb-8">
              <span className="text-sm text-secondary">订单号：{order.orderNo}</span>
              <span className={`tag ${getStatusTag(order.status)}`}>
                {getOrderStatusDisplayName(order.status)}
              </span>
            </div>
            <div className="row-between">
              <div>
                <div style={{ fontSize: 14 }}>
                  {order.garments?.length || 0} 件衣物
                </div>
                <div className="text-sm text-secondary mt-4">
                  {new Date(order.createdAt).toLocaleString()}
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold text-danger">
                  ¥{order.pricing?.totalAmount || 0}
                </div>
                <div className="text-sm text-secondary mt-4">
                  {order.urgency === 'urgent' ? '加急' : order.urgency === 'super_urgent' ? '特急' : '普通'}
                </div>
              </div>
            </div>
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              {order.status === OrderStatus.PENDING_PAYMENT && (
                <button
                  className="btn btn-primary"
                  style={{ padding: '6px 16px', fontSize: 14 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/orders/${order.id}`);
                  }}
                >
                  去支付
                </button>
              )}
              {(order.status === OrderStatus.DELIVERED || order.status === OrderStatus.COMPLETED) && !order.review && (
                <button
                  className="btn btn-outline"
                  style={{ padding: '6px 16px', fontSize: 14 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/orders/${order.id}/review`);
                  }}
                >
                  去评价
                </button>
              )}
              <button
                className="btn btn-outline"
                style={{ padding: '6px 16px', fontSize: 14 }}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/orders/${order.id}/track`);
                }}
              >
                查看进度
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
