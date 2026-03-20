---
title: "feat: Build wagmi-swift Documentation Site Mirroring wagmi.sh"
type: feat
date: 2026-03-19
---

# Build wagmi-swift Documentation Site Mirroring wagmi.sh

## Overview

Build a comprehensive documentation site for wagmi-swift that mirrors the structure, style, and UX of the real [wagmi.sh](https://wagmi.sh) React docs — adapted for Swift/SwiftUI. The existing `wagmi-swift.html` (Getting Started page) already has the VitePress-style design system (dark/light mode, sidebar, code blocks with tabs, step indicators, tip boxes, pager). This plan extends that into a multi-page documentation site covering all 63+ hooks and supporting content.

## Problem Statement / Motivation

wagmi-swift is a feature-complete Swift port of wagmi with 63 hooks, 4 connectors, ENS support, EIP-5792 batch calls, and full EVM read/write capabilities. The current docs are a single Getting Started HTML page. Users familiar with wagmi.sh should feel immediately at home navigating wagmi-swift docs.

## Proposed Solution

Create individual HTML pages for each documentation section, reusing the existing design system from `wagmi-swift.html`. The sidebar becomes a shared navigation component linking all pages together. Content is populated from the actual wagmi-swift source code.

---

## Site Architecture — Pages to Create

### Section 1: Introduction (4 pages)

| Page | File | Content Source |
|------|------|---------------|
| Getting Started | `wagmi-swift.html` (exists) | Already built — update sidebar links |
| Why wagmi-swift | `wagmi-swift/why.html` | Adapt from wagmi.sh/react/why — DX, type safety, Swift concurrency, Observable, ecosystem |
| Installation | `wagmi-swift/installation.html` | SPM via Package.swift & Xcode UI, platform requirements (iOS 17+, macOS 14+), Swift 6.1 |
| Comparisons | `wagmi-swift/comparisons.html` | Compare vs. raw web3.swift, vs. ethers-swift, vs. building from scratch |

**Why wagmi-swift page sections:**
- Developer Experience (Swift concurrency, `@Observable`, type-safe ABIs)
- Performance (client caching per chain, lazy connector loading)
- Feature Coverage (63 hooks, ENS, EIP-5792, signing, verification)
- Community & Ecosystem (viem-swift foundation, open source)

### Section 2: Guides (7 pages)

| Page | File | Content Source |
|------|------|---------------|
| Connect Wallet | `wagmi-swift/guides/connect-wallet.html` | `UseConnect`, `UseDisconnect`, `UseAccount`, `UseReconnect` — WalletConnect + Coinbase |
| Send Transaction | `wagmi-swift/guides/send-transaction.html` | `UseSendTransaction`, `UseWaitForTransactionReceipt`, `UsePrepareTransactionRequest` |
| Read from Contract | `wagmi-swift/guides/read-contract.html` | `UseReadContract`, `UseReadContracts` — function signatures, output types, batch reads |
| Write to Contract | `wagmi-swift/guides/write-contract.html` | `UseWriteContract`, `UseSimulateContract` — dry-run then write pattern |
| Sign Message | `wagmi-swift/guides/sign-message.html` | `UseSignMessage`, `UseSignTypedData`, `UseVerifyMessage` — EIP-191 & EIP-712 |
| ENS Integration | `wagmi-swift/guides/ens.html` | `UseEnsName`, `UseEnsAddress`, `UseEnsAvatar`, `UseEnsText`, `UseEnsResolver` |
| Error Handling | `wagmi-swift/guides/error-handling.html` | `ConfigError`, `ConnectorError`, `StorageError`, `TokenError` — patterns for `.task {}` error handling |

**Guide page structure (mirrors wagmi.sh):**
1. Intro paragraph explaining the use case
2. Numbered steps with code examples
3. Code blocks with file-name tabs (`ContentView.swift`, `Config.swift`)
4. Tip/warning callout boxes
5. "Next Steps" links

### Section 3: Configuration (4 pages)

| Page | File | Content Source |
|------|------|---------------|
| WagmiConfig | `wagmi-swift/config/wagmi-config.html` | `WagmiConfig.swift` — init params, properties, methods, `@Observable` usage |
| Chains | `wagmi-swift/config/chains.html` | Chain type from viem-swift, `.mainnet`, `.base`, `.arbitrum`, etc. |
| Connectors | `wagmi-swift/config/connectors.html` | `Connector` protocol + 3 implementations (WalletConnect, Coinbase, Mock) |
| Storage | `wagmi-swift/config/storage.html` | `InsecureStorage`, `SecureStorage` protocols, `UserDefaultsStorage`, `KeychainStorage` |

**WagmiConfig page structure (mirrors wagmi.sh createConfig):**
1. Import statement
2. Usage example (basic + full configuration)
3. Parameters section (each param with type, description, example)
4. Properties section (observable state: `status`, `currentAddress`, `currentChainId`, etc.)
5. Methods section (`connect()`, `disconnect()`, `switchChain()`, `reconnect()`, `publicClient()`)

### Section 4: Hooks (52 pages — the bulk of the site)

Each hook gets its own page following the wagmi.sh hook template. Group in sidebar by category but pages are flat files in `wagmi-swift/hooks/`.

**Hook page template (adapted from wagmi.sh):**

```
# UseBalance

Hook for fetching an address's balance.

## Import
[code block: import Wagmi]

## Usage
[tabbed code: ContentView.swift + Config.swift]

## Parameters
### address
`Address`
The address to fetch the balance for.
[inline code example]

### chainId (optional)
`Int?`
Chain to fetch balance on. Defaults to current chain.

### blockTag (optional)
`BlockTag?`
Block to fetch balance at.

## Return Type
### data
`BalanceResult?`
The balance result containing `value`, `decimals`, `symbol`, `formatted`.

### isLoading
`Bool`
Whether the fetch is in progress.

### error
`Error?`
Error if the fetch failed.

## Methods
### fetch(address:chainId:blockTag:)
Fetches the balance. Call from `.task {}` or a button action.

### reset()
Resets state to initial values.

## Related
- [UseToken](/wagmi-swift/hooks/use-token.html) — fetch token metadata
- [UseReadContract](/wagmi-swift/hooks/use-read-contract.html) — read any contract function
```

**Hook categories in sidebar (52 hooks total):**

**Connection (10):** UseAccount, UseConnect, UseDisconnect, UseReconnect, UseConnection, UseConnections, UseConfig, UseChainId, UseChains, UseConnectors

**Account & Chain (3):** UseSwitchAccount, UseSwitchConnection, UseSwitchChain

**Client (4):** UsePublicClient, UseClient, UseWalletClient, UseConnectorClient

**Balance & Token (3):** UseBalance, UseToken, UseTokenBalance

**Block (4):** UseBlock, UseBlockNumber, UseBlockTransactionCount, UseBlobBaseFee

**Contract Read (5):** UseReadContract, UseReadContracts, UseCall, UseBytecode, UseStorageAt, UseContractEvents

**Contract Write (3):** UseSendTransaction, UseWriteContract, UseDeployContract, UseSimulateContract

**Transaction (4):** UseTransaction, UseTransactionReceipt, UseTransactionCount, UseTransactionConfirmations

**Gas & Fees (5):** UseGasPrice, UseEstimateGas, UseEstimateFeesPerGas, UseEstimateMaxPriorityFeePerGas, UseFeeHistory

**ENS (5):** UseEnsName, UseEnsAddress, UseEnsAvatar, UseEnsResolver, UseEnsText

**Signing (5):** UseSignMessage, UseSignTransaction, UseSignTypedData, UseVerifyMessage, UseVerifyTypedData

**Watch/Stream (4):** UseWatchBlockNumber, UseWatchBlocks, UseWatchContractEvent, UseWatchPendingTransactions

**EIP-5792 (4):** UseSendCalls, UseCallsStatus, UseWaitForCallsStatus, UseShowCallsStatus

**Other (2):** UsePrepareTransactionRequest, UseProof, UseWatchAsset

### Section 5: Miscellaneous (2 pages)

| Page | File | Content |
|------|------|---------|
| FAQ | `wagmi-swift/faq.html` | Common questions: SwiftUI vs UIKit, minimum iOS version, testing with MockConnector, Xcode setup |
| Errors | `wagmi-swift/errors.html` | All error types: ConfigError, ConnectorError, StorageError, TokenError with descriptions |

---

## Implementation Phases

### Phase 1: Shared Layout & Navigation System

**Files:**
- `wagmi-swift/shared-styles.css` — Extract CSS from existing `wagmi-swift.html` into shared stylesheet
- `wagmi-swift/shared.js` — Theme toggle, sidebar active state, code tab switching

**Tasks:**
- [ ] Extract the design system (CSS custom properties, code blocks, sidebar, nav bar, pager, tip boxes, steps) into `shared-styles.css`
- [ ] Extract JS (theme toggle, tab switching) into `shared.js`
- [ ] Update `wagmi-swift.html` to use the shared assets
- [ ] Create a sidebar navigation template that all pages use — with all sections and links
- [ ] Each page includes `shared-styles.css` + `shared.js` and renders sidebar with correct active state
- [ ] Add Previous/Next pager links at the bottom of each page

### Phase 2: Introduction Pages (4 pages)

- [ ] `wagmi-swift/why.html` — Why wagmi-swift (DX, performance, features, ecosystem)
- [ ] `wagmi-swift/installation.html` — SPM install (Package.swift tab + Xcode tab), platform requirements, Swift version
- [ ] `wagmi-swift/comparisons.html` — Feature matrix comparing wagmi-swift vs alternatives
- [ ] Update `wagmi-swift.html` sidebar links to point to real pages

### Phase 3: Guide Pages (7 pages)

- [ ] `wagmi-swift/guides/connect-wallet.html` — Numbered steps: configure connectors → present connector list → handle connection → show account
- [ ] `wagmi-swift/guides/send-transaction.html` — Prepare → send → wait for receipt flow
- [ ] `wagmi-swift/guides/read-contract.html` — Single reads, batch reads, function signatures
- [ ] `wagmi-swift/guides/write-contract.html` — Simulate → write pattern
- [ ] `wagmi-swift/guides/sign-message.html` — EIP-191 and EIP-712 signing + verification
- [ ] `wagmi-swift/guides/ens.html` — Name resolution, avatars, text records
- [ ] `wagmi-swift/guides/error-handling.html` — Error types, `do/catch` patterns, user-facing error messages

### Phase 4: Configuration Pages (4 pages)

- [ ] `wagmi-swift/config/wagmi-config.html` — Full WagmiConfig API reference
- [ ] `wagmi-swift/config/chains.html` — Available chains, adding custom chains
- [ ] `wagmi-swift/config/connectors.html` — Connector protocol, WalletConnect setup, Coinbase setup, MockConnector for testing
- [ ] `wagmi-swift/config/storage.html` — Storage protocols, UserDefaults vs Keychain

### Phase 5: Hook Reference Pages (52 pages)

Build hook pages in category order. Each page follows the hook template above with content sourced from the actual Swift source files.

- [ ] Connection hooks (10 pages)
- [ ] Account & Chain hooks (3 pages)
- [ ] Client hooks (4 pages)
- [ ] Balance & Token hooks (3 pages)
- [ ] Block hooks (4 pages)
- [ ] Contract Read hooks (5 pages)
- [ ] Contract Write hooks (4 pages)
- [ ] Transaction hooks (4 pages)
- [ ] Gas & Fees hooks (5 pages)
- [ ] ENS hooks (5 pages)
- [ ] Signing hooks (5 pages)
- [ ] Watch/Stream hooks (4 pages)
- [ ] EIP-5792 hooks (4 pages)
- [ ] Other hooks (3 pages)

### Phase 6: Miscellaneous & Polish

- [ ] `wagmi-swift/faq.html` — FAQ page
- [ ] `wagmi-swift/errors.html` — Error reference
- [ ] Update `index.html` project link to point to `wagmi-swift.html`
- [ ] Verify all sidebar links work across all pages
- [ ] Verify all Previous/Next pager links work
- [ ] Test dark/light mode on all pages

---

## Technical Considerations

**Static HTML approach:** The site uses static HTML files with Tailwind CDN and shared CSS/JS — no build step required. This keeps it simple and deployable to GitHub Pages, Vercel, or any static host.

**Code examples source of truth:** All code examples in the docs should reflect the actual API from the wagmi-swift source at `/Users/zackshapiro/backseats/evm-ios/wagmi-swift/Sources/Wagmi/`. The hooks use `@Observable` classes with `fetch()` / `reset()` methods and observable `data`, `isLoading`, `error` properties.

**Sidebar consistency:** Every page shares the same sidebar navigation. The active state is determined by the current URL/page. The sidebar should list all 52 hooks alphabetically within their category groupings.

**wagmi.sh style conventions to follow:**
- Professional, direct tone — no humor
- 1-3 sentence descriptions per parameter/property
- Code examples always show config setup alongside hook usage (file-name tabs)
- Three states referenced: loading, error, success
- Tip boxes for important notes (Swift concurrency, platform requirements)
- Warning boxes for common pitfalls
- Previous/Next pager at the bottom of every page

## Acceptance Criteria

- [ ] All 69 pages render correctly with dark/light mode
- [ ] Sidebar navigation works across all pages with correct active states
- [ ] Every hook page has Import, Usage, Parameters, Return Type, and Methods sections
- [ ] Code examples are accurate to the actual wagmi-swift API
- [ ] Previous/Next pager links connect all pages in logical order
- [ ] The site visually matches the VitePress-style design from the existing `wagmi-swift.html`
- [ ] Mobile responsive (sidebar hidden on mobile, matching existing behavior)

## Dependencies & Risks

- **Content accuracy:** Code examples must match the actual Swift API. The hooks use `@Observable` + `@MainActor` patterns, not React-style hooks — examples must reflect this.
- **Volume:** 52 hook pages is significant. Consider a templating approach or script to generate boilerplate from source code.
- **viem-swift dependency:** Some types (Chain, Address, PublicClient, etc.) come from viem-swift. The docs should link to viem-swift docs for those types.

## Open Questions (from SpecFlow Analysis)

These should be resolved before or during Phase 1:

1. **Mobile navigation:** Current sidebar is `hidden md:block` with no hamburger menu. 69 pages with zero mobile nav. → Add hamburger menu + slide-out sidebar in Phase 1.
2. **Code tab switching JS is missing:** Existing page renders tabs but clicking them does nothing. Must be implemented in `shared.js`.
3. **Absolute vs. relative paths:** Pages at 3 directory depths need consistent asset/link paths. Root-relative (`/wagmi-swift/shared-styles.css`) recommended if deployment supports it.
4. **Top nav destinations:** "Docs" (active), "API" (→ hooks section?), "Examples" (→ GitHub examples?), "GitHub" (→ repo). Define before Phase 1.
5. **Hook naming in sidebar:** Use PascalCase (`UseAccount`) since this is Swift, not camelCase (`useAccount`).
6. **Missing Transports page:** Add `wagmi-swift/config/transports.html` to Configuration section — existing sidebar references it and Getting Started uses `.http()`.
7. **Missing UseWaitForTransactionReceipt:** Verify if this hook exists in the codebase. If so, add to Transaction hooks. The Send Transaction guide references it.
8. **Hook count:** Actual enumerated hooks = ~64. Update sidebar and page count accordingly.
9. **WagmiProvider docs:** The Getting Started Quick Start uses `WagmiProvider` but there is no dedicated page. Add as subsection of WagmiConfig or its own page.

## Deferred to Later Versions

- Search (`Cmd+K` style) — wagmi.sh has it but defer for v1
- Right-side "On This Page" table of contents
- Collapsible sidebar categories
- Copy-to-clipboard on code blocks
- SEO metadata / Open Graph tags
- Documentation versioning
- Analytics

## References

- Existing page: `wagmi-swift.html` (Getting Started, VitePress-style design)
- wagmi.sh docs: Structure reference for navigation, hook page template, guide format
- wagmi-swift source: `/Users/zackshapiro/backseats/evm-ios/wagmi-swift/Sources/Wagmi/`
- viem-swift docs: `viem-swift.html` (existing companion docs page)
