registerPages({
  '/hooks/UseBytecode': {
    title: 'UseBytecode',
    content: `
      <h1>UseBytecode</h1>
      <p class="subtitle">Fetch the deployed bytecode of a contract.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">BytecodeView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">BytecodeView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> bytecode = <span class="code-type">UseBytecode</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> bytecode.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> data = bytecode.data {
                <span class="code-type">Text</span>(<span class="code-string">"Bytecode size: \\(data.count) bytes"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> bytecode.<span class="code-func">fetch</span>(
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Data?</code></td><td>The contract bytecode.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(address:block:)</code></h3>
      <p>Fetches the bytecode deployed at the given address.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">address</span>: <span class="code-type">String</span>,
    <span class="code-property">block</span>: <span class="code-type">BlockTag</span>? = <span class="code-keyword">nil</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseBlockTransactionCount">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseBlockTransactionCount</span>
        </a>
        <a href="#/hooks/UseCall" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseCall &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseCall': {
    title: 'UseCall',
    content: `
      <h1>UseCall</h1>
      <p class="subtitle">Execute a raw <code class="code-inline">eth_call</code> against the network.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">CallView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">CallView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> call = <span class="code-type">UseCall</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> call.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> result = call.data {
                <span class="code-type">Text</span>(<span class="code-string">"Result: \\(result.hexEncodedString())"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> call.<span class="code-func">fetch</span>(
                <span class="code-property">to</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
                <span class="code-property">data</span>: <span class="code-string">"0x06fdde03"</span> <span class="code-comment">// name()</span>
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Data?</code></td><td>The raw return data from the call.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(to:data:block:)</code></h3>
      <p>Executes an <code class="code-inline">eth_call</code> with the given parameters.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">to</span>: <span class="code-type">String</span>,
    <span class="code-property">data</span>: <span class="code-type">String</span>,
    <span class="code-property">block</span>: <span class="code-type">BlockTag</span>? = <span class="code-keyword">nil</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseBytecode">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseBytecode</span>
        </a>
        <a href="#/hooks/UseContractEvents" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseContractEvents &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseContractEvents': {
    title: 'UseContractEvents',
    content: `
      <h1>UseContractEvents</h1>
      <p class="subtitle">Fetch historical contract event logs.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">ContractEventsView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">ContractEventsView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> events = <span class="code-type">UseContractEvents</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> events.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> logs = events.data {
                <span class="code-type">Text</span>(<span class="code-string">"Found \\(logs.count) events"</span>)
                <span class="code-type">ForEach</span>(logs.prefix(<span class="code-number">5</span>), <span class="code-property">id</span>: \\.transactionHash) { log <span class="code-keyword">in</span>
                    <span class="code-type">Text</span>(log.transactionHash ?? <span class="code-string">"unknown"</span>)
                        .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                }
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> events.<span class="code-func">fetch</span>(
                <span class="code-property">address</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
                <span class="code-property">event</span>: <span class="code-string">"Transfer(address,address,uint256)"</span>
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">[Log]?</code></td><td>Array of matching event logs.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(address:event:fromBlock:toBlock:)</code></h3>
      <p>Fetches event logs matching the given filter criteria.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">address</span>: <span class="code-type">String</span>,
    <span class="code-property">event</span>: <span class="code-type">String</span>,
    <span class="code-property">fromBlock</span>: <span class="code-type">BlockTag</span>? = <span class="code-keyword">nil</span>,
    <span class="code-property">toBlock</span>: <span class="code-type">BlockTag</span>? = <span class="code-keyword">nil</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseCall">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseCall</span>
        </a>
        <a href="#/hooks/UseReadContract" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseReadContract &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseReadContract': {
    title: 'UseReadContract',
    content: `
      <h1>UseReadContract</h1>
      <p class="subtitle">Read a smart contract function using a human-readable signature.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">ReadContractView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">ReadContractView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> readContract = <span class="code-type">UseReadContract</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> readContract.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> result = readContract.data {
                <span class="code-type">Text</span>(<span class="code-string">"Balance: \\(result[<span class="code-number">0</span>])"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-comment">// Read balanceOf for an address on USDC</span>
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> readContract.<span class="code-func">fetch</span>(
                <span class="code-property">address</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
                <span class="code-property">functionSignature</span>: <span class="code-string">"balanceOf(address)"</span>,
                <span class="code-property">args</span>: [.<span class="code-func">address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>)],
                <span class="code-property">outputTypes</span>: [.<span class="code-property">uint256</span>]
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">[ABIValue]?</code></td><td>Array of decoded return values.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(address:functionSignature:args:outputTypes:)</code></h3>
      <p>Reads a contract function and decodes the return values.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">address</span>: <span class="code-type">String</span>,
    <span class="code-property">functionSignature</span>: <span class="code-type">String</span>,
    <span class="code-property">args</span>: [<span class="code-type">ABIValue</span>] = [],
    <span class="code-property">outputTypes</span>: [<span class="code-type">ABIType</span>] = []
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="callout tip">
        <div class="callout-title">Human-Readable Signatures</div>
        <p>Use Solidity-style function signatures like <code class="code-inline">"balanceOf(address)"</code>. The hook handles selector computation and ABI encoding automatically.</p>
      </div>

      <div class="page-nav">
        <a href="#/hooks/UseContractEvents">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseContractEvents</span>
        </a>
        <a href="#/hooks/UseReadContracts" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseReadContracts &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseReadContracts': {
    title: 'UseReadContracts',
    content: `
      <h1>UseReadContracts</h1>
      <p class="subtitle">Batch multiple contract read calls into a single request.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">BatchReadView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">BatchReadView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> readContracts = <span class="code-type">UseReadContracts</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> readContracts.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> results = readContracts.data {
                <span class="code-type">ForEach</span>(<span class="code-number">0</span>..&lt;results.count, <span class="code-property">id</span>: \\.self) { i <span class="code-keyword">in</span>
                    <span class="code-type">Text</span>(<span class="code-string">"Result \\(i): \\(results[i])"</span>)
                }
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">let</span> usdc = <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> readContracts.<span class="code-func">fetch</span>(<span class="code-property">calls</span>: [
                <span class="code-type">ContractReadCall</span>(
                    <span class="code-property">address</span>: usdc,
                    <span class="code-property">functionSignature</span>: <span class="code-string">"name()"</span>,
                    <span class="code-property">outputTypes</span>: [.<span class="code-property">string</span>]
                ),
                <span class="code-type">ContractReadCall</span>(
                    <span class="code-property">address</span>: usdc,
                    <span class="code-property">functionSignature</span>: <span class="code-string">"symbol()"</span>,
                    <span class="code-property">outputTypes</span>: [.<span class="code-property">string</span>]
                ),
                <span class="code-type">ContractReadCall</span>(
                    <span class="code-property">address</span>: usdc,
                    <span class="code-property">functionSignature</span>: <span class="code-string">"decimals()"</span>,
                    <span class="code-property">outputTypes</span>: [.<span class="code-property">uint8</span>]
                ),
            ])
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">[[ABIValue]]?</code></td><td>Array of decoded results, one per call.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(calls:)</code></h3>
      <p>Executes multiple contract reads in a single batch.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">calls</span>: [<span class="code-type">ContractReadCall</span>]
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseReadContract">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseReadContract</span>
        </a>
        <a href="#/hooks/UseStorageAt" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseStorageAt &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseStorageAt': {
    title: 'UseStorageAt',
    content: `
      <h1>UseStorageAt</h1>
      <p class="subtitle">Read a raw storage slot from a contract.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">StorageView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">StorageView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> storage = <span class="code-type">UseStorageAt</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> storage.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> data = storage.data {
                <span class="code-type">Text</span>(<span class="code-string">"Slot 0: \\(data.hexEncodedString())"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> storage.<span class="code-func">fetch</span>(
                <span class="code-property">address</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
                <span class="code-property">slot</span>: <span class="code-string">"0x0"</span>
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Data?</code></td><td>The raw 32-byte storage value.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(address:slot:block:)</code></h3>
      <p>Reads the storage value at the given slot.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">address</span>: <span class="code-type">String</span>,
    <span class="code-property">slot</span>: <span class="code-type">String</span>,
    <span class="code-property">block</span>: <span class="code-type">BlockTag</span>? = <span class="code-keyword">nil</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseReadContracts">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseReadContracts</span>
        </a>
        <a href="#/hooks/UseDeployContract" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseDeployContract &rarr;</span>
        </a>
      </div>
    `
  }
});
