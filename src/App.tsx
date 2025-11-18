import { useState, useEffect } from "react";
import { useWallet } from "./hooks/useWallet";
import { WalletConnect } from "./components/WalletConnect";
import { BalanceDisplay } from "./components/BalanceDisplay";
import { SignMessage } from "./components/SignMessage";
import { SendTransaction } from "./components/SendTransaction";
import { ThreeScene } from "./components/ThreeScene";
import "./App.css";

function App() {
  // 动画状态管理
  const [currentAnimation, setCurrentAnimation] = useState('idle');

  // 临时测试：5秒后自动触发walk动画
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('🎯 测试触发walk动画');
      setCurrentAnimation('walk');
      setTimeout(() => setCurrentAnimation('idle'), 3000);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const {
    connected,
    connecting,
    selectedAccount,
    publicKey,
    balance,
    network,
    disconnect,
  } = useWallet();

  // 直接从全局钱包获取地址，绕过复杂的 zustand 状态
  const globalAddress = (window as any).solana?.publicKey?.toString?.() ||
                        (window as any).okxwallet?.solana?.publicKey?.toString?.();
  const actualAddress = publicKey || selectedAccount?.address || globalAddress;
  const isActuallyConnected = !!actualAddress;

  // 添加调试日志
  console.log("🎯 App.tsx 状态检查:", {
    connected,
    connecting,
    publicKey,
    selectedAccount: selectedAccount?.address,
    selectedAccountFull: selectedAccount,
    balance,
    network,
    actualAddress,
    isActuallyConnected,
    shouldShowBalance: isActuallyConnected,
    phantomAddress: (window as any).solana?.publicKey?.toString?.()
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* 装饰性背景网格 */}
      <div className="fixed inset-0 bg-grid-slate-800/[0.1] bg-size-[32px_32px]" style={{
        backgroundImage: `linear-gradient(to right, rgba(148, 163, 184, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.1) 1px, transparent 1px)`
      }}></div>

      {/* 动态光晕效果 */}
      <div className="fixed top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-600/[0.08] rounded-full blur-3xl animate-pulse"></div>
      <div className="fixed bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/[0.06] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-20">
        {/* 顶部导航 */}
        <nav className="border-b border-slate-800/50 bg-slate-900/80 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl blur-lg opacity-50"></div>
                  <div className="relative w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">S</span>
                  </div>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Solana Wallet</h1>
                  <p className="text-xs text-slate-400">Professional dApp Interface</p>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/50">
                  <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    isActuallyConnected ? 'bg-emerald-400' : 'bg-slate-400'
                  }`}></div>
                  <span className={`text-sm font-medium ${
                    isActuallyConnected ? 'text-emerald-400' : 'text-slate-400'
                  }`}>
                    {isActuallyConnected ? 'Connected' : 'Disconnected'}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-slate-800/50 border border-slate-700/50 flex items-center justify-center">
                  <span className="text-xs text-slate-400 font-mono">{network}</span>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* 主要内容区域 */}
        <div className="flex lg:flex-row flex-col min-h-[calc(100vh-64px)]">
          {/* 左侧：钱包功能 */}
          <div className="flex-1 flex items-center justify-center" style={{ paddingLeft: '0px', marginLeft: '300px' }}>
            <div className="w-full max-w-3xl">
              {/* Hero 区域 */}
              <div className="mb-12 text-center">
                <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6">
                  Web3
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 ml-4">
                    Wallet
                  </span>
                </h2>
                <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                  Experience the future of decentralized finance with our professional Solana wallet interface
                </p>
                <div className="flex items-center justify-center space-x-6 mt-8">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-slate-400">Secure</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                    <span className="text-sm text-slate-400">Fast</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <span className="text-sm text-slate-400">Easy</span>
                  </div>
                </div>
              </div>

              {/* 功能卡片区域 */}
              <div className="space-y-6">
                <WalletConnect />

                {isActuallyConnected && (
                  <div className="grid gap-6">
                    <BalanceDisplay
                      onAnimationTrigger={setCurrentAnimation}
                    />
                    <SignMessage
                      onAnimationTrigger={setCurrentAnimation}
                    />
                    <SendTransaction
                      onAnimationTrigger={setCurrentAnimation}
                    />

                    <button
                      onClick={disconnect}
                      className="w-full bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 font-semibold py-4 px-6 rounded-xl transition-all duration-300 hover:shadow-lg"
                    >
                      Disconnect Wallet
                    </button>
                  </div>
                )}

                {connecting && (
                  <div className="modern-card">
                    <div className="flex flex-col items-center justify-center py-16">
                      <div className="relative mb-6">
                        <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl"></div>
                        <div className="relative w-16 h-16 border-4 border-blue-500/30 border-t-blue-400 rounded-full animate-spin"></div>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">Connecting Wallet</h3>
                      <p className="text-slate-400 text-center max-w-md">
                        Please approve the connection request in your wallet application
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 右侧：3D Fox 场景 */}
          <div className="lg:w-1/2 w-full relative">
            <ThreeScene currentAnimation={currentAnimation} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
