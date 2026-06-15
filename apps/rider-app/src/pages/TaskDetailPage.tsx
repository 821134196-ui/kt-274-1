import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TaskType, TaskStatus } from '@laundry/common';

export default function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [photos, setPhotos] = useState<string[]>([]);
  const [step, setStep] = useState(1);
  const [remark, setRemark] = useState('');

  const mockTask = {
    id,
    type: id?.startsWith('new') ? TaskType.PICKUP : TaskType.DELIVERY,
    status: id?.startsWith('new') ? TaskStatus.PENDING : id?.startsWith('current') ? TaskStatus.IN_PROGRESS : TaskStatus.ACCEPTED,
    address: id?.startsWith('new') ? '浦东新区陆家嘴环路1000号' : '静安区南京西路1688号',
    contactName: id?.startsWith('new') ? '张三' : '李四',
    contactPhone: id?.startsWith('new') ? '138****8000' : '139****9000',
    timeSlot: '14:00-16:00',
    garmentCount: id?.startsWith('new') ? 5 : 3,
    amount: id?.startsWith('new') ? 10 : 12,
    orderNo: 'LY202406150001',
    garments: [
      { category: '衬衫', quantity: 2 },
      { category: '外套', quantity: 1 },
      { category: '裤子', quantity: 2 }
    ]
  };

  const isPickup = mockTask.type === TaskType.PICKUP;

  const handleTakePhoto = () => {
    const mockPhoto = `photo_${Date.now()}`;
    setPhotos([...photos, mockPhoto]);
  };

  const handleComplete = () => {
    if (isPickup && photos.length === 0) {
      alert('请至少拍摄一张衣物照片');
      return;
    }
    if (confirm(isPickup ? '确认已取件？' : '确认已送达？')) {
      alert(isPickup ? '取件成功！' : '送达成功！');
      navigate('/tasks');
    }
  };

  return (
    <div>
      <div
        className="card"
        style={{
          background: isPickup
            ? 'linear-gradient(135deg, #52c41a 0%, #389e0d 100%)'
            : 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
          color: 'white'
        }}
      >
        <div className="row-between mb-8">
          <span style={{ fontSize: 16, fontWeight: 600 }}>
            {isPickup ? '🛵 取件任务' : '🚚 送件任务'}
          </span>
          <span style={{ fontSize: 18, fontWeight: 700 }}>¥{mockTask.amount}</span>
        </div>
        <div style={{ fontSize: 13, opacity: 0.85 }}>
          订单号：{mockTask.orderNo} · {mockTask.garmentCount}件衣物
        </div>
      </div>

      {isPickup ? (
        <div className="stepper" style={{ marginBottom: 24 }}>
          {[1, 2, 3].map(s => (
            <div key={s} className={`stepper-item ${step >= s ? 'active' : ''}`}>
              <div className="stepper-dot">{s}</div>
              <div className="stepper-label">
                {s === 1 ? '到达取件点' : s === 2 ? '拍照建档' : '确认取件'}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="stepper" style={{ marginBottom: 24 }}>
          {[1, 2].map(s => (
            <div key={s} className={`stepper-item ${step >= s ? 'active' : ''}`}>
              <div className="stepper-dot">{s}</div>
              <div className="stepper-label">
                {s === 1 ? '到达送件点' : '确认送达'}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card">
        <div className="card-title">{isPickup ? '取件信息' : '送件信息'}</div>
        <div className="row mb-12">
          <span style={{ fontSize: 24, marginRight: 12 }}>📍</span>
          <div>
            <div className="font-medium text-lg">{mockTask.address}</div>
          </div>
        </div>
        <div className="row mb-8">
          <span style={{ fontSize: 24, marginRight: 12 }}>👤</span>
          <div>
            <div className="font-medium">{mockTask.contactName}</div>
            <div className="text-sm text-secondary">{mockTask.contactPhone}</div>
          </div>
        </div>
        <div className="row">
          <span style={{ fontSize: 24, marginRight: 12 }}>⏰</span>
          <div>
            <div className="font-medium">预约时段</div>
            <div className="text-sm text-secondary">{mockTask.timeSlot}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          <button className="btn btn-outline" style={{ flex: 1, padding: '10px' }}>
            📞 拨打电话
          </button>
          <button className="btn btn-outline" style={{ flex: 1, padding: '10px' }}>
            🧭 导航
          </button>
        </div>
      </div>

      {isPickup && (
        <div className="card">
          <div className="card-title">衣物清单</div>
          {mockTask.garments.map((g, i) => (
            <div key={i} className="row-between" style={{ padding: '8px 0' }}>
              <span>{g.category}</span>
              <span className="text-secondary">× {g.quantity}</span>
            </div>
          ))}
          <div className="divider" />
          <div className="row-between">
            <span className="font-medium">合计</span>
            <span className="font-semibold text-lg">{mockTask.garmentCount} 件</span>
          </div>
        </div>
      )}

      {isPickup && (
        <div className="card">
          <div className="card-title">拍照建档</div>
          <div className="text-sm text-secondary mb-12">
            请拍摄衣物照片，确保能清晰看到衣物整体情况
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {photos.map((_, i) => (
              <div
                key={i}
                style={{
                  width: 80,
                  height: 80,
                  background: '#f0f0f0',
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 32,
                  position: 'relative'
                }}
              >
                📷
                <span
                  style={{
                    position: 'absolute',
                    top: -8,
                    right: -8,
                    width: 20,
                    height: 20,
                    background: '#ff4d4f',
                    color: 'white',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 12,
                    cursor: 'pointer'
                  }}
                  onClick={() => setPhotos(photos.filter((_, idx) => idx !== i))}
                >
                  ×
                </span>
              </div>
            ))}
            {photos.length < 6 && (
              <div
                style={{
                  width: 80,
                  height: 80,
                  border: '2px dashed #d9d9d9',
                  borderRadius: 8,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#8c8c8c'
                }}
                onClick={handleTakePhoto}
              >
                <span style={{ fontSize: 24 }}>+</span>
                <span style={{ fontSize: 11 }}>拍照</span>
              </div>
            )}
          </div>
          <div className="text-sm text-tertiary mt-8">
            已上传 {photos.length}/6 张
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-title">备注</div>
        <textarea
          className="form-input"
          placeholder={isPickup ? '如有异常情况请备注（选填）' : '备注信息（选填）'}
          rows={2}
          value={remark}
          onChange={(e) => setRemark(e.target.value)}
          style={{ resize: 'none' }}
        />
      </div>

      <div className="bottom-bar">
        {mockTask.status === TaskStatus.PENDING && (
          <button className="btn btn-primary btn-block">
            立即抢单
          </button>
        )}
        {mockTask.status === TaskStatus.ACCEPTED && (
          <button
            className="btn btn-primary btn-block"
            onClick={() => setStep(2)}
          >
            开始任务
          </button>
        )}
        {mockTask.status === TaskStatus.IN_PROGRESS && (
          <>
            {step > 1 && (
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setStep(step - 1)}>
                上一步
              </button>
            )}
            <button
              className="btn btn-primary"
              style={{ flex: step > 1 ? 2 : 1 }}
              onClick={() => {
                if ((isPickup && step >= 3) || (!isPickup && step >= 2)) {
                  handleComplete();
                } else {
                  setStep(step + 1);
                }
              }}
            >
              {(isPickup && step >= 3) || (!isPickup && step >= 2)
                ? (isPickup ? '确认取件' : '确认送达')
                : '下一步'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
