registerPages({
  '/faq': {
    title: 'FAQ',
    content: `
      <h1>FAQ</h1>
      <p class="subtitle">Frequently asked questions about wagmi-swift and viem-swift.</p>

      <h2>What iOS/macOS versions are supported?</h2>
      <p>wagmi-swift requires <strong>iOS 17+</strong> and <strong>macOS 14+</strong>. These minimums are set because the library is built on Swift's <code class="code-inline">@Observable</code> macro, which was introduced in these OS versions.</p>

      <h2>Can I use wagmi-swift with UIKit?</h2>
      <p>Yes, but wagmi-swift is designed primarily for SwiftUI. With UIKit, you would observe <code class="code-inline">WagmiConfig</code> changes manually using the Observation framework's <code class="code-inline">withObservationTracking</code> function.</p>
      <div class="code-block">
        <div class="code-block-header">UIKit Example</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Observation</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-func">withObservationTracking</span> {
    <span class="code-comment">// Access observable properties</span>
    <span class="code-keyword">let</span> isConnected = config.state.status == .connected
} <span class="code-property">onChange</span>: {
    <span class="code-comment">// Called when any accessed property changes</span>
    <span class="code-type">DispatchQueue</span>.main.<span class="code-func">async</span> {
        <span class="code-keyword">self</span>.<span class="code-func">updateUI</span>()
    }
}</pre>
      </div>

      <h2>How do I test with MockConnector?</h2>
      <p>Create a <code class="code-inline">MockConnector</code> instance and pass it to <code class="code-inline">WagmiConfig</code>. It simulates wallet connections without needing a real wallet.</p>
      <div class="code-block">
        <div class="code-block-header">Testing with MockConnector</div>
        <pre><span class="code-keyword">let</span> config = <span class="code-type">WagmiConfig</span>(
    <span class="code-property">chains</span>: [.mainnet],
    <span class="code-property">connectors</span>: [<span class="code-type">MockConnector</span>()]
)

<span class="code-keyword">let</span> connect = <span class="code-type">UseConnect</span>(<span class="code-property">config</span>: config)
<span class="code-keyword">try</span> <span class="code-keyword">await</span> connect.<span class="code-func">connect</span>(
    <span class="code-property">connector</span>: config.connectors.<span class="code-property">first</span>!
)</pre>
      </div>

      <h2>Does wagmi-swift support WalletConnect?</h2>
      <p>Yes, via <code class="code-inline">WalletConnectConnector</code> which uses <a href="https://reown.com">ReownAppKit</a>. You need a WalletConnect project ID from <a href="https://cloud.walletconnect.com">cloud.walletconnect.com</a>.</p>
      <div class="code-block">
        <div class="code-block-header">WalletConnect Setup</div>
        <pre><span class="code-keyword">let</span> connector = <span class="code-type">WalletConnectConnector</span>(
    <span class="code-property">projectId</span>: <span class="code-string">"YOUR_PROJECT_ID"</span>
)

<span class="code-keyword">let</span> config = <span class="code-type">WagmiConfig</span>(
    <span class="code-property">chains</span>: [.mainnet, .base],
    <span class="code-property">connectors</span>: [connector]
)</pre>
      </div>

      <h2>What's the relationship between wagmi-swift and viem-swift?</h2>
      <p>wagmi-swift is a higher-level layer built on top of viem-swift. viem-swift provides <code class="code-inline">PublicClient</code> and <code class="code-inline">WalletClient</code> for direct blockchain interaction. wagmi-swift wraps these into reactive hooks with state management for SwiftUI.</p>

      <div class="callout info">
        <div class="callout-title">Architecture</div>
        <p>Think of it like this: <strong>viem-swift</strong> is the transport layer (RPC calls, encoding, signing), and <strong>wagmi-swift</strong> is the UI layer (reactive state, hooks, connectors).</p>
      </div>

      <h2>Can I use viem-swift directly?</h2>
      <p>Yes, wagmi-swift re-exports all viem-swift types via <code class="code-inline">Exports.swift</code>. You can drop down to <code class="code-inline">PublicClient</code> or <code class="code-inline">WalletClient</code> directly when needed.</p>
      <div class="code-block">
        <div class="code-block-header">Using viem-swift directly</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span> <span class="code-comment">// Re-exports viem-swift types</span>

<span class="code-keyword">let</span> client = config.<span class="code-func">getClient</span>(<span class="code-property">chainId</span>: <span class="code-number">1</span>)
<span class="code-keyword">let</span> blockNumber = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getBlockNumber</span>()</pre>
      </div>

      <div class="page-nav">
        <a href="#/hooks/use-wait-for-calls-status">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseWaitForCallsStatus</span>
        </a>
        <a href="#/errors" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Errors &rarr;</span>
        </a>
      </div>
    `
  },

  '/errors': {
    title: 'Errors',
    content: `
      <h1>Errors</h1>
      <p class="subtitle">Reference for all error types thrown by wagmi-swift.</p>

      <h2>ConfigError</h2>
      <p>Errors thrown by <code class="code-inline">WagmiConfig</code> and its associated actions. Conforms to <code class="code-inline">Error</code>, <code class="code-inline">Sendable</code>.</p>
      <div class="code-block">
        <div class="code-block-header">ConfigError.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">enum</span> <span class="code-type">ConfigError</span>: <span class="code-type">Error</span>, <span class="code-type">Sendable</span> {
    <span class="code-keyword">case</span> noConnectorAvailable
    <span class="code-keyword">case</span> notConnected
    <span class="code-keyword">case</span> <span class="code-func">chainNotConfigured</span>(<span class="code-type">Int</span>)
}</pre>
      </div>
      <table>
        <thead>
          <tr><th>Case</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.noConnectorAvailable</code></td><td>Thrown when no connector is available. The connectors array is empty or no connector was specified for the action.</td></tr>
          <tr><td><code class="code-inline">.notConnected</code></td><td>Thrown when an action requires an active wallet connection but the wallet is disconnected.</td></tr>
          <tr><td><code class="code-inline">.chainNotConfigured(Int)</code></td><td>Thrown when trying to use a chain that is not in the config's <code class="code-inline">chains</code> array. The associated value is the chain ID.</td></tr>
        </tbody>
      </table>

      <h2>ConnectorError</h2>
      <p>Errors thrown by wallet connectors during connection and session management.</p>
      <div class="code-block">
        <div class="code-block-header">ConnectorError.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">enum</span> <span class="code-type">ConnectorError</span>: <span class="code-type">Error</span>, <span class="code-type">Sendable</span> {
    <span class="code-keyword">case</span> connectionFailed
    <span class="code-keyword">case</span> userRejected
    <span class="code-keyword">case</span> sessionExpired
    <span class="code-keyword">case</span> chainUnsupported
    <span class="code-keyword">case</span> notConnected
    <span class="code-keyword">case</span> alreadyConnected
}</pre>
      </div>
      <table>
        <thead>
          <tr><th>Case</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.connectionFailed</code></td><td>The wallet connection was rejected or failed due to a network or provider error.</td></tr>
          <tr><td><code class="code-inline">.userRejected</code></td><td>The user explicitly rejected the connection request in their wallet.</td></tr>
          <tr><td><code class="code-inline">.sessionExpired</code></td><td>A previous session is no longer valid and the user must reconnect.</td></tr>
          <tr><td><code class="code-inline">.chainUnsupported</code></td><td>The requested chain is not supported by the connected wallet.</td></tr>
          <tr><td><code class="code-inline">.notConnected</code></td><td>The connector is not in a connected state. Call <code class="code-inline">connect()</code> first.</td></tr>
          <tr><td><code class="code-inline">.alreadyConnected</code></td><td>The connector is already connected. Call <code class="code-inline">disconnect()</code> before reconnecting.</td></tr>
        </tbody>
      </table>

      <h2>StorageError</h2>
      <p>Errors thrown by the persistent storage layer (keychain-backed).</p>
      <div class="code-block">
        <div class="code-block-header">StorageError.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">enum</span> <span class="code-type">StorageError</span>: <span class="code-type">Error</span>, <span class="code-type">Sendable</span> {
    <span class="code-keyword">case</span> <span class="code-func">keychainError</span>(<span class="code-property">status</span>: <span class="code-type">OSStatus</span>)
}</pre>
      </div>
      <table>
        <thead>
          <tr><th>Case</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.keychainError(status:)</code></td><td>A keychain operation failed with the given <code class="code-inline">OSStatus</code> code. Common values: <code class="code-inline">-25299</code> (duplicate item), <code class="code-inline">-25300</code> (item not found).</td></tr>
        </tbody>
      </table>

      <h2>TokenError</h2>
      <p>Errors thrown when fetching ERC-20 token metadata.</p>
      <div class="code-block">
        <div class="code-block-header">TokenError.swift</div>
        <pre><span class="code-keyword">public</span> <span class="code-keyword">enum</span> <span class="code-type">TokenError</span>: <span class="code-type">Error</span>, <span class="code-type">Sendable</span> {
    <span class="code-keyword">case</span> invalidResponse
}</pre>
      </div>
      <table>
        <thead>
          <tr><th>Case</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.invalidResponse</code></td><td>The ERC-20 token metadata response was malformed. The contract may not implement the standard <code class="code-inline">name()</code>, <code class="code-inline">symbol()</code>, or <code class="code-inline">decimals()</code> functions.</td></tr>
        </tbody>
      </table>

      <h2>Error Handling</h2>
      <p>All wagmi-swift errors conform to Swift's <code class="code-inline">Error</code> protocol. Use <code class="code-inline">do</code>/<code class="code-inline">catch</code> inside a <code class="code-inline">Task</code> to handle them in your SwiftUI views.</p>
      <div class="code-block">
        <div class="code-block-header">ErrorHandlingView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">SendView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">@State</span> <span class="code-keyword">private var</span> errorMessage: <span class="code-type">String</span>?

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> sendTx = <span class="code-type">UseSendTransaction</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-type">Button</span>(<span class="code-string">"Send Transaction"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">do</span> {
                        <span class="code-keyword">try</span> <span class="code-keyword">await</span> sendTx.<span class="code-func">sendTransaction</span>(
                            <span class="code-property">to</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
                            <span class="code-property">value</span>: <span class="code-number">1_000_000_000_000_000</span> <span class="code-comment">// 0.001 ETH</span>
                        )
                    } <span class="code-keyword">catch let</span> error <span class="code-keyword">as</span> <span class="code-type">ConfigError</span> {
                        <span class="code-keyword">switch</span> error {
                        <span class="code-keyword">case</span> .notConnected:
                            errorMessage = <span class="code-string">"Please connect your wallet first."</span>
                        <span class="code-keyword">case</span> .<span class="code-func">chainNotConfigured</span>(<span class="code-keyword">let</span> chainId):
                            errorMessage = <span class="code-string">"Chain \\(chainId) is not configured."</span>
                        <span class="code-keyword">case</span> .noConnectorAvailable:
                            errorMessage = <span class="code-string">"No wallet connector available."</span>
                        }
                    } <span class="code-keyword">catch let</span> error <span class="code-keyword">as</span> <span class="code-type">ConnectorError</span> {
                        <span class="code-keyword">switch</span> error {
                        <span class="code-keyword">case</span> .userRejected:
                            errorMessage = <span class="code-string">"Transaction was rejected."</span>
                        <span class="code-keyword">default</span>:
                            errorMessage = <span class="code-string">"Wallet error: \\(error)"</span>
                        }
                    } <span class="code-keyword">catch</span> {
                        errorMessage = <span class="code-string">"Unexpected error: \\(error.localizedDescription)"</span>
                    }
                }
            }

            <span class="code-keyword">if let</span> errorMessage {
                <span class="code-type">Text</span>(errorMessage)
                    .<span class="code-func">foregroundStyle</span>(.red)
                    .<span class="code-func">font</span>(.caption)
            }
        }
    }
}</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Exhaustive Matching</div>
        <p>Because the error types are enums, Swift's exhaustive <code class="code-inline">switch</code> ensures you handle every case. The compiler will warn you if a new case is added in a future version.</p>
      </div>

      <div class="page-nav">
        <a href="#/faq">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; FAQ</span>
        </a>
        <div></div>
      </div>
    `
  }
});
