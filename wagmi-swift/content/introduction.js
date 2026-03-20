registerPages({
  '/getting-started': {
    title: 'Getting Started',
    content: `
      <h1>Getting Started</h1>
      <p class="subtitle">wagmi-swift brings the power of <a href="https://wagmi.sh">wagmi</a> to iOS and macOS &mdash; type-safe, reactive Ethereum interactions built on Swift concurrency.</p>

      <div class="feature-grid">
        <div class="feature-card">
          <h4>Reactive</h4>
          <p>Built on Swift's <code class="code-inline">@Observable</code> macro. Hook state updates drive your SwiftUI views automatically.</p>
        </div>
        <div class="feature-card">
          <h4>Type Safe</h4>
          <p>Addresses, chain IDs, ABI values, and transaction parameters are all strongly typed. The compiler catches mistakes.</p>
        </div>
        <div class="feature-card">
          <h4>Swift Concurrency</h4>
          <p>Every hook uses <code class="code-inline">async</code>/<code class="code-inline">await</code>. No callbacks, no Combine &mdash; just modern Swift.</p>
        </div>
        <div class="feature-card">
          <h4>Wallet Ready</h4>
          <p>WalletConnect and Coinbase Wallet connectors included. Add more by conforming to the <code class="code-inline">Connector</code> protocol.</p>
        </div>
      </div>

      <h2>Overview</h2>
      <p>wagmi-swift is a native Swift port of the <a href="https://wagmi.sh">wagmi</a> React library. It provides reactive hooks for connecting wallets, reading and writing contracts, fetching balances, resolving ENS names, and more &mdash; all adapted for SwiftUI and Swift's concurrency model.</p>
      <p>The library is built on top of <a href="viem-swift.html">viem-swift</a>, which handles the low-level Ethereum client interactions.</p>

      <h2>Quick Start</h2>

      <h3>1. Install the package</h3>
      <p>Add wagmi-swift to your project via Swift Package Manager.</p>
      <div class="code-block">
        <div class="code-block-header">Package.swift</div>
        <pre><span class="code-comment">// swift-tools-version: 6.1</span>
<span class="code-keyword">import</span> <span class="code-type">PackageDescription</span>

<span class="code-keyword">let</span> package = <span class="code-type">Package</span>(
    <span class="code-property">name</span>: <span class="code-string">"MyDApp"</span>,
    <span class="code-property">platforms</span>: [.<span class="code-func">iOS</span>(.<span class="code-property">v17</span>), .<span class="code-func">macOS</span>(.<span class="code-property">v14</span>)],
    <span class="code-property">dependencies</span>: [
        .<span class="code-func">package</span>(
            <span class="code-property">url</span>: <span class="code-string">"https://github.com/backseats/wagmi-swift"</span>,
            <span class="code-property">from</span>: <span class="code-string">"0.1.0"</span>
        ),
    ],
    <span class="code-property">targets</span>: [
        .<span class="code-func">target</span>(
            <span class="code-property">name</span>: <span class="code-string">"MyDApp"</span>,
            <span class="code-property">dependencies</span>: [<span class="code-string">"Wagmi"</span>]
        ),
    ]
)</pre>
      </div>

      <h3>2. Configure wagmi</h3>
      <p>Create a <code class="code-inline">WagmiConfig</code> with your desired chains and connectors.</p>
      <div class="code-block">
        <div class="code-block-header">Config.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">let</span> config = <span class="code-type">WagmiConfig</span>(
    <span class="code-property">chains</span>: [.mainnet, .base, .arbitrum],
    <span class="code-property">connectors</span>: [
        <span class="code-type">WalletConnectConnector</span>(<span class="code-property">projectId</span>: <span class="code-string">"YOUR_PROJECT_ID"</span>),
        <span class="code-type">CoinbaseWalletConnector</span>(<span class="code-property">callbackURL</span>: <span class="code-string">"myapp://callback"</span>),
    ]
)</pre>
      </div>

      <h3>3. Inject into SwiftUI</h3>
      <p>Pass the config into your view hierarchy using SwiftUI's environment.</p>
      <div class="code-block">
        <div class="code-block-header">App.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">@main</span>
<span class="code-keyword">struct</span> <span class="code-type">MyDApp</span>: <span class="code-type">App</span> {
    <span class="code-keyword">let</span> config = <span class="code-type">WagmiConfig</span>(
        <span class="code-property">chains</span>: [.mainnet, .base]
    )

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">Scene</span> {
        <span class="code-type">WindowGroup</span> {
            <span class="code-type">ContentView</span>()
                .<span class="code-func">environment</span>(config)
        }
    }
}</pre>
      </div>

      <h3>4. Use hooks</h3>
      <p>Access wallet state and trigger actions using hooks.</p>
      <div class="code-block">
        <div class="code-block-header">ContentView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">ContentView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> account = <span class="code-type">UseAccount</span>(<span class="code-property">config</span>: config)
        <span class="code-keyword">let</span> connect = <span class="code-type">UseConnect</span>(<span class="code-property">config</span>: config)

        <span class="code-keyword">if</span> account.isConnected {
            <span class="code-type">Text</span>(<span class="code-string">"Connected: \\(account.address?.checksummed ?? "")"</span>)
        } <span class="code-keyword">else</span> {
            <span class="code-type">ForEach</span>(connect.connectors, <span class="code-property">id</span>: \\.id) { connector <span class="code-keyword">in</span>
                <span class="code-type">Button</span>(connector.name) {
                    <span class="code-type">Task</span> {
                        <span class="code-keyword">try</span> <span class="code-keyword">await</span> connect.<span class="code-func">connect</span>(
                            <span class="code-property">connector</span>: connector
                        )
                    }
                }
            }
        }
    }
}</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">@Observable</div>
        <p>wagmi-swift hooks are <code class="code-inline">@Observable</code> classes. When their state changes (e.g., <code class="code-inline">data</code>, <code class="code-inline">isLoading</code>, <code class="code-inline">error</code>), your SwiftUI views re-render automatically.</p>
      </div>

      <h2>What's Next</h2>
      <ul>
        <li><a href="#/guides/connect-wallet">Connect Wallet</a> &mdash; detailed wallet integration patterns</li>
        <li><a href="#/guides/read-contract">Read from Contract</a> &mdash; type-safe contract reads</li>
        <li><a href="#/why">Why wagmi-swift</a> &mdash; understand the motivation</li>
        <li><a href="#/config/wagmi-config">WagmiConfig</a> &mdash; configuration reference</li>
      </ul>

      <div class="page-nav">
        <div></div>
        <a href="#/why" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Why wagmi-swift &rarr;</span>
        </a>
      </div>
    `
  },

  '/why': {
    title: 'Why wagmi-swift',
    content: `
      <h1>Why wagmi-swift</h1>
      <p class="subtitle">A native Swift library for Ethereum that feels like it belongs in the Apple ecosystem.</p>

      <h2>Developer Experience</h2>
      <p>wagmi-swift mirrors the API design of <a href="https://wagmi.sh">wagmi</a>, the most popular React library for Ethereum. If you've used wagmi in a web project, wagmi-swift will feel immediately familiar &mdash; same hook names, same patterns, adapted for SwiftUI.</p>
      <p>Every hook is an <code class="code-inline">@Observable</code> class with reactive state properties (<code class="code-inline">data</code>, <code class="code-inline">isLoading</code>, <code class="code-inline">error</code>) and async action methods (<code class="code-inline">fetch()</code>, <code class="code-inline">connect()</code>, <code class="code-inline">reset()</code>). State changes automatically drive SwiftUI view updates.</p>

      <div class="code-block">
        <div class="code-block-header">BalanceView.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">BalanceView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> balance = <span class="code-type">UseBalance</span>(<span class="code-property">config</span>: config)

        <span class="code-type">Group</span> {
            <span class="code-keyword">if</span> balance.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> data = balance.data {
                <span class="code-type">Text</span>(<span class="code-string">"\\(data.formatted) \\(data.symbol)"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> balance.<span class="code-func">fetch</span>()
        }
    }
}</pre>
      </div>

      <h2>Feature Coverage</h2>
      <p>wagmi-swift ships with 60+ hooks covering the full range of Ethereum interactions:</p>
      <div class="feature-grid">
        <div class="feature-card">
          <h4>Wallet Connection</h4>
          <p>WalletConnect and Coinbase Wallet out of the box, with a protocol for custom connectors.</p>
        </div>
        <div class="feature-card">
          <h4>Contract Interaction</h4>
          <p>Read and write smart contracts with human-readable function signatures and ABI encoding.</p>
        </div>
        <div class="feature-card">
          <h4>ENS</h4>
          <p>Resolve names, addresses, avatars, text records, and resolver contracts.</p>
        </div>
        <div class="feature-card">
          <h4>Signing &amp; Verification</h4>
          <p>EIP-191 messages, EIP-712 typed data, and signature verification.</p>
        </div>
        <div class="feature-card">
          <h4>Real-Time Streaming</h4>
          <p>Watch block numbers, blocks, contract events, and pending transactions via polling.</p>
        </div>
        <div class="feature-card">
          <h4>EIP-5792 Batch Calls</h4>
          <p>Send multiple calls atomically and track their status.</p>
        </div>
      </div>

      <h2>Performance</h2>
      <p>wagmi-swift is built for efficiency:</p>
      <ul>
        <li><strong>Client caching</strong> &mdash; <code class="code-inline">PublicClient</code> instances are cached per chain inside <code class="code-inline">WagmiConfig</code>. Multiple hooks reading from the same chain share one client.</li>
        <li><strong>@MainActor isolation</strong> &mdash; all hooks run on the main actor, eliminating threading overhead and ensuring safe UI updates.</li>
        <li><strong>Minimal dependencies</strong> &mdash; built on <a href="viem-swift.html">viem-swift</a>, which has only three dependencies (BigInt, secp256k1, Keccak).</li>
      </ul>

      <h2>Built on viem-swift</h2>
      <p>wagmi-swift is a higher-level abstraction over <a href="viem-swift.html">viem-swift</a>. While viem-swift gives you direct access to <code class="code-inline">PublicClient</code> and <code class="code-inline">WalletClient</code> actions, wagmi-swift wraps those into reactive hooks with loading/error state management, making them ideal for SwiftUI applications.</p>
      <p>You can always drop down to viem-swift directly when you need lower-level control &mdash; wagmi-swift re-exports all viem-swift types.</p>

      <div class="page-nav">
        <a href="#/getting-started">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; Getting Started</span>
        </a>
        <a href="#/installation" class="next">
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
      <p class="subtitle">Add wagmi-swift to your project using Swift Package Manager.</p>

      <h2>Swift Package Manager</h2>
      <p>Add wagmi-swift as a dependency in your <code class="code-inline">Package.swift</code> file:</p>
      <div class="code-block">
        <div class="code-block-header">Package.swift</div>
        <pre><span class="code-comment">// swift-tools-version: 6.1</span>
<span class="code-keyword">import</span> <span class="code-type">PackageDescription</span>

<span class="code-keyword">let</span> package = <span class="code-type">Package</span>(
    <span class="code-property">name</span>: <span class="code-string">"MyDApp"</span>,
    <span class="code-property">platforms</span>: [
        .<span class="code-func">iOS</span>(.<span class="code-property">v17</span>),
        .<span class="code-func">macOS</span>(.<span class="code-property">v14</span>)
    ],
    <span class="code-property">dependencies</span>: [
        .<span class="code-func">package</span>(
            <span class="code-property">url</span>: <span class="code-string">"https://github.com/backseats/wagmi-swift"</span>,
            <span class="code-property">from</span>: <span class="code-string">"0.1.0"</span>
        )
    ],
    <span class="code-property">targets</span>: [
        .<span class="code-func">target</span>(
            <span class="code-property">name</span>: <span class="code-string">"MyDApp"</span>,
            <span class="code-property">dependencies</span>: [<span class="code-string">"Wagmi"</span>]
        )
    ]
)</pre>
      </div>

      <h2>Xcode</h2>
      <p>You can also add wagmi-swift through the Xcode GUI:</p>
      <ol>
        <li>Open your project in Xcode</li>
        <li>Go to <strong>File &rarr; Add Package Dependencies</strong></li>
        <li>Enter the repository URL: <code class="code-inline">https://github.com/backseats/wagmi-swift</code></li>
        <li>Set the version rule (e.g., &ldquo;Up to Next Major Version&rdquo; from <code class="code-inline">0.1.0</code>)</li>
        <li>Click <strong>Add Package</strong></li>
        <li>Select the <code class="code-inline">Wagmi</code> library and add it to your target</li>
      </ol>

      <div class="callout info">
        <div class="callout-title">Verify Installation</div>
        <p>After adding the package, verify everything is working by adding <code class="code-inline">import Wagmi</code> to any Swift file and building your project.</p>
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
      <p><strong>Swift version:</strong> 6.1 or later is required. wagmi-swift uses <code class="code-inline">@Observable</code>, strict concurrency, and other modern Swift features.</p>

      <h2>Dependencies</h2>
      <p>wagmi-swift depends on <a href="viem-swift.html">viem-swift</a>, which in turn depends on:</p>
      <ul>
        <li><strong>BigInt</strong> &mdash; arbitrary-precision integers for wei values</li>
        <li><strong>swift-secp256k1</strong> &mdash; elliptic curve signing</li>
        <li><strong>CKeccak</strong> &mdash; Keccak-256 hashing</li>
      </ul>
      <p>Optional connector dependencies:</p>
      <ul>
        <li><strong>ReownAppKit</strong> &mdash; for WalletConnect integration</li>
        <li><strong>CoinbaseWalletSDK</strong> &mdash; for Coinbase Wallet integration</li>
      </ul>

      <div class="page-nav">
        <a href="#/why">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; Why wagmi-swift</span>
        </a>
        <a href="#/guides/connect-wallet" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Connect Wallet &rarr;</span>
        </a>
      </div>
    `
  }
});
