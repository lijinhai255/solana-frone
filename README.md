# Solana Frontend with Kit

一个使用 Solana Kit 构建的现代化 Solana 前端应用。

## 功能特性

### 🔗 钱包连接
- 支持主流 Solana 钱包（Phantom、Solflare、Backpack 等）
- 自动检测可用钱包
- 安全的连接和断开功能

### 💰 余额管理
- 实时余额查询
- 支持 Devnet 和 Mainnet 网络
- 一键刷新余额

### ✍️ 消息签名
- 安全的消息签名功能
- 支持自定义消息内容
- 签名结果验证

### 📤 交易发送
- SOL 转账功能
- 交易历史记录
- 区块链浏览器集成

## 技术栈

- **框架:** React 19 + TypeScript
- **构建工具:** Vite
- **Solana SDK:** @solana/kit
- **钱包集成:** @solana/react + @wallet-standard
- **样式:** 原生 CSS + 模块化设计

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

应用将在 http://localhost:3001 启动。

### 构建生产版本

```bash
pnpm build
```

### 预览生产版本

```bash
pnpm preview
```

## 项目结构

```
src/
├── components/          # React 组件
│   ├── WalletConnect.tsx
│   ├── BalanceDisplay.tsx
│   ├── SignMessage.tsx
│   └── SendTransaction.tsx
├── hooks/              # 自定义 Hooks
│   └── useWallet.ts
├── utils/              # 工具函数
├── types/              # TypeScript 类型定义
├── App.tsx             # 主应用组件
├── main.tsx           # 应用入口
├── index.css          # 全局样式
├── components.css     # 组件样式
└── App.css            # 应用样式
```

## 使用指南

### 1. 连接钱包

1. 确保已安装 Phantom 等支持的 Solana 钱包
2. 点击"选择钱包"按钮
3. 从下拉列表中选择你的钱包
4. 在钱包弹窗中确认连接

### 2. 管理网络

连接钱包后，可以切换网络：
- **Devnet:** 测试网，用于开发和测试
- **Mainnet:** 主网，真实环境

### 3. 获取测试代币

在 Devnet 网络中，你可以从 [Solana Faucet](https://faucet.solana.com/) 获取测试 SOL。

### 4. 使用功能

- **查看余额:** 自动显示当前钱包的 SOL 余额
- **签名消息:** 输入消息内容并生成数字签名
- **发送交易:** 输入收款地址和金额发送 SOL

## 安全注意事项

1. **仅连接可信的钱包:** 确保钱包来源可信
2. **检查交易详情:** 发送交易前仔细检查收款地址和金额
3. **保护私钥:** 绝不要泄露你的钱包助记词或私钥
4. **网络确认:** 确认你在正确的网络上操作（Devnet vs Mainnet）

## 常见问题

### Q: 为什么连接钱包失败？
A: 确保钱包扩展已安装并启用，刷新页面后重试。

### Q: 交易失败怎么办？
A: 检查网络连接、钱包余额和交易参数是否正确。

### Q: 如何获取更多测试代币？
A: 访问 https://faucet.solana.com/ 输入钱包地址申请。

## 开发说明

### 添加新功能

1. 在 `src/components/` 中创建新组件
2. 在 `src/hooks/` 中添加需要的 Hooks
3. 更新 `src/App.tsx` 集成新功能
4. 添加相应的样式到 `components.css`

### 调试技巧

- 打开浏览器开发者工具查看控制台日志
- 使用 React DevTools 调试组件状态
- 检查网络请求和钱包事件

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 相关链接

- [Solana 官网](https://solana.com/)
- [Solana Kit 文档](https://github.com/anza-xyz/kit)
- [Phantom 钱包](https://phantom.app/)
- [Solflare 钱包](https://solflare.com/)
- [Solana 开发者文档](https://docs.solana.com/)