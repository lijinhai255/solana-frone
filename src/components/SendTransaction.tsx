import { useState } from 'react'
import { useWallet } from '../hooks/useWallet'

interface SendTransactionProps {
  onAnimationTrigger?: (animation: string) => void
}

export function SendTransaction({ onAnimationTrigger }: SendTransactionProps) {
  const { connected, publicKey, network, sendTransaction } = useWallet()
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const [signature, setSignature] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleSendTransaction = async () => {
    if (!connected || !publicKey) {
      setError('请先连接钱包')
      return
    }

    if (!recipient.trim() || !amount || parseFloat(amount) <= 0) {
      setError('请输入有效的收款地址和转账金额')
      return
    }

    setLoading(true)
    setError(null)
    setSuccess(null)
    setSignature(null)

    try {
      const transactionSignature = await sendTransaction(recipient, parseFloat(amount))
      setSignature(transactionSignature)
      setSuccess(`成功发送 ${amount} SOL 到 ${recipient.slice(0, 8)}...${recipient.slice(-8)}`)

      // 交易成功时触发动画
      onAnimationTrigger?.('hit')
      setTimeout(() => onAnimationTrigger?.('idle'), 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : '交易失败')
    } finally {
      setLoading(false)
    }
  }

  const copySignature = async () => {
    if (signature) {
      try {
        await navigator.clipboard.writeText(signature)
        alert('交易签名已复制到剪贴板')
      } catch (err) {
        console.error('复制失败:', err)
      }
    }
  }

  const viewOnExplorer = () => {
    if (signature) {
      const explorerUrl = network === 'devnet'
        ? `https://explorer.solana.com/tx/${signature}?cluster=devnet`
        : `https://explorer.solana.com/tx/${signature}`
      window.open(explorerUrl, '_blank')
    }
  }

  if (!connected) {
    return null
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-white mb-4">发送交易 📤</h3>

      <div className="space-y-4">
        <div>
          <label htmlFor="recipient" className="block text-sm font-medium text-gray-200 mb-2">收款地址:</label>
          <input
            id="recipient"
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="输入收款钱包地址..."
            className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-200 mb-2">转账金额 (SOL):</label>
          <input
            id="amount"
            type="number"
            step="0.000000001"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.001"
            min="0.000000001"
            className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <button
          onClick={handleSendTransaction}
          disabled={loading || !recipient.trim() || !amount || parseFloat(amount) <= 0}
          className="btn bg-green-600 hover:bg-green-700 text-white w-full disabled:opacity-50"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              发送中...
            </div>
          ) : '发送 SOL'}
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p><strong>错误:</strong> {error}</p>
        </div>
      )}

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          <p><strong>成功:</strong> {success}</p>
        </div>
      )}

      {signature && (
        <div className="space-y-3">
          <h4 className="text-lg font-semibold text-white">交易详情</h4>

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">交易签名:</label>
            <div className="bg-black/20 border border-white/20 rounded-lg p-3">
              <code className="text-xs text-green-400 break-all">{signature}</code>
            </div>
            <div className="flex gap-2 mt-2">
              <button
                onClick={copySignature}
                className="btn bg-gray-600 hover:bg-gray-700 text-white flex-1"
              >
                复制签名
              </button>
              <button
                onClick={viewOnExplorer}
                className="btn bg-blue-600 hover:bg-blue-700 text-white flex-1"
              >
                查看交易
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-yellow-100 border border-yellow-200 text-yellow-800 px-4 py-3 rounded text-sm">
        <p><strong>注意事项:</strong></p>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>转账将消耗少量SOL作为手续费</li>
          <li>请仔细检查收款地址是否正确</li>
          <li>在主网上的交易是不可逆的</li>
          {network === 'devnet' && (
            <li>在测试网上，你可以从 <a href="https://faucet.solana.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-900">水龙头</a> 获取测试SOL</li>
          )}
        </ul>
      </div>
    </div>
  )
}

// 扩展Window接口以包含钱包对象
declare global {
  interface Window {
    solana?: any
    signMessage?: (message: Uint8Array, encoding: string) => Promise<Uint8Array>
  }
}