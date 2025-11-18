import { useState } from 'react'
import { useWallet } from '../hooks/useWallet'

interface SignMessageProps {
  onAnimationTrigger?: (animation: string) => void
}

export function SignMessage({ onAnimationTrigger }: SignMessageProps) {
  const { connected, signMessage } = useWallet()
  const [message, setMessage] = useState('Hello Solana Kit!')
  const [signature, setSignature] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFocus = () => onAnimationTrigger?.('walk')
  const handleBlur = () => onAnimationTrigger?.('idle')

  const handleSignMessage = async () => {
    if (!connected || !message.trim()) {
      setError('请先连接钱包并输入消息')
      return
    }

    setLoading(true)
    setError(null)
    setSignature(null)

    try {
      const signatureBytes = await signMessage(message)
      const signatureHex = Array.from(signatureBytes)
        .map(b => b.toString(16).padStart(2, '0'))
        .join('')
      setSignature(signatureHex)

      // 签名成功时触发动画
      onAnimationTrigger?.('hit')
      setTimeout(() => onAnimationTrigger?.('idle'), 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : '签名失败')
    } finally {
      setLoading(false)
    }
  }

  const copySignature = async () => {
    if (signature) {
      try {
        await navigator.clipboard.writeText(signature)
        alert('签名已复制到剪贴板')
      } catch (err) {
        console.error('复制失败:', err)
      }
    }
  }

  if (!connected) {
    return null
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-white mb-4">消息签名 ✍️</h3>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-200 mb-2">要签名的消息:</label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder="输入要签名的消息..."
          rows={3}
          maxLength={200}
          className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <div className="text-xs text-gray-400 mt-1 text-right">{message.length}/200 字符</div>
      </div>

      <button
        onClick={handleSignMessage}
        disabled={loading || !message.trim()}
        className="btn bg-purple-600 hover:bg-purple-700 text-white w-full disabled:opacity-50"
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            签名中...
          </div>
        ) : '签名消息'}
      </button>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p><strong>错误:</strong> {error}</p>
        </div>
      )}

      {signature && (
        <div className="space-y-3">
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            <p><strong>签名成功!</strong></p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">签名结果:</label>
            <div className="bg-black/20 border border-white/20 rounded-lg p-3">
              <code className="text-xs text-green-400 break-all">{signature}</code>
            </div>
            <button
              onClick={copySignature}
              className="btn bg-gray-600 hover:bg-gray-700 text-white w-full mt-2"
            >
              复制签名
            </button>
          </div>

          <div className="bg-blue-100 border border-blue-200 text-blue-800 px-4 py-3 rounded">
            <p>
              <strong>验证:</strong> 你可以使用这个签名和原始消息来验证签名的有效性。
            </p>
          </div>
        </div>
      )}

      <div className="bg-gray-100 border border-gray-200 text-gray-700 px-4 py-3 rounded text-sm">
        <p>
          <strong>提示:</strong> 消息签名可以用来验证身份或授权操作，但不会花费任何SOL。
        </p>
      </div>
    </div>
  )
}