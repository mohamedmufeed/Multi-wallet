
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useWallet } from './context/WalletContext'

const App = () => {
  const { address, isConnected } = useWallet()
  return (
    <div style={{display:"flex", justifyContent:"center" , alignItems:"center" , height:"full"}}>
      <ConnectButton showBalance={true} />
      {isConnected && <p>Connected Wallet: {address}</p>}
    </div>
  )
}

export default App