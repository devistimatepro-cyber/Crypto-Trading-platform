import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function TradingChart({ selectedCrypto, cryptoData }) {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const basePrice = cryptoData[selectedCrypto]?.price || 0;
    const data = Array.from({ length: 24 }, (_, i) => ({
      time: `${i}:00`,
      price: basePrice + (Math.random() - 0.5) * basePrice * 0.1,
    }));
    setChartData(data);
  }, [selectedCrypto, cryptoData]);

  return (
    <div className="chart-container">
      <h2>📈 {selectedCrypto.toUpperCase()} মূল্য চার্ট</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" />
          <YAxis stroke="rgba(255,255,255,0.5)" />
          <Tooltip
            contentStyle={{
              background: 'rgba(0,0,0,0.8)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '5px',
            }}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#667eea"
            dot={false}
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>

      <style jsx>{`
        .chart-container {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          padding: 1.5rem;
        }

        .chart-container h2 {
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }
      `}</style>
    </div>
  );
}

export default TradingChart;