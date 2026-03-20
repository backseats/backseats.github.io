registerPages({
  '/config/wagmi-config': {
    title: 'WagmiConfig',
    content: `
      <h1>WagmiConfig</h1>
      <p class="subtitle">The central configuration object that manages chains, connectors, and connection state.</p>

      <div class="code-block">
        <div class="code-block-header">Import</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Declaration</h2>
      <div class="code-block">
        <div class="code-block-header">WagmiConfig.swift</div>
        <pre><span class="code-keyword">@Observable</span> <span class="code-keyword">@MainActor</span> <span class="code-keyword">public</span> <span class="code-keyword">final</span> <span class="code-keyword">class</span> <span class="code-type">WagmiConfig</span>: <span class="code-type">Sendable</span></pre>
      </div>

      <h2>Initializer</h2>
      <div class="code-block">
        <div class="code-block-header">WagmiConfig.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">init</span>(
    <span class="code-property">chains</span>: [<span class="code-type">Chain</span>],
    <span class="code-property">connectors</span>: [<span class="code-keyword">any</span> <span class="code-type">Connector</span>] = []
)</pre>
      </div>

      <table>
        <thead>
          <tr><th>Parameter</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">chains</code></td><td><code class="code-inline">[Chain]</code></td><td>The chains your dApp supports. At least one is required.</td></tr>
          <tr><td><code class="code-inline">connectors</code></td><td><code class="code-inline">[any Connector]</code></td><td>The wallet connectors to offer users. Defaults to an empty array.</td></tr>
        </tbody>
      </table>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">chains</code></td><td><code class="code-inline">[Chain]</code></td><td>The configured chains.</td></tr>
          <tr><td><code class="code-inline">connectors</code></td><td><code class="code-inline">[any Connector]</code></td><td>The configured connectors.</td></tr>
          <tr><td><code class="code-inline">status</code></td><td><code class="code-inline">ConnectionStatus</code></td><td>The current connection status.</td></tr>
          <tr><td><code class="code-inline">currentConnector</code></td><td><code class="code-inline">(any Connector)?</code></td><td>The currently active connector, if connected.</td></tr>
          <tr><td><code class="code-inline">currentAddress</code></td><td><code class="code-inline">Address?</code></td><td>The currently connected wallet address.</td></tr>
          <tr><td><code class="code-inline">currentChainId</code></td><td><code class="code-inline">Int?</code></td><td>The chain ID of the active connection.</td></tr>
          <tr><td><code class="code-inline">currentChain</code></td><td><code class="code-inline">Chain?</code></td><td>Computed. The <code class="code-inline">Chain</code> matching <code class="code-inline">currentChainId</code>, or <code class="code-inline">nil</code>.</td></tr>
          <tr><td><code class="code-inline">isConnected</code></td><td><code class="code-inline">Bool</code></td><td>Computed. <code class="code-inline">true</code> when <code class="code-inline">status == .connected</code>.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>

      <h3>connect(connector:chainId:)</h3>
      <p>Connects to a wallet using the specified connector.</p>
      <div class="code-block">
        <div class="code-block-header">WagmiConfig.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">func</span> <span class="code-func">connect</span>(
    <span class="code-property">connector</span>: <span class="code-keyword">any</span> <span class="code-type">Connector</span>,
    <span class="code-property">chainId</span>: <span class="code-type">Int</span>? = <span class="code-keyword">nil</span>
) <span class="code-keyword">async</span> <span class="code-keyword">throws</span> -> <span class="code-type">ConnectorAccount</span></pre>
      </div>

      <h3>disconnect()</h3>
      <p>Disconnects the current wallet session.</p>
      <div class="code-block">
        <div class="code-block-header">WagmiConfig.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">func</span> <span class="code-func">disconnect</span>() <span class="code-keyword">async</span> <span class="code-keyword">throws</span></pre>
      </div>

      <h3>switchChain(chainId:)</h3>
      <p>Requests the connected wallet to switch to a different chain.</p>
      <div class="code-block">
        <div class="code-block-header">WagmiConfig.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">func</span> <span class="code-func">switchChain</span>(
    <span class="code-property">chainId</span>: <span class="code-type">Int</span>
) <span class="code-keyword">async</span> <span class="code-keyword">throws</span></pre>
      </div>

      <h3>reconnect()</h3>
      <p>Attempts to restore a previous wallet session from storage.</p>
      <div class="code-block">
        <div class="code-block-header">WagmiConfig.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">func</span> <span class="code-func">reconnect</span>() <span class="code-keyword">async</span></pre>
      </div>

      <h3>publicClient(chainId:)</h3>
      <p>Returns the cached <code class="code-inline">PublicClient</code> for a given chain.</p>
      <div class="code-block">
        <div class="code-block-header">WagmiConfig.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">func</span> <span class="code-func">publicClient</span>(
    <span class="code-property">chainId</span>: <span class="code-type">Int</span>? = <span class="code-keyword">nil</span>
) -> <span class="code-type">PublicClient</span>?</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Client Caching</div>
        <p><code class="code-inline">PublicClient</code> instances are created once per chain and cached inside <code class="code-inline">WagmiConfig</code>. Multiple hooks reading from the same chain share a single client.</p>
      </div>

      <h2>ConnectionStatus</h2>
      <p>An enum representing the current state of the wallet connection.</p>
      <div class="code-block">
        <div class="code-block-header">ConnectionStatus.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">enum</span> <span class="code-type">ConnectionStatus</span> {
    <span class="code-keyword">case</span> disconnected
    <span class="code-keyword">case</span> connecting
    <span class="code-keyword">case</span> connected
    <span class="code-keyword">case</span> reconnecting
}</pre>
      </div>

      <h2>SwiftUI Integration</h2>
      <p>Pass <code class="code-inline">WagmiConfig</code> into your view hierarchy using the <code class="code-inline">.environment()</code> modifier. Because <code class="code-inline">WagmiConfig</code> is <code class="code-inline">@Observable</code>, any views that read its properties will automatically re-render when state changes.</p>
      <div class="code-block">
        <div class="code-block-header">App.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">@main</span>
<span class="code-keyword">struct</span> <span class="code-type">MyDApp</span>: <span class="code-type">App</span> {
    <span class="code-keyword">let</span> config = <span class="code-type">WagmiConfig</span>(
        <span class="code-property">chains</span>: [.mainnet, .base, .arbitrum],
        <span class="code-property">connectors</span>: [
            <span class="code-type">WalletConnectConnector</span>(<span class="code-property">projectId</span>: <span class="code-string">"YOUR_PROJECT_ID"</span>),
            <span class="code-type">CoinbaseWalletConnector</span>(<span class="code-property">callbackURL</span>: <span class="code-string">"myapp://callback"</span>),
        ]
    )

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">Scene</span> {
        <span class="code-type">WindowGroup</span> {
            <span class="code-type">ContentView</span>()
                .<span class="code-func">environment</span>(config)
        }
    }
}</pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">ContentView.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">ContentView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">if</span> config.isConnected {
            <span class="code-type">Text</span>(<span class="code-string">"Connected to \\(config.currentChain?.name ?? "unknown")"</span>)
        } <span class="code-keyword">else</span> {
            <span class="code-type">Text</span>(<span class="code-string">"Not connected"</span>)
        }
    }
}</pre>
      </div>

      <div class="callout info">
        <div class="callout-title">@Environment vs Hooks</div>
        <p>You can read connection state directly from <code class="code-inline">WagmiConfig</code> via <code class="code-inline">@Environment</code>, but for most use cases the hooks (<code class="code-inline">UseAccount</code>, <code class="code-inline">UseConnect</code>, etc.) provide a more ergonomic API with built-in loading and error state.</p>
      </div>

      <div class="page-nav">
        <a href="#/guides/error-handling">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; Error Handling</span>
        </a>
        <a href="#/config/chains" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Chains &rarr;</span>
        </a>
      </div>
    `
  },

  '/config/chains': {
    title: 'Chains',
    content: `
      <h1>Chains</h1>
      <p class="subtitle">Chain definitions used to configure which networks your dApp supports.</p>

      <div class="code-block">
        <div class="code-block-header">Import</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <div class="callout info">
        <div class="callout-title">Provided by viem-swift</div>
        <p>The <code class="code-inline">Chain</code> type and all built-in chain definitions come from <a href="viem-swift.html">viem-swift</a>. wagmi-swift re-exports them so you can use them directly.</p>
      </div>

      <h2>Built-in Chains</h2>
      <p>wagmi-swift includes the following chain definitions out of the box:</p>
      <table>
        <thead>
          <tr><th>Chain</th><th>Static Property</th><th>Chain ID</th></tr>
        </thead>
        <tbody>
          <tr><td>Ethereum Mainnet</td><td><code class="code-inline">.mainnet</code></td><td><code class="code-inline">1</code></td></tr>
          <tr><td>Sepolia</td><td><code class="code-inline">.sepolia</code></td><td><code class="code-inline">11155111</code></td></tr>
          <tr><td>Base</td><td><code class="code-inline">.base</code></td><td><code class="code-inline">8453</code></td></tr>
          <tr><td>Base Sepolia</td><td><code class="code-inline">.baseSepolia</code></td><td><code class="code-inline">84532</code></td></tr>
          <tr><td>Arbitrum One</td><td><code class="code-inline">.arbitrum</code></td><td><code class="code-inline">42161</code></td></tr>
          <tr><td>Optimism</td><td><code class="code-inline">.optimism</code></td><td><code class="code-inline">10</code></td></tr>
          <tr><td>Polygon</td><td><code class="code-inline">.polygon</code></td><td><code class="code-inline">137</code></td></tr>
          <tr><td>Zora</td><td><code class="code-inline">.zora</code></td><td><code class="code-inline">7777777</code></td></tr>
        </tbody>
      </table>

      <h2>Chain Properties</h2>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">id</code></td><td><code class="code-inline">Int</code></td><td>The unique chain identifier (e.g., <code class="code-inline">1</code> for Ethereum mainnet).</td></tr>
          <tr><td><code class="code-inline">name</code></td><td><code class="code-inline">String</code></td><td>Human-readable chain name (e.g., <code class="code-inline">"Ethereum"</code>).</td></tr>
          <tr><td><code class="code-inline">nativeCurrency</code></td><td><code class="code-inline">Currency</code></td><td>The chain's native currency with <code class="code-inline">name</code>, <code class="code-inline">symbol</code>, and <code class="code-inline">decimals</code>.</td></tr>
        </tbody>
      </table>

      <h3>Currency</h3>
      <div class="code-block">
        <div class="code-block-header">Currency.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">struct</span> <span class="code-type">Currency</span> {
    <span class="code-keyword">public</span> <span class="code-keyword">let</span> name: <span class="code-type">String</span>
    <span class="code-keyword">public</span> <span class="code-keyword">let</span> symbol: <span class="code-type">String</span>
    <span class="code-keyword">public</span> <span class="code-keyword">let</span> decimals: <span class="code-type">Int</span>
}</pre>
      </div>

      <h2>Usage</h2>
      <p>Pass an array of chains when creating your <code class="code-inline">WagmiConfig</code>. The first chain in the array is used as the default.</p>
      <div class="code-block">
        <div class="code-block-header">Config.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">let</span> config = <span class="code-type">WagmiConfig</span>(
    <span class="code-property">chains</span>: [.mainnet, .base, .arbitrum, .optimism]
)</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Default Chain</div>
        <p>The first chain in the array is the default. When a connector doesn't specify a chain ID during connection, the first chain is used.</p>
      </div>

      <h2>Accessing Chain Info</h2>
      <div class="code-block">
        <div class="code-block-header">Example.swift</div>
        <pre><span class="code-keyword">let</span> chain = <span class="code-type">Chain</span>.mainnet

<span class="code-func">print</span>(chain.id)                        <span class="code-comment">// 1</span>
<span class="code-func">print</span>(chain.name)                      <span class="code-comment">// "Ethereum"</span>
<span class="code-func">print</span>(chain.nativeCurrency.symbol)     <span class="code-comment">// "ETH"</span>
<span class="code-func">print</span>(chain.nativeCurrency.decimals)   <span class="code-comment">// 18</span></pre>
      </div>

      <h2>Multiple Chain Example</h2>
      <p>A production dApp might support mainnet plus several L2s:</p>
      <div class="code-block">
        <div class="code-block-header">MultiChainConfig.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">let</span> config = <span class="code-type">WagmiConfig</span>(
    <span class="code-property">chains</span>: [
        .mainnet,      <span class="code-comment">// Ethereum L1</span>
        .base,         <span class="code-comment">// Base L2</span>
        .arbitrum,     <span class="code-comment">// Arbitrum L2</span>
        .optimism,     <span class="code-comment">// Optimism L2</span>
    ],
    <span class="code-property">connectors</span>: [
        <span class="code-type">WalletConnectConnector</span>(<span class="code-property">projectId</span>: <span class="code-string">"YOUR_PROJECT_ID"</span>),
    ]
)

<span class="code-comment">// Check which chains are configured</span>
<span class="code-keyword">for</span> chain <span class="code-keyword">in</span> config.chains {
    <span class="code-func">print</span>(<span class="code-string">"\\(chain.name) (\\(chain.id))"</span>)
}</pre>
      </div>

      <div class="page-nav">
        <a href="#/config/wagmi-config">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; WagmiConfig</span>
        </a>
        <a href="#/config/connectors" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Connectors &rarr;</span>
        </a>
      </div>
    `
  },

  '/config/connectors': {
    title: 'Connectors',
    content: `
      <h1>Connectors</h1>
      <p class="subtitle">Wallet connectors handle the communication between your dApp and wallet applications.</p>

      <div class="code-block">
        <div class="code-block-header">Import</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Connector Protocol</h2>
      <p>All connectors conform to the <code class="code-inline">Connector</code> protocol, which defines the interface for wallet interactions.</p>
      <div class="code-block">
        <div class="code-block-header">Connector.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">protocol</span> <span class="code-type">Connector</span>: <span class="code-type">AnyObject</span>, <span class="code-type">Sendable</span> {
    <span class="code-keyword">var</span> id: <span class="code-type">String</span> { <span class="code-keyword">get</span> }
    <span class="code-keyword">var</span> name: <span class="code-type">String</span> { <span class="code-keyword">get</span> }
    <span class="code-keyword">var</span> status: <span class="code-type">ConnectorStatus</span> { <span class="code-keyword">get</span> }
    <span class="code-keyword">var</span> accounts: [<span class="code-type">Address</span>] { <span class="code-keyword">get</span> }
    <span class="code-keyword">var</span> chainId: <span class="code-type">Int</span>? { <span class="code-keyword">get</span> }
    <span class="code-keyword">var</span> events: <span class="code-type">AsyncStream</span>&lt;<span class="code-type">ConnectorEvent</span>&gt; { <span class="code-keyword">get</span> }

    <span class="code-keyword">func</span> <span class="code-func">connect</span>(<span class="code-property">chainId</span>: <span class="code-type">Int</span>?) <span class="code-keyword">async</span> <span class="code-keyword">throws</span> -> <span class="code-type">ConnectorAccount</span>
    <span class="code-keyword">func</span> <span class="code-func">disconnect</span>() <span class="code-keyword">async</span> <span class="code-keyword">throws</span>
    <span class="code-keyword">func</span> <span class="code-func">switchChain</span>(<span class="code-property">chainId</span>: <span class="code-type">Int</span>) <span class="code-keyword">async</span> <span class="code-keyword">throws</span>
    <span class="code-keyword">func</span> <span class="code-func">isAuthorized</span>() <span class="code-keyword">async</span> -> <span class="code-type">Bool</span>
}</pre>
      </div>

      <h3>Protocol Properties</h3>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">id</code></td><td><code class="code-inline">String</code></td><td>Unique identifier for the connector (e.g., <code class="code-inline">"walletConnect"</code>).</td></tr>
          <tr><td><code class="code-inline">name</code></td><td><code class="code-inline">String</code></td><td>Human-readable name displayed to users (e.g., <code class="code-inline">"WalletConnect"</code>).</td></tr>
          <tr><td><code class="code-inline">status</code></td><td><code class="code-inline">ConnectorStatus</code></td><td>Current status: <code class="code-inline">.connected</code>, <code class="code-inline">.connecting</code>, or <code class="code-inline">.disconnected</code>.</td></tr>
          <tr><td><code class="code-inline">accounts</code></td><td><code class="code-inline">[Address]</code></td><td>The accounts provided by the wallet.</td></tr>
          <tr><td><code class="code-inline">chainId</code></td><td><code class="code-inline">Int?</code></td><td>The chain ID the wallet is currently on.</td></tr>
          <tr><td><code class="code-inline">events</code></td><td><code class="code-inline">AsyncStream&lt;ConnectorEvent&gt;</code></td><td>Stream of events emitted by the connector.</td></tr>
        </tbody>
      </table>

      <h2>ConnectorEvent</h2>
      <div class="code-block">
        <div class="code-block-header">ConnectorEvent.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">enum</span> <span class="code-type">ConnectorEvent</span> {
    <span class="code-keyword">case</span> <span class="code-func">connect</span>(<span class="code-property">chainId</span>: <span class="code-type">Int</span>)
    <span class="code-keyword">case</span> disconnect
    <span class="code-keyword">case</span> <span class="code-func">accountsChanged</span>([<span class="code-type">Address</span>])
    <span class="code-keyword">case</span> <span class="code-func">chainChanged</span>(<span class="code-type">Int</span>)
    <span class="code-keyword">case</span> <span class="code-func">error</span>(<span class="code-type">Error</span>)
}</pre>
      </div>

      <h2>Built-in Connectors</h2>

      <h3>WalletConnectConnector</h3>
      <p>Connects to any WalletConnect-compatible wallet (MetaMask, Rainbow, Trust Wallet, etc.).</p>
      <div class="code-block">
        <div class="code-block-header">WalletConnectSetup.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">let</span> walletConnect = <span class="code-type">WalletConnectConnector</span>(
    <span class="code-property">projectId</span>: <span class="code-string">"YOUR_WALLETCONNECT_PROJECT_ID"</span>
)

<span class="code-keyword">let</span> config = <span class="code-type">WagmiConfig</span>(
    <span class="code-property">chains</span>: [.mainnet, .base],
    <span class="code-property">connectors</span>: [walletConnect]
)</pre>
      </div>

      <div class="callout info">
        <div class="callout-title">WalletConnect Project ID</div>
        <p>You need a WalletConnect project ID from <a href="https://cloud.reown.com">cloud.reown.com</a>. The connector uses the ReownAppKit SDK under the hood.</p>
      </div>

      <h3>CoinbaseWalletConnector</h3>
      <p>Connects to Coinbase Wallet via the Coinbase Wallet SDK.</p>
      <div class="code-block">
        <div class="code-block-header">CoinbaseSetup.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">let</span> coinbase = <span class="code-type">CoinbaseWalletConnector</span>(
    <span class="code-property">callbackURL</span>: <span class="code-string">"myapp://callback"</span>
)

<span class="code-keyword">let</span> config = <span class="code-type">WagmiConfig</span>(
    <span class="code-property">chains</span>: [.mainnet, .base],
    <span class="code-property">connectors</span>: [coinbase]
)</pre>
      </div>

      <div class="callout warning">
        <div class="callout-title">URL Scheme Required</div>
        <p>You must register the callback URL scheme in your app's <code class="code-inline">Info.plist</code> under <code class="code-inline">CFBundleURLSchemes</code> so the Coinbase Wallet app can redirect back to your app.</p>
      </div>

      <h3>MockConnector</h3>
      <p>A test connector for unit tests and SwiftUI previews. Simulates wallet behavior without any external dependencies.</p>
      <div class="code-block">
        <div class="code-block-header">MockSetup.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">let</span> mock = <span class="code-type">MockConnector</span>()

<span class="code-keyword">let</span> config = <span class="code-type">WagmiConfig</span>(
    <span class="code-property">chains</span>: [.mainnet],
    <span class="code-property">connectors</span>: [mock]
)</pre>
      </div>

      <h2>Multiple Connectors</h2>
      <p>You can offer multiple connectors and let users choose their preferred wallet:</p>
      <div class="code-block">
        <div class="code-block-header">MultiConnector.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">let</span> config = <span class="code-type">WagmiConfig</span>(
    <span class="code-property">chains</span>: [.mainnet, .base, .arbitrum],
    <span class="code-property">connectors</span>: [
        <span class="code-type">WalletConnectConnector</span>(<span class="code-property">projectId</span>: <span class="code-string">"YOUR_PROJECT_ID"</span>),
        <span class="code-type">CoinbaseWalletConnector</span>(<span class="code-property">callbackURL</span>: <span class="code-string">"myapp://callback"</span>),
    ]
)

<span class="code-comment">// List available connectors in your UI</span>
<span class="code-keyword">for</span> connector <span class="code-keyword">in</span> config.connectors {
    <span class="code-func">print</span>(<span class="code-string">"\\(connector.name) (\\(connector.id))"</span>)
}</pre>
      </div>

      <h2>Custom Connectors</h2>
      <p>You can create your own connector by conforming to the <code class="code-inline">Connector</code> protocol:</p>
      <div class="code-block">
        <div class="code-block-header">CustomConnector.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">final</span> <span class="code-keyword">class</span> <span class="code-type">MyCustomConnector</span>: <span class="code-type">Connector</span> {
    <span class="code-keyword">let</span> id = <span class="code-string">"myCustom"</span>
    <span class="code-keyword">let</span> name = <span class="code-string">"My Wallet"</span>
    <span class="code-keyword">var</span> status: <span class="code-type">ConnectorStatus</span> = .disconnected
    <span class="code-keyword">var</span> accounts: [<span class="code-type">Address</span>] = []
    <span class="code-keyword">var</span> chainId: <span class="code-type">Int</span>?

    <span class="code-comment">// Implement required methods...</span>
    <span class="code-keyword">func</span> <span class="code-func">connect</span>(<span class="code-property">chainId</span>: <span class="code-type">Int</span>?) <span class="code-keyword">async</span> <span class="code-keyword">throws</span> -> <span class="code-type">ConnectorAccount</span> {
        <span class="code-comment">// Your connection logic</span>
    }

    <span class="code-keyword">func</span> <span class="code-func">disconnect</span>() <span class="code-keyword">async</span> <span class="code-keyword">throws</span> {
        <span class="code-comment">// Your disconnection logic</span>
    }

    <span class="code-keyword">func</span> <span class="code-func">switchChain</span>(<span class="code-property">chainId</span>: <span class="code-type">Int</span>) <span class="code-keyword">async</span> <span class="code-keyword">throws</span> {
        <span class="code-comment">// Your chain switching logic</span>
    }

    <span class="code-keyword">func</span> <span class="code-func">isAuthorized</span>() <span class="code-keyword">async</span> -> <span class="code-type">Bool</span> {
        <span class="code-comment">// Check if previously authorized</span>
        <span class="code-keyword">return</span> <span class="code-keyword">false</span>
    }
}</pre>
      </div>

      <div class="page-nav">
        <a href="#/config/chains">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; Chains</span>
        </a>
        <a href="#/config/storage" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Storage &rarr;</span>
        </a>
      </div>
    `
  },

  '/config/storage': {
    title: 'Storage',
    content: `
      <h1>Storage</h1>
      <p class="subtitle">Storage protocols and implementations for persisting connection state and credentials.</p>

      <div class="code-block">
        <div class="code-block-header">Import</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>InsecureStorage Protocol</h2>
      <p>A protocol for storing non-sensitive string data (e.g., last connected connector ID, preferred chain).</p>
      <div class="code-block">
        <div class="code-block-header">InsecureStorage.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">protocol</span> <span class="code-type">InsecureStorage</span>: <span class="code-type">Sendable</span> {
    <span class="code-keyword">func</span> <span class="code-func">get</span>(<span class="code-keyword">_</span> <span class="code-property">key</span>: <span class="code-type">String</span>) -> <span class="code-type">String</span>?
    <span class="code-keyword">func</span> <span class="code-func">set</span>(<span class="code-keyword">_</span> <span class="code-property">key</span>: <span class="code-type">String</span>, <span class="code-property">value</span>: <span class="code-type">String</span>?)
}</pre>
      </div>

      <h2>SecureStorage Protocol</h2>
      <p>A protocol for storing sensitive binary data (e.g., session tokens, private keys).</p>
      <div class="code-block">
        <div class="code-block-header">SecureStorage.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">protocol</span> <span class="code-type">SecureStorage</span>: <span class="code-type">Sendable</span> {
    <span class="code-keyword">func</span> <span class="code-func">get</span>(<span class="code-keyword">_</span> <span class="code-property">key</span>: <span class="code-type">String</span>) <span class="code-keyword">throws</span> -> <span class="code-type">Data</span>?
    <span class="code-keyword">func</span> <span class="code-func">set</span>(<span class="code-keyword">_</span> <span class="code-property">key</span>: <span class="code-type">String</span>, <span class="code-property">value</span>: <span class="code-type">Data</span>?) <span class="code-keyword">throws</span>
}</pre>
      </div>

      <h2>Built-in Implementations</h2>

      <h3>UserDefaultsStorage</h3>
      <p>An <code class="code-inline">InsecureStorage</code> implementation backed by <code class="code-inline">UserDefaults</code>. All keys are automatically prefixed with <code class="code-inline">"wagmi."</code> to avoid collisions.</p>
      <div class="code-block">
        <div class="code-block-header">UserDefaultsStorage.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">final</span> <span class="code-keyword">class</span> <span class="code-type">UserDefaultsStorage</span>: <span class="code-type">InsecureStorage</span>, <span class="code-type">Sendable</span> {
    <span class="code-keyword">public</span> <span class="code-keyword">init</span>()
}</pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">Example.swift</div>
        <pre><span class="code-keyword">let</span> storage = <span class="code-type">UserDefaultsStorage</span>()

<span class="code-comment">// Stores under "wagmi.lastConnector" in UserDefaults</span>
storage.<span class="code-func">set</span>(<span class="code-string">"lastConnector"</span>, <span class="code-property">value</span>: <span class="code-string">"walletConnect"</span>)

<span class="code-keyword">let</span> value = storage.<span class="code-func">get</span>(<span class="code-string">"lastConnector"</span>)
<span class="code-comment">// value == "walletConnect"</span></pre>
      </div>

      <div class="callout warning">
        <div class="callout-title">Not for Secrets</div>
        <p><code class="code-inline">UserDefaultsStorage</code> is not encrypted. Never use it to store private keys, session tokens, or other sensitive data. Use <code class="code-inline">KeychainStorage</code> instead.</p>
      </div>

      <h3>KeychainStorage</h3>
      <p>A <code class="code-inline">SecureStorage</code> implementation backed by the iOS/macOS Keychain. Data is encrypted at rest by the operating system.</p>
      <div class="code-block">
        <div class="code-block-header">KeychainStorage.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">final</span> <span class="code-keyword">class</span> <span class="code-type">KeychainStorage</span>: <span class="code-type">SecureStorage</span>, <span class="code-type">Sendable</span> {
    <span class="code-keyword">public</span> <span class="code-keyword">init</span>(<span class="code-property">service</span>: <span class="code-type">String</span> = <span class="code-string">"com.wagmi.keychain"</span>)
}</pre>
      </div>

      <table>
        <thead>
          <tr><th>Parameter</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">service</code></td><td><code class="code-inline">String</code></td><td>The Keychain service identifier. Defaults to <code class="code-inline">"com.wagmi.keychain"</code>.</td></tr>
        </tbody>
      </table>

      <div class="code-block">
        <div class="code-block-header">Example.swift</div>
        <pre><span class="code-keyword">let</span> keychain = <span class="code-type">KeychainStorage</span>()

<span class="code-comment">// Store sensitive data</span>
<span class="code-keyword">let</span> sessionData = <span class="code-string">"session-token"</span>.<span class="code-func">data</span>(<span class="code-property">using</span>: .utf8)!
<span class="code-keyword">try</span> keychain.<span class="code-func">set</span>(<span class="code-string">"session"</span>, <span class="code-property">value</span>: sessionData)

<span class="code-comment">// Retrieve sensitive data</span>
<span class="code-keyword">let</span> data = <span class="code-keyword">try</span> keychain.<span class="code-func">get</span>(<span class="code-string">"session"</span>)

<span class="code-comment">// Delete by setting nil</span>
<span class="code-keyword">try</span> keychain.<span class="code-func">set</span>(<span class="code-string">"session"</span>, <span class="code-property">value</span>: <span class="code-keyword">nil</span>)</pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">CustomService.swift</div>
        <pre><span class="code-comment">// Use a custom service identifier for your app</span>
<span class="code-keyword">let</span> keychain = <span class="code-type">KeychainStorage</span>(
    <span class="code-property">service</span>: <span class="code-string">"com.myapp.walletdata"</span>
)</pre>
      </div>

      <h2>StorageError</h2>
      <p>Errors thrown by <code class="code-inline">KeychainStorage</code> when Keychain operations fail.</p>
      <div class="code-block">
        <div class="code-block-header">StorageError.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">enum</span> <span class="code-type">StorageError</span>: <span class="code-type">Error</span> {
    <span class="code-keyword">case</span> <span class="code-func">keychainError</span>(<span class="code-property">status</span>: <span class="code-type">OSStatus</span>)
}</pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">ErrorHandling.swift</div>
        <pre><span class="code-keyword">let</span> keychain = <span class="code-type">KeychainStorage</span>()

<span class="code-keyword">do</span> {
    <span class="code-keyword">let</span> data = <span class="code-keyword">try</span> keychain.<span class="code-func">get</span>(<span class="code-string">"session"</span>)
} <span class="code-keyword">catch</span> <span class="code-type">StorageError</span>.<span class="code-func">keychainError</span>(<span class="code-keyword">let</span> status) {
    <span class="code-func">print</span>(<span class="code-string">"Keychain error: \\(status)"</span>)
}</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Custom Storage</div>
        <p>You can implement your own storage by conforming to <code class="code-inline">InsecureStorage</code> or <code class="code-inline">SecureStorage</code>. For example, you might back insecure storage with SwiftData or a file on disk.</p>
      </div>

      <div class="page-nav">
        <a href="#/config/connectors">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; Connectors</span>
        </a>
        <a href="#/hooks/use-account" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseAccount &rarr;</span>
        </a>
      </div>
    `
  },
});
