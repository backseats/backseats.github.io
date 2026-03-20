registerPages({
  '/hooks/UseWatchAsset': {
    title: 'UseWatchAsset',
    content: `
      <h1>UseWatchAsset</h1>
      <p class="subtitle">Request the connected wallet to track a token (<code class="code-inline">wallet_watchAsset</code>).</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">WatchAssetView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">WatchAssetView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> watchAsset = <span class="code-type">UseWatchAsset</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-type">Button</span>(<span class="code-string">"Track USDC"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">let</span> params = <span class="code-type">WatchAssetParams</span>(
                        <span class="code-property">type</span>: <span class="code-string">"ERC20"</span>,
                        <span class="code-property">address</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
                        <span class="code-property">symbol</span>: <span class="code-string">"USDC"</span>,
                        <span class="code-property">decimals</span>: <span class="code-number">6</span>
                    )
                    <span class="code-keyword">try</span>? <span class="code-keyword">await</span> watchAsset.<span class="code-func">watchAsset</span>(<span class="code-property">params</span>: params)
                }
            }
            .<span class="code-func">disabled</span>(watchAsset.isPending)

            <span class="code-keyword">if let</span> error = watchAsset.error {
                <span class="code-type">Text</span>(<span class="code-string">"Error: \\(error.localizedDescription)"</span>)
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
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last watch asset request.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a request is currently pending.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">watchAsset(params:)</code></h3>
      <p>Requests the connected wallet to track the specified token.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">watchAsset</span>(
    <span class="code-property">params</span>: <span class="code-type">WatchAssetParams</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">WatchAssetParams</code></h3>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">type</code></td><td><code class="code-inline">String</code></td><td>The token standard (e.g. <code class="code-inline">"ERC20"</code>).</td></tr>
          <tr><td><code class="code-inline">address</code></td><td><code class="code-inline">Address</code></td><td>The token contract address.</td></tr>
          <tr><td><code class="code-inline">symbol</code></td><td><code class="code-inline">String?</code></td><td>The token symbol.</td></tr>
          <tr><td><code class="code-inline">decimals</code></td><td><code class="code-inline">Int?</code></td><td>The number of decimals the token uses.</td></tr>
          <tr><td><code class="code-inline">image</code></td><td><code class="code-inline">String?</code></td><td>A URL to the token icon image.</td></tr>
        </tbody>
      </table>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">error</code> and pending flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseVerifyTypedData">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseVerifyTypedData</span>
        </a>
        <a href="#/hooks/UseWatchBlockNumber" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseWatchBlockNumber &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseWatchBlockNumber': {
    title: 'UseWatchBlockNumber',
    content: `
      <h1>UseWatchBlockNumber</h1>
      <p class="subtitle">Stream block numbers via polling.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">WatchBlockNumberView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">WatchBlockNumberView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> watcher = <span class="code-type">UseWatchBlockNumber</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">spacing</span>: <span class="code-number">16</span>) {
            <span class="code-keyword">if let</span> blockNumber = watcher.blockNumber {
                <span class="code-type">Text</span>(<span class="code-string">"Latest block: \\(blockNumber)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">headline</span>)
            } <span class="code-keyword">else</span> {
                <span class="code-type">Text</span>(<span class="code-string">"Waiting for blocks..."</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">secondary</span>)
            }

            <span class="code-type">HStack</span> {
                <span class="code-type">Button</span>(<span class="code-string">"Start Watching"</span>) {
                    watcher.<span class="code-func">watch</span>()
                }
                .<span class="code-func">disabled</span>(watcher.isWatching)

                <span class="code-type">Button</span>(<span class="code-string">"Stop"</span>) {
                    watcher.<span class="code-func">stop</span>()
                }
                .<span class="code-func">disabled</span>(!watcher.isWatching)
            }

            <span class="code-keyword">if</span> watcher.isWatching {
                <span class="code-type">Text</span>(<span class="code-string">"Polling every 4s..."</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">secondary</span>)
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
          <tr><td><code class="code-inline">blockNumber</code></td><td><code class="code-inline">BigUInt?</code></td><td>The most recently observed block number.</td></tr>
          <tr><td><code class="code-inline">isWatching</code></td><td><code class="code-inline">Bool</code></td><td>Whether the watcher is currently polling.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">watch(pollingInterval:)</code></h3>
      <p>Starts polling for new block numbers at the specified interval.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">watch</span>(
    <span class="code-property">pollingInterval</span>: <span class="code-type">TimeInterval</span> = <span class="code-number">4.0</span>
)</pre>
      </div>

      <h3><code class="code-inline">stop()</code></h3>
      <p>Stops the watcher and ceases polling.</p>

      <div class="page-nav">
        <a href="#/hooks/UseWatchAsset">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseWatchAsset</span>
        </a>
        <a href="#/hooks/UseWatchBlocks" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseWatchBlocks &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseWatchBlocks': {
    title: 'UseWatchBlocks',
    content: `
      <h1>UseWatchBlocks</h1>
      <p class="subtitle">Stream full block data via polling.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">WatchBlocksView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">WatchBlocksView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> watcher = <span class="code-type">UseWatchBlocks</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading, <span class="code-property">spacing</span>: <span class="code-number">12</span>) {
            <span class="code-keyword">if let</span> block = watcher.block {
                <span class="code-type">Text</span>(<span class="code-string">"Block #\\(block.number)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">headline</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Hash: \\(block.hash)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Transactions: \\(block.transactions.count)"</span>)
            } <span class="code-keyword">else</span> {
                <span class="code-type">Text</span>(<span class="code-string">"Waiting for blocks..."</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">secondary</span>)
            }

            <span class="code-type">HStack</span> {
                <span class="code-type">Button</span>(<span class="code-string">"Start"</span>) { watcher.<span class="code-func">watch</span>() }
                    .<span class="code-func">disabled</span>(watcher.isWatching)
                <span class="code-type">Button</span>(<span class="code-string">"Stop"</span>) { watcher.<span class="code-func">stop</span>() }
                    .<span class="code-func">disabled</span>(!watcher.isWatching)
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
          <tr><td><code class="code-inline">block</code></td><td><code class="code-inline">Block?</code></td><td>The most recently observed full block data.</td></tr>
          <tr><td><code class="code-inline">isWatching</code></td><td><code class="code-inline">Bool</code></td><td>Whether the watcher is currently polling.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">watch(pollingInterval:)</code></h3>
      <p>Starts polling for new blocks at the specified interval.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">watch</span>(
    <span class="code-property">pollingInterval</span>: <span class="code-type">TimeInterval</span> = <span class="code-number">4.0</span>
)</pre>
      </div>

      <h3><code class="code-inline">stop()</code></h3>
      <p>Stops the watcher and ceases polling.</p>

      <div class="page-nav">
        <a href="#/hooks/UseWatchBlockNumber">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseWatchBlockNumber</span>
        </a>
        <a href="#/hooks/UseWatchContractEvent" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseWatchContractEvent &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseWatchContractEvent': {
    title: 'UseWatchContractEvent',
    content: `
      <h1>UseWatchContractEvent</h1>
      <p class="subtitle">Watch for contract events via polling.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">WatchTransferEventsView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">WatchTransferEventsView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">let</span> usdcAddress: <span class="code-type">Address</span> = <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> watcher = <span class="code-type">UseWatchContractEvent</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-type">Text</span>(<span class="code-string">"USDC Transfers"</span>)
                .<span class="code-func">font</span>(.<span class="code-property">headline</span>)

            <span class="code-type">HStack</span> {
                <span class="code-type">Button</span>(<span class="code-string">"Watch"</span>) {
                    watcher.<span class="code-func">watch</span>(
                        <span class="code-property">address</span>: usdcAddress,
                        <span class="code-property">event</span>: <span class="code-string">"Transfer(address,address,uint256)"</span>
                    )
                }
                .<span class="code-func">disabled</span>(watcher.isWatching)

                <span class="code-type">Button</span>(<span class="code-string">"Stop"</span>) { watcher.<span class="code-func">stop</span>() }
                    .<span class="code-func">disabled</span>(!watcher.isWatching)
            }

            <span class="code-type">List</span>(watcher.events, <span class="code-property">id</span>: \\.transactionHash) { log <span class="code-keyword">in</span>
                <span class="code-type">Text</span>(<span class="code-string">"Tx: \\(log.transactionHash ?? <span class="code-string">"pending"</span>)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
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
          <tr><td><code class="code-inline">events</code></td><td><code class="code-inline">[Log]</code></td><td>The collected event logs matching the watched event.</td></tr>
          <tr><td><code class="code-inline">isWatching</code></td><td><code class="code-inline">Bool</code></td><td>Whether the watcher is currently polling.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">watch(address:event:pollingInterval:)</code></h3>
      <p>Starts polling for contract events matching the given event signature at the specified address.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">watch</span>(
    <span class="code-property">address</span>: <span class="code-type">Address</span>,
    <span class="code-property">event</span>: <span class="code-type">String</span>,
    <span class="code-property">pollingInterval</span>: <span class="code-type">TimeInterval</span> = <span class="code-number">4.0</span>
)</pre>
      </div>

      <h3><code class="code-inline">stop()</code></h3>
      <p>Stops the watcher and ceases polling for events.</p>

      <div class="page-nav">
        <a href="#/hooks/UseWatchBlocks">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseWatchBlocks</span>
        </a>
        <a href="#/hooks/UseWatchPendingTransactions" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseWatchPendingTransactions &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseWatchPendingTransactions': {
    title: 'UseWatchPendingTransactions',
    content: `
      <h1>UseWatchPendingTransactions</h1>
      <p class="subtitle">Stream pending transaction hashes via polling.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">PendingTxView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">PendingTxView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> watcher = <span class="code-type">UseWatchPendingTransactions</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-type">Text</span>(<span class="code-string">"Pending Transactions"</span>)
                .<span class="code-func">font</span>(.<span class="code-property">headline</span>)

            <span class="code-type">Text</span>(<span class="code-string">"\\(watcher.hashes.count) pending"</span>)
                .<span class="code-func">foregroundStyle</span>(.<span class="code-property">secondary</span>)

            <span class="code-type">HStack</span> {
                <span class="code-type">Button</span>(<span class="code-string">"Start"</span>) { watcher.<span class="code-func">watch</span>() }
                    .<span class="code-func">disabled</span>(watcher.isWatching)
                <span class="code-type">Button</span>(<span class="code-string">"Stop"</span>) { watcher.<span class="code-func">stop</span>() }
                    .<span class="code-func">disabled</span>(!watcher.isWatching)
            }

            <span class="code-type">List</span>(watcher.hashes, <span class="code-property">id</span>: \\.self) { hash <span class="code-keyword">in</span>
                <span class="code-type">Text</span>(hash)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                    .<span class="code-func">lineLimit</span>(<span class="code-number">1</span>)
                    .<span class="code-func">truncationMode</span>(.<span class="code-property">middle</span>)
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
          <tr><td><code class="code-inline">hashes</code></td><td><code class="code-inline">[String]</code></td><td>The collected pending transaction hashes.</td></tr>
          <tr><td><code class="code-inline">isWatching</code></td><td><code class="code-inline">Bool</code></td><td>Whether the watcher is currently polling.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">watch(pollingInterval:)</code></h3>
      <p>Starts polling for pending transaction hashes at the specified interval.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">watch</span>(
    <span class="code-property">pollingInterval</span>: <span class="code-type">TimeInterval</span> = <span class="code-number">4.0</span>
)</pre>
      </div>

      <h3><code class="code-inline">stop()</code></h3>
      <p>Stops the watcher and ceases polling for pending transactions.</p>

      <div class="page-nav">
        <a href="#/hooks/UseWatchContractEvent">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseWatchContractEvent</span>
        </a>
        <a href="#/hooks/UseCallsStatus" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseCallsStatus &rarr;</span>
        </a>
      </div>
    `
  }
});
