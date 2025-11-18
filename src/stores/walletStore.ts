import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

export interface WalletAccount {
  address: string
  publicKey: string
}

export interface WalletInfo {
  name: string
  icon?: string
  features?: string[]
}

export interface WalletState {
  // State
  selectedWallet: WalletInfo | null
  selectedAccount: WalletAccount | null
  balance: number | null
  network: 'devnet' | 'mainnet'
  connected: boolean
  connecting: boolean
  publicKey: string | null

  // Actions
  setSelectedWallet: (wallet: WalletInfo | null) => void
  setSelectedAccount: (account: WalletAccount | null) => void
  setBalance: (balance: number | null) => void
  setNetwork: (network: 'devnet' | 'mainnet') => void
  setConnected: (connected: boolean) => void
  setConnecting: (connecting: boolean) => void
  setPublicKey: (publicKey: string | null) => void

  // Reset
  resetWallet: () => void
  resetAll: () => void
}

const initialState = {
  selectedWallet: null,
  selectedAccount: null,
  balance: null,
  network: 'devnet' as const,
  connected: false,
  connecting: false,
  publicKey: null,
}

export const useWalletStore = create<WalletState>()(
  devtools(
    (set, get) => ({
      ...initialState,

      // Setters
      setSelectedWallet: (wallet) =>
        set(
          { selectedWallet: wallet },
          false,
          'setSelectedWallet'
        ),

      setSelectedAccount: (account) => {
        const publicKey = account?.address || null
        set(
          {
            selectedAccount: account,
            publicKey,
            connected: !!account
          },
          false,
          'setSelectedAccount'
        )
      },

      setBalance: (balance) =>
        set(
          { balance },
          false,
          'setBalance'
        ),

      setNetwork: (network) =>
        set(
          { network },
          false,
          'setNetwork'
        ),

      setConnected: (connected) =>
        set(
          { connected },
          false,
          'setConnected'
        ),

      setConnecting: (connecting) =>
        set(
          { connecting },
          false,
          'setConnecting'
        ),

      setPublicKey: (publicKey) =>
        set(
          { publicKey },
          false,
          'setPublicKey'
        ),

      // Reset functions
      resetWallet: () =>
        set(
          {
            selectedWallet: null,
            selectedAccount: null,
            balance: null,
            connected: false,
            connecting: false,
            publicKey: null,
          },
          false,
          'resetWallet'
        ),

      resetAll: () =>
        set(
          initialState,
          false,
          'resetAll'
        ),
    }),
    {
      name: 'wallet-store',
    }
  )
)

// Selectors for optimized state access
export const useWalletSelector = () => {
  const store = useWalletStore()

  // 添加调试日志
  console.log('🏪 Zustand Store 状态:', {
    selectedWallet: store.selectedWallet?.name,
    selectedAccount: store.selectedAccount?.address,
    balance: store.balance,
    network: store.network,
    connected: store.connected,
    connecting: store.connecting,
    publicKey: store.publicKey,
  })

  return {
    // State
    selectedWallet: store.selectedWallet,
    selectedAccount: store.selectedAccount,
    balance: store.balance,
    network: store.network,
    connected: store.connected,
    connecting: store.connecting,
    publicKey: store.publicKey,

    // Computed
    isConnected: store.connected && !!store.publicKey,
    hasWallet: !!store.selectedWallet,
    hasAccount: !!store.selectedAccount,

    // Actions
    actions: {
      setSelectedWallet: store.setSelectedWallet,
      setSelectedAccount: store.setSelectedAccount,
      setBalance: store.setBalance,
      setNetwork: store.setNetwork,
      setConnected: store.setConnected,
      setConnecting: store.setConnecting,
      setPublicKey: store.setPublicKey,
      resetWallet: store.resetWallet,
      resetAll: store.resetAll,
    },
  }
}