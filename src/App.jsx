import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import TradingChart from './components/TradingChart';
import OrderForm from './components/OrderForm';
import Portfolio from './components/Portfolio';

function App() {
  const [balance, setBalance] = useState(10000);
  const [portfolio, setPortfolio] = useState({});
  const [cryptoPrices, setCryptoPrices] = useState({});
  const [selectedCrypto, setSelectedCrypto] = useState('bitcoin');
  const [orderHistory, setOrderHistory] = useState([]);

  const cryptoData = {
    bitcoin: { symbol: 'BTC', price: 42500 },
    ethereum: { symbol: 'ETH', price: 2200 },
    ripple: { symbol: 'XRP', price: 0.52 },
    litecoin: { symbol: 'LTC', price: 85 },
    cardano: { symbol: 'ADA', price: 0.63 },
    polkadot: { symbol: 'DOT', price: 6.50 },
  };

  useEffect(() => {
    setCryptoPrices(cryptoData);
  }, []);

  const handleTrade = (type, amount, price) => {
    const totalCost = amount * price;

    if (type === 'buy') {
      if (balance >= totalCost) {
        setBalance(balance - totalCost);
        setPortfolio({
          ...portfolio,
          [selectedCrypto]: (portfolio[selectedCrypto] || 0) + amount,
        });
        addOrderHistory(type, selectedCrypto, amount, price);
      } else {
        alert('অপর্যাপ্ত ব্যালেন্স!');
      }
    } else if (type === 'sell') {
      if ((portfolio[selectedCrypto] || 0) >= amount) {
        setBalance(balance + totalCost);
        setPortfolio({
          ...portfolio,
          [selectedCrypto]: portfolio[selectedCrypto] - amount,
        });
        addOrderHistory(type, selectedCrypto, amount, price);
      } else {
        alert('অপর্যাপ্ত ক্রিপ্টো!');
      }
    }
  };

  const addOrderHistory = (type, crypto, amount, price) => {
    setOrderHistory([
      ...orderHistory,
      {
        id: Date.now(),
        type,
        crypto,
        amount,
        price,
        timestamp: new Date().toLocaleString('bn-BD'),
      },
    ]);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>💰 ক্রিপ্টো ট্রেডিং প্ল্যাটফর্ম</h1>
        <p>ভার্চুয়াল অর্থে ক্রিপ্টোকারেন্সি ট্রেড করুন (শিক্ষামূলক উদ্দেশ্যে)</p>
      </header>

      <div className="container">
        <Dashboard balance={balance} portfolio={portfolio} cryptoPrices={cryptoData} />

        <div className="main-content">
          <div className="left-panel">
            <TradingChart selectedCrypto={selectedCrypto} cryptoData={cryptoData} />
          </div>

          <div className="right-panel">
            <OrderForm
              selectedCrypto={selectedCrypto}
              setSelectedCrypto={setSelectedCrypto}
              cryptoPrices={cryptoData}
              onTrade={handleTrade}
              availableBalance={balance}
            />
          </div>
        </div>

        <Portfolio
          portfolio={portfolio}
          cryptoPrices={cryptoData}
          orderHistory={orderHistory}
        />
      </div>
    </div>
  );
}

export default App;