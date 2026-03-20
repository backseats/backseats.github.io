registerPages({
  '/hooks/UseSwitchAccount': {
    title: 'UseSwitchAccount',
    content: `
      <h1>UseSwitchAccount</h1>
      <p class="subtitle">Switch the active connector and account.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SwitchAccountView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">SwitchAccountView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> switchAccount = <span class="code-type">UseSwitchAccount</span>(<span class="code-property">config</span>: config)
        <span class="code-keyword">let</span> account = <span class="code-type">UseAccount</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> switchAccount.isPending {
                <span class="code-type">ProgressView</span>(<span class="code-string">"Switching..."</span>)
            }

            <span class="code-type">ForEach</span>(config.connectors, <span class="code-property">id</span>: \\.id) { connector <span class="code-keyword">in</span>
                <span class="code-type">Button</span>(connector.name) {
                    <span class="code-type">Task</span> {
                        <span class="code-keyword">try</span> <span class="code-keyword">await</span> switchAccount.<span class="code-func">switchAccount</span>(
                            <span class="code-property">connector</span>: connector
                        )
                    }
                }
            }

            <span class="code-keyword">if let</span> error = switchAccount.error {
                <span class="code-type">Text</span>(error.localizedDescription)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Connector?</code></td><td>The connector that was switched to.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last switch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a switch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">switchAccount(connector:chainId:)</code></h3>
      <p>Switches the active account to the specified connector. Optionally targets a specific chain.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">switchAccount</span>(
    <span class="code-property">connector</span>: <span class="code-type">Connector</span>,
    <span class="code-property">chainId</span>: <span class="code-type">Int</span>? = <span class="code-keyword">nil</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseReconnect">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseReconnect</span>
        </a>
        <a href="#/hooks/UseSwitchChain" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseSwitchChain &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseSwitchChain': {
    title: 'UseSwitchChain',
    content: `
      <h1>UseSwitchChain</h1>
      <p class="subtitle">Switch the active blockchain network.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SwitchChainView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">SwitchChainView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> switchChain = <span class="code-type">UseSwitchChain</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> switchChain.isPending {
                <span class="code-type">ProgressView</span>(<span class="code-string">"Switching chain..."</span>)
            }

            <span class="code-type">Button</span>(<span class="code-string">"Switch to Mainnet"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">try</span> <span class="code-keyword">await</span> switchChain.<span class="code-func">switchChain</span>(
                        <span class="code-property">chainId</span>: <span class="code-number">1</span>
                    )
                }
            }

            <span class="code-type">Button</span>(<span class="code-string">"Switch to Base"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">try</span> <span class="code-keyword">await</span> switchChain.<span class="code-func">switchChain</span>(
                        <span class="code-property">chainId</span>: <span class="code-number">8453</span>
                    )
                }
            }

            <span class="code-keyword">if let</span> error = switchChain.error {
                <span class="code-type">Text</span>(error.localizedDescription)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Chain?</code></td><td>The chain that was switched to.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last switch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a chain switch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">switchChain(chainId:)</code></h3>
      <p>Switches the active chain to the specified chain ID.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">switchChain</span>(
    <span class="code-property">chainId</span>: <span class="code-type">Int</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseSwitchAccount">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseSwitchAccount</span>
        </a>
        <a href="#/hooks/UseSwitchConnection" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseSwitchConnection &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseSwitchConnection': {
    title: 'UseSwitchConnection',
    content: `
      <h1>UseSwitchConnection</h1>
      <p class="subtitle">Switch between active connections.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SwitchConnectionView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">SwitchConnectionView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> switchConnection = <span class="code-type">UseSwitchConnection</span>(<span class="code-property">config</span>: config)
        <span class="code-keyword">let</span> connections = <span class="code-type">UseConnections</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> switchConnection.isPending {
                <span class="code-type">ProgressView</span>(<span class="code-string">"Switching connection..."</span>)
            }

            <span class="code-type">ForEach</span>(connections.data, <span class="code-property">id</span>: \\.connector.id) { connection <span class="code-keyword">in</span>
                <span class="code-type">Button</span>(connection.connector.name) {
                    <span class="code-type">Task</span> {
                        <span class="code-keyword">try</span> <span class="code-keyword">await</span> switchConnection.<span class="code-func">switchConnection</span>(
                            <span class="code-property">connector</span>: connection.connector
                        )
                    }
                }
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Connection?</code></td><td>The connection that was switched to.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last switch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a connection switch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">switchConnection(connector:chainId:)</code></h3>
      <p>Switches to the specified connector's connection, optionally targeting a specific chain.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">switchConnection</span>(
    <span class="code-property">connector</span>: <span class="code-type">Connector</span>,
    <span class="code-property">chainId</span>: <span class="code-type">Int</span>? = <span class="code-keyword">nil</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseSwitchChain">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseSwitchChain</span>
        </a>
        <a href="#/hooks/UseClient" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseClient &rarr;</span>
        </a>
      </div>
    `
  }
});
