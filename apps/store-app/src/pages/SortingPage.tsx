import React, { useState } from 'react';
import { GarmentStatus, getGarmentStatusDisplayName } from '@laundry/common';

interface GarmentItem {
  id: string;
  tagNumber: string;
  orderNo: string;
  category: string;
  quantity: number;
  status: GarmentStatus;
  targetStore?: string;
  currentLocation: string;
  selected?: boolean;
}

const MOCK_GARMENTS: GarmentItem[] = [
  { id: '1', tagNumber: 'TG8A2K9M3', orderNo: 'LY202406150001', category: '衬衫', quantity: 2, status: GarmentStatus.PENDING_CHECK, currentLocation: '待分拣区A' },
  { id: '2', tagNumber: 'TG2B7N4P6', orderNo: 'LY202406150001', category: '外套', quantity: 1, status: GarmentStatus.PENDING_CHECK, currentLocation: '待分拣区A' },
  { id: '3', tagNumber: 'TG5C1Q8R2', orderNo: 'LY202406150002', category: '裤子', quantity: 2, status: GarmentStatus.READY_FOR_DELIVERY, currentLocation: '待分拣区B' },
  { id: '4', tagNumber: 'TG9D3L6S5', orderNo: 'LY202406150003', category: '连衣裙', quantity: 1, status: GarmentStatus.PENDING_CHECK, currentLocation: '待分拣区A' },
  { id: '5', tagNumber: 'TG4E8T2W7', orderNo: 'LY202406150004', category: '毛衣', quantity: 2, status: GarmentStatus.PENDING_CHECK, currentLocation: '待分拣区C' },
  { id: '6', tagNumber: 'TG7F5Y1U9', orderNo: 'LY202406150005', category: '羽绒服', quantity: 1, status: GarmentStatus.READY_FOR_DELIVERY, currentLocation: '待分拣区B' }
];

const STORES = [
  { id: 'ST001', name: '浦东陆家嘴门店' },
  { id: 'ST002', name: '静安寺门店' },
  { id: 'ST003', name: '徐家汇门店' },
  { id: 'FACTORY', name: '中心洗涤工厂' }
];

export default function SortingPage() {
  const [garments, setGarments] = useState<GarmentItem[]>(MOCK_GARMENTS);
  const [filter, setFilter] = useState('all');
  const [searchTag, setSearchTag] = useState('');
  const [selectedGarments, setSelectedGarments] = useState<string[]>([]);
  const [targetStore, setTargetStore] = useState('');
  const [sortingMode, setSortingMode] = useState<'scan' | 'manual'>('scan');

  const filteredGarments = garments.filter(g => {
    if (filter === 'pending' && g.status !== GarmentStatus.PENDING_CHECK) return false;
    if (filter === 'ready' && g.status !== GarmentStatus.READY_FOR_DELIVERY) return false;
    if (searchTag && !g.tagNumber.toLowerCase().includes(searchTag.toLowerCase())) return false;
    return true;
  });

  const toggleSelect = (id: string) => {
    setSelectedGarments(prev =>
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedGarments.length === filteredGarments.length) {
      setSelectedGarments([]);
    } else {
      setSelectedGarments(filteredGarments.map(g => g.id));
    }
  };

  const handleSort = () => {
    if (selectedGarments.length === 0) {
      alert('请先选择要分拣的衣物');
      return;
    }
    if (!targetStore) {
      alert('请选择目标门店/工厂');
      return;
    }
    const storeName = STORES.find(s => s.id === targetStore)?.name || '';
    if (confirm(`确认将 ${selectedGarments.length} 件衣物分拣至 ${storeName}？`)) {
      setGarments(prev => prev.map(g =>
        selectedGarments.includes(g.id)
          ? { ...g, status: GarmentStatus.PACKED, targetStore: storeName }
          : g
      ));
      setSelectedGarments([]);
      alert('分拣完成！');
    }
  };

  return (
    <div>
      <div className="card">
        <div className="row-between mb-16">
          <div className="card-title" style={{ marginBottom: 0 }}>分拣作业</div>
          <div className="row" style={{ gap: 8 }}>
            <div className={`chip ${sortingMode === 'scan' ? 'active' : ''}`} onClick={() => setSortingMode('scan')}>
              📷 扫码分拣
            </div>
            <div className={`chip ${sortingMode === 'manual' ? 'active' : ''}`} onClick={() => setSortingMode('manual')}>
              ✋ 手动分拣
            </div>
          </div>
        </div>

        {sortingMode === 'scan' ? (
          <div style={{
            border: '2px dashed #d9d9d9',
            borderRadius: 8,
            padding: 40,
            textAlign: 'center',
            marginBottom: 16
          }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📷</div>
            <div className="text-lg font-medium mb-4">请将衣物挂牌对准扫码区域</div>
            <div className="text-sm text-secondary mb-16">
              支持扫码枪或手机摄像头扫描挂牌二维码
            </div>
            <div style={{ maxWidth: 320, margin: '0 auto' }}>
              <input
                className="form-input"
                placeholder="或手动输入挂牌号"
                value={searchTag}
                onChange={(e) => setSearchTag(e.target.value)}
              />
            </div>
          </div>
        ) : null}

        <div className="search-bar">
          <div className="chip-group" style={{ marginRight: 16 }}>
            <div className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
              全部 ({garments.length})
            </div>
            <div className={`chip ${filter === 'pending' ? 'active' : ''}`} onClick={() => setFilter('pending')}>
              待分拣 ({garments.filter(g => g.status === GarmentStatus.PENDING_CHECK).length})
            </div>
            <div className={`chip ${filter === 'ready' ? 'active' : ''}`} onClick={() => setFilter('ready')}>
              待配送 ({garments.filter(g => g.status === GarmentStatus.READY_FOR_DELIVERY).length})
            </div>
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th style={{ width: 40 }}>
                <input
                  type="checkbox"
                  checked={selectedGarments.length === filteredGarments.length && filteredGarments.length > 0}
                  onChange={toggleSelectAll}
                />
              </th>
              <th>挂牌号</th>
              <th>关联订单</th>
              <th>品类</th>
              <th>件数</th>
              <th>当前位置</th>
              <th>状态</th>
              <th>目标门店</th>
            </tr>
          </thead>
          <tbody>
            {filteredGarments.length === 0 ? (
              <tr>
                <td colSpan={8}>
                  <div className="empty-state" style={{ padding: 40 }}>暂无待分拣衣物</div>
                </td>
              </tr>
            ) : (
              filteredGarments.map(g => (
                <tr key={g.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedGarments.includes(g.id)}
                      onChange={() => toggleSelect(g.id)}
                    />
                  </td>
                  <td className="font-medium text-primary-color">{g.tagNumber}</td>
                  <td>{g.orderNo}</td>
                  <td>{g.category}</td>
                  <td>{g.quantity}</td>
                  <td>{g.currentLocation}</td>
                  <td>
                    <span className={`tag ${
                      g.status === GarmentStatus.PENDING_CHECK ? 'tag-warning' :
                      g.status === GarmentStatus.PACKED ? 'tag-success' :
                      g.status === GarmentStatus.READY_FOR_DELIVERY ? 'tag-info' : 'tag-default'
                    }`}>
                      {getGarmentStatusDisplayName(g.status)}
                    </span>
                  </td>
                  <td>{g.targetStore || '-'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="card">
        <div className="card-title">批量分拣</div>
        <div className="form-row">
          <div className="form-item">
            <label className="form-label">已选衣物</label>
            <div className="text-lg font-semibold text-primary-color">
              {selectedGarments.length} 件
            </div>
          </div>
          <div className="form-item">
            <label className="form-label">分拣至</label>
            <select
              className="form-select"
              value={targetStore}
              onChange={(e) => setTargetStore(e.target.value)}
            >
              <option value="">请选择目标门店/工厂</option>
              {STORES.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="row" style={{ gap: 8, justifyContent: 'flex-end' }}>
          <button
            className="btn btn-outline"
            onClick={() => setSelectedGarments([])}
          >
            清空选择
          </button>
          <button
            className="btn btn-primary"
            onClick={handleSort}
            disabled={selectedGarments.length === 0 || !targetStore}
          >
            确认分拣
          </button>
        </div>
      </div>
    </div>
  );
}
