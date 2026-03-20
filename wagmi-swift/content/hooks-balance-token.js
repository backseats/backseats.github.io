registerPages({
  '/hooks/UseBalance': {
    title: 'UseBalance',
    content: `
      <h1>UseBalance</h1>
      <p class="subtitle">Fetch the native token balance for an address.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">BalanceView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">BalanceView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> balance = <span class="code-type">UseBalance</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> balance.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> data = balance.data {
                <span class="code-type">Text</span>(<span class="code-string">"\\(data.formatted) \\(data.symbol)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Decimals: \\(data.decimals)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
            } <span class="code-keyword">else if let</span> error = balance.error {
                <span class="code-type">Text</span>(error.localizedDescription)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> balance.<span class="code-func">fetch</span>(
                <span class="code-property">address</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>
            )
        }
    }
}</pre>
      </div>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">BalanceResult?</code></td><td>The balance result containing value, decimals, symbol, and formatted string.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h3>BalanceResult</h3>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">value</code></td><td><code class="code-inline">BigUInt</code></td><td>Raw balance in wei.</td></tr>
          <tr><td><code class="code-inline">decimals</code></td><td><code class="code-inline">Int</code></td><td>Number of decimals (18 for ETH).</td></tr>
          <tr><td><code class="code-inline">symbol</code></td><td><code class="code-inline">String</code></td><td>Token symbol (e.g., "ETH").</td></tr>
          <tr><td><code class="code-inline">formatted</code></td><td><code class="code-inline">String</code></td><td>Human-readable balance string.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(address:)</code></h3>
      <p>Fetches the native token balance for the given address.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">address</span>: <span class="code-type">String</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseWalletClient">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseWalletClient</span>
        </a>
        <a href="#/hooks/UseToken" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseToken &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseToken': {
    title: 'UseToken',
    content: `
      <h1>UseToken</h1>
      <p class="subtitle">Fetch ERC-20 token metadata including name, symbol, decimals, and total supply.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">TokenInfoView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">TokenInfoView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> token = <span class="code-type">UseToken</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> token.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> data = token.data {
                <span class="code-type">Text</span>(<span class="code-string">"Name: \\(data.name)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Symbol: \\(data.symbol)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Decimals: \\(data.decimals)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Total Supply: \\(data.totalSupply)"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-comment">// USDC on Ethereum mainnet</span>
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> token.<span class="code-func">fetch</span>(
                <span class="code-property">address</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>
            )
        }
    }
}</pre>
      </div>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">TokenMetadata?</code></td><td>The token metadata.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h3>TokenMetadata</h3>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">name</code></td><td><code class="code-inline">String</code></td><td>Token name (e.g., "USD Coin").</td></tr>
          <tr><td><code class="code-inline">symbol</code></td><td><code class="code-inline">String</code></td><td>Token symbol (e.g., "USDC").</td></tr>
          <tr><td><code class="code-inline">decimals</code></td><td><code class="code-inline">Int</code></td><td>Number of decimals.</td></tr>
          <tr><td><code class="code-inline">totalSupply</code></td><td><code class="code-inline">BigUInt</code></td><td>Total supply in smallest unit.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(address:)</code></h3>
      <p>Fetches metadata for the ERC-20 token at the given contract address.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">address</span>: <span class="code-type">String</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseBalance">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseBalance</span>
        </a>
        <a href="#/hooks/UseTokenBalance" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseTokenBalance &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseTokenBalance': {
    title: 'UseTokenBalance',
    content: `
      <h1>UseTokenBalance</h1>
      <p class="subtitle">Fetch the ERC-20 token balance for an address.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">TokenBalanceView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">TokenBalanceView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> tokenBalance = <span class="code-type">UseTokenBalance</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> tokenBalance.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> data = tokenBalance.data {
                <span class="code-type">Text</span>(<span class="code-string">"\\(data.formatted) \\(data.symbol)"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-comment">// USDC balance for vitalik.eth</span>
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> tokenBalance.<span class="code-func">fetch</span>(
                <span class="code-property">token</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
                <span class="code-property">address</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>
            )
        }
    }
}</pre>
      </div>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">BalanceResult?</code></td><td>The token balance result.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(token:address:)</code></h3>
      <p>Fetches the ERC-20 token balance for the given address.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">token</span>: <span class="code-type">String</span>,
    <span class="code-property">address</span>: <span class="code-type">String</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseToken">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseToken</span>
        </a>
        <a href="#/hooks/UseBlobBaseFee" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseBlobBaseFee &rarr;</span>
        </a>
      </div>
    `
  }
});
