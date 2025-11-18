import { useState } from 'react'
import { useWallet } from '../hooks/useWallet'

interface BalanceDisplayProps {
  onAnimationTrigger?: (animation: string) => void
}

export function BalanceDisplay({ onAnimationTrigger }: BalanceDisplayProps) {
  const { connected, publicKey, balance, getBalance, network, selectedAccount } = useWallet()
  const [loading, setLoading] = useState(false)

  const getActualWalletAddress = () => {
    if (publicKey) return publicKey
    if (selectedAccount?.address) return selectedAccount.address
    if ((window as any).solana?.publicKey && (window as any).solana?.isConnected) {
      return (window as any).solana.publicKey.toString()
    }
    return null
  }

  const actualAddress = getActualWalletAddress()
  const actualConnected = !!actualAddress

  const handleRefreshBalance = async () => {
    if (!actualAddress || loading) return

    setLoading(true)

    try {
      const newBalance = await getBalance(actualAddress)
      // 只有在余额获取成功时才触发动画
      if (newBalance !== null) {
        onAnimationTrigger?.('walk')
        setTimeout(() => onAnimationTrigger?.('idle'), 3000)
      }
    } finally {
      setLoading(false)
    }
  }

  if (!actualConnected) {
    return null
  }

  
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-white mb-4">余额信息 💰</h3>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="text-gray-200 text-sm">网络:</label>
          <span className={`px-3 py-1 rounded-full text-sm ${
            network === 'devnet'
              ? 'bg-purple-500 text-white'
              : 'bg-green-500 text-white'
          }`}>
            {network === 'devnet' ? 'Devnet (测试网)' : 'Mainnet (主网)'}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <label className="text-gray-200 text-sm">SOL 余额:</label>
          <span className="text-white font-mono">
            {loading ? '加载中...' : balance !== null ? `${balance.toFixed(4)} SOL` : '0.0000 SOL'}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <label className="text-gray-200 text-sm">钱包地址:</label>
          <span className="text-white font-mono text-sm">
            {actualAddress ? `${actualAddress.slice(0, 8)}...${actualAddress.slice(-8)}` : '未知'}
          </span>
        </div>
      </div>

      <button
        onClick={handleRefreshBalance}
        disabled={loading}
        className="btn bg-blue-600 hover:bg-blue-700 text-white w-full mt-4"
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            刷新中...
          </div>
        ) : '刷新余额'}
      </button>

      {network === 'devnet' && (
        <div className="bg-blue-100 border border-blue-200 rounded-lg p-3 mt-4">
          <p className="text-blue-800 text-sm">
            <strong>获取测试代币:</strong>{' '}
            <a
              href="https://faucet.solana.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-blue-900"
            >
              Solana Faucet
            </a>
          </p>
        </div>
      )}
    </div>
  )
}