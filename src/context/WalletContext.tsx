import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import React, { createContext, useContext } from "react";
import { useAccount } from "wagmi";

import { mainnet, goerli } from "wagmi/chains";

export const config = getDefaultConfig({
  appName: "Multi Wallet",
  projectId: "43aee818fee8976c5917086d1296ab5f",
  chains: [mainnet, goerli],
  ssr: true,
});

interface WalletContextType {
  address?: string;
  isConnected: boolean;
}

const WalletContext = createContext<WalletContextType>({ isConnected: false });
export const useWallet = () => useContext(WalletContext)

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { address, isConnected } = useAccount();
  return (
    <WalletContext.Provider value={{ address, isConnected }}>
      {children}
    </WalletContext.Provider>
  )
}