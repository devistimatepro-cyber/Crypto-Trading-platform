import React from 'react';

function Dashboard({ balance, portfolio, cryptoPrices }) {
  const calculatePortfolioValue = () => {
    let total = 0;
    Object.keys(portfolio).forEach((crypto) => {
      total += (portfolio[crypto] || 0) * cryptoPrices[crypto]?.price;
    });
    return total;
  };

  const totalValue = balance + calculatePortfolioValue();

  return (
    <div className="dashboard">
      <div className="dashboard-grid">
        <div className="card">
          <h3>💵 ক্যাশ ব্যালেন্স</h3>
          <p className="balance">${balance.toFixed(2)}</p>
        </div>
        <div className="card">
          <h3>📊 পোর্টফোলিও মূল্য</h3>
          <p className="balance">${calculatePortfolioValue().toFixed(2)}</p>
        </div>
        <div className="card">
          <h3>💎 মোট সম্পদ</h3>
          <p className="balance">${totalValue.toFixed(2)}</p>
        </div>
        <div className="card">
          <h3>📈 ধারণকৃত ক্রিপ্টো</h3>
          <p className="balance">{Object.keys(portfolio).filter(k => portfolio[k] > 0).length}</p>
        </div>
      </div>

      <style jsx>{`
        .dashboard {
          margin-bottom: 2rem;
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .card {
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2));
          border: 1px solid rgba(102, 126, 234, 0.3);
          border-radius: 10px;
          padding: 1.5rem;
          text-align: center;
        }

        .card h3 {
          font-size: 0.9rem;
          opacity: 0.8;
          margin-bottom: 0.5rem;
        }

        .balance {
          font-size: 1.8rem;
          font-weight: bold;
          color: #4ade80;
        }
      `}</style>
    </div>
  );
}

export default Dashboard;