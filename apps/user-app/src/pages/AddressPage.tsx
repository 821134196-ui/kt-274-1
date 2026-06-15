import React, { useState, useEffect } from 'react';
import api from '../api';
import { Address, CreateAddressRequest } from '@laundry/common';

export default function AddressPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Address | null>(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<CreateAddressRequest>({
    name: '',
    phone: '',
    province: '',
    city: '',
    district: '',
    detail: '',
    isDefault: false
  });

  const loadAddresses = async () => {
    setLoading(true);
    try {
      const result: any = await api.get('/users/addresses');
      setAddresses(result || []);
    } catch (e) {
      console.error(e);
      setAddresses([
        {
          id: '1',
          userId: '1',
          name: '张三',
          phone: '138****8000',
          province: '上海市',
          city: '上海市',
          district: '浦东新区',
          detail: '陆家嘴环路1000号',
          isDefault: true,
          tag: '家',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAddresses();
  }, []);

  const handleSave = async () => {
    if (!form.name || !form.phone || !form.detail) {
      alert('请填写完整信息');
      return;
    }
    try {
      if (editing) {
        await api.put('/users/addresses', { ...form, id: editing.id });
      } else {
        await api.post('/users/addresses', form);
      }
      setShowForm(false);
      setEditing(null);
      resetForm();
      loadAddresses();
    } catch (e: any) {
      alert(e.message || '保存失败');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除该地址吗？')) return;
    try {
      await api.delete(`/users/addresses/${id}`);
      loadAddresses();
    } catch (e: any) {
      alert(e.message || '删除失败');
    }
  };

  const resetForm = () => {
    setForm({
      name: '',
      phone: '',
      province: '',
      city: '',
      district: '',
      detail: '',
      isDefault: false
    });
  };

  const handleEdit = (addr: Address) => {
    setEditing(addr);
    setForm({
      name: addr.name,
      phone: addr.phone,
      province: addr.province,
      city: addr.city,
      district: addr.district,
      detail: addr.detail,
      isDefault: addr.isDefault
    });
    setShowForm(true);
  };

  if (showForm) {
    return (
      <div>
        <div className="card">
          <div className="card-title">{editing ? '编辑地址' : '新增地址'}</div>

          <div className="form-item">
            <label className="form-label">收货人</label>
            <input
              className="form-input"
              placeholder="请输入收货人姓名"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="form-item">
            <label className="form-label">手机号</label>
            <input
              className="form-input"
              type="tel"
              placeholder="请输入手机号"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              maxLength={11}
            />
          </div>

          <div className="form-item">
            <label className="form-label">所在地区</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                className="form-input"
                placeholder="省"
                value={form.province}
                onChange={(e) => setForm({ ...form, province: e.target.value })}
              />
              <input
                className="form-input"
                placeholder="市"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
              />
              <input
                className="form-input"
                placeholder="区"
                value={form.district}
                onChange={(e) => setForm({ ...form, district: e.target.value })}
              />
            </div>
          </div>

          <div className="form-item">
            <label className="form-label">详细地址</label>
            <textarea
              className="form-input"
              placeholder="街道、门牌号等"
              rows={2}
              value={form.detail}
              onChange={(e) => setForm({ ...form, detail: e.target.value })}
              style={{ resize: 'none' }}
            />
          </div>

          <div className="form-item">
            <label className="form-label">标签</label>
            <div className="chip-group">
              {['家', '公司', '学校'].map(tag => (
                <div
                  key={tag}
                  className={`chip ${form.tag === tag ? 'active' : ''}`}
                  onClick={() => setForm({ ...form, tag })}
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>

          <div className="form-item">
            <div
              style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              onClick={() => setForm({ ...form, isDefault: !form.isDefault })}
            >
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 4,
                  border: `2px solid ${form.isDefault ? '#1890ff' : '#d9d9d9'}`,
                  background: form.isDefault ? '#1890ff' : 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: 12
                }}
              >
                {form.isDefault ? '✓' : ''}
              </div>
              <span>设为默认地址</span>
            </div>
          </div>
        </div>

        <div className="bottom-bar">
          <button
            className="btn btn-outline"
            style={{ flex: 1 }}
            onClick={() => {
              setShowForm(false);
              setEditing(null);
              resetForm();
            }}
          >
            取消
          </button>
          <button className="btn btn-primary" style={{ flex: 2 }} onClick={handleSave}>
            保存
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}>加载中...</div>
      ) : addresses.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📍</div>
          <div>暂无地址</div>
        </div>
      ) : (
        addresses.map(addr => (
          <div key={addr.id} className="card">
            <div className="row-between mb-8">
              <div style={{ fontWeight: 500 }}>
                {addr.name} {addr.phone}
                {addr.isDefault && <span className="tag tag-primary ml-8">默认</span>}
                {addr.tag && <span className="tag tag-default ml-4">{addr.tag}</span>}
              </div>
              <div style={{ display: 'flex', gap: 16 }}>
                <span className="text-primary-color text-sm" onClick={() => handleEdit(addr)}>
                  编辑
                </span>
                <span className="text-danger text-sm" onClick={() => handleDelete(addr.id)}>
                  删除
                </span>
              </div>
            </div>
            <div className="text-secondary">
              {addr.province}{addr.city}{addr.district}{addr.detail}
            </div>
          </div>
        ))
      )}

      <div className="bottom-bar">
        <button className="btn btn-primary btn-block" onClick={() => setShowForm(true)}>
          + 新增地址
        </button>
      </div>
    </div>
  );
}
