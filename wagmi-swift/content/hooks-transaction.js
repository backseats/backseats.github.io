registerPages({
  '/hooks/UseDeployContract': {
    title: 'UseDeployContract',
    content: `
      <h1>UseDeployContract</h1>
      <p class="subtitle">Deploy a smart contract to the network.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">DeployContractView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">DeployContractView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">let</span> account: <span class="code-type">PrivateKeyAccount</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> deployer = <span class="code-type">UseDeployContract</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> deployer.isPending {
                <span class="code-type">ProgressView</span>(<span class="code-string">"Deploying contract..."</span>)
            } <span class="code-keyword">else if let</span> hash = deployer.data {
                <span class="code-type">Text</span>(<span class="code-string">"Deployed! Tx: \\(hash)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
            } <span class="code-keyword">else if let</span> error = deployer.error {
                <span class="code-type">Text</span>(<span class="code-string">"Error: \\(error.localizedDescription)"</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
            }

            <span class="code-type">Button</span>(<span class="code-string">"Deploy Contract"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">let</span> bytecode = <span class="code-type">Data</span>(<span class="code-property">hex</span>: <span class="code-string">"6080604052..."</span>)
                    <span class="code-keyword">try</span>? <span class="code-keyword">await</span> deployer.<span class="code-func">deploy</span>(
                        <span class="code-property">account</span>: account,
                        <span class="code-property">bytecode</span>: bytecode,
                        <span class="code-property">constructorArgs</span>: [.<span class="code-func">string</span>(<span class="code-string">"MyToken"</span>), .<span class="code-func">uint256</span>(<span class="code-number">1000000</span>)]
                    )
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">String?</code></td><td>The transaction hash of the deployment.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last deploy attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a deployment is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">deploy(account:bytecode:constructorArgs:)</code></h3>
      <p>Deploys a smart contract with the given bytecode and optional constructor arguments.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">deploy</span>(
    <span class="code-property">account</span>: <span class="code-type">PrivateKeyAccount</span>,
    <span class="code-property">bytecode</span>: <span class="code-type">Data</span>,
    <span class="code-property">constructorArgs</span>: [<span class="code-type">ABIValue</span>] = []
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseStorageAt">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseStorageAt</span>
        </a>
        <a href="#/hooks/UsePrepareTransactionRequest" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UsePrepareTransactionRequest &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UsePrepareTransactionRequest': {
    title: 'UsePrepareTransactionRequest',
    content: `
      <h1>UsePrepareTransactionRequest</h1>
      <p class="subtitle">Prepare a transaction request by filling in the nonce, gas limit, and fee values.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">PrepareTransactionView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">PrepareTransactionView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> prepare = <span class="code-type">UsePrepareTransactionRequest</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> prepare.isPending {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> prepared = prepare.data {
                <span class="code-type">Text</span>(<span class="code-string">"Nonce: \\(prepared.nonce)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Gas limit: \\(prepared.gasLimit)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Max fee: \\(prepared.maxFeePerGas)"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> prepare.<span class="code-func">fetch</span>(
                <span class="code-property">from</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
                <span class="code-property">to</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
                <span class="code-property">value</span>: <span class="code-number">1000000000000000</span>, <span class="code-comment">// 0.001 ETH</span>
                <span class="code-property">data</span>: <span class="code-type">Data</span>()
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">PreparedTransaction?</code></td><td>The prepared transaction with nonce, gas, and fees filled in.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a preparation is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(from:to:value:data:)</code></h3>
      <p>Prepares a transaction request by estimating gas and filling in nonce and fee parameters.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">from</span>: <span class="code-type">Address</span>,
    <span class="code-property">to</span>: <span class="code-type">Address</span>,
    <span class="code-property">value</span>: <span class="code-type">BigUInt</span>,
    <span class="code-property">data</span>: <span class="code-type">Data</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseDeployContract">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseDeployContract</span>
        </a>
        <a href="#/hooks/UseSendTransaction" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseSendTransaction &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseSendTransaction': {
    title: 'UseSendTransaction',
    content: `
      <h1>UseSendTransaction</h1>
      <p class="subtitle">Send a raw transaction such as an ETH transfer or arbitrary data payload.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SendTransactionView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">SendTransactionView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">let</span> account: <span class="code-type">PrivateKeyAccount</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> sendTx = <span class="code-type">UseSendTransaction</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> sendTx.isPending {
                <span class="code-type">ProgressView</span>(<span class="code-string">"Sending transaction..."</span>)
            } <span class="code-keyword">else if let</span> hash = sendTx.data {
                <span class="code-type">Text</span>(<span class="code-string">"Sent! Tx: \\(hash)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
            } <span class="code-keyword">else if let</span> error = sendTx.error {
                <span class="code-type">Text</span>(<span class="code-string">"Error: \\(error.localizedDescription)"</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
            }

            <span class="code-type">Button</span>(<span class="code-string">"Send 0.01 ETH"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">try</span>? <span class="code-keyword">await</span> sendTx.<span class="code-func">sendTransaction</span>(
                        <span class="code-property">account</span>: account,
                        <span class="code-property">to</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
                        <span class="code-property">value</span>: <span class="code-number">10000000000000000</span>, <span class="code-comment">// 0.01 ETH in wei</span>
                        <span class="code-property">data</span>: <span class="code-type">Data</span>()
                    )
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">String?</code></td><td>The transaction hash once the transaction is sent.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last send attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a send is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">sendTransaction(account:to:value:data:)</code></h3>
      <p>Sends a raw transaction to the network.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">sendTransaction</span>(
    <span class="code-property">account</span>: <span class="code-type">PrivateKeyAccount</span>,
    <span class="code-property">to</span>: <span class="code-type">Address</span>,
    <span class="code-property">value</span>: <span class="code-type">BigUInt</span>,
    <span class="code-property">data</span>: <span class="code-type">Data</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UsePrepareTransactionRequest">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UsePrepareTransactionRequest</span>
        </a>
        <a href="#/hooks/UseSimulateContract" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseSimulateContract &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseSimulateContract': {
    title: 'UseSimulateContract',
    content: `
      <h1>UseSimulateContract</h1>
      <p class="subtitle">Dry-run a contract write via <code class="code-inline">eth_call</code> to simulate the result without submitting a transaction.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SimulateContractView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">SimulateContractView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> simulate = <span class="code-type">UseSimulateContract</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> simulate.isPending {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> result = simulate.data {
                <span class="code-type">Text</span>(<span class="code-string">"Simulation result: \\(result)"</span>)
            } <span class="code-keyword">else if let</span> error = simulate.error {
                <span class="code-type">Text</span>(<span class="code-string">"Simulation failed: \\(error.localizedDescription)"</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-comment">// Simulate an ERC-20 transfer</span>
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> simulate.<span class="code-func">fetch</span>(
                <span class="code-property">address</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
                <span class="code-property">functionSignature</span>: <span class="code-string">"transfer(address,uint256)"</span>,
                <span class="code-property">args</span>: [
                    .<span class="code-func">address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>),
                    .<span class="code-func">uint256</span>(<span class="code-number">1000000</span>)
                ],
                <span class="code-property">value</span>: <span class="code-number">0</span>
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">[ABIValue]?</code></td><td>The decoded return values from the simulated call.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last simulation attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a simulation is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(address:functionSignature:args:value:)</code></h3>
      <p>Simulates a contract write by executing it as an <code class="code-inline">eth_call</code>.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">address</span>: <span class="code-type">Address</span>,
    <span class="code-property">functionSignature</span>: <span class="code-type">String</span>,
    <span class="code-property">args</span>: [<span class="code-type">ABIValue</span>] = [],
    <span class="code-property">value</span>: <span class="code-type">BigUInt</span> = <span class="code-number">0</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseSendTransaction">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseSendTransaction</span>
        </a>
        <a href="#/hooks/UseTransaction" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseTransaction &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseTransaction': {
    title: 'UseTransaction',
    content: `
      <h1>UseTransaction</h1>
      <p class="subtitle">Fetch a transaction by its hash.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">TransactionView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">TransactionView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> transaction = <span class="code-type">UseTransaction</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> transaction.isPending {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> tx = transaction.data {
                <span class="code-type">Text</span>(<span class="code-string">"From: \\(tx.from)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"To: \\(tx.to ?? <span class="code-string">"Contract creation"</span>)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Value: \\(tx.value)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Block: \\(tx.blockNumber ?? <span class="code-string">"Pending"</span>)"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> transaction.<span class="code-func">fetch</span>(
                <span class="code-property">hash</span>: <span class="code-string">"0x2a3c1f8b..."</span>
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">TransactionResponse?</code></td><td>The full transaction object.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(hash:)</code></h3>
      <p>Fetches a transaction by its hash.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">hash</span>: <span class="code-type">String</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseSimulateContract">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseSimulateContract</span>
        </a>
        <a href="#/hooks/UseTransactionConfirmations" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseTransactionConfirmations &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseTransactionConfirmations': {
    title: 'UseTransactionConfirmations',
    content: `
      <h1>UseTransactionConfirmations</h1>
      <p class="subtitle">Get the number of block confirmations for a transaction.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">ConfirmationsView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">ConfirmationsView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">let</span> txHash: <span class="code-type">String</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> confirmations = <span class="code-type">UseTransactionConfirmations</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> confirmations.isPending {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> count = confirmations.data {
                <span class="code-type">Text</span>(<span class="code-string">"Confirmations: \\(count)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">headline</span>)
                <span class="code-keyword">if</span> count >= <span class="code-number">12</span> {
                    <span class="code-type">Text</span>(<span class="code-string">"Transaction is finalized"</span>)
                        .<span class="code-func">foregroundStyle</span>(.<span class="code-property">green</span>)
                }
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> confirmations.<span class="code-func">fetch</span>(
                <span class="code-property">hash</span>: txHash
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">BigUInt?</code></td><td>The number of block confirmations.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(hash:)</code></h3>
      <p>Fetches the confirmation count for the given transaction hash.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">hash</span>: <span class="code-type">String</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseTransaction">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseTransaction</span>
        </a>
        <a href="#/hooks/UseTransactionCount" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseTransactionCount &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseTransactionCount': {
    title: 'UseTransactionCount',
    content: `
      <h1>UseTransactionCount</h1>
      <p class="subtitle">Get the nonce (transaction count) for an address.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">TransactionCountView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">TransactionCountView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> txCount = <span class="code-type">UseTransactionCount</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> txCount.isPending {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> count = txCount.data {
                <span class="code-type">Text</span>(<span class="code-string">"Transaction count: \\(count)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Next nonce: \\(count)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">secondary</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> txCount.<span class="code-func">fetch</span>(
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">BigUInt?</code></td><td>The transaction count (nonce) for the address.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(address:)</code></h3>
      <p>Fetches the transaction count for the given address.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">address</span>: <span class="code-type">Address</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseTransactionConfirmations">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseTransactionConfirmations</span>
        </a>
        <a href="#/hooks/UseTransactionReceipt" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseTransactionReceipt &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseTransactionReceipt': {
    title: 'UseTransactionReceipt',
    content: `
      <h1>UseTransactionReceipt</h1>
      <p class="subtitle">Fetch the receipt for a mined transaction.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">TransactionReceiptView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">TransactionReceiptView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">let</span> txHash: <span class="code-type">String</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> receipt = <span class="code-type">UseTransactionReceipt</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> receipt.isPending {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> data = receipt.data {
                <span class="code-type">Text</span>(<span class="code-string">"Status: \\(data.status == <span class="code-number">1</span> ? <span class="code-string">"Success"</span> : <span class="code-string">"Failed"</span>)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Block: \\(data.blockNumber)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Gas used: \\(data.gasUsed)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Logs: \\(data.logs.count)"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> receipt.<span class="code-func">fetch</span>(
                <span class="code-property">hash</span>: txHash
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">TransactionReceipt?</code></td><td>The transaction receipt with status, gas usage, and logs.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(hash:)</code></h3>
      <p>Fetches the transaction receipt for the given hash.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">hash</span>: <span class="code-type">String</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseTransactionCount">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseTransactionCount</span>
        </a>
        <a href="#/hooks/UseWriteContract" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseWriteContract &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseWriteContract': {
    title: 'UseWriteContract',
    content: `
      <h1>UseWriteContract</h1>
      <p class="subtitle">Write to a smart contract function by submitting a transaction.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">WriteContractView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">WriteContractView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">let</span> account: <span class="code-type">PrivateKeyAccount</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> writeContract = <span class="code-type">UseWriteContract</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> writeContract.isPending {
                <span class="code-type">ProgressView</span>(<span class="code-string">"Sending transaction..."</span>)
            } <span class="code-keyword">else if let</span> hash = writeContract.data {
                <span class="code-type">Text</span>(<span class="code-string">"Success! Tx: \\(hash)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
            } <span class="code-keyword">else if let</span> error = writeContract.error {
                <span class="code-type">Text</span>(<span class="code-string">"Error: \\(error.localizedDescription)"</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
            }

            <span class="code-type">Button</span>(<span class="code-string">"Transfer USDC"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-comment">// Transfer 10 USDC (6 decimals)</span>
                    <span class="code-keyword">try</span>? <span class="code-keyword">await</span> writeContract.<span class="code-func">writeContract</span>(
                        <span class="code-property">account</span>: account,
                        <span class="code-property">address</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
                        <span class="code-property">functionSignature</span>: <span class="code-string">"transfer(address,uint256)"</span>,
                        <span class="code-property">args</span>: [
                            .<span class="code-func">address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>),
                            .<span class="code-func">uint256</span>(<span class="code-number">10000000</span>)
                        ],
                        <span class="code-property">value</span>: <span class="code-number">0</span>
                    )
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">String?</code></td><td>The transaction hash once the write is submitted.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last write attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a write is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">writeContract(account:address:functionSignature:args:value:)</code></h3>
      <p>Writes to a contract function by submitting a signed transaction.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">writeContract</span>(
    <span class="code-property">account</span>: <span class="code-type">PrivateKeyAccount</span>,
    <span class="code-property">address</span>: <span class="code-type">Address</span>,
    <span class="code-property">functionSignature</span>: <span class="code-type">String</span>,
    <span class="code-property">args</span>: [<span class="code-type">ABIValue</span>] = [],
    <span class="code-property">value</span>: <span class="code-type">BigUInt</span> = <span class="code-number">0</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseTransactionReceipt">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseTransactionReceipt</span>
        </a>
        <a href="#/hooks/UseEstimateFeesPerGas" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseEstimateFeesPerGas &rarr;</span>
        </a>
      </div>
    `
  }
});
