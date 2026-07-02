import React, { useState } from 'react';

function Portfolio({ portfolio, cryptoPrices, orderHistory }) {
  const [activeTab, setActiveTab] = useState('portfolio');

  const portfolioItems = Object.keys(portfolio)
    .filter((crypto) => portfolio[crypto] > 0)
    .map((crypto) => ({
      crypto,
      amount: portfolio[crypto],
      price: cryptoPrices[crypto]?.price || 0,
      value: portfolio[crypto] * (cryptoPrices[crypto]?.price || 0),
    }));

  return (
    <div className="portfolio">
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'portfolio' ? 'active' : ''}`}
          onClick={() => setActiveTab('portfolio')}
        >
          📋 আমার পোর্টফোলিও
        </button>
        <button
          className={`tab ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          📜 অর্ডার ইতিহাস
        </button>
      </div>

      {activeTab === 'portfolio' && (
        <div className="portfolio-content">
          {portfolioItems.length === 0 ? (
            <p className="empty">কোনো ক্রিপ্টোকারেন্সি নেই</p>
          ) : (
            <table className="portfolio-table">
              <thead>
                <tr>
                  <th>ক্রিপ্টোকারেন্সি</th>
                  <th>পরিমাণ</th>
                  <th>মূল্য</th>
                  <th>মোট মূল্য</th>
                </tr>
              </thead>
              <tbody>
                {portfolioItems.map((item) => (
                  <tr key={item.crypto}>
                    <td>{item.crypto.toUpperCase()}</td>
                    <td>{item.amount.toFixed(4)}</td>
                    <td>${item.price.toFixed(2)}</td>
                    <td className="positive">${item.value.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="history-content">
          {orderHistory.length === 0 ? (
            <p className="empty">কোনো অর্ডার নেই</p>
          ) : (
            <table className="history-table">
              <thead>
                <tr>
                  <th>ধরন</th>
                  <th>ক্রিপ্টোকারেন্সি</th>
                  <th>পরিমাণ</th>
                  <th>মূল্য</th>
                  <th>সময়</th>
                </tr>
              </thead>
              <tbody>
                {orderHistory.map((order) => (
                  <tr key={order.id}>
                    <td className={order.type === 'buy' ? 'buy' : 'sell'}>
                      {order.type === 'buy' ? '🟢 ক্রয়' : '🔴 বিক্রয়'}
                    </td>
                    <td>{order.crypto.toUpperCase()}</td>
                    <td>{order.amount.toFixed(4)}</td>
                    <td>${(order.amount * order.price).toFixed(2)}</td>
                    <td>{order.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      <style jsx>{`
        .portfolio {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          padding: 1.5rem;
          margin-top: 2rem;
        }

        .tabs {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .tab {
          padding: 1rem;
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.6);
          cursor: pointer;
          font-size: 1rem;
          font-weight: 600;
          transition: all 0.3s ease;
          border-bottom: 2px solid transparent;
        }

        .tab.active {
          color: #fff;
          border-bottom-color: #667eea;
        }

        .tab:hover {
          color: #fff;
        }

        .portfolio-content,
        .history-content {
          overflow-x: auto;
        }

        .empty {
          text-align: center;
          padding: 2rem;
          opacity: 0.6;
        }

        .portfolio-table,
        .history-table {
          width: 100%;
          border-collapse: collapse;
        }

        .portfolio-table thead,
        .history-table thead {
          background: rgba(102, 126, 234, 0.1);
        }

        .portfolio-table th,
        .history-table th {
          padding: 1rem;
          text-align: left;
          font-weight: 600;
        }

        .portfolio-table td,
        .history-table td {
          padding: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .positive {
          color: #4ade80;
          font-weight: 600;
        }

        .buy {
          color: #4ade80;
        }

        .sell {
          color: #f87171;
        }
      `}</style>
    </div>
  );
}

export default Portfolio;