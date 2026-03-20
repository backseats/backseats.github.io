registerPages({
  '/hooks/UseBlobBaseFee': {
    title: 'UseBlobBaseFee',
    content: `
      <h1>UseBlobBaseFee</h1>
      <p class="subtitle">Fetch the current EIP-4844 blob base fee.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">BlobBaseFeeView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">BlobBaseFeeView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> blobFee = <span class="code-type">UseBlobBaseFee</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> blobFee.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> fee = blobFee.data {
                <span class="code-type">Text</span>(<span class="code-string">"Blob base fee: \\(fee) wei"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> blobFee.<span class="code-func">fetch</span>()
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">BigUInt?</code></td><td>The current blob base fee in wei.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch()</code></h3>
      <p>Fetches the current blob base fee from the network.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>() <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseTokenBalance">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseTokenBalance</span>
        </a>
        <a href="#/hooks/UseBlock" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseBlock &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseBlock': {
    title: 'UseBlock',
    content: `
      <h1>UseBlock</h1>
      <p class="subtitle">Fetch block data by number, hash, or tag.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">BlockView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">BlockView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> block = <span class="code-type">UseBlock</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> block.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> data = block.data {
                <span class="code-type">Text</span>(<span class="code-string">"Block #\\(data.number)"</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Hash: \\(data.hash)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                <span class="code-type">Text</span>(<span class="code-string">"Timestamp: \\(data.timestamp)"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> block.<span class="code-func">fetch</span>(<span class="code-property">block</span>: .latest)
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Block?</code></td><td>The fetched block data.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(block:)</code></h3>
      <p>Fetches block data for the given block identifier (number, hash, or tag like <code class="code-inline">.latest</code>).</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">block</span>: <span class="code-type">BlockTag</span> = .latest
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseBlobBaseFee">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseBlobBaseFee</span>
        </a>
        <a href="#/hooks/UseBlockNumber" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseBlockNumber &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseBlockNumber': {
    title: 'UseBlockNumber',
    content: `
      <h1>UseBlockNumber</h1>
      <p class="subtitle">Fetch the current block number.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">BlockNumberView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">BlockNumberView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> blockNumber = <span class="code-type">UseBlockNumber</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> blockNumber.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> number = blockNumber.data {
                <span class="code-type">Text</span>(<span class="code-string">"Current block: \\(number)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">headline</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> blockNumber.<span class="code-func">fetch</span>()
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">BigUInt?</code></td><td>The current block number.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch()</code></h3>
      <p>Fetches the current block number from the network.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>() <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseBlock">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseBlock</span>
        </a>
        <a href="#/hooks/UseBlockTransactionCount" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseBlockTransactionCount &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseBlockTransactionCount': {
    title: 'UseBlockTransactionCount',
    content: `
      <h1>UseBlockTransactionCount</h1>
      <p class="subtitle">Fetch the number of transactions in a block.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">BlockTxCountView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">BlockTxCountView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> txCount = <span class="code-type">UseBlockTransactionCount</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> txCount.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> count = txCount.data {
                <span class="code-type">Text</span>(<span class="code-string">"Transactions in block: \\(count)"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> txCount.<span class="code-func">fetch</span>(<span class="code-property">block</span>: .latest)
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">BigUInt?</code></td><td>The number of transactions in the block.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(block:)</code></h3>
      <p>Fetches the transaction count for the given block.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">block</span>: <span class="code-type">BlockTag</span> = .latest
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseBlockNumber">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseBlockNumber</span>
        </a>
        <a href="#/hooks/UseBytecode" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseBytecode &rarr;</span>
        </a>
      </div>
    `
  }
});
