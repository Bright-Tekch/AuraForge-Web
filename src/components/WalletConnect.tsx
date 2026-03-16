import { useState } from 'react';
import './WalletConnect.css';

export default function WalletConnect() {
  const [connected, setConnected] = useState(false);
  const [address, setAddress] = useState('');

  const handleConnect = async () => {
    // Placeholder: In production, integrate with @stellar/freighter-api
    // import { isConnected, getPublicKey } from '@stellar/freighter-api';
    // const connected = await isConnected();
    // const publicKey = await getPublicKey();
    
    // Mock connection for scaffold
    setConnected(true);
    setAddress('GBRP...X4WQ');
  };

  const handleDisconnect = () => {
    setConnected(false);
    setAddress('');
  };

  if (connected) {
    return (
      <button className="wallet-btn wallet-connected" onClick={handleDisconnect} id="wallet-disconnect-btn">
        <span className="wallet-indicator" />
        <span className="wallet-address">{address}</span>
      </button>
    );
  }

  return (
    <button className="btn btn-primary btn-sm" onClick={handleConnect} id="wallet-connect-btn">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1" y="4" width="22" height="16" rx="2" />
        <path d="M1 10h22" />
      </svg>
      Connect Wallet
    </button>
  );
}
