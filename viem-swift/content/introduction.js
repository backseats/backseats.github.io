registerPages({
  '/getting-started': {
    title: 'Getting Started',
    content: `
      <h1>Getting Started</h1>
      <p class="subtitle">viem-swift is a native Swift interface for Ethereum, bringing type-safe, async/await-first blockchain interactions to Apple platforms.</p>

      <div class="feature-grid">
        <div class="feature-card">
          <h4>Type Safe</h4>
          <p>Leverage Swift's strong type system with fully typed contract interactions, addresses, and transaction parameters.</p>
        </div>
        <div class="feature-card">
          <h4>Swift Concurrency</h4>
          <p>Built from the ground up with async/await and actors. No callback hell, no Combine chains &mdash; just modern Swift.</p>
        </div>
        <div class="feature-card">
          <h4>Lightweight</h4>
          <p>Minimal dependencies and a focused API surface. No bloated frameworks or unnecessary abstractions.</p>
        </div>
        <div class="feature-card">
          <h4>Cross-Platform</h4>
          <p>Supports iOS 17+, macOS 14+, with watchOS, tvOS, and visionOS support planned.</p>
        </div>
      </div>

      <h2>Overview</h2>
      <p>viem-swift provides a Swift-native way to interact with Ethereum and EVM-compatible chains. Inspired by the <a href="https://viem.sh">viem</a> TypeScript library, it follows the same client/action architecture adapted for Swift's concurrency model.</p>
      <p>The library exposes two primary clients:</p>
      <ul>
        <li><strong>PublicClient</strong> &mdash; for reading blockchain state (balances, blocks, transactions, contract reads)</li>
        <li><strong>WalletClient</strong> &mdash; for sending transactions and signing messages</li>
      </ul>

      <h2>Installation</h2>
      <h3>Swift Package Manager</h3>
      <p>Add viem-swift to your <code class="code-inline">Package.swift</code> dependencies:</p>
      <div class="code-block">
        <div class="code-block-header">Package.swift</div>
        <pre><span class="code-keyword">dependencies</span>: [
    .<span class="code-func">package</span>(<span class="code-property">url</span>: <span class="code-string">"https://github.com/backseats/viem-swift"</span>, <span class="code-property">from</span>: <span class="code-string">"0.1.0"</span>)
]</pre>
      </div>

      <h3>Xcode</h3>
      <p>In Xcode, go to <strong>File &rarr; Add Package Dependencies</strong>, then enter the repository URL:</p>
      <div class="code-block">
        <pre>https://github.com/backseats/viem-swift</pre>
      </div>

      <h2>Quick Start</h2>

      <h3>1. Set Up a Client</h3>
      <p>Create a <code class="code-inline">PublicClient</code> to start reading from the blockchain:</p>
      <div class="code-block">
        <div class="code-block-header">SetupClient.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">ViemSwift</span>

<span class="code-comment">// Create a public client connected to Ethereum mainnet</span>
<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(<span class="code-property">chain</span>: .<span class="code-property">mainnet</span>, <span class="code-property">transport</span>: .<span class="code-func">http</span>())

<span class="code-comment">// Or specify a custom RPC URL</span>
<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(
    <span class="code-property">chain</span>: .<span class="code-property">mainnet</span>,
    <span class="code-property">rpcURL</span>: <span class="code-string">"https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY"</span>
)</pre>
      </div>

      <h3>2. Use Actions</h3>
      <p>Once you have a client, call actions to interact with Ethereum:</p>
      <div class="code-block">
        <div class="code-block-header">UseActions.swift</div>
        <pre><span class="code-keyword">let</span> blockNumber = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getBlockNumber</span>()
<span class="code-func">print</span>(<span class="code-string">"Current block: </span>\(blockNumber)<span class="code-string">"</span>)

<span class="code-keyword">let</span> balance = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getBalance</span>(
    <span class="code-property">address</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>
)
<span class="code-func">print</span>(<span class="code-string">"Balance: </span>\(balance)<span class="code-string"> wei"</span>)</pre>
      </div>

      <h3>Reading Contracts</h3>
      <p>Read data from a deployed smart contract:</p>
      <div class="code-block">
        <div class="code-block-header">ReadContract.swift</div>
        <pre><span class="code-keyword">let</span> result = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">readContract</span>(
    <span class="code-property">address</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
    <span class="code-property">abi</span>: erc20ABI,
    <span class="code-property">functionName</span>: <span class="code-string">"balanceOf"</span>,
    <span class="code-property">args</span>: [<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>]
)</pre>
      </div>

      <h3>Sending Transactions</h3>
      <p>Send a transaction using a <code class="code-inline">WalletClient</code>:</p>
      <div class="code-block">
        <div class="code-block-header">SendTransaction.swift</div>
        <pre><span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>(<span class="code-property">privateKey</span>: <span class="code-string">"0xac0974bec..."</span>)

<span class="code-keyword">let</span> wallet = <span class="code-type">WalletClient</span>(
    <span class="code-property">chain</span>: .<span class="code-property">mainnet</span>,
    <span class="code-property">account</span>: account,
    <span class="code-property">transport</span>: .<span class="code-func">http</span>()
)

<span class="code-keyword">let</span> hash = <span class="code-keyword">try</span> <span class="code-keyword">await</span> wallet.<span class="code-func">sendTransaction</span>(
    <span class="code-property">to</span>: <span class="code-string">"0x70997970C51812dc3A010C7d01b50e0d17dc79C8"</span>,
    <span class="code-property">value</span>: <span class="code-number">1_000_000_000_000_000_000</span> <span class="code-comment">// 1 ETH in wei</span>
)</pre>
      </div>

      <h2>What's Next</h2>
      <ul>
        <li><a href="#/clients/public">Public Client</a> &mdash; learn about reading blockchain state</li>
        <li><a href="#/clients/wallet">Wallet Client</a> &mdash; learn about sending transactions</li>
        <li><a href="#/why">Why viem-swift</a> &mdash; understand the motivation behind viem-swift</li>
        <li><a href="#/installation">Installation</a> &mdash; detailed setup instructions</li>
      </ul>

      <div class="page-nav">
        <div></div>
        <a href="#/why">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Why viem-swift &rarr;</span>
        </a>
      </div>
    `
  },

  '/why': {
    title: 'Why viem-swift',
    content: `
      <h1>Why viem-swift</h1>
      <p class="subtitle">There hasn't been a great native Swift library for Ethereum. viem-swift changes that.</p>

      <h2>The Problem</h2>
      <p>If you're a Swift developer building an app that talks to Ethereum, your options have been limited:</p>
      <ul>
        <li><strong>web3swift</strong> &mdash; A large, Objective-C-era library with a sprawling API surface. It pulls in heavy dependencies, doesn't embrace Swift concurrency, and can be difficult to integrate with modern Swift projects.</li>
        <li><strong>Bridge to JavaScript</strong> &mdash; Some developers embed a JS runtime or use WKWebView to run ethers.js or viem. This works but adds complexity, sacrifices performance, and defeats the purpose of writing native Swift.</li>
        <li><strong>Raw JSON-RPC</strong> &mdash; You can always build URLRequest calls by hand. But you lose type safety, have to manage hex encoding/decoding yourself, and end up writing a lot of boilerplate.</li>
      </ul>
      <p>None of these give you what Swift developers expect: a lightweight, type-safe, async/await-first library that feels like it belongs in the ecosystem.</p>

      <h2>The Solution</h2>
      <p>viem-swift is modeled after <a href="https://viem.sh">viem</a>, the popular TypeScript Ethereum library. It adapts viem's clean client/action architecture to Swift's concurrency model, using actors for thread safety and async/await for every network call.</p>

      <div class="feature-grid">
        <div class="feature-card">
          <h4>Type Safety</h4>
          <p>Addresses, transaction parameters, ABI types, and chain IDs are all strongly typed. The compiler catches mistakes before your code runs.</p>
        </div>
        <div class="feature-card">
          <h4>Swift Concurrency</h4>
          <p><code class="code-inline">PublicClient</code> and <code class="code-inline">WalletClient</code> are actors. Every action is an async function. No callbacks, no Combine, no threading surprises.</p>
        </div>
        <div class="feature-card">
          <h4>Lightweight</h4>
          <p>Only three dependencies: BigInt for large number arithmetic, swift-secp256k1 for elliptic curve signing, and CKeccak for hashing. No kitchen sink.</p>
        </div>
        <div class="feature-card">
          <h4>Cross-Platform Apple Support</h4>
          <p>iOS 17+, macOS 14+ today. watchOS, tvOS, and visionOS support is planned. One library for all Apple platforms.</p>
        </div>
      </div>

      <h2>Comparison with Alternatives</h2>

      <h3>vs. web3swift</h3>
      <p>web3swift is the most established Swift Ethereum library, but it was designed before Swift concurrency existed. It uses synchronous and callback-based patterns, carries a large dependency tree, and its API surface can be overwhelming. viem-swift is built for modern Swift from day one &mdash; actors, async/await, and a focused API.</p>

      <h3>vs. Direct JSON-RPC</h3>
      <p>Writing JSON-RPC calls directly gives you full control, but you're responsible for hex encoding, ABI encoding/decoding, nonce management, gas estimation, and error handling. viem-swift handles all of this while still giving you access to the underlying transport when you need it.</p>

      <div class="code-block">
        <div class="code-block-header">Comparison.swift</div>
        <pre><span class="code-comment">// Direct JSON-RPC: verbose and error-prone</span>
<span class="code-keyword">var</span> request = <span class="code-type">URLRequest</span>(<span class="code-property">url</span>: rpcURL)
request.<span class="code-property">httpMethod</span> = <span class="code-string">"POST"</span>
request.<span class="code-property">httpBody</span> = <span class="code-keyword">try</span> <span class="code-type">JSONSerialization</span>.<span class="code-func">data</span>(<span class="code-property">withJSONObject</span>: [
    <span class="code-string">"jsonrpc"</span>: <span class="code-string">"2.0"</span>,
    <span class="code-string">"method"</span>: <span class="code-string">"eth_getBalance"</span>,
    <span class="code-string">"params"</span>: [address, <span class="code-string">"latest"</span>],
    <span class="code-string">"id"</span>: <span class="code-number">1</span>
])
<span class="code-comment">// ... then parse hex response manually</span>

<span class="code-comment">// viem-swift: one line</span>
<span class="code-keyword">let</span> balance = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getBalance</span>(<span class="code-property">address</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>)</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Familiar API Design</div>
        <p>If you've used viem in TypeScript, viem-swift will feel natural. The client/action pattern and naming conventions are intentionally aligned.</p>
      </div>

      <div class="page-nav">
        <a href="#/getting-started">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; Getting Started</span>
        </a>
        <a href="#/installation">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Installation &rarr;</span>
        </a>
      </div>
    `
  },

  '/installation': {
    title: 'Installation',
    content: `
      <h1>Installation</h1>
      <p class="subtitle">Add viem-swift to your project using Swift Package Manager.</p>

      <h2>Swift Package Manager</h2>
      <p>Add viem-swift as a dependency in your <code class="code-inline">Package.swift</code> file:</p>
      <div class="code-block">
        <div class="code-block-header">Package.swift</div>
        <pre><span class="code-comment">// swift-tools-version: 6.1</span>
<span class="code-keyword">import</span> <span class="code-type">PackageDescription</span>

<span class="code-keyword">let</span> package = <span class="code-type">Package</span>(
    <span class="code-property">name</span>: <span class="code-string">"MyApp"</span>,
    <span class="code-property">platforms</span>: [
        .<span class="code-func">iOS</span>(.<span class="code-property">v17</span>),
        .<span class="code-func">macOS</span>(.<span class="code-property">v14</span>)
    ],
    <span class="code-property">dependencies</span>: [
        .<span class="code-func">package</span>(
            <span class="code-property">url</span>: <span class="code-string">"https://github.com/backseats/viem-swift"</span>,
            <span class="code-property">from</span>: <span class="code-string">"0.1.0"</span>
        )
    ],
    <span class="code-property">targets</span>: [
        .<span class="code-func">target</span>(
            <span class="code-property">name</span>: <span class="code-string">"MyApp"</span>,
            <span class="code-property">dependencies</span>: [<span class="code-string">"ViemSwift"</span>]
        )
    ]
)</pre>
      </div>

      <h2>Xcode</h2>
      <p>You can also add viem-swift through the Xcode GUI:</p>
      <ol>
        <li>Open your project in Xcode</li>
        <li>Go to <strong>File &rarr; Add Package Dependencies</strong></li>
        <li>Enter the repository URL: <code class="code-inline">https://github.com/backseats/viem-swift</code></li>
        <li>Set the version rule (e.g., "Up to Next Major Version" from <code class="code-inline">0.1.0</code>)</li>
        <li>Click <strong>Add Package</strong></li>
        <li>Select the <code class="code-inline">ViemSwift</code> library and add it to your target</li>
      </ol>

      <div class="callout info">
        <div class="callout-title">Verify Installation</div>
        <p>After adding the package, verify everything is working by adding <code class="code-inline">import ViemSwift</code> to any Swift file and building your project.</p>
      </div>

      <h2>Platform Requirements</h2>
      <table>
        <thead>
          <tr><th>Platform</th><th>Minimum Version</th><th>Status</th></tr>
        </thead>
        <tbody>
          <tr><td>iOS</td><td>17.0+</td><td>Supported</td></tr>
          <tr><td>macOS</td><td>14.0+</td><td>Supported</td></tr>
          <tr><td>watchOS</td><td>&mdash;</td><td>Planned</td></tr>
          <tr><td>tvOS</td><td>&mdash;</td><td>Planned</td></tr>
          <tr><td>visionOS</td><td>&mdash;</td><td>Planned</td></tr>
        </tbody>
      </table>
      <p><strong>Swift version:</strong> 6.1 or later is required. viem-swift uses strict concurrency checking and modern Swift features.</p>

      <h2>Dependencies</h2>
      <p>viem-swift has a minimal dependency footprint:</p>
      <ul>
        <li><strong><a href="https://github.com/attaswift/BigInt">BigInt</a></strong> (attaswift/BigInt) &mdash; Arbitrary-precision integer arithmetic for handling wei values and large uint256 numbers.</li>
        <li><strong><a href="https://github.com/GigaBitcoin/secp256k1.swift">swift-secp256k1</a></strong> &mdash; Elliptic curve cryptography for Ethereum transaction signing and key management.</li>
        <li><strong>CKeccak</strong> &mdash; Keccak-256 hashing used for Ethereum address derivation and ABI encoding.</li>
      </ul>

      <div class="callout tip">
        <div class="callout-title">No Heavy Frameworks</div>
        <p>Unlike some alternatives, viem-swift does not pull in web frameworks, Objective-C bridging layers, or large cryptography suites. Every dependency is focused and lightweight.</p>
      </div>

      <div class="page-nav">
        <a href="#/why">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; Why viem-swift</span>
        </a>
        <a href="#/platform-support">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Platform Support &rarr;</span>
        </a>
      </div>
    `
  },

  '/platform-support': {
    title: 'Platform Support',
    content: `
      <h1>Platform Support</h1>
      <p class="subtitle">viem-swift targets modern Apple platforms with Swift 6.1+ concurrency features.</p>

      <h2>Supported Platforms</h2>
      <table>
        <thead>
          <tr><th>Platform</th><th>Minimum Version</th><th>Status</th></tr>
        </thead>
        <tbody>
          <tr><td>iOS</td><td>17.0+</td><td>Supported</td></tr>
          <tr><td>macOS</td><td>14.0+</td><td>Supported</td></tr>
          <tr><td>watchOS</td><td>TBD</td><td>Planned</td></tr>
          <tr><td>tvOS</td><td>TBD</td><td>Planned</td></tr>
          <tr><td>visionOS</td><td>TBD</td><td>Planned</td></tr>
        </tbody>
      </table>

      <h2>Swift 6.1+ Requirement</h2>
      <p>viem-swift requires <strong>Swift 6.1</strong> or later. This is a deliberate choice driven by the library's use of modern concurrency features:</p>
      <ul>
        <li><strong>Strict concurrency checking</strong> &mdash; the library compiles with Swift's complete concurrency checking enabled, catching data races at compile time.</li>
        <li><strong>Actors</strong> &mdash; both <code class="code-inline">PublicClient</code> and <code class="code-inline">WalletClient</code> are actors, providing thread-safe state isolation without manual locking.</li>
        <li><strong>Async/await</strong> &mdash; every network call and blockchain interaction uses structured concurrency.</li>
      </ul>

      <div class="code-block">
        <div class="code-block-header">ConcurrencyExample.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">ViemSwift</span>

<span class="code-comment">// PublicClient is an actor — safe to use from any context</span>
<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(<span class="code-property">chain</span>: .<span class="code-property">mainnet</span>, <span class="code-property">transport</span>: .<span class="code-func">http</span>())

<span class="code-comment">// Concurrent reads are safe thanks to actor isolation</span>
<span class="code-keyword">async</span> <span class="code-keyword">let</span> block = client.<span class="code-func">getBlockNumber</span>()
<span class="code-keyword">async</span> <span class="code-keyword">let</span> balance = client.<span class="code-func">getBalance</span>(
    <span class="code-property">address</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>
)

<span class="code-keyword">let</span> (currentBlock, ethBalance) = <span class="code-keyword">try</span> <span class="code-keyword">await</span> (block, balance)</pre>
      </div>

      <h2>Sendable Conformance</h2>
      <p>All public types in viem-swift conform to <code class="code-inline">Sendable</code> where appropriate. This means you can safely pass values like addresses, transaction hashes, and chain configurations across concurrency boundaries without compiler warnings.</p>

      <div class="callout info">
        <div class="callout-title">Actor Isolation</div>
        <p>Because <code class="code-inline">PublicClient</code> and <code class="code-inline">WalletClient</code> are actors, you must use <code class="code-inline">await</code> when calling their methods from outside the actor's isolation context. This is enforced by the compiler and prevents data races.</p>
      </div>

      <div class="callout warning">
        <div class="callout-title">Xcode Version</div>
        <p>Swift 6.1 requires <strong>Xcode 16.3</strong> or later. Make sure your development environment is up to date before adding viem-swift to your project.</p>
      </div>

      <h2>Why Modern Platform Versions?</h2>
      <p>The iOS 17+ and macOS 14+ minimums allow viem-swift to use the latest Foundation networking APIs and Swift concurrency runtime improvements without polyfills or workarounds. This keeps the library lean and ensures the best performance on devices that support it.</p>

      <div class="page-nav">
        <a href="#/installation">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; Installation</span>
        </a>
        <a href="#/clients/public">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Public Client &rarr;</span>
        </a>
      </div>
    `
  }
});
