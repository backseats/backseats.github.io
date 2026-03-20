registerPages({
  '/hooks/UseClient': {
    title: 'UseClient',
    content: `
      <h1>UseClient</h1>
      <p class="subtitle">Alias for <code class="code-inline">UsePublicClient</code>. Returns a read-only RPC client for the active chain.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">ClientView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">ClientView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> client = <span class="code-type">UseClient</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if let</span> publicClient = client.data {
                <span class="code-type">Text</span>(<span class="code-string">"Connected to chain: \\(publicClient.chain.name)"</span>)
            } <span class="code-keyword">else</span> {
                <span class="code-type">Text</span>(<span class="code-string">"No client available"</span>)
            }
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">PublicClient?</code></td><td>The public client for the active chain.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error if the client could not be created.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether initialization is in progress.</td></tr>
        </tbody>
      </table>

      <div class="callout info">
        <div class="callout-title">Alias</div>
        <p><code class="code-inline">UseClient</code> is a convenience alias for <code class="code-inline">UsePublicClient</code>. They behave identically.</p>
      </div>

      <div class="page-nav">
        <a href="#/hooks/UseSwitchConnection">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseSwitchConnection</span>
        </a>
        <a href="#/hooks/UseConnectorClient" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseConnectorClient &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseConnectorClient': {
    title: 'UseConnectorClient',
    content: `
      <h1>UseConnectorClient</h1>
      <p class="subtitle">Returns a <code class="code-inline">PublicClient</code> for the connected chain via the active connector.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">ConnectorClientView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">ConnectorClientView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> connectorClient = <span class="code-type">UseConnectorClient</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if let</span> client = connectorClient.data {
                <span class="code-type">Text</span>(<span class="code-string">"Connector client chain: \\(client.chain.name)"</span>)
            } <span class="code-keyword">else</span> {
                <span class="code-type">Text</span>(<span class="code-string">"No connector client"</span>)
            }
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">PublicClient?</code></td><td>The public client provided by the active connector.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error if the client could not be created.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether initialization is in progress.</td></tr>
        </tbody>
      </table>

      <div class="page-nav">
        <a href="#/hooks/UseClient">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseClient</span>
        </a>
        <a href="#/hooks/UsePublicClient" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UsePublicClient &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UsePublicClient': {
    title: 'UsePublicClient',
    content: `
      <h1>UsePublicClient</h1>
      <p class="subtitle">Returns a read-only RPC client for the active chain.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">PublicClientView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">PublicClientView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> publicClient = <span class="code-type">UsePublicClient</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if let</span> client = publicClient.data {
                <span class="code-type">Text</span>(<span class="code-string">"Chain: \\(client.chain.name)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"RPC: \\(client.rpcURL.absoluteString)"</span>)
            } <span class="code-keyword">else</span> {
                <span class="code-type">Text</span>(<span class="code-string">"No public client"</span>)
            }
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">PublicClient?</code></td><td>The read-only RPC client for the active chain.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error if the client could not be created.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether initialization is in progress.</td></tr>
        </tbody>
      </table>

      <div class="callout tip">
        <div class="callout-title">Client Caching</div>
        <p><code class="code-inline">PublicClient</code> instances are cached per chain inside <code class="code-inline">WagmiConfig</code>. Multiple hooks reading from the same chain share one client instance.</p>
      </div>

      <div class="page-nav">
        <a href="#/hooks/UseConnectorClient">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseConnectorClient</span>
        </a>
        <a href="#/hooks/UseWalletClient" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseWalletClient &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseWalletClient': {
    title: 'UseWalletClient',
    content: `
      <h1>UseWalletClient</h1>
      <p class="subtitle">Returns a signing client for sending transactions and signing messages.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">WalletClientView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">WalletClientView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> walletClient = <span class="code-type">UseWalletClient</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if let</span> client = walletClient.data {
                <span class="code-type">Text</span>(<span class="code-string">"Wallet client ready"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Chain: \\(client.chain.name)"</span>)
            } <span class="code-keyword">else</span> {
                <span class="code-type">Text</span>(<span class="code-string">"Connect a wallet to get a signing client"</span>)
            }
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">WalletClient?</code></td><td>The signing client for the connected wallet.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error if the client could not be created.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether initialization is in progress.</td></tr>
        </tbody>
      </table>

      <div class="callout warning">
        <div class="callout-title">Requires Connection</div>
        <p><code class="code-inline">UseWalletClient</code> returns <code class="code-inline">nil</code> when no wallet is connected. Always check for a connected account before using this hook.</p>
      </div>

      <div class="page-nav">
        <a href="#/hooks/UsePublicClient">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UsePublicClient</span>
        </a>
        <a href="#/hooks/UseBalance" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseBalance &rarr;</span>
        </a>
      </div>
    `
  }
});
