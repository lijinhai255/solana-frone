import { useState, useEffect } from 'react'
import { useWallet } from '../hooks/useWallet'

export function DebugBalance() {
  const { connected, publicKey, balance, getBalance, network, selectedAccount } = useWallet()
  const [loading, setLoading] = useState(false)

  // 获取实际的钱包地址（与App和WalletConnect一致）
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

  console.log('DebugBalance - 完整状态:', {
    connected,
    publicKey,
    balance,
    network,
    loading,
    actualAddress,
    actualConnected
  })

  useEffect(() => {
    if (actualConnected && actualAddress) {
      console.log('DebugBalance - 检测到连接，获取余额')
      // 手动触发余额获取，传递实际地址
      setLoading(true)
      getBalance(actualAddress).finally(() => {
        setLoading(false)
      })
    }
  }, [])

  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.1)',
      padding: '20px',
      borderRadius: '8px',
      margin: '20px 0',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    }}>
      <h3 style={{ color: 'white', marginBottom: '15px' }}>🐛 调试余额组件</h3>

      <div style={{ color: 'white', marginBottom: '10px' }}>
        <strong>连接状态:</strong> {actualConnected ? '✅ 已连接' : '❌ 未连接'}
      </div>

      <div style={{ color: 'white', marginBottom: '10px' }}>
        <strong>原始连接状态:</strong> {connected ? '✅ 已连接' : '❌ 未连接'}
      </div>

      <div style={{ color: 'white', marginBottom: '10px' }}>
        <strong>实际公钥:</strong> {actualAddress || '无'}
      </div>

      <div style={{ color: 'white', marginBottom: '10px' }}>
        <strong>原始公钥:</strong> {publicKey || '无'}
      </div>

      <div style={{ color: 'white', marginBottom: '10px' }}>
        <strong>余额:</strong> {balance !== null ? `${balance} SOL` : '无数据'}
      </div>

      <div style={{ color: 'white', marginBottom: '15px' }}>
        <strong>网络:</strong> {network}
      </div>

      <button
        onClick={() => {
          setLoading(true)
          getBalance(actualAddress).finally(() => setLoading(false))
        }}
        disabled={loading}
        style={{
          background: loading ? '#666' : '#3b82f6',
          color: 'white',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          cursor: loading ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? '获取中...' : '手动获取余额'}
      </button>
    </div>
  )
}