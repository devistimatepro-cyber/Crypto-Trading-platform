import React, { useState } from 'react';

function OrderForm({
  selectedCrypto,
  setSelectedCrypto,
  cryptoPrices,
  onTrade,
  availableBalance,
}) {
  const [amount, setAmount] = useState('');
  const [orderType, setOrderType] = useState('buy');

  const currentPrice = cryptoPrices[selectedCrypto]?.price || 0;
  const totalCost = (parseFloat(amount) || 0) * currentPrice;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) {
      alert('সঠিক পরিমাণ প্রবেশ করুন');
      return;
    }
    onTrade(orderType, parseFloat(amount), currentPrice);
    setAmount('');
  };

  return (
    <div className="order-form">
      <h2>🔄 অর্ডার ফর্ম</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>ক্রিপ্টোকারেন্সি নির্বাচন করুন</label>
          <select
            value={selectedCrypto}
            onChange={(e) => setSelectedCrypto(e.target.value)}
          >
            {Object.keys(cryptoPrices).map((crypto) => (
              <option key={crypto} value={crypto}>
                {crypto.toUpperCase()} - ${cryptoPrices[crypto].price}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>অর্ডার ধরন</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                value="buy"
                checked={orderType === 'buy'}
                onChange={(e) => setOrderType(e.target.value)}
              />
              ক্রয় করুন
            </label>
            <label>
              <input
                type="radio"
                value="sell"
                checked={orderType === 'sell'}
                onChange={(e) => setOrderType(e.target.value)}
              />
              বিক্রয় করুন
            </label>
          </div>
        </div>

        <div className="form-group">
          <label>পরিমাণ</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            min="0"
          />
        </div>

        <div className="price-info">
          <p>বর্তমান মূল্য: <strong>${currentPrice.toFixed(2)}</strong></p>
          <p>মোট খরচ: <strong>${totalCost.toFixed(2)}</strong></p>
          {orderType === 'buy' && (
            <p>উপলব্ধ ব্যালেন্স: <strong>${availableBalance.toFixed(2)}</strong></p>
          )}
        </div>

        <button type="submit" className={`btn btn-${orderType}`}>
          {orderType === 'buy' ? '💳 ক্রয় করুন' : '💰 বিক্রয় করুন'}
        </button>
      </form>

      <style jsx>{`
        .order-form {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          padding: 1.5rem;
        }

        .order-form h2 {
          margin-bottom: 1.5rem;
          font-size: 1.3rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }

        .form-group input,
        .form-group select {
          width: 100%;
          padding: 0.75rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 5px;
          color: #fff;
          font-size: 1rem;
        }

        .form-group input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .radio-group {
          display: flex;
          gap: 1rem;
        }

        .radio-group label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin: 0;
          cursor: pointer;
        }

        .radio-group input {
          width: auto;
        }

        .price-info {
          background: rgba(102, 126, 234, 0.1);
          border: 1px solid rgba(102, 126, 234, 0.3);
          border-radius: 5px;
          padding: 1rem;
          margin-bottom: 1.5rem;
        }

        .price-info p {
          margin: 0.5rem 0;
          display: flex;
          justify-content: space-between;
        }

        .btn {
          width: 100%;
          padding: 0.75rem;
          border: none;
          border-radius: 5px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-buy {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: #fff;
        }

        .btn-buy:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }

        .btn-sell {
          background: linear-gradient(135deg, #f093fb, #f5576c);
          color: #fff;
        }

        .btn-sell:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(245, 87, 108, 0.4);
        }
      `}</style>
    </div>
  );
}

export default OrderForm;