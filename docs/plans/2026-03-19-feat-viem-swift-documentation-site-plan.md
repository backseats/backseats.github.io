---
title: "viem-swift Documentation Site"
type: feat
date: 2026-03-19
---

# viem-swift Documentation Site

## Overview

Build a complete documentation site for viem-swift that mirrors the structure, style, and content patterns of the official [viem.sh](https://viem.sh) docs. The site is a **single-page application** hosted on GitHub Pages at `backseats.github.io/backseats-com/viem-swift.html`. The design system is already implemented — dark theme, orange/amber accent, fixed header, 280px sidebar, syntax-highlighted code blocks, callout boxes.

**Architecture: Single-Page App (SPA)**

- One HTML file (`viem-swift.html`) contains the shell: header, sidebar, and content area
- All documentation content stored as JavaScript objects in separate `.js` content files (or a single large `content.js`)
- Sidebar defined once — clicking a nav link swaps the main content area via JS
- URL hash routing (`#/clients/public`, `#/actions/public/getBlockNumber`) for deep-linking and browser back/forward
- No build step, no framework — vanilla HTML/CSS/JS
- Content files organized by section for maintainability:
  - `viem-swift/content/introduction.js`
  - `viem-swift/content/clients.js`
  - `viem-swift/content/actions-public.js`
  - `viem-swift/content/actions-wallet.js`
  - `viem-swift/content/accounts.js`
  - `viem-swift/content/contract.js`
  - `viem-swift/content/abi.js`
  - `viem-swift/content/ens.js`
  - `viem-swift/content/utilities.js`
  - `viem-swift/content/glossary.js`

The viem-swift library is a production-quality Swift Ethereum library located at `~/backseats/evm-ios/viem-swift/` with 50+ chains, full ABI encoding/decoding, ENS, multicall, transaction signing, HD wallet derivation, WebSocket support, and more.

## Mapping: viem Docs → viem-swift Docs

The viem docs have ~200+ pages across 15 sections. viem-swift implements a substantial subset. Below is the mapping of what to document, organized by section. Pages marked ✅ have corresponding viem-swift functionality. Pages marked ⛔ are not implemented and should be omitted.

---

## Phase 1: Core Pages (Foundation)

These pages establish the site structure and cover the most important getting-started flow.

### 1.1 Introduction Section

| Page | File | Notes |
|------|------|-------|
| Getting Started | `viem-swift.html` | **Already exists.** Refine to match inventory below. |
| Why viem-swift | `viem-swift/why.html` | Adapt from viem's "Why viem" — emphasize Swift type safety, async/await, cross-platform Apple support |
| Installation | `viem-swift/installation.html` | SPM via Package.swift + Xcode instructions. Dependencies: BigInt, swift-secp256k1, CKeccak. Platform requirements: iOS 17+, macOS 14+, Swift 6.1+ |
| Platform Support | `viem-swift/platform-support.html` | iOS, macOS, watchOS, tvOS, visionOS. Note Swift 6.1+ and modern concurrency requirements |

**⛔ Omit from viem:** Migration Guide, Ethers Migration, TypeScript page, EIP-7702 Overview, FAQ (add later)

### 1.2 Clients & Transports Section

| Page | File | viem-swift Source |
|------|------|-------------------|
| Introduction | `viem-swift/clients/intro.html` | Overview of client/transport architecture |
| Public Client | `viem-swift/clients/public.html` | `PublicClient.swift` — `actor PublicClient`, init with chain + transport or rpcURL |
| Wallet Client | `viem-swift/clients/wallet.html` | `ContractActions.swift` — `actor WalletClient`, init with chain + account + transport |
| HTTP Transport | `viem-swift/clients/transports/http.html` | `Transport.swift` — `actor HTTPTransport`, JSON-RPC 2.0 |
| WebSocket Transport | `viem-swift/clients/transports/websocket.html` | `WebSocketTransport.swift` — `actor WebSocketTransport`, subscribe/unsubscribe |
| Batch Transport | `viem-swift/clients/transports/batch.html` | `BatchTransport.swift` — `actor BatchHTTPTransport`, configurable batchSize/batchWait |

**⛔ Omit:** Test Client, IPC Transport, Custom Transport, Fallback Transport, Custom Client

### 1.3 Chains Section

| Page | File | Notes |
|------|------|-------|
| Chains | `viem-swift/chains.html` | `Chain.swift` — 50+ chains. Show full list grouped by category (L1, L2, Alt-L1, Testnet, App-Specific). Document `Chain` struct fields: `id`, `name`, `nativeCurrency`, `rpcUrls`, `blockExplorers` |

**⛔ Omit:** Fees, Formatters, Serializers, chain-specific pages (Celo, ZKsync)

---

## Phase 2: Actions (The Core API)

Each action page follows the viem pattern: Description → Usage code → Return type → Parameters (each as H3 with Type, code example).

### 2.1 Public Actions

| Action | viem-swift Method | Source File |
|--------|-------------------|-------------|
| **Block** | | |
| getBlockNumber | `client.getBlockNumber()` → `BigUInt` | `PublicClient.swift` |
| getBlock | `client.getBlock(block:)` → `Block` | `PublicActions.swift` |
| getBlockByHash | `client.getBlockByHash(hash:)` → `Block` | `PublicActions.swift` |
| getBlockTransactionCount | `client.getBlockTransactionCount(block:)` → `BigUInt` | `FilterActions.swift` |
| watchBlockNumber | `client.watchBlockNumber(pollingInterval:)` → `AsyncStream<BigUInt>` | `Watchers.swift` |
| watchBlocks | `client.watchBlocks(pollingInterval:, includeTransactions:)` → `AsyncStream<Block>` | `Watchers.swift` |
| getBlobBaseFee | `client.getBlobBaseFee()` → `BigUInt` | `GetBlobBaseFee.swift` |
| **Transaction** | | |
| getTransaction | `client.getTransaction(hash:)` → `TransactionResponse` | `PublicActions.swift` |
| getTransactionReceipt | `client.getTransactionReceipt(hash:)` → `TransactionReceipt` | `PublicActions.swift` |
| getTransactionCount | `client.getTransactionCount(address:, block:)` → `BigUInt` | `PublicClient.swift` |
| getTransactionConfirmations | `client.getTransactionConfirmations(hash:)` → `Int` | `GetTransactionConfirmations.swift` |
| waitForTransactionReceipt | `client.waitForTransactionReceipt(hash:, confirmations:, pollingInterval:, timeout:)` | `PublicActions.swift` |
| watchPendingTransactions | `client.watchPendingTransactions(pollingInterval:)` → `AsyncStream<[String]>` | `Watchers.swift` |
| **Account** | | |
| getBalance | `client.getBalance(address:, block:)` → `BigUInt` | `PublicClient.swift` |
| getProof | `client.getProof(address:, storageKeys:, block:)` → `EthProof` | `GetProof.swift` |
| **Gas & Fees** | | |
| estimateGas | `client.estimateGas(from:, to:, value:, data:)` → `BigUInt` | `PublicClient.swift` |
| estimateFeesPerGas | `client.estimateFeesPerGas()` → `FeeEstimate` | `PublicActions.swift` |
| getMaxPriorityFeePerGas | `client.getMaxPriorityFeePerGas()` → `BigUInt` | `PublicClient.swift` |
| getGasPrice | `client.getGasPrice()` → `BigUInt` | `PublicClient.swift` |
| getFeeHistory | `client.getFeeHistory(blockCount:, newestBlock:, rewardPercentiles:)` | `FilterActions.swift` |
| **Filter & Log** | | |
| getLogs | `client.getLogs(filter:)` → `[Log]` | `PublicActions.swift` |
| createBlockFilter | `client.createBlockFilter()` → `String` | `FilterActions.swift` |
| createEventFilter | `client.createEventFilter(filter:)` → `String` | `FilterActions.swift` |
| createPendingTransactionFilter | `client.createPendingTransactionFilter()` → `String` | `FilterActions.swift` |
| getFilterChanges | `client.getFilterChanges(filterId:)` → `[String]` | `FilterActions.swift` |
| getFilterLogs | `client.getFilterLogs(filterId:)` | `FilterActions.swift` |
| uninstallFilter | `client.uninstallFilter(filterId:)` → `Bool` | `FilterActions.swift` |
| watchEvent | `client.watchEvent(filter:, pollingInterval:)` → `AsyncStream<Log>` | `Watchers.swift` |
| **Call & Code** | | |
| call | `client.call(to:, data:, block:)` → `Data` | `PublicClient.swift` |
| getCode | `client.getCode(address:, block:)` → `Data` | `PublicActions.swift` |
| getStorageAt | `client.getStorageAt(address:, key:, block:)` → `Data` | `PublicActions.swift` |
| getBytecode | `client.getBytecode(address:, block:)` → `Data` | `FilterActions.swift` |
| **Chain** | | |
| getChainId | `client.getChainId()` → `BigUInt` | `PublicClient.swift` |
| sendRawTransaction | `client.sendRawTransaction(data:)` → `String` | `PublicClient.swift` |

**Total: ~30 action pages**

### 2.2 Wallet Actions

| Action | viem-swift Method | Source |
|--------|-------------------|--------|
| sendTransaction | `wallet.sendTransaction(to:, value:, data:, ...)` → `String` | `ContractActions.swift` |
| signTransaction | `wallet.signTransaction(tx)` → `TransactionEIP1559` | `ContractActions.swift` |
| signMessage | `wallet.signMessage(message)` → `Signature` | `ContractActions.swift` |
| signTypedData | `wallet.signTypedData(domain:, primaryType:, types:, message:)` → `Signature` | `ContractActions.swift` |
| writeContract | `wallet.writeContract(address:, functionSignature:, args:, value:)` → `String` | `ContractActions.swift` |
| prepareTransactionRequest | `client.prepareTransactionRequest(...)` → `PreparedTransaction` | `PrepareTransaction.swift` |

**Total: ~6 action pages**

**⛔ Omit:** addChain, getAddresses, getPermissions, requestPermissions, switchChain, watchAsset, sendCalls, EIP-5792 actions (not implemented)

---

## Phase 3: Accounts, Contracts & ABI

### 3.1 Accounts Section

| Page | viem-swift Source | Notes |
|------|-------------------|-------|
| Local Accounts (overview) | `PrivateKeyAccount.swift` | Explain `PrivateKeyAccount` struct |
| Private Key Account | `PrivateKeyAccount.swift` | `init(privateKey:)`, `init()` (random), `.address`, signing methods |
| Mnemonic Account | `AccountDerivation.swift` | `mnemonicToAccount()`, BIP-44 derivation, 12-24 word support |
| signMessage | `PrivateKeyAccount.signMessage()` | EIP-191 personal message signing |
| signTransaction | `PrivateKeyAccount.signTransaction()` | EIP-1559 transaction signing |
| signTypedData | `PrivateKeyAccount.signTypedData()` | EIP-712 typed data signing |
| Address Recovery | `recoverAddress()`, `recoverPublicKey()` | Signature recovery functions |

**⛔ Omit:** HD Key Account (separate page), Custom Account, JSON-RPC Account, createNonceManager

### 3.2 Contract Section

| Page | viem-swift Source | Notes |
|------|-------------------|-------|
| readContract | `ContractActions.swift` | `client.readContract(address:, functionSignature:, args:, outputTypes:, block:)` |
| writeContract | `ContractActions.swift` | `wallet.writeContract(...)` |
| simulateContract | `ContractActions.swift` | `client.simulateContract(...)` |
| deployContract | `DeployContract.swift` | `wallet.deployContract(bytecode:, constructorArgs:, ...)` |
| getContract | `GetContract.swift` | Contract instance with `.read()`, `.write()`, `.simulate()`, `.getEvents()` |
| multicall | `Multicall.swift` | Multicall3 batching, `multicall()` and `multicallWithDecode()` |
| getContractEvents | `GetContractEvents.swift` | Event querying with decoded logs |
| watchContractEvent | `Watchers.swift` | `AsyncStream<ContractEventLog>` polling watcher |
| getCode | (cross-ref to Public Actions) | |
| getStorageAt | (cross-ref to Public Actions) | |
| encodeFunctionData | `ABIEncoder.swift` | `ABIEncoder.encodeFunctionData(signature:, values:)` |
| decodeFunctionData | `ABIDecoder.swift` | `ABIDecoder.decodeFunctionData(signature:, data:)` |
| decodeFunctionResult | `ABIDecoder.swift` | `ABIDecoder.decodeFunctionResult(types:, data:)` |
| encodeDeployData | `DeployContract.swift` | `encodeDeployData(bytecode:, constructorArgs:, constructorTypes:)` |
| encodeErrorResult | `ABIEncoder.swift` | `ABIEncoder.encodeErrorResult(signature:, values:)` |
| decodeErrorResult | `ABIDecoder.swift` | `ABIDecoder.decodeErrorResult(signature:, data:)` |
| encodeEventTopics | `EventLog.swift` | `encodeEventTopics(event:, args:)` |
| decodeEventLog | `EventLog.swift` | `decodeEventLog(event:, topics:, data:)` |

**Total: ~18 pages**

### 3.3 ABI Section

| Page | viem-swift Source | Notes |
|------|-------------------|-------|
| ABI Types | `ABIType.swift` | `ABIType` enum — uint, int, address, bool, bytes, string, arrays, tuples |
| ABI Values | `ABIType.swift` | `ABIValue` enum — runtime type-safe values |
| encodeAbiParameters | `ABIEncoder.swift` | `ABIEncoder.encode(types:, values:)` |
| decodeAbiParameters | `ABIDecoder.swift` | `ABIDecoder.decode(types:, data:)` |
| parseAbi | `ParseAbi.swift` | `parseAbi(signatures)` → `[ABIItem]` |
| parseAbiItem | `ParseAbi.swift` | `parseAbiItem(signature)` → `ABIItem` |

**Total: ~6 pages**

---

## Phase 4: ENS, Utilities & Glossary

### 4.1 ENS Section

| Page | viem-swift Source | Notes |
|------|-------------------|-------|
| getEnsAddress | `ENS.swift` | Resolve ENS name → address |
| getEnsName | `ENS.swift` | Reverse resolution address → name |
| getEnsAvatar | `ENS.swift` | Get avatar URL |
| getEnsText | `ENS.swift` | Get arbitrary text records |
| getEnsResolver | `ENS.swift` | Get resolver address |
| namehash | `ENS.swift` | `ENS.namehash()` utility |
| normalize | `ENS.swift` | `ENS.normalize()` utility |

**Total: ~7 pages**

### 4.2 Utilities Section

| Page | viem-swift Source | Notes |
|------|-------------------|-------|
| **Units** | | |
| formatEther | `FormatUnits.swift` | `Units.formatEther()` |
| parseEther | `FormatUnits.swift` | `Units.parseEther()` |
| formatGwei | `FormatUnits.swift` | `Units.formatGwei()` |
| parseGwei | `FormatUnits.swift` | `Units.parseGwei()` |
| formatUnits | `FormatUnits.swift` | `Units.formatUnits(value, decimals)` |
| parseUnits | `FormatUnits.swift` | `Units.parseUnits(value, decimals)` |
| **Hashing** | | |
| keccak256 | `Keccak256.swift` | `Keccak256.hash(data:)` / `Keccak256.hash(string:)` |
| sha256 | `SHA256Hasher.swift` | `SHA256Hasher.hash(data:)` / `SHA256Hasher.hash(string:)` |
| hashMessage | `MessageHash.swift` | `MessageHash.hashMessage()` — EIP-191 |
| hashTypedData | `TypedDataHash.swift` | `TypedDataHash.hash(domain:, primaryType:, types:, message:)` — EIP-712 |
| **Data** | | |
| padLeft / padRight | `ByteUtils.swift` | `ByteUtils.padLeft()`, `ByteUtils.padRight()` |
| slice | `ByteUtils.swift` | `ByteUtils.slice()` |
| concat | `ByteUtils.swift` | `ByteUtils.concat()` |
| trimLeft / trimRight | `ByteUtils.swift` | `ByteUtils.trimLeft()`, `ByteUtils.trimRight()` |
| **Address** | | |
| isAddress | `VerifyMessage.swift` | `isAddress()` — EIP-55 checksum validation |
| getAddress | `VerifyMessage.swift` | `getAddress()` — returns checksummed |
| **Encoding** | | |
| RLP encode/decode | `RLP.swift` | `RLP.encode()`, `RLP.decode()` |
| **Verification** | | |
| verifyMessage | `VerifyMessage.swift` | EIP-191 signature verification |
| verifyTypedData | `VerifyMessage.swift` | EIP-712 signature verification |
| **Transaction** | | |
| parseTransaction | `ParseTransaction.swift` | Parse EIP-1559 from RLP bytes |
| serializeTransaction | `Transaction.swift` | `TransactionEIP1559.serialize()` |
| recoverAddress | `PrivateKeyAccount.swift` | `recoverAddress(hash:, signature:)` |

**Total: ~25 pages**

### 4.3 Glossary Section

| Page | Notes |
|------|-------|
| Types | Document `Address`, `Hex`, `Block`, `TransactionResponse`, `TransactionReceipt`, `Log`, `Signature`, `Chain`, `BlockTag`, `ABIType`, `ABIValue`, `ABIItem`, `ABIFunction`, `ABIEvent`, `Domain`, `FeeEstimate`, `EthProof` |
| Errors | Document `ABIError`, `AddressError`, `HexError`, `TransportError`, `WebSocketError`, `TransactionParseError`, `RLPError` |

**Total: ~2 pages**

---

## Page Count Summary

| Section | Pages |
|---------|-------|
| Introduction | 4 |
| Clients & Transports | 6 |
| Chains | 1 |
| Public Actions | ~30 |
| Wallet Actions | ~6 |
| Accounts | ~7 |
| Contract | ~18 |
| ABI | ~6 |
| ENS | ~7 |
| Utilities | ~25 |
| Glossary | ~2 |
| **Total** | **~112 pages** |

---

## Implementation Approach

### Architecture: Single-Page Application

One HTML file (`viem-swift.html`) serves as the shell with header, sidebar, and content area. Documentation content is stored in separate JS files and swapped into the content area on navigation.

### File Structure

```
backseats-com/
├── viem-swift.html                          # SPA shell (header, sidebar, content container, router)
└── viem-swift/
    └── content/
        ├── introduction.js                  # Getting Started, Why, Installation, Platform Support
        ├── clients.js                       # Client intro, Public, Wallet, Transports
        ├── chains.js                        # Chain list and documentation
        ├── actions-public.js                # ~30 public action pages
        ├── actions-wallet.js                # ~6 wallet action pages
        ├── accounts.js                      # ~7 account pages
        ├── contract.js                      # ~18 contract pages
        ├── abi.js                           # ~6 ABI pages
        ├── ens.js                           # ~7 ENS pages
        ├── utilities.js                     # ~25 utility pages
        └── glossary.js                      # Types + Errors
```

### SPA Router

- Hash-based routing: `viem-swift.html#/getting-started`, `viem-swift.html#/clients/public`, `viem-swift.html#/actions/public/getBlockNumber`
- `window.addEventListener('hashchange', ...)` swaps content
- Sidebar active state updates on route change
- Browser back/forward works naturally with hash routing
- Default route: `#/getting-started`
- Scroll to top on navigation

### Content Format

Each content JS file registers pages with a global registry:

```js
// viem-swift/content/introduction.js
registerPages({
  '/getting-started': {
    title: 'Getting Started',
    content: `<h1>Getting Started</h1>...`  // HTML string
  },
  '/why': {
    title: 'Why viem-swift',
    content: `<h1>Why viem-swift</h1>...`
  }
});
```

### Sidebar

Defined once in `viem-swift.html`. Each link uses `href="#/route"`. The router highlights the active link on navigation. Sidebar sections are collapsible for the longer sections (Actions, Contract, Utilities).

### Page Template (for action/function pages)

Each action page follows this structure, mirroring viem:

```
# functionName

Description paragraph.

## Usage

[Code block with filename tab: example.swift]

## Return Value

`ReturnType` — description

## Parameters

### parameterName

- **Type:** `TypeName`
- **Default:** `value` (if applicable)

Description.

[Code block showing parameter usage with highlighted line]

### parameterName (optional)

...
```

### Code Example Conventions

- All code examples in Swift (not TypeScript)
- Use `import ViemSwift` in examples
- Use `async/await` patterns (not completion handlers)
- Show `try await` for throwing async functions
- Highlight the relevant line in parameter examples
- Use realistic Ethereum addresses and values

### Sidebar Navigation

The sidebar must be updated on every page to reflect all sections. Group as:

```
INTRODUCTION
  Getting Started
  Why viem-swift
  Installation
  Platform Support

CLIENTS & TRANSPORTS
  Introduction
  Public Client
  Wallet Client
  HTTP Transport
  WebSocket Transport
  Batch Transport

CHAINS
  Chains

PUBLIC ACTIONS
  (grouped by: Block, Transaction, Account, Gas, Filter, Call, Chain)

WALLET ACTIONS
  sendTransaction
  signTransaction
  signMessage
  signTypedData
  writeContract
  prepareTransactionRequest

ACCOUNTS
  Overview
  Private Key
  Mnemonic
  signMessage
  signTransaction
  signTypedData
  Address Recovery

CONTRACT
  readContract
  writeContract
  simulateContract
  deployContract
  getContract
  multicall
  getContractEvents
  watchContractEvent
  encodeFunctionData
  decodeFunctionData
  decodeFunctionResult
  encodeDeployData
  encodeErrorResult
  decodeErrorResult
  encodeEventTopics
  decodeEventLog

ABI
  Types
  encodeAbiParameters
  decodeAbiParameters
  parseAbi
  parseAbiItem

ENS
  getEnsAddress
  getEnsName
  getEnsAvatar
  getEnsText
  getEnsResolver
  namehash
  normalize

UTILITIES
  (grouped by: Units, Hashing, Data, Address, Encoding, Verification, Transaction)

GLOSSARY
  Types
  Errors
```

---

## Phased Rollout

### Phase 1 — Foundation (do first)
- Refine existing `viem-swift.html` Getting Started
- Extract shared CSS/JS
- Create Introduction pages (4 pages)
- Create Clients & Transports pages (6 pages)
- Create Chains page (1 page)
- **Total: ~11 pages**

### Phase 2 — Core API
- All Public Action pages (~30 pages)
- All Wallet Action pages (~6 pages)
- **Total: ~36 pages**

### Phase 3 — Deep Functionality
- Accounts section (~7 pages)
- Contract section (~18 pages)
- ABI section (~6 pages)
- **Total: ~31 pages**

### Phase 4 — Ecosystem & Reference
- ENS section (~7 pages)
- Utilities section (~25 pages)
- Glossary (~2 pages)
- **Total: ~34 pages**

---

## Acceptance Criteria

- [ ] All ~112 content pages registered in JS content files with correct content derived from viem-swift source code
- [ ] SPA shell (`viem-swift.html`) with header, sidebar, content area, and hash router
- [ ] Hash-based routing works: deep links, browser back/forward, scroll-to-top
- [ ] Sidebar active state updates correctly on navigation
- [ ] Light/dark theme toggle preserved (already implemented in latest viem-swift.html)
- [ ] All code examples are valid Swift using the actual viem-swift API
- [ ] Parameter documentation includes Type, Default (where applicable), and description
- [ ] Return types are documented for every action
- [ ] Internal cross-linking between pages works (hash links)
- [ ] Mobile responsive (sidebar collapses below 1080px)
- [ ] GitHub link points to https://github.com/backseats/viem-swift
- [ ] Content split across ~10 JS files for maintainability
