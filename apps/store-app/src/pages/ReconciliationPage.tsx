import React, { useState } from 'react';

interface ReconciliationItem {
  date: string;
  orderCount: number;
  garmentCount: number;
  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;
  refundedAmount: number;
  orderDetails: Array<{
    orderNo: string;
    customer: string;
    garmentCount: number;
    amount: number;
    paymentMethod: string;
    paymentStatus: string;
    status: string;
  }>;
}

const MOCK_DATA: ReconciliationItem = {
  date: new Date().toISOString().split('T')[0],
  orderCount: 52,
  garmentCount: 168,
  totalAmount: 8650,
  paidAmount: 7820,
  pendingAmount: 680,
  refundedAmount: 150,
  orderDetails: [
    { orderNo: 'LY202406150001', customer: '张三', garmentCount: 5, amount: 158, paymentMethod: '微信支付', paymentStatus: '已支付', status: '已完成' },
    { orderNo: 'LY202406150002', customer: '李四', garmentCount: 3, amount: 89, paymentMethod: '储值余额', paymentStatus: '已支付', status: '已完成' },
    { orderNo: 'LY202406150003', customer: '王五', garmentCount: 8, amount: 268, paymentMethod: '支付宝', paymentStatus: '已支付', status: '洗涤中' },
    { orderNo: 'LY202406150004', customer: '赵六', garmentCount: 2, amount: 56, paymentMethod: '微信支付', paymentStatus: '已支付', status: '已完成' },
    { orderNo: 'LY202406150005', customer: '钱七', garmentCount: 4, amount: 120, paymentMethod: '次卡抵扣', paymentStatus: '已支付', status: '已完成' },
    { orderNo: 'LY202406150006', customer: '孙八', garmentCount: 6, amount: 198, paymentMethod: '后付款', paymentStatus: '待支付', status: '待送件' },
    { orderNo: 'LY202406150007', customer: '周九', garmentCount: 1, amount: 45, paymentMethod: '微信支付', paymentStatus: '已退款', status: '已取消' }
  ]
};

const PAYMENT_METHODS = ['全部', '微信支付', '支付宝', '储值余额', '次卡抵扣', '后付款'];

export default function ReconciliationPage() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentFilter, setPaymentFilter] = useState('全部');
  const [showDetails, setShowDetails] = useState(false);
  const [data] = useState(MOCK_DATA);

  const filteredDetails = data.orderDetails.filter(d =>
    paymentFilter === '全部' || d.paymentMethod === paymentFilter
  );

  const summaryStats = [
    { label: '订单数', value: data.orderCount, unit: '单', color: '#722ed1' },
    { label: '衣物件数', value: data.garmentCount, unit: '件', color: '#1890ff' },
    { label: '总营收', value: `¥${data.totalAmount.toLocaleString()}`, unit: '', color: '#52c41a' },
    { label: '已收款', value: `¥${data.paidAmount.toLocaleString()}`, unit: '', color: '#13c2c2' },
    { label: '待收款', value: `¥${data.pendingAmount.toLocaleString()}`, unit: '', color: '#faad14' },
    { label: '已退款', value: `¥${data.refundedAmount.toLocaleString()}`, unit: '', color: '#ff4d4f' }
  ];

  const paymentStats = [
    { method: '微信支付', amount: 3580, count: 28 },
    { method: '支付宝', amount: 2100, count: 15 },
    { method: '储值余额', amount: 1240, count: 6 },
    { method: '次卡抵扣', amount: 900, count: 2 },
    { method: '后付款(待收)', amount: 680, count: 1 }
  ];

  return (
    <div>
      <div className="card">
        <div className="row" style={{ gap: 16, flexWrap: 'wrap' }}>
          <div>
            <label className="form-label">日期</label>
            <input
              type="date"
              className="form-input"
              style={{ maxWidth: 200 }}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div style={{ alignSelf: 'flex-end' }}>
            <button className="btn btn-outline">导出Excel</button>
          </div>
        </div>
      </div>

      <div className="stat-cards" style={{ gridTemplateColumns: 'repeat(6, 1fr)' }}>
        {summaryStats.map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: s.color }}>
              {s.value}
              <span style={{ fontSize: 14, fontWeight: 400, marginLeft: 2 }}>{s.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">支付方式统计</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {paymentStats.map(p => (
              <div key={p.method}>
                <div className="row-between mb-4">
                  <span className="text-base">{p.method}</span>
                  <div>
                    <span className="font-semibold" style={{ color: '#722ed1' }}>¥{p.amount.toLocaleString()}</span>
                    <span className="text-sm text-secondary ml-8">({p.count}单)</span>
                  </div>
                </div>
                <div style={{ height: 8, background: '#f0f0f0', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{
                    width: `${(p.amount / data.totalAmount) * 100}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #722ed1 0%, #1890ff 100%)',
                    borderRadius: 4
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-title">营收趋势（近7天）</div>
          <div style={{
            height: 200,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            padding: '20px 0'
          }}>
            {[6500, 7200, 8100, 7800, 8650, 7900, 8650].map((v, i) => {
              const days = ['6/9', '6/10', '6/11', '6/12', '6/13', '6/14', '6/15'];
              const height = (v / 10000) * 160;
              return (
                <div key={i} style={{ textAlign: 'center', flex: 1 }}>
                  <div className="text-xs text-secondary mb-4">¥{v.toLocaleString()}</div>
                  <div style={{
                    width: '60%',
                    height: `${height}px`,
                    margin: '0 auto',
                    background: i === 6
                      ? 'linear-gradient(180deg, #722ed1 0%, #1890ff 100%)'
                      : 'linear-gradient(180deg, #9254de 0%, #40a9ff 100%)',
                    borderRadius: '4px 4px 0 0',
                    opacity: i === 6 ? 1 : 0.7
                  }} />
                  <div className="text-xs text-secondary mt-8">{days[i]}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="row-between mb-16">
          <div className="card-title" style={{ marginBottom: 0 }}>订单明细</div>
          <div className="row" style={{ gap: 8 }}>
            <div className="chip-group">
              {PAYMENT_METHODS.map(m => (
                <div
                  key={m}
                  className={`chip ${paymentFilter === m ? 'active' : ''}`}
                  onClick={() => setPaymentFilter(m)}
                >
                  {m}
                </div>
              ))}
            </div>
            <button
              className={`btn ${showDetails ? 'btn-outline' : 'btn-primary'}`}
              onClick={() => setShowDetails(!showDetails)}
            >
              {showDetails ? '收起详情' : '展开详情'}
            </button>
          </div>
        </div>

        <table className="table reconciliation-table">
          <thead>
            <tr>
              <th>订单号</th>
              <th>客户</th>
              <th>件数</th>
              <th>金额</th>
              <th>支付方式</th>
              <th>支付状态</th>
              <th>订单状态</th>
            </tr>
          </thead>
          <tbody>
            {filteredDetails.map(d => (
              <tr key={d.orderNo}>
                <td className="font-medium text-primary-color">{d.orderNo}</td>
                <td>{d.customer}</td>
                <td>{d.garmentCount}件</td>
                <td className="font-semibold">¥{d.amount}</td>
                <td>{d.paymentMethod}</td>
                <td>
                  <span className={`tag ${
                    d.paymentStatus === '已支付' ? 'tag-success' :
                    d.paymentStatus === '已退款' ? 'tag-danger' : 'tag-warning'
                  }`}>
                    {d.paymentStatus}
                  </span>
                </td>
                <td>
                  <span className={`tag ${
                    d.status === '已完成' ? 'tag-success' :
                    d.status === '已取消' ? 'tag-default' : 'tag-primary'
                  }`}>
                    {d.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={2} className="font-semibold">合计</td>
              <td>{filteredDetails.reduce((s, d) => s + d.garmentCount, 0)}件</td>
              <td className="font-semibold text-danger">
                ¥{filteredDetails.reduce((s, d) => s + d.amount, 0).toLocaleString()}
              </td>
              <td colSpan={3}></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
