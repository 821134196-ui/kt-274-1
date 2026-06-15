import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { CreateReviewRequest } from '@laundry/common';

export default function ReviewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState('');
  const [garmentRatings, setGarmentRatings] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!id) return;
    if (rating === 0) {
      alert('请选择评分');
      return;
    }
    setSubmitting(true);
    try {
      const body: CreateReviewRequest = {
        orderId: id,
        rating,
        content,
        garments: Object.keys(garmentRatings).map(gid => ({
          garmentId: gid,
          rating: garmentRatings[gid] || 5
        }))
      };
      await api.post(`/orders/${id}/review`, body);
      alert('评价成功');
      navigate(-1);
    } catch (e: any) {
      alert(e.message || '评价失败');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (current: number, onChange: (v: number) => void, size: 'sm' | 'lg' = 'lg') => {
    return (
      <div style={{ display: 'flex', gap: 4 }}>
        {[1, 2, 3, 4, 5].map(n => (
          <span
            key={n}
            style={{
              fontSize: size === 'lg' ? 32 : 20,
              cursor: 'pointer',
              color: n <= current ? '#faad14' : '#d9d9d9'
            }}
            onClick={() => onChange(n)}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div>
      <div className="card">
        <div className="card-title">整体评分</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {renderStars(rating, setRating)}
          <span className="text-lg font-semibold text-warning">{rating}.0</span>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          {['非常满意', '满意', '一般', '不满意', '非常不满意'].map((label, i) => (
            <span
              key={label}
              className={`chip ${rating === 5 - i ? 'active' : ''}`}
              onClick={() => setRating(5 - i)}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">评价内容</div>
        <textarea
          className="form-input"
          placeholder="分享您的洗涤体验，帮助其他用户做出选择..."
          rows={5}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{ resize: 'none' }}
        />
      </div>

      <div className="card">
        <div className="card-title">衣物评分</div>
        {[
          { id: '1', name: '衬衫', quantity: 2 },
          { id: '2', name: '外套', quantity: 1 }
        ].map((g, idx) => (
          <div key={g.id} style={{ padding: '12px 0', borderBottom: idx < 1 ? '1px solid #f0f0f0' : 'none' }}>
            <div className="row-between mb-8">
              <span style={{ fontWeight: 500 }}>{g.name} × {g.quantity}</span>
              {renderStars(garmentRatings[g.id] || 5, (v) => setGarmentRatings({ ...garmentRatings, [g.id]: v }), 'sm')}
            </div>
          </div>
        ))}
      </div>

      <div className="bottom-bar">
        <button
          className="btn btn-primary btn-block"
          onClick={handleSubmit}
          disabled={submitting || rating === 0}
        >
          {submitting ? '提交中...' : '提交评价'}
        </button>
      </div>
    </div>
  );
}
