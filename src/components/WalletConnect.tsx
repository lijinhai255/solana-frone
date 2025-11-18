import { useState } from 'react'
import { useWallet } from '../hooks/useWallet'

export function WalletConnect() {
  const { connected, connecting, wallets, connect, publicKey, network, switchNetwork, selectedAccount, selectedWallet } = useWallet()
  const [connectingWallet, setConnectingWallet] = useState<string | null>(null)
  const [showDropdown, setShowDropdown] = useState(false)

  // 获取实际的钱包地址
  const getActualWalletAddress = () => {
    // 优先级：useWallet publicKey > selectedAccount.address > 全局Phantom地址（需要检查连接状态）
    if (publicKey) return publicKey
    if (selectedAccount?.address) return selectedAccount.address
    if ((window as any).solana?.publicKey && (window as any).solana?.isConnected) {
      return (window as any).solana.publicKey.toString()
    }
    return null
  }

  const actualAddress = getActualWalletAddress()
  const actualConnected = !!actualAddress

  // 添加调试日志
  console.log('🔗 WalletConnect 组件状态:', {
    connected,
    connecting,
    wallets: wallets.length,
    availableWallets: wallets.filter((w: any) => w.ready).length,
    publicKey,
    selectedAccount: selectedAccount?.address,
    selectedWallet: selectedWallet?.name,
    phantomExists: !!(window as any).solana?.isPhantom,
    phantomConnected: !!(window as any).solana?.isConnected,
    phantomPublicKey: (window as any).solana?.publicKey?.toString?.()
  })

  console.log('🔍 状态对比分析:', {
    'useWallet connected': connected,
    'actualConnected (基于地址)': actualConnected,
    'publicKey': publicKey,
    'selectedAccount.address': selectedAccount?.address,
    'phantomPublicKey': (window as any).solana?.publicKey?.toString?.(),
    'actualAddress': actualAddress,
    '状态不一致': connected !== actualConnected
  })

  if (actualConnected) {
    return (
      <div className="modern-card">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-400/20 rounded-full blur-lg"></div>
              <div className="relative w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white font-poppins">Wallet Connected</h3>
              <p className="text-sm text-slate-400">Secure & Ready</p>
            </div>
          </div>
          <div className="status-indicator success">Active</div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Wallet Address</label>
            <div className="p-4 bg-slate-800/50 rounded-xl font-mono text-sm break-all border border-slate-700/50 text-slate-200">
              {actualAddress || 'Unknown Address'}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Network</label>
            <select
              value={network}
              onChange={(e) => switchNetwork(e.target.value as 'devnet' | 'mainnet')}
              className="w-full p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
            >
              <option value="devnet" className="bg-slate-800">Devnet (Testnet)</option>
              <option value="mainnet" className="bg-slate-800">Mainnet</option>
            </select>
          </div>
        </div>
      </div>
    )
  }

  if (connecting) {
    return (
      <div className="modern-card">
        <div className="flex flex-col items-center justify-center py-12">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl"></div>
            <div className="relative w-16 h-16 border-4 border-blue-500/30 border-t-blue-400 rounded-full animate-spin"></div>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Connecting...</h3>
          <p className="text-slate-400 text-center">Establishing secure connection</p>
        </div>
      </div>
    )
  }

  const availableWallets = wallets.filter((w: any) => w.ready)

  if (availableWallets.length === 0) {
    return (
      <div className="modern-card">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700/50">
            <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="text-2xl font-semibold text-white font-poppins mb-4">Connect Wallet</h3>
          <p className="text-slate-400 mb-6">No wallet extension detected</p>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-slate-300">Install one of these supported wallets:</p>
          <div className="grid gap-3">
            <a
              href="https://phantom.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:bg-slate-800/70 transition-all duration-200"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">P</span>
                </div>
                <span className="text-white font-medium">Phantom Wallet</span>
              </div>
              <span className="text-blue-400 text-sm">Install</span>
            </a>
            <a
              href="https://solflare.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:bg-slate-800/70 transition-all duration-200"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">S</span>
                </div>
                <span className="text-white font-medium">Solflare Wallet</span>
              </div>
              <span className="text-blue-400 text-sm">Install</span>
            </a>
            <a
              href="https://backpack.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:bg-slate-800/70 transition-all duration-200"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">B</span>
                </div>
                <span className="text-white font-medium">Backpack Wallet</span>
              </div>
              <span className="text-blue-400 text-sm">Install</span>
            </a>
          </div>
        </div>
      </div>
    )
  }

  const handleWalletClick = async (wallet: any) => {
    setConnectingWallet(wallet.name)
    setShowDropdown(false)

    try {
      console.log('用户点击连接钱包:', wallet.name)

      // 尝试多种连接方式
      let connectedSuccessfully = false

      // 方式1: 使用我们的connect方法
      try {
        await connect(wallet)
        connectedSuccessfully = true
      } catch (error) {
        console.log('我们的连接方法失败，尝试其他方式:', error)

        // 方式2: 尝试直接访问钱包provider
        try {
          if ((window as any).solana && (window as any).solana.isPhantom && wallet.name.includes('Phantom')) {
            console.log('尝试连接Phantom钱包...')
            const response = await (window as any).solana.connect()
            console.log('Phantom连接结果:', response)

            // 创建模拟账户对象
            const phantomAccount = {
              address: response.publicKey.toString(),
              publicKey: response.publicKey,
              chains: ['solana:mainnet', 'solana:devnet'],
              features: ['standard:connect', 'standard:disconnect'],
              label: 'Phantom',
              icon: wallet.icon
            }

            // 手动设置连接状态
            await connect({
              ...wallet,
              accounts: [phantomAccount]
            })
            connectedSuccessfully = true
          } else if ((window as any).okxwallet && wallet.name.includes('OKX')) {
            console.log('尝试连接OKX钱包...')
            const response = await (window as any).okxwallet.solana.connect()
            console.log('OKX连接结果:', response)

            const okxAccount = {
              address: response.publicKey.toString(),
              publicKey: response.publicKey,
              chains: ['solana:mainnet', 'solana:devnet'],
              features: ['standard:connect', 'standard:disconnect'],
              label: 'OKX Wallet',
              icon: wallet.icon
            }

            await connect({
              ...wallet,
              accounts: [okxAccount]
            })
            connectedSuccessfully = true
          }
        } catch (directError) {
          console.error('直接连接失败:', directError)
        }
      }

      if (!connectedSuccessfully) {
        throw new Error(`无法连接到 ${wallet.name}。请确保钱包已解锁并授权此网站。`)
      }

    } catch (error) {
      console.error('钱包连接失败:', error)
      alert(`连接失败: ${error instanceof Error ? error.message : '未知错误'}`)
    } finally {
      setConnectingWallet(null)
    }
  }

  return (
    <div className="modern-card">
      <div className="text-center mb-8">
        <div className="relative inline-block mb-4">
          <div className="absolute inset-0 bg-blue-500/20 rounded-2xl blur-xl"></div>
          <div className="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm-6 4h.01M9 16h.01" />
            </svg>
          </div>
        </div>
        <h3 className="text-2xl font-semibold text-white font-poppins mb-4">Connect Wallet</h3>
        <p className="text-slate-400">Choose your preferred wallet provider</p>
      </div>

      <div className="space-y-6">
        <button
          className="w-full py-4 px-8 text-lg font-medium bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 hover:from-blue-700 hover:via-purple-700 hover:to-blue-700 text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]"
          onClick={() => setShowDropdown(!showDropdown)}
          disabled={connectingWallet !== null}
        >
          {connectingWallet ? `Connecting to ${connectingWallet}...` : 'Select Wallet'}
        </button>

        {showDropdown && (
          <div className="bg-slate-800/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl overflow-hidden">
            {availableWallets.map((wallet: any, index: number) => (
              <button
                key={`${wallet.name}-${index}`}
                className="w-full p-4 flex items-center space-x-4 hover:bg-slate-700/50 transition-all duration-200 border-b border-slate-700/30 last:border-b-0 disabled:opacity-50 disabled:cursor-not-allowed group"
                onClick={() => handleWalletClick(wallet)}
                disabled={connectingWallet !== null}
              >
                {wallet.icon ? (
                  <img
                    src={wallet.icon}
                    alt={wallet.name}
                    className="w-12 h-12 rounded-xl border border-slate-600/50 group-hover:border-blue-500/30 transition-colors duration-200"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-slate-700/50 border border-slate-600/50 flex items-center justify-center">
                    <span className="text-slate-400 text-lg">W</span>
                  </div>
                )}
                <div className="flex-1 text-left">
                  <span className="font-medium text-white">
                    {connectingWallet === wallet.name ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                        <span>Connecting...</span>
                      </div>
                    ) : (
                      wallet.name
                    )}
                  </span>
                </div>
                <svg className="w-5 h-5 text-slate-400 group-hover:text-blue-400 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        )}

        <div className="text-center">
          <p className="text-sm text-slate-400">Don't have a wallet?</p>
          <div className="mt-2">
            <a
              href="https://phantom.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline text-sm font-medium transition-colors duration-200"
            >
              Install Phantom →
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}