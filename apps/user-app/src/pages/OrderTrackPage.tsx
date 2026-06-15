import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import { GarmentStatus, getGarmentStatusDisplayName, OrderStatus, getOrderStatusDisplayName } from '@laundry/common';

const ALL_GARMENT_STATUS = [
  { status: GarmentStatus.PENDING_CHECK, label: '待点收', icon: '📦' },
  { status: GarmentStatus.CHECKED_IN, label: '已点收', icon: '✅' },
  { status: GarmentStatus.PENDING_WASH, label: '待洗涤', icon: '🧺' },
  { status: GarmentStatus.WASHING, label: '洗涤中', icon: '🫧' },
  { status: GarmentStatus.WASHED, label: '洗涤完成', icon: '✨' },
  { status: GarmentStatus.PENDING_IRON, label: '待熨烫', icon: '👕' },
  { status: GarmentStatus.IRONING, label: '熨烫中', icon: '🔥' },
  { status: GarmentStatus.IRONED, label: '熨烫完成', icon: '✨' },
  { status: GarmentStatus.QUALITY_CHECK, label: '质检中', icon: '🔍' },
  { status: GarmentStatus.QUALITY_PASSED, label: '质检通过', icon: '✅' },
  { status: GarmentStatus.PACKED, label: '已打包', icon: '📦' },
  { status: GarmentStatus.READY_FOR_DELIVERY, label: '待送件', icon: '🚚' },
  { status: GarmentStatus.OUT_FOR_DELIVERY, label: '送件中', icon: '🛵' },
  { status: GarmentStatus.DELIVERED, label: '已送达', icon: '🏠' }
];

export default function OrderTrackPage() {
  const { id } = useParams();
  const [trackData, setTrackData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const loadTrack = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const result = await api.get(`/orders/${id}/track`);
      setTrackData(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrack();
  }, [id]);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 40 }}>加载中...</div>;
  }

  if (!trackData) {
    return <div className="empty-state">订单不存在</div>;
  }

  const currentStatusIndex = ALL_GARMENT_STATUS.findIndex(
    s => s.status === trackData.garments?.[0]?.status
  );

  return (
    <div>
      <div className="card">
        <div className="card-title">订单概览</div>
        <div className="row-between">
          <div>
            <div className="text-sm text-secondary">订单号</div>
            <div className="font-medium">{trackData.orderNo}</div>
          </div>
          <span className="tag tag-primary">
            {getOrderStatusDisplayName(trackData.currentStatus)}
          </span>
        </div>
      </div>

      <div className="card">
        <div className="card-title">整体进度</div>
        <div style={{ position: 'relative' }}>
          {trackData.statusHistory && trackData.statusHistory.map((h: any, i: number) => {
            const isLatest = i === trackData.statusHistory.length - 1;
            return (
              <div key={i} className="timeline-item">
                <div className={`timeline-dot ${isLatest ? 'active' : ''}`} />
                <div className="timeline-content">
                  <div className={isLatest ? 'font-medium' : 'text-secondary'}>
                    {getOrderStatusDisplayName(h.status)}
                  </div>
                  <div className="text-sm text-tertiary">
                    {new Date(h.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {trackData.garments?.map((g: any) => (
        <div key={g.id} className="card">
          <div className="row-between mb-12">
            <div className="card-title" style={{ marginBottom: 0 }}>
              {g.category} {g.tagNumber ? `#${g.tagNumber}` : ''}
            </div>
            <span className="tag tag-primary">
              {getGarmentStatusDisplayName(g.status)}
            </span>
          </div>

          <div style={{ position: 'relative' }}>
            {g.statusHistory?.map((h: any, i: number) => {
              const statusInfo = ALL_GARMENT_STATUS.find(s => s.status === h.status);
              const isLatest = i === g.statusHistory.length - 1;
              return (
                <div key={i} className="timeline-item">
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: isLatest ? '#1890ff' : '#f0f0f0',
                      color: isLatest ? 'white' : '#8c8c8c',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 14,
                      flexShrink: 0
                    }}
                  >
                    {statusInfo?.icon || '📍'}
                  </div>
                  <div className="timeline-content" style={{ marginLeft: 8 }}>
                    <div className={isLatest ? 'font-medium' : 'text-secondary'}>
                      {statusInfo?.label || h.status}
                    </div>
                    <div className="text-sm text-tertiary">
                      {new Date(h.timestamp).toLocaleString()}
                    </div>
                    {h.remark && (
                      <div className="text-sm text-secondary mt-4">{h.remark}</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <div className="card">
        <div className="card-title">衣物进度说明</div>
        <div style={{ fontSize: 13, color: '#595959', lineHeight: 1.8 }}>
          <p>1. 工厂点收：衣物送达工厂后进行清点核对，每件衣物分配唯一挂牌号</p>
          <p>2. 洗涤流程：根据工艺要求进行水洗/干洗，保证洗涤质量</p>
          <p>3. 熨烫整理：专业熨烫，使衣物平整如新</p>
          <p>4. 质量检查：多道质检工序，确保每件衣物符合标准</p>
          <p>5. 打包配送：精心包装后安排骑手按时送达</p>
        </div>
      </div>
    </div>
  );
}
