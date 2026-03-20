registerPages({

  '/hooks/UseAccount': {
    title: 'UseAccount',
    content: `
      <h1>UseAccount</h1>
      <p class="subtitle">Reactive account state &mdash; address, chain, connection status, and active connector.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SwiftUI</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">AccountView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">let</span> account = <span class="code-type">UseAccount</span>(<span class="code-property">config</span>: config)

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">if</span> account.<span class="code-property">isConnected</span> {
            <span class="code-type">Text</span>(<span class="code-string">"Connected: \\(account.address?.hex ?? "")"</span>)
            <span class="code-type">Text</span>(<span class="code-string">"Chain: \\(account.chainId ?? 0)"</span>)
        } <span class="code-keyword">else</span> {
            <span class="code-type">Text</span>(<span class="code-string">"Not connected"</span>)
        }
    }
}</pre>
      </div>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">address</code></td><td><code class="code-inline"><span class="code-type">Address</span>?</code></td><td>The connected account address, or <code class="code-inline">nil</code> if disconnected.</td></tr>
          <tr><td><code class="code-inline">chainId</code></td><td><code class="code-inline"><span class="code-type">Int</span>?</code></td><td>The current chain ID, or <code class="code-inline">nil</code> if disconnected.</td></tr>
          <tr><td><code class="code-inline">chain</code></td><td><code class="code-inline"><span class="code-type">Chain</span>?</code></td><td>The full <code class="code-inline">Chain</code> object for the current chain.</td></tr>
          <tr><td><code class="code-inline">isConnected</code></td><td><code class="code-inline"><span class="code-type">Bool</span></code></td><td><code class="code-inline">true</code> when the account has an active connection.</td></tr>
          <tr><td><code class="code-inline">status</code></td><td><code class="code-inline"><span class="code-type">ConnectionStatus</span></code></td><td>Current status: <code class="code-inline">.connected</code>, <code class="code-inline">.connecting</code>, <code class="code-inline">.reconnecting</code>, or <code class="code-inline">.disconnected</code>.</td></tr>
          <tr><td><code class="code-inline">connector</code></td><td><code class="code-inline">(<span class="code-keyword">any</span> <span class="code-type">Connector</span>)?</code></td><td>The connector used for the active connection.</td></tr>
        </tbody>
      </table>

      <div class="callout info">
        <p><code class="code-inline">UseAccount</code> is purely derived from <code class="code-inline">WagmiConfig</code> state. It has no methods &mdash; it observes and reflects changes made by other hooks like <code class="code-inline">UseConnect</code> and <code class="code-inline">UseDisconnect</code>.</p>
      </div>

      <h2>Related</h2>
      <ul>
        <li><a href="/hooks/UseConnect">UseConnect</a> &mdash; connect a wallet</li>
        <li><a href="/hooks/UseDisconnect">UseDisconnect</a> &mdash; disconnect the active wallet</li>
        <li><a href="/hooks/UseChainId">UseChainId</a> &mdash; current chain ID only</li>
        <li><a href="/hooks/UseConnection">UseConnection</a> &mdash; active connection details</li>
      </ul>

      <div class="page-nav">
        <a href="/configuration/storage" class="prev">Storage</a>
        <a href="/hooks/UseChainId" class="next">UseChainId</a>
      </div>
    `
  },

  '/hooks/UseChainId': {
    title: 'UseChainId',
    content: `
      <h1>UseChainId</h1>
      <p class="subtitle">Reactive current chain ID from the active connection.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SwiftUI</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">ChainIdView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">let</span> chain = <span class="code-type">UseChainId</span>(<span class="code-property">config</span>: config)

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">if</span> <span class="code-keyword">let</span> id = chain.<span class="code-property">chainId</span> {
            <span class="code-type">Text</span>(<span class="code-string">"Chain ID: \\(id)"</span>)
        } <span class="code-keyword">else</span> {
            <span class="code-type">Text</span>(<span class="code-string">"No chain"</span>)
        }
    }
}</pre>
      </div>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">chainId</code></td><td><code class="code-inline"><span class="code-type">Int</span>?</code></td><td>The chain ID of the currently active connection, or <code class="code-inline">nil</code> if disconnected.</td></tr>
        </tbody>
      </table>

      <div class="callout tip">
        <p>If you also need the full <code class="code-inline">Chain</code> object (name, RPC URLs, block explorer), use <a href="/hooks/UseAccount">UseAccount</a> which exposes <code class="code-inline">chain</code>.</p>
      </div>

      <h2>Related</h2>
      <ul>
        <li><a href="/hooks/UseAccount">UseAccount</a> &mdash; full account state including chain</li>
        <li><a href="/hooks/UseChains">UseChains</a> &mdash; all configured chains</li>
      </ul>

      <div class="page-nav">
        <a href="/hooks/UseAccount" class="prev">UseAccount</a>
        <a href="/hooks/UseChains" class="next">UseChains</a>
      </div>
    `
  },

  '/hooks/UseChains': {
    title: 'UseChains',
    content: `
      <h1>UseChains</h1>
      <p class="subtitle">All chains configured in the WagmiConfig.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SwiftUI</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">ChainsView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">let</span> chains = <span class="code-type">UseChains</span>(<span class="code-property">config</span>: config)

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-type">List</span>(chains.<span class="code-property">chains</span>, <span class="code-property">id</span>: \\.<span class="code-property">id</span>) { chain <span class="code-keyword">in</span>
            <span class="code-type">Text</span>(chain.<span class="code-property">name</span>)
        }
    }
}</pre>
      </div>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">chains</code></td><td><code class="code-inline">[<span class="code-type">Chain</span>]</code></td><td>Array of all chains passed to <code class="code-inline">WagmiConfig</code> at creation time.</td></tr>
        </tbody>
      </table>

      <h2>Related</h2>
      <ul>
        <li><a href="/hooks/UseChainId">UseChainId</a> &mdash; the active chain ID</li>
        <li><a href="/hooks/UseConfig">UseConfig</a> &mdash; the full config object</li>
      </ul>

      <div class="page-nav">
        <a href="/hooks/UseChainId" class="prev">UseChainId</a>
        <a href="/hooks/UseConfig" class="next">UseConfig</a>
      </div>
    `
  },

  '/hooks/UseConfig': {
    title: 'UseConfig',
    content: `
      <h1>UseConfig</h1>
      <p class="subtitle">Direct access to the <code class="code-inline">WagmiConfig</code> instance.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SwiftUI</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">ConfigView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">let</span> configHook = <span class="code-type">UseConfig</span>(<span class="code-property">config</span>: config)

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> cfg = configHook.<span class="code-property">config</span>
        <span class="code-type">Text</span>(<span class="code-string">"Chains: \\(cfg.chains.count)"</span>)
    }
}</pre>
      </div>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">config</code></td><td><code class="code-inline"><span class="code-type">WagmiConfig</span></code></td><td>The <code class="code-inline">WagmiConfig</code> instance this hook was initialized with.</td></tr>
        </tbody>
      </table>

      <div class="callout tip">
        <p>Use <code class="code-inline">UseConfig</code> when you need to pass the config to other hooks or access low-level config properties. For most use cases, prefer purpose-built hooks like <code class="code-inline">UseChains</code> or <code class="code-inline">UseAccount</code>.</p>
      </div>

      <h2>Related</h2>
      <ul>
        <li><a href="/hooks/UseChains">UseChains</a> &mdash; configured chains</li>
        <li><a href="/hooks/UseConnectors">UseConnectors</a> &mdash; available connectors</li>
      </ul>

      <div class="page-nav">
        <a href="/hooks/UseChains" class="prev">UseChains</a>
        <a href="/hooks/UseConnect" class="next">UseConnect</a>
      </div>
    `
  },

  '/hooks/UseConnect': {
    title: 'UseConnect',
    content: `
      <h1>UseConnect</h1>
      <p class="subtitle">Reactive wallet connection &mdash; trigger a connect, track pending state, and access the result.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SwiftUI</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">ConnectView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">let</span> connect = <span class="code-type">UseConnect</span>(<span class="code-property">config</span>: config)

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-type">ForEach</span>(connect.<span class="code-property">connectors</span>, <span class="code-property">id</span>: \\.<span class="code-property">id</span>) { connector <span class="code-keyword">in</span>
            <span class="code-type">Button</span>(connector.<span class="code-property">name</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">try</span> <span class="code-keyword">await</span> connect.<span class="code-func">connect</span>(
                        <span class="code-property">connector</span>: connector
                    )
                }
            }
            .<span class="code-func">disabled</span>(connect.<span class="code-property">isPending</span>)
        }

        <span class="code-keyword">if</span> <span class="code-keyword">let</span> error = connect.<span class="code-property">error</span> {
            <span class="code-type">Text</span>(error.<span class="code-property">localizedDescription</span>)
                .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
        }

        <span class="code-keyword">if</span> <span class="code-keyword">let</span> data = connect.<span class="code-property">data</span> {
            <span class="code-type">Text</span>(<span class="code-string">"Connected: \\(data.address.hex)"</span>)
        }
    }
}</pre>
      </div>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline"><span class="code-type">ConnectorAccount</span>?</code></td><td>The account data returned after a successful connection.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline"><span class="code-type">Error</span>?</code></td><td>The error from the last failed connection attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline"><span class="code-type">Bool</span></code></td><td><code class="code-inline">true</code> while a connection attempt is in progress.</td></tr>
          <tr><td><code class="code-inline">connectors</code></td><td><code class="code-inline">[<span class="code-keyword">any</span> <span class="code-type">Connector</span>]</code></td><td>All connectors registered in the config, available for connection.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><code class="code-inline"><span class="code-func">connect</span>(<span class="code-property">connector</span>: <span class="code-keyword">any</span> <span class="code-type">Connector</span>, <span class="code-property">chainId</span>: <span class="code-type">Int</span>? = <span class="code-keyword">nil</span>) <span class="code-keyword">async throws</span></code></td>
            <td>Connect using the given connector. Optionally specify a target chain ID. Sets <code class="code-inline">isPending</code> to <code class="code-inline">true</code> during the attempt, then updates <code class="code-inline">data</code> or <code class="code-inline">error</code>.</td>
          </tr>
          <tr>
            <td><code class="code-inline"><span class="code-func">reset</span>()</code></td>
            <td>Clear <code class="code-inline">data</code> and <code class="code-inline">error</code>, resetting the hook to its initial state.</td>
          </tr>
        </tbody>
      </table>

      <div class="callout warning">
        <p>Always wrap <code class="code-inline">connect</code> in a <code class="code-inline">Task</code> when calling from a button action. The method is <code class="code-inline">async throws</code> and will update <code class="code-inline">error</code> on failure rather than propagating the throw to the caller when used through the hook pattern.</p>
      </div>

      <h2>Related</h2>
      <ul>
        <li><a href="/hooks/UseAccount">UseAccount</a> &mdash; observe account state after connecting</li>
        <li><a href="/hooks/UseDisconnect">UseDisconnect</a> &mdash; disconnect the active wallet</li>
        <li><a href="/hooks/UseConnectors">UseConnectors</a> &mdash; list available connectors</li>
      </ul>

      <div class="page-nav">
        <a href="/hooks/UseConfig" class="prev">UseConfig</a>
        <a href="/hooks/UseConnection" class="next">UseConnection</a>
      </div>
    `
  },

  '/hooks/UseConnection': {
    title: 'UseConnection',
    content: `
      <h1>UseConnection</h1>
      <p class="subtitle">Reactive info about the single active connection &mdash; connector, address, and chain ID.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SwiftUI</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">ConnectionView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">let</span> connection = <span class="code-type">UseConnection</span>(<span class="code-property">config</span>: config)

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">if</span> <span class="code-keyword">let</span> connector = connection.<span class="code-property">connector</span> {
            <span class="code-type">Text</span>(<span class="code-string">"Via: \\(connector.name)"</span>)
        }
        <span class="code-keyword">if</span> <span class="code-keyword">let</span> address = connection.<span class="code-property">address</span> {
            <span class="code-type">Text</span>(<span class="code-string">"Address: \\(address.hex)"</span>)
        }
        <span class="code-keyword">if</span> <span class="code-keyword">let</span> chainId = connection.<span class="code-property">chainId</span> {
            <span class="code-type">Text</span>(<span class="code-string">"Chain: \\(chainId)"</span>)
        }
    }
}</pre>
      </div>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">connector</code></td><td><code class="code-inline">(<span class="code-keyword">any</span> <span class="code-type">Connector</span>)?</code></td><td>The connector for the active connection, or <code class="code-inline">nil</code>.</td></tr>
          <tr><td><code class="code-inline">address</code></td><td><code class="code-inline"><span class="code-type">Address</span>?</code></td><td>The address of the active connection.</td></tr>
          <tr><td><code class="code-inline">chainId</code></td><td><code class="code-inline"><span class="code-type">Int</span>?</code></td><td>The chain ID of the active connection.</td></tr>
        </tbody>
      </table>

      <div class="callout info">
        <p><code class="code-inline">UseConnection</code> gives you the single active connection. If you need all connections (e.g., multi-wallet setups), use <a href="/hooks/UseConnections">UseConnections</a> instead.</p>
      </div>

      <h2>Related</h2>
      <ul>
        <li><a href="/hooks/UseConnections">UseConnections</a> &mdash; all active connections</li>
        <li><a href="/hooks/UseAccount">UseAccount</a> &mdash; full account state</li>
        <li><a href="/hooks/UseConnect">UseConnect</a> &mdash; initiate a connection</li>
      </ul>

      <div class="page-nav">
        <a href="/hooks/UseConnect" class="prev">UseConnect</a>
        <a href="/hooks/UseConnections" class="next">UseConnections</a>
      </div>
    `
  },

  '/hooks/UseConnections': {
    title: 'UseConnections',
    content: `
      <h1>UseConnections</h1>
      <p class="subtitle">Reactive array of all active connections.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SwiftUI</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">ConnectionsView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">let</span> connections = <span class="code-type">UseConnections</span>(<span class="code-property">config</span>: config)

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-type">List</span>(connections.<span class="code-property">connections</span>, <span class="code-property">id</span>: \\.<span class="code-property">connector</span>.<span class="code-property">id</span>) { conn <span class="code-keyword">in</span>
            <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .<span class="code-property">leading</span>) {
                <span class="code-type">Text</span>(conn.<span class="code-property">connector</span>.<span class="code-property">name</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Chain: \\(conn.chainId)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
            }
        }
    }
}</pre>
      </div>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">connections</code></td><td><code class="code-inline">[<span class="code-type">Connection</span>]</code></td><td>Array of all active <code class="code-inline">Connection</code> objects. Each contains the connector, accounts, and chain ID.</td></tr>
        </tbody>
      </table>

      <div class="callout tip">
        <p>In most apps there is only one active connection. Use <a href="/hooks/UseConnection">UseConnection</a> for the simpler single-connection case.</p>
      </div>

      <h2>Related</h2>
      <ul>
        <li><a href="/hooks/UseConnection">UseConnection</a> &mdash; single active connection</li>
        <li><a href="/hooks/UseConnectors">UseConnectors</a> &mdash; available (not necessarily connected) connectors</li>
      </ul>

      <div class="page-nav">
        <a href="/hooks/UseConnection" class="prev">UseConnection</a>
        <a href="/hooks/UseConnectors" class="next">UseConnectors</a>
      </div>
    `
  },

  '/hooks/UseConnectors': {
    title: 'UseConnectors',
    content: `
      <h1>UseConnectors</h1>
      <p class="subtitle">Reactive list of all connectors registered in the config.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SwiftUI</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">ConnectorsView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">let</span> connectors = <span class="code-type">UseConnectors</span>(<span class="code-property">config</span>: config)

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-type">List</span>(connectors.<span class="code-property">connectors</span>, <span class="code-property">id</span>: \\.<span class="code-property">id</span>) { connector <span class="code-keyword">in</span>
            <span class="code-type">HStack</span> {
                <span class="code-type">Text</span>(connector.<span class="code-property">name</span>)
                <span class="code-type">Spacer</span>()
                <span class="code-type">Text</span>(connector.<span class="code-property">type</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">secondary</span>)
            }
        }
    }
}</pre>
      </div>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">connectors</code></td><td><code class="code-inline">[<span class="code-keyword">any</span> <span class="code-type">Connector</span>]</code></td><td>All connectors registered in the <code class="code-inline">WagmiConfig</code>. This list updates reactively if connectors are added or removed.</td></tr>
        </tbody>
      </table>

      <h2>Related</h2>
      <ul>
        <li><a href="/hooks/UseConnect">UseConnect</a> &mdash; connect using a connector</li>
        <li><a href="/hooks/UseConnections">UseConnections</a> &mdash; currently active connections</li>
      </ul>

      <div class="page-nav">
        <a href="/hooks/UseConnections" class="prev">UseConnections</a>
        <a href="/hooks/UseDisconnect" class="next">UseDisconnect</a>
      </div>
    `
  },

  '/hooks/UseDisconnect': {
    title: 'UseDisconnect',
    content: `
      <h1>UseDisconnect</h1>
      <p class="subtitle">Reactive wallet disconnection &mdash; trigger a disconnect and track its status.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SwiftUI</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">DisconnectView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">let</span> disconnect = <span class="code-type">UseDisconnect</span>(<span class="code-property">config</span>: config)

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-type">Button</span>(<span class="code-string">"Disconnect"</span>) {
            <span class="code-type">Task</span> {
                <span class="code-keyword">try</span> <span class="code-keyword">await</span> disconnect.<span class="code-func">disconnect</span>()
            }
        }
        .<span class="code-func">disabled</span>(disconnect.<span class="code-property">isPending</span>)

        <span class="code-keyword">if</span> <span class="code-keyword">let</span> error = disconnect.<span class="code-property">error</span> {
            <span class="code-type">Text</span>(error.<span class="code-property">localizedDescription</span>)
                .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
        }
    }
}</pre>
      </div>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline"><span class="code-type">Error</span>?</code></td><td>The error from the last failed disconnect attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline"><span class="code-type">Bool</span></code></td><td><code class="code-inline">true</code> while a disconnect is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><code class="code-inline"><span class="code-func">disconnect</span>() <span class="code-keyword">async throws</span></code></td>
            <td>Disconnect the active connection. Sets <code class="code-inline">isPending</code> to <code class="code-inline">true</code> during the operation, then clears connection state or sets <code class="code-inline">error</code>.</td>
          </tr>
          <tr>
            <td><code class="code-inline"><span class="code-func">reset</span>()</code></td>
            <td>Clear <code class="code-inline">error</code> and reset the hook to its initial state.</td>
          </tr>
        </tbody>
      </table>

      <h2>Related</h2>
      <ul>
        <li><a href="/hooks/UseConnect">UseConnect</a> &mdash; connect a wallet</li>
        <li><a href="/hooks/UseAccount">UseAccount</a> &mdash; observe account state</li>
      </ul>

      <div class="page-nav">
        <a href="/hooks/UseConnectors" class="prev">UseConnectors</a>
        <a href="/hooks/UseReconnect" class="next">UseReconnect</a>
      </div>
    `
  },

  '/hooks/UseReconnect': {
    title: 'UseReconnect',
    content: `
      <h1>UseReconnect</h1>
      <p class="subtitle">Reconnect previously active connections on app launch.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SwiftUI</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">AppRootView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">let</span> reconnect = <span class="code-type">UseReconnect</span>(<span class="code-property">config</span>: config)

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-type">ContentView</span>()
            .<span class="code-func">task</span> {
                <span class="code-keyword">await</span> reconnect.<span class="code-func">reconnect</span>()
            }
    }
}</pre>
      </div>

      <div class="callout tip">
        <p>Call <code class="code-inline">reconnect()</code> early in your app lifecycle &mdash; typically in a <code class="code-inline">.task</code> modifier on your root view. This restores wallet sessions from storage so users don't have to reconnect manually each launch.</p>
      </div>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline"><span class="code-type">Error</span>?</code></td><td>The error from the last failed reconnection attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline"><span class="code-type">Bool</span></code></td><td><code class="code-inline">true</code> while reconnection is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><code class="code-inline"><span class="code-func">reconnect</span>() <span class="code-keyword">async</span></code></td>
            <td>Attempt to reconnect all previously persisted connections. Sets <code class="code-inline">isPending</code> to <code class="code-inline">true</code> during the operation. Does not throw &mdash; failures are captured in <code class="code-inline">error</code>.</td>
          </tr>
          <tr>
            <td><code class="code-inline"><span class="code-func">reset</span>()</code></td>
            <td>Clear <code class="code-inline">error</code> and reset the hook to its initial state.</td>
          </tr>
        </tbody>
      </table>

      <div class="callout info">
        <p>Unlike <code class="code-inline">UseConnect</code>, the <code class="code-inline">reconnect()</code> method does not throw. It silently handles failures and stores the error in the <code class="code-inline">error</code> property, since reconnection failures on launch are typically non-critical.</p>
      </div>

      <h2>Related</h2>
      <ul>
        <li><a href="/hooks/UseConnect">UseConnect</a> &mdash; manual wallet connection</li>
        <li><a href="/hooks/UseAccount">UseAccount</a> &mdash; observe reconnected account state</li>
        <li><a href="/hooks/UseDisconnect">UseDisconnect</a> &mdash; disconnect</li>
      </ul>

      <div class="page-nav">
        <a href="/hooks/UseDisconnect" class="prev">UseDisconnect</a>
        <a href="/hooks/UseSwitchAccount" class="next">UseSwitchAccount</a>
      </div>
    `
  },

});
