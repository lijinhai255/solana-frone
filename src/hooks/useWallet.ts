import { useState, useCallback, useMemo, useEffect } from 'react'
import { useWallets } from '@wallet-standard/react'
import { createSolanaRpc, devnet, mainnet, address } from '@solana/kit'
import { useWalletSelector, useWalletStore } from '../stores/walletStore'

export function useWallet() {
  const wallets = useWallets()
  const walletStore = useWalletSelector()

  // 本地状态用于钱包连接的临时存储
  const [tempWallet, setTempWallet] = useState<any>(null)

  const {
    selectedWallet,
    selectedAccount,
    balance,
    network,
    connected,
    connecting,
    publicKey,
    actions
  } = walletStore

  const rpc = useMemo(() => {
    const endpoint = network === 'devnet' ? devnet('https://api.devnet.solana.com') : mainnet('https://api.mainnet-beta.solana.com')
    return createSolanaRpc(endpoint)
  }, [network])

  const connect = useCallback(async (wallet: any) => {
    try {
      console.log('开始连接钱包:', wallet.name)
      console.log('钱包详细信息:', {
        name: wallet.name,
        features: wallet.features,
        accounts: wallet.accounts,
        hasAccounts: wallet.accounts && wallet.accounts.length > 0,
        accountCount: wallet.accounts?.length || 0
      })

      useWalletStore.getState().setConnecting(true)

      // 检查钱包是否支持标准连接
      if (!wallet.features?.includes('standard:connect')) {
        throw new Error(`钱包 ${wallet.name} 不支持标准连接功能。支持的功能: ${wallet.features?.join(', ') || '无'}`)
      }

      // 设置钱包信息
      useWalletStore.getState().setSelectedWallet({
        name: wallet.name,
        icon: wallet.icon,
        features: wallet.features
      })

      setTempWallet(wallet)

      // 如果钱包已有账户，使用第一个账户
      if (wallet.accounts && wallet.accounts.length > 0) {
        const firstAccount = wallet.accounts[0]
        console.log('🔍 选择现有账户详细信息:', {
          account: firstAccount,
          hasAddress: !!firstAccount?.address,
          addressType: typeof firstAccount?.address,
          addressString: firstAccount?.address?.toString?.(),
          addressValue: firstAccount?.address
        })

        const address = typeof firstAccount.address === 'string'
          ? firstAccount.address
          : firstAccount.address.toString()

        useWalletStore.getState().setSelectedAccount({
          address,
          publicKey: address
        })

        console.log('✅ 钱包连接成功！')
        useWalletStore.getState().setConnecting(false)
        return
      }

      // 如果没有现有账户，这是一个外部连接的结果
      console.log('使用外部连接提供的账户信息')
      useWalletStore.getState().setConnecting(false)
      throw new Error('钱包连接需要账户信息')

    } catch (error) {
      console.error('连接钱包失败:', error)
      useWalletStore.getState().setConnecting(false)
      throw error
    }
  }, []) // 移除所有依赖，因为现在直接调用 store

  const disconnect = useCallback(async () => {
    try {
      console.log('🔌 断开钱包连接开始')

      // 清理全局钱包连接状态
      if ((window as any).solana?.disconnect) {
        try {
          await (window as any).solana.disconnect()
          console.log('✅ Phantom钱包断开成功')
        } catch (disconnectError) {
          console.warn('Phantom断开失败:', disconnectError)
        }
      }

      // 清理 OKX 钱包状态
      if ((window as any).okxwallet?.solana?.disconnect) {
        try {
          await (window as any).okxwallet.solana.disconnect()
          console.log('✅ OKX钱包断开成功')
        } catch (disconnectError) {
          console.warn('OKX断开失败:', disconnectError)
        }
      }

      if (tempWallet) {
        console.log('断开钱包连接:', tempWallet.name)

        // 尝试调用钱包的断开连接方法
        if (typeof tempWallet.disconnect === 'function') {
          try {
            await tempWallet.disconnect()
            console.log('✅ 钱包断开成功')
          } catch (disconnectError) {
            console.warn('钱包断开连接方法调用失败，但继续清理状态:', disconnectError)
          }
        }
      }

      // 使用 zustand 清理所有状态
      useWalletStore.getState().resetWallet()
      setTempWallet(null)

      console.log('🔌 钱包已断开连接')
    } catch (error) {
      console.error('断开钱包连接失败:', error)
      // 即使出错也要清理状态
      useWalletStore.getState().resetWallet()
      setTempWallet(null)
    }
  }, [tempWallet]) // 移除 actions 依赖

  const getBalance = useCallback(async (walletAddress?: string) => {
    const actualAddress = walletAddress || selectedAccount?.address || publicKey

    if (!actualAddress) {
      useWalletStore.getState().setBalance(0)
      return 0
    }

    try {
      const balanceResponse = await rpc.getBalance(address(actualAddress), { commitment: 'confirmed' }).send()
      const solBalance = Number(balanceResponse.value) / 1e9
      useWalletStore.getState().setBalance(solBalance)
      return solBalance
    } catch (error) {
      useWalletStore.getState().setBalance(0)
      return 0
    }
  }, [selectedAccount?.address, publicKey, rpc, network])

  // 余额获取逻辑优化
  useEffect(() => {
    // 1. 当账户设置且余额为空时获取
    // 2. 当网络切换时重新获取余额
    const shouldGetBalance = selectedAccount?.address && (balance === null)

    if (shouldGetBalance) {
      console.log('🎯 useEffect触发：需要获取余额', {
        hasAddress: !!selectedAccount?.address,
        balanceNull: balance === null,
        network
      })

      getBalance()
    }
  }, [selectedAccount?.address, balance === null, network]) // 添加 network 依赖

  // 监听全局钱包状态变化，确保与 zustand 状态同步
  useEffect(() => {
    const checkGlobalWalletState = () => {
      const globalConnected = !!(window as any).solana?.isConnected && (window as any).solana?.publicKey
      const globalPublicKey = (window as any).solana?.publicKey?.toString?.()

      // 如果全局钱包断开连接但本地状态还显示连接，清理本地状态
      if (!globalConnected && connected) {
        console.log('⚠️ 检测到全局钱包断开，清理本地状态')
        useWalletStore.getState().resetWallet()
        setTempWallet(null)
      }

      // 如果全局钱包连接但本地状态显示未连接，更新本地状态
      if (globalConnected && !connected && globalPublicKey) {
        console.log('⚠️ 检测到全局钱包连接，更新本地状态')
        // 这里可以自动恢复连接状态，或者只是记录日志
      }
    }

    // 只在连接状态可能发生变化时检查（降低检查频率）
    const interval = setInterval(checkGlobalWalletState, 5000) // 改为5秒检查一次

    // 立即检查一次
    checkGlobalWalletState()

    return () => clearInterval(interval)
  }, [connected]) // 移除 actions 依赖

  const signMessage = useCallback(async (message: string): Promise<Uint8Array> => {
    if (!selectedWallet || !selectedAccount) {
      throw new Error('钱包未连接')
    }

    const messageBytes = new TextEncoder().encode(message)

    if (selectedWallet.name.includes('Phantom') && (window as any).solana) {
      const { signature } = await (window as any).solana.signMessage(messageBytes, 'utf8')
      return signature
    } else if (selectedWallet.name.includes('OKX') && (window as any).okxwallet?.solana) {
      const { signature } = await (window as any).okxwallet.solana.signMessage(messageBytes, 'utf8')
      return signature
    } else {
      throw new Error('暂不支持此钱包的消息签名功能')
    }
  }, [selectedWallet, selectedAccount])

  const sendTransaction = useCallback(async (recipientAddress: string, amount: number): Promise<string> => {
    if (!selectedAccount?.address) {
      throw new Error('钱包未连接')
    }

    if (amount <= 0) {
      throw new Error('转账金额必须大于 0')
    }

    const { Connection, PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL } = await import('@solana/web3.js')

    const connection = new Connection(
      network === 'devnet' ? 'https://api.devnet.solana.com' : 'https://api.mainnet-beta.solana.com'
    )

    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: new PublicKey(selectedAccount.address),
        toPubkey: new PublicKey(recipientAddress),
        lamports: Math.floor(amount * LAMPORTS_PER_SOL),
      })
    )

    const { blockhash } = await connection.getLatestBlockhash()
    transaction.recentBlockhash = blockhash
    transaction.feePayer = new PublicKey(selectedAccount.address)

    const { signature } = await (window as any).solana.signAndSendTransaction(transaction)
    await connection.confirmTransaction(signature)

    return signature
  }, [selectedAccount, network])

  const switchNetwork = useCallback((newNetwork: 'devnet' | 'mainnet') => {
    console.log('切换网络:', network, '->', newNetwork)
    useWalletStore.getState().setNetwork(newNetwork)
    useWalletStore.getState().setBalance(null)
  }, [network]) // 移除 actions 依赖

  // 检查全局钱包状态，确保状态一致性
  const globalWalletConnected = !!(window as any).solana?.isConnected && (window as any).solana?.publicKey

  console.log('🔄 useWallet hook 更新状态:', {
    connected,
    connecting,
    publicKey,
    balance,
    network,
    hasSelectedAccount: !!selectedAccount,
    hasAddress: !!selectedAccount?.address,
    globalWalletConnected,
    globalWalletPublicKey: (window as any).solana?.publicKey?.toString?.(),
  })

  return {
    // Wallet state
    connected,
    connecting,
    publicKey,
    balance,
    network,
    selectedAccount,
    selectedWallet,
    wallets: wallets.map(w => ({
      ...w,
      ready: w.features?.includes('standard:connect') || false,
    })),

    // Actions
    connect,
    disconnect,
    getBalance,
    signMessage,
    sendTransaction,
    switchNetwork,
    setSelectedAccount: (account) => useWalletStore.getState().setSelectedAccount(account),

    // Utils
    rpc,
  }
}

export type UseWalletReturn = ReturnType<typeof useWallet>