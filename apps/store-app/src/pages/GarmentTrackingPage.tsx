import React, { useState } from 'react';
import {
  GarmentStatus,
  getGarmentStatusDisplayName,
  WashProcess,
  OrderStatus,
  getOrderStatusDisplayName
} from '@laundry/common';

interface GarmentTrack {
  id: string;
  tagNumber: string;
  orderNo: string;
  category: string;
  material: string;
  processes: WashProcess[];
  quantity: number;
  status: GarmentStatus;
  currentLocation: string;
  currentFactory?: string;
  currentStore?: string;
  batchNo?: string;
  estimatedPrice: number;
  finalPrice: number;
  statusHistory: Array<{
    status: GarmentStatus;
    timestamp: Date;
    operator?: string;
    location?: string;
    remark?: string;
  }>;
  photos: Array<{
    type: string;
    url: string;
    timestamp: Date;
  }>;
  exceptions: Array<{
    type: string;
    description: string;
    status: string;
    reportedAt: Date;
  }>;
}

const MOCK_GARMENT: GarmentTrack = {
  id: '1',
  tagNumber: 'TG8A2K9M3',
  orderNo: 'LY202406150001',
  category: '衬衫',
  material: '棉',
  processes: [WashProcess.WATER_WASH, WashProcess.IRON],
  quantity: 2,
  status: GarmentStatus.IRONING,
  currentLocation: '中心洗涤工厂 - 熨烫区',
  currentFactory: '中心洗涤工厂',
  batchNo: 'FAC001-WAT-240615-001',
  estimatedPrice: 26,
  finalPrice: 26,
  statusHistory: [
    { status: GarmentStatus.PENDING_CHECK, timestamp: new Date(Date.now() - 86400000 * 3), operator: '骑手小王', location: '上门取件' },
    { status: GarmentStatus.CHECKED_IN, timestamp: new Date(Date.now() - 86400000 * 2), operator: '工厂工人A', location: '中心洗涤工厂' },
    { status: GarmentStatus.PENDING_WASH, timestamp: new Date(Date.now() - 86400000 * 2), operator: '系统', location: '中心洗涤工厂' },
    { status: GarmentStatus.WASHING, timestamp: new Date(Date.now() - 86400000), operator: '工厂工人B', location: '水洗车间', remark: '批次号：FAC001-WAT-240615-001' },
    { status: GarmentStatus.WASHED, timestamp: new Date(Date.now() - 43200000), operator: '系统', location: '水洗车间' },
    { status: GarmentStatus.PENDING_IRON, timestamp: new Date(Date.now() - 43200000), operator: '系统', location: '熨烫区' },
    { status: GarmentStatus.IRONING, timestamp: new Date(Date.now() - 3600000), operator: '熨烫师傅C', location: '熨烫区' }
  ],
  photos: [
    { type: '取件照', url: '', timestamp: new Date(Date.now() - 86400000 * 3) },
    { type: '工厂点收照', url: '', timestamp: new Date(Date.now() - 86400000 * 2) }
  ],
  exceptions: []
};

export default function GarmentTrackingPage() {
  const [searchType, setSearchType] = useState<'tag' | 'order'>('tag');
  const [searchValue, setSearchValue] = useState('TG8A2K9M3');
  const [searched, setSearched] = useState(true);
  const [garment, setGarment] = useState<GarmentTrack | null>(MOCK_GARMENT);

  const handleSearch = () => {
    if (!searchValue.trim()) {
      alert('请输入查询内容');
      return;
    }
    setSearched(true);
    setGarment(MOCK_GARMENT);
  };

  const getStatusStep = (status: GarmentStatus) => {
    const steps = [
      GarmentStatus.PENDING_CHECK,
      GarmentStatus.CHECKED_IN,
      GarmentStatus.PENDING_WASH,
      GarmentStatus.WASHING,
      GarmentStatus.WASHED,
      GarmentStatus.PENDING_IRON,
      GarmentStatus.IRONING,
      GarmentStatus.IRONED,
      GarmentStatus.QUALITY_CHECK,
      GarmentStatus.QUALITY_PASSED,
      GarmentStatus.PACKED,
      GarmentStatus.READY_FOR_DELIVERY,
      GarmentStatus.OUT_FOR_DELIVERY,
      GarmentStatus.DELIVERED
    ];
    return steps.indexOf(status);
  };

  if (!searched) {
    return (
      <div className="card">
        <div className="card-title">衣物追踪</div>
        <div className="search-bar" style={{ flexDirection: 'column', gap: 16, maxWidth: 500 }}>
          <div className="chip-group">
            <div className={`chip ${searchType === 'tag' ? 'active' : ''}`} onClick={() => setSearchType('tag')}>
              按挂牌号查询
            </div>
            <div className={`chip ${searchType === 'order' ? 'active' : ''}`} onClick={() => setSearchType('order')}>
              按订单号查询
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <input
              className="form-input"
              placeholder={searchType === 'tag' ? '请输入挂牌号' : '请输入订单号'}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button className="btn btn-primary" onClick={handleSearch}>查询</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <div className="card-title">衣物追踪查询</div>
        <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
          <div className="chip-group" style={{ marginRight: 16 }}>
            <div className={`chip ${searchType === 'tag' ? 'active' : ''}`} onClick={() => setSearchType('tag')}>
              挂牌号
            </div>
            <div className={`chip ${searchType === 'order' ? 'active' : ''}`} onClick={() => setSearchType('order')}>
              订单号
            </div>
          </div>
          <input
            className="form-input"
            style={{ maxWidth: 280 }}
            placeholder={searchType === 'tag' ? '挂牌号' : '订单号'}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <button className="btn btn-primary" onClick={handleSearch}>查询</button>
        </div>
      </div>

      {garment ? (
        <>
          <div className="grid-2">
            <div className="card">
              <div className="card-title">衣物信息</div>
              <div className="form-row">
                <div>
                  <div className="text-sm text-secondary mb-4">挂牌号</div>
                  <div className="text-lg font-semibold text-primary-color">{garment.tagNumber}</div>
                </div>
                <div>
                  <div className="text-sm text-secondary mb-4">关联订单</div>
                  <div className="text-lg font-semibold">{garment.orderNo}</div>
                </div>
                <div>
                  <div className="text-sm text-secondary mb-4">品类</div>
                  <div className="text-base font-medium">{garment.category}</div>
                </div>
                <div>
                  <div className="text-sm text-secondary mb-4">材质</div>
                  <div className="text-base font-medium">{garment.material}</div>
                </div>
                <div>
                  <div className="text-sm text-secondary mb-4">数量</div>
                  <div className="text-base font-medium">{garment.quantity} 件</div>
                </div>
                <div>
                  <div className="text-sm text-secondary mb-4">批次号</div>
                  <div className="text-base font-medium">{garment.batchNo || '-'}</div>
                </div>
              </div>
              <div className="divider" />
              <div>
                <div className="text-sm text-secondary mb-8">洗涤工艺</div>
                <div className="chip-group">
                  {garment.processes.map(p => (
                    <span key={p} className="tag tag-primary">{p}</span>
                  ))}
                </div>
              </div>
              <div className="divider" />
              <div className="row-between">
                <div>
                  <div className="text-sm text-secondary mb-4">预估价格</div>
                  <div className="text-base">¥{garment.estimatedPrice}</div>
                </div>
                <div>
                  <div className="text-sm text-secondary mb-4">最终价格</div>
                  <div className="text-lg font-semibold text-danger">¥{garment.finalPrice}</div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-title">当前状态</div>
              <div
                style={{
                  textAlign: 'center',
                  padding: '24px 0',
                  background: 'linear-gradient(135deg, #722ed115 0%, #1890ff15 100%)',
                  borderRadius: 8,
                  marginBottom: 20
                }}
              >
                <div style={{ fontSize: 40, marginBottom: 8 }}>🔥</div>
                <div className="text-lg font-semibold text-primary-color mb-4">
                  {getGarmentStatusDisplayName(garment.status)}
                </div>
                <div className="text-sm text-secondary">{garment.currentLocation}</div>
              </div>

              <div className="form-row">
                <div>
                  <div className="text-sm text-secondary mb-4">所在工厂</div>
                  <div className="text-base font-medium">{garment.currentFactory || '-'}</div>
                </div>
                <div>
                  <div className="text-sm text-secondary mb-4">所在门店</div>
                  <div className="text-base font-medium">{garment.currentStore || '-'}</div>
                </div>
              </div>

              {garment.photos.length > 0 && (
                <>
                  <div className="divider" />
                  <div>
                    <div className="text-sm text-secondary mb-8">相关照片</div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {garment.photos.map((p, i) => (
                        <div key={i} style={{ textAlign: 'center' }}>
                          <div style={{
                            width: 80, height: 80, background: '#f5f5f5', borderRadius: 6,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28
                          }}>
                            📷
                          </div>
                          <div className="text-xs text-secondary mt-4">{p.type}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {garment.exceptions.length > 0 && (
                <>
                  <div className="divider" />
                  <div>
                    <div className="text-sm text-secondary mb-8">异常记录</div>
                    {garment.exceptions.map((e, i) => (
                      <div key={i} style={{
                        padding: 12, background: '#fff2f0', borderRadius: 6, marginBottom: 8
                      }}>
                        <div className="row-between mb-4">
                          <span className="tag tag-danger">{e.type}</span>
                          <span className="text-sm text-secondary">
                            {new Date(e.reportedAt).toLocaleString()}
                          </span>
                        </div>
                        <div className="text-sm">{e.description}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="card">
            <div className="card-title">流转记录</div>
            <div className="timeline">
              {garment.statusHistory.slice().reverse().map((h, i) => (
                <div key={i} className="timeline-item">
                  <div className={`timeline-dot ${i === 0 ? 'active' : ''}`} />
                  <div className="timeline-content">
                    <div className="timeline-title">
                      {i === 0 && <span className="tag tag-primary ml-8">当前</span>}
                      {getGarmentStatusDisplayName(h.status)}
                    </div>
                    <div className="timeline-time">
                      {new Date(h.timestamp).toLocaleString()}
                      {h.operator && ` · ${h.operator}`}
                      {h.location && ` · ${h.location}`}
                    </div>
                    {h.remark && (
                      <div className="text-sm text-secondary mt-4">{h.remark}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="card">
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <div>未找到相关衣物信息</div>
          </div>
        </div>
      )}
    </div>
  );
}
