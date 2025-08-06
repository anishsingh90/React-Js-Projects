import { useState, useEffect } from "react";
import { ethers } from "ethers";

export const useMetaMask = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [account, setAccount] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    checkConnection();
    setupEventListeners();

    return () => {
      removeEventListeners();
    };
  }, []);

  const checkConnection = async () => {
    if (window.ethereum) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.listAccounts();
        if (accounts.length > 0) {
          setIsConnected(true);
          setAccount(accounts[0].address);
        }
      } catch (err) {
        setError("Failed to check MetaMask connection");
      }
    }
  };

  const setupEventListeners = () => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", handleAccountsChanged);
      window.ethereum.on("chainChanged", handleChainChanged);
    }
  };

  const removeEventListeners = () => {
    if (window.ethereum) {
      window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
      window.ethereum.removeListener("chainChanged", handleChainChanged);
    }
  };

  const handleAccountsChanged = (accounts) => {
    if (accounts.length === 0) {
      setIsConnected(false);
      setAccount("");
    } else {
      setAccount(accounts[0]);
    }
  };

  const handleChainChanged = (_chainId) => {
    window.location.reload();
  };

  const connectMetaMask = async () => {
    if (!window.ethereum) {
      setError("MetaMask is not installed");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      setIsConnected(true);
      setAccount(accounts[0]);
      setError("");
    } catch (err) {
      setError("Failed to connect to MetaMask");
    }
  };

  return {
    isConnected,
    account,
    error,
    connectMetaMask,
  };
};
