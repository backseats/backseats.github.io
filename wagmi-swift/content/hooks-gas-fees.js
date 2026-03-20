registerPages({
  '/hooks/UseEstimateFeesPerGas': {
    title: 'UseEstimateFeesPerGas',
    content: `
      <h1>UseEstimateFeesPerGas</h1>
      <p class="subtitle">Estimate EIP-1559 fees per gas for the current network.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">EstimateFeesView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">EstimateFeesView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> fees = <span class="code-type">UseEstimateFeesPerGas</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> fees.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> estimate = fees.data {
                <span class="code-keyword">let</span> maxFeeGwei = estimate.maxFeePerGas / <span class="code-number">1_000_000_000</span>
                <span class="code-keyword">let</span> priorityGwei = estimate.maxPriorityFeePerGas / <span class="code-number">1_000_000_000</span>
                <span class="code-type">Text</span>(<span class="code-string">"Max Fee: \\(maxFeeGwei) gwei"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Priority Fee: \\(priorityGwei) gwei"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> fees.<span class="code-func">fetch</span>()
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">FeeEstimate?</code></td><td>The estimated fees, containing <code class="code-inline">maxFeePerGas</code> and <code class="code-inline">maxPriorityFeePerGas</code>.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch()</code></h3>
      <p>Fetches the current EIP-1559 fee estimates from the network.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>() <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="callout info">
        <div class="callout-title">FeeEstimate</div>
        <p>The <code class="code-inline">FeeEstimate</code> struct contains two <code class="code-inline">BigUInt</code> properties: <code class="code-inline">maxFeePerGas</code> (the maximum total fee per gas unit) and <code class="code-inline">maxPriorityFeePerGas</code> (the tip paid to validators). Both values are denominated in wei.</p>
      </div>

      <div class="page-nav">
        <a href="#/hooks/UseWriteContract">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseWriteContract</span>
        </a>
        <a href="#/hooks/UseEstimateGas" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseEstimateGas &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseEstimateGas': {
    title: 'UseEstimateGas',
    content: `
      <h1>UseEstimateGas</h1>
      <p class="subtitle">Estimate the gas required for a transaction.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">EstimateGasView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">EstimateGasView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> estimateGas = <span class="code-type">UseEstimateGas</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> estimateGas.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> gas = estimateGas.data {
                <span class="code-type">Text</span>(<span class="code-string">"Estimated gas: \\(gas)"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> estimateGas.<span class="code-func">fetch</span>(
                <span class="code-property">to</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
                <span class="code-property">value</span>: <span class="code-number">1_000_000_000_000_000_000</span> <span class="code-comment">// 1 ETH in wei</span>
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">BigUInt?</code></td><td>The estimated gas units required for the transaction.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(to:from:value:data:)</code></h3>
      <p>Estimates the gas required to execute the described transaction.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">to</span>: <span class="code-type">Address</span>,
    <span class="code-property">from</span>: <span class="code-type">Address</span>? = <span class="code-keyword">nil</span>,
    <span class="code-property">value</span>: <span class="code-type">BigUInt</span>? = <span class="code-keyword">nil</span>,
    <span class="code-property">data</span>: <span class="code-type">Data</span>? = <span class="code-keyword">nil</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseEstimateFeesPerGas">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseEstimateFeesPerGas</span>
        </a>
        <a href="#/hooks/UseEstimateMaxPriorityFeePerGas" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseEstimateMaxPriorityFeePerGas &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseEstimateMaxPriorityFeePerGas': {
    title: 'UseEstimateMaxPriorityFeePerGas',
    content: `
      <h1>UseEstimateMaxPriorityFeePerGas</h1>
      <p class="subtitle">Get the suggested max priority fee per gas (tip) for EIP-1559 transactions.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">PriorityFeeView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">PriorityFeeView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> priorityFee = <span class="code-type">UseEstimateMaxPriorityFeePerGas</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> priorityFee.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> fee = priorityFee.data {
                <span class="code-keyword">let</span> gwei = fee / <span class="code-number">1_000_000_000</span>
                <span class="code-type">Text</span>(<span class="code-string">"Suggested priority fee: \\(gwei) gwei"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> priorityFee.<span class="code-func">fetch</span>()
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">BigUInt?</code></td><td>The suggested max priority fee per gas in wei.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch()</code></h3>
      <p>Fetches the suggested max priority fee per gas from the network.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>() <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseEstimateGas">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseEstimateGas</span>
        </a>
        <a href="#/hooks/UseFeeHistory" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseFeeHistory &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseFeeHistory': {
    title: 'UseFeeHistory',
    content: `
      <h1>UseFeeHistory</h1>
      <p class="subtitle">Fetch historical fee data across a range of blocks.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">FeeHistoryView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">FeeHistoryView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> feeHistory = <span class="code-type">UseFeeHistory</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> feeHistory.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> history = feeHistory.data {
                <span class="code-type">Text</span>(<span class="code-string">"Base fees for last \\(history.baseFeePerGas.count) blocks:"</span>)
                <span class="code-type">ForEach</span>(<span class="code-number">0</span>..&lt;history.baseFeePerGas.count, <span class="code-property">id</span>: \\.self) { i <span class="code-keyword">in</span>
                    <span class="code-keyword">let</span> gwei = history.baseFeePerGas[i] / <span class="code-number">1_000_000_000</span>
                    <span class="code-type">Text</span>(<span class="code-string">"Block \\(i): \\(gwei) gwei"</span>)
                        .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                }
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> feeHistory.<span class="code-func">fetch</span>(
                <span class="code-property">blockCount</span>: <span class="code-number">4</span>,
                <span class="code-property">rewardPercentiles</span>: [<span class="code-number">25</span>, <span class="code-number">50</span>, <span class="code-number">75</span>]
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">FeeHistory?</code></td><td>The historical fee data.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <div class="callout info">
        <div class="callout-title">FeeHistory</div>
        <p>The <code class="code-inline">FeeHistory</code> struct contains: <code class="code-inline">baseFeePerGas</code> (<code class="code-inline">[BigUInt]</code>) the base fee for each block, <code class="code-inline">gasUsedRatio</code> (<code class="code-inline">[Double]</code>) the ratio of gas used to gas limit per block, and <code class="code-inline">reward</code> (<code class="code-inline">[[BigUInt]]?</code>) the priority fee percentiles per block.</p>
      </div>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(blockCount:rewardPercentiles:)</code></h3>
      <p>Fetches fee history for the specified number of recent blocks.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">blockCount</span>: <span class="code-type">Int</span>,
    <span class="code-property">rewardPercentiles</span>: [<span class="code-type">Double</span>]
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseEstimateMaxPriorityFeePerGas">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseEstimateMaxPriorityFeePerGas</span>
        </a>
        <a href="#/hooks/UseGasPrice" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseGasPrice &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseGasPrice': {
    title: 'UseGasPrice',
    content: `
      <h1>UseGasPrice</h1>
      <p class="subtitle">Fetch the current gas price for legacy (non-EIP-1559) transactions.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GasPriceView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">GasPriceView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> gasPrice = <span class="code-type">UseGasPrice</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> gasPrice.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> price = gasPrice.data {
                <span class="code-keyword">let</span> gwei = price / <span class="code-number">1_000_000_000</span>
                <span class="code-type">Text</span>(<span class="code-string">"Gas Price: \\(gwei) gwei"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Raw: \\(price) wei"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">secondary</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> gasPrice.<span class="code-func">fetch</span>()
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">BigUInt?</code></td><td>The current gas price in wei.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch()</code></h3>
      <p>Fetches the current gas price from the network.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>() <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="callout tip">
        <div class="callout-title">Legacy vs EIP-1559</div>
        <p>This hook returns the legacy gas price. For EIP-1559 networks (like Ethereum mainnet), prefer <code class="code-inline">UseEstimateFeesPerGas</code> which provides <code class="code-inline">maxFeePerGas</code> and <code class="code-inline">maxPriorityFeePerGas</code> for more accurate fee estimation.</p>
      </div>

      <div class="page-nav">
        <a href="#/hooks/UseFeeHistory">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseFeeHistory</span>
        </a>
        <a href="#/hooks/UseEnsAddress" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseEnsAddress &rarr;</span>
        </a>
      </div>
    `
  }
});
