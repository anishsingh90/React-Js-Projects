import React from "react";
import "../components/MetamaskConnect.css";
import { useMetaMask } from "../hooks/useMetaMask";

const MetaMaskConnect = () => {
  const { isConnected, account, error, connectMetaMask } = useMetaMask();

  const truncatedAccount = account
    ? `${account.substring(0, 6)}...${account.substring(account.length - 4)}`
    : "";

  return (
    <div className="meta-mask-connect">
      {error && <p className="error">{error}</p>}
      {isConnected ? (
        <div className="connected">
          <span className="account">{truncatedAccount}</span>
          <span className="status connected">Connected</span>
        </div>
      ) : (
        <button onClick={connectMetaMask} className="connect-button">
          Connect MetaMask
        </button>
      )}
    </div>
  );
};

export default MetaMaskConnect;
