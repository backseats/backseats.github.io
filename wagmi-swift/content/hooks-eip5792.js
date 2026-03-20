registerPages({
  '/hooks/UseCallsStatus': {
    title: 'UseCallsStatus',
    content: `
      <h1>UseCallsStatus</h1>
      <p class="subtitle">Check the status of a batch call.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">CallsStatusView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">CallsStatusView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">let</span> batchId: <span class="code-type">String</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> callsStatus = <span class="code-type">UseCallsStatus</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> callsStatus.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> result = callsStatus.data {
                <span class="code-type">Text</span>(<span class="code-string">"Batch ID: \\(result.id)"</span>)
                <span class="code-keyword">switch</span> result.status {
                <span class="code-keyword">case</span> .pending:
                    <span class="code-type">Text</span>(<span class="code-string">"Status: Pending"</span>)
                        .<span class="code-func">foregroundStyle</span>(.<span class="code-property">orange</span>)
                <span class="code-keyword">case</span> .confirmed:
                    <span class="code-type">Text</span>(<span class="code-string">"Status: Confirmed"</span>)
                        .<span class="code-func">foregroundStyle</span>(.<span class="code-property">green</span>)
                <span class="code-keyword">case</span> .failed:
                    <span class="code-type">Text</span>(<span class="code-string">"Status: Failed"</span>)
                        .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
                }
            } <span class="code-keyword">else if let</span> error = callsStatus.error {
                <span class="code-type">Text</span>(<span class="code-string">"Error: \\(error.localizedDescription)"</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> callsStatus.<span class="code-func">fetch</span>(<span class="code-property">id</span>: batchId)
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">BatchCallResult?</code></td><td>The batch call result containing <code class="code-inline">id</code> and <code class="code-inline">status</code>.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last status check.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
        </tbody>
      </table>

      <h3><code class="code-inline">BatchCallResult</code></h3>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">id</code></td><td><code class="code-inline">String</code></td><td>The unique identifier for the batch call.</td></tr>
          <tr><td><code class="code-inline">status</code></td><td><code class="code-inline">BatchCallStatus</code></td><td>The status: <code class="code-inline">.pending</code>, <code class="code-inline">.confirmed</code>, or <code class="code-inline">.failed</code>.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(id:)</code></h3>
      <p>Fetches the current status of the batch call with the given ID.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">id</span>: <span class="code-type">String</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseWatchPendingTransactions">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseWatchPendingTransactions</span>
        </a>
        <a href="#/hooks/UseSendCalls" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseSendCalls &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseSendCalls': {
    title: 'UseSendCalls',
    content: `
      <h1>UseSendCalls</h1>
      <p class="subtitle">Send multiple calls atomically as a batch (EIP-5792).</p>

      <div class="callout info">
        <div class="callout-title">Info</div>
        <p>EIP-5792 is a newer standard for batch calling. Wallet support may vary &mdash; check that the connected wallet supports <code class="code-inline">wallet_sendCalls</code> before relying on this hook in production.</p>
      </div>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SendCallsView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">SendCallsView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> sendCalls = <span class="code-type">UseSendCalls</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">spacing</span>: <span class="code-number">16</span>) {
            <span class="code-type">Button</span>(<span class="code-string">"Send Two Transfers"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">let</span> calls: [<span class="code-type">BatchCall</span>] = [
                        <span class="code-type">BatchCall</span>(
                            <span class="code-property">to</span>: <span class="code-string">"0xRecipient1..."</span>,
                            <span class="code-property">value</span>: <span class="code-number">1_000_000_000_000_000</span> <span class="code-comment">// 0.001 ETH</span>
                        ),
                        <span class="code-type">BatchCall</span>(
                            <span class="code-property">to</span>: <span class="code-string">"0xRecipient2..."</span>,
                            <span class="code-property">value</span>: <span class="code-number">2_000_000_000_000_000</span> <span class="code-comment">// 0.002 ETH</span>
                        )
                    ]
                    <span class="code-keyword">try</span>? <span class="code-keyword">await</span> sendCalls.<span class="code-func">sendCalls</span>(<span class="code-property">calls</span>: calls)
                }
            }
            .<span class="code-func">disabled</span>(sendCalls.isPending)

            <span class="code-keyword">if</span> sendCalls.isPending {
                <span class="code-type">ProgressView</span>(<span class="code-string">"Sending batch..."</span>)
            }

            <span class="code-keyword">if let</span> batchId = sendCalls.data {
                <span class="code-type">Text</span>(<span class="code-string">"Batch ID: \\(batchId)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
            }

            <span class="code-keyword">if let</span> error = sendCalls.error {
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">String?</code></td><td>The batch call ID returned by the wallet.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last send attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether the batch call is currently being submitted.</td></tr>
        </tbody>
      </table>

      <h3><code class="code-inline">BatchCall</code></h3>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">to</code></td><td><code class="code-inline">Address</code></td><td>The recipient address.</td></tr>
          <tr><td><code class="code-inline">value</code></td><td><code class="code-inline">BigUInt?</code></td><td>The value in wei to send.</td></tr>
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Data?</code></td><td>The calldata to include.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">sendCalls(calls:)</code></h3>
      <p>Sends multiple calls atomically as a batch via EIP-5792.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">sendCalls</span>(
    <span class="code-property">calls</span>: [<span class="code-type">BatchCall</span>]
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and pending flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseCallsStatus">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseCallsStatus</span>
        </a>
        <a href="#/hooks/UseShowCallsStatus" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseShowCallsStatus &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseShowCallsStatus': {
    title: 'UseShowCallsStatus',
    content: `
      <h1>UseShowCallsStatus</h1>
      <p class="subtitle">Show the wallet's native batch call status UI.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">ShowCallsStatusView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">ShowCallsStatusView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">let</span> batchId: <span class="code-type">String</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> showStatus = <span class="code-type">UseShowCallsStatus</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-type">Button</span>(<span class="code-string">"Show Wallet Status"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">try</span>? <span class="code-keyword">await</span> showStatus.<span class="code-func">showCallsStatus</span>(<span class="code-property">id</span>: batchId)
                }
            }
            .<span class="code-func">disabled</span>(showStatus.isPending)

            <span class="code-keyword">if let</span> error = showStatus.error {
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
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last attempt to show status.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether the wallet UI is currently being shown.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">showCallsStatus(id:)</code></h3>
      <p>Requests the wallet to display its native status UI for the given batch call.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">showCallsStatus</span>(
    <span class="code-property">id</span>: <span class="code-type">String</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">error</code> and pending flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseSendCalls">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseSendCalls</span>
        </a>
        <a href="#/hooks/UseWaitForCallsStatus" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseWaitForCallsStatus &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseWaitForCallsStatus': {
    title: 'UseWaitForCallsStatus',
    content: `
      <h1>UseWaitForCallsStatus</h1>
      <p class="subtitle">Poll for batch call completion with a configurable timeout.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">WaitForCallsView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">WaitForCallsView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">let</span> batchId: <span class="code-type">String</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> waiter = <span class="code-type">UseWaitForCallsStatus</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">spacing</span>: <span class="code-number">16</span>) {
            <span class="code-keyword">if</span> waiter.isLoading {
                <span class="code-type">ProgressView</span>(<span class="code-string">"Waiting for confirmation..."</span>)
            } <span class="code-keyword">else if let</span> result = waiter.data {
                <span class="code-keyword">switch</span> result.status {
                <span class="code-keyword">case</span> .confirmed:
                    <span class="code-type">Text</span>(<span class="code-string">"Batch confirmed!"</span>)
                        .<span class="code-func">foregroundStyle</span>(.<span class="code-property">green</span>)
                <span class="code-keyword">case</span> .failed:
                    <span class="code-type">Text</span>(<span class="code-string">"Batch failed."</span>)
                        .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
                <span class="code-keyword">case</span> .pending:
                    <span class="code-type">Text</span>(<span class="code-string">"Still pending..."</span>)
                }
            } <span class="code-keyword">else if let</span> error = waiter.error {
                <span class="code-type">Text</span>(<span class="code-string">"Error: \\(error.localizedDescription)"</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> waiter.<span class="code-func">wait</span>(
                <span class="code-property">id</span>: batchId,
                <span class="code-property">pollingInterval</span>: <span class="code-number">4.0</span>,
                <span class="code-property">timeout</span>: <span class="code-number">60.0</span>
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">BatchCallResult?</code></td><td>The final batch call result once resolved.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from polling or timeout.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently polling.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">wait(id:pollingInterval:timeout:)</code></h3>
      <p>Polls for the batch call status until it reaches a terminal state or the timeout is exceeded.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">wait</span>(
    <span class="code-property">id</span>: <span class="code-type">String</span>,
    <span class="code-property">pollingInterval</span>: <span class="code-type">TimeInterval</span> = <span class="code-number">4.0</span>,
    <span class="code-property">timeout</span>: <span class="code-type">TimeInterval</span> = <span class="code-number">60.0</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseShowCallsStatus">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseShowCallsStatus</span>
        </a>
        <a href="#/faq" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">FAQ &rarr;</span>
        </a>
      </div>
    `
  }
});
