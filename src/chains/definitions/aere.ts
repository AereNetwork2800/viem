import { defineChain } from '../../utils/chain/defineChain.js'

export const aere = /*#__PURE__*/ defineChain({
  id: 2800,
  name: 'Aere Network',
  nativeCurrency: { name: 'AERE', symbol: 'AERE', decimals: 18 },
  rpcUrls: {
    default: {
      http: ['https://rpc.aere.network'],
      webSocket: ['wss://wss.aere.network'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Aere Explorer',
      url: 'https://explorer.aere.network',
    },
  },
  contracts: {
    multicall3: {
      address: '0xca11bde05977b3631167028862be2a173976ca11',
      blockCreated: 32_051_227,
    },
  },
})
