registerPages({
  '/hooks/UseSignMessage': {
    title: 'UseSignMessage',
    content: `
      <h1>UseSignMessage</h1>
      <p class="subtitle">Sign a message using EIP-191 <code class="code-inline">personal_sign</code>.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SignMessageView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">SignMessageView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> signMessage = <span class="code-type">UseSignMessage</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> signMessage.isPending {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> signature = signMessage.data {
                <span class="code-type">Text</span>(<span class="code-string">"Signature: \\(signature.hexString)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
            }

            <span class="code-type">Button</span>(<span class="code-string">"Sign Login Message"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">try</span>? <span class="code-keyword">await</span> signMessage.<span class="code-func">signMessage</span>(
                        <span class="code-string">"Sign in to MyApp\\nNonce: abc123"</span>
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
          <tr><td><code class="code-inline">config</code></td><td><code class="code-inline">WagmiConfig</code></td><td>The Wagmi configuration instance.</td></tr>
          <tr><td><code class="code-inline">account</code></td><td><code class="code-inline">PrivateKeyAccount?</code></td><td>Optional account to sign with. Defaults to <code class="code-inline">nil</code>.</td></tr>
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Signature?</code></td><td>The resulting signature after signing.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last sign attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a signing operation is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">signMessage(_:)</code></h3>
      <p>Signs a message using EIP-191 <code class="code-inline">personal_sign</code>.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">signMessage</span>(
    <span class="code-keyword">_</span> <span class="code-property">message</span>: <span class="code-type">String</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseEnsText">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseEnsText</span>
        </a>
        <a href="#/hooks/UseSignTransaction" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseSignTransaction &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseSignTransaction': {
    title: 'UseSignTransaction',
    content: `
      <h1>UseSignTransaction</h1>
      <p class="subtitle">Sign a transaction without broadcasting it.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SignTransactionView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">SignTransactionView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> signTx = <span class="code-type">UseSignTransaction</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> signTx.isPending {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> signedHex = signTx.data {
                <span class="code-type">Text</span>(<span class="code-string">"Signed TX: \\(signedHex)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                    .<span class="code-func">lineLimit</span>(<span class="code-number">3</span>)
            }

            <span class="code-type">Button</span>(<span class="code-string">"Sign Transaction"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">try</span>? <span class="code-keyword">await</span> signTx.<span class="code-func">signTransaction</span>(
                        <span class="code-property">tx</span>: <span class="code-type">TransactionRequest</span>(
                            <span class="code-property">to</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
                            <span class="code-property">value</span>: <span class="code-string">"0xDE0B6B3A7640000"</span> <span class="code-comment">// 1 ETH</span>
                        )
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">String?</code></td><td>The signed transaction as a hex string.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last sign attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a signing operation is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">signTransaction(tx:)</code></h3>
      <p>Signs a transaction without broadcasting it to the network.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">signTransaction</span>(
    <span class="code-property">tx</span>: <span class="code-type">TransactionRequest</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseSignMessage">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseSignMessage</span>
        </a>
        <a href="#/hooks/UseSignTypedData" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseSignTypedData &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseSignTypedData': {
    title: 'UseSignTypedData',
    content: `
      <h1>UseSignTypedData</h1>
      <p class="subtitle">Sign EIP-712 typed structured data.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SignTypedDataView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">SignTypedDataView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> signTyped = <span class="code-type">UseSignTypedData</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> signTyped.isPending {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> signature = signTyped.data {
                <span class="code-type">Text</span>(<span class="code-string">"Signature: \\(signature.hexString)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
            }

            <span class="code-type">Button</span>(<span class="code-string">"Sign Permit"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-comment">// Sign an ERC-20 Permit (EIP-2612)</span>
                    <span class="code-keyword">let</span> domain = <span class="code-type">EIP712Domain</span>(
                        <span class="code-property">name</span>: <span class="code-string">"USD Coin"</span>,
                        <span class="code-property">version</span>: <span class="code-string">"2"</span>,
                        <span class="code-property">chainId</span>: <span class="code-number">1</span>,
                        <span class="code-property">verifyingContract</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>
                    )

                    <span class="code-keyword">let</span> types: [<span class="code-type">String</span>: [<span class="code-type">EIP712Type</span>]] = [
                        <span class="code-string">"Permit"</span>: [
                            <span class="code-type">EIP712Type</span>(<span class="code-property">name</span>: <span class="code-string">"owner"</span>, <span class="code-property">type</span>: <span class="code-string">"address"</span>),
                            <span class="code-type">EIP712Type</span>(<span class="code-property">name</span>: <span class="code-string">"spender"</span>, <span class="code-property">type</span>: <span class="code-string">"address"</span>),
                            <span class="code-type">EIP712Type</span>(<span class="code-property">name</span>: <span class="code-string">"value"</span>, <span class="code-property">type</span>: <span class="code-string">"uint256"</span>),
                            <span class="code-type">EIP712Type</span>(<span class="code-property">name</span>: <span class="code-string">"nonce"</span>, <span class="code-property">type</span>: <span class="code-string">"uint256"</span>),
                            <span class="code-type">EIP712Type</span>(<span class="code-property">name</span>: <span class="code-string">"deadline"</span>, <span class="code-property">type</span>: <span class="code-string">"uint256"</span>),
                        ]
                    ]

                    <span class="code-keyword">let</span> message: [<span class="code-type">String</span>: <span class="code-keyword">Any</span>] = [
                        <span class="code-string">"owner"</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
                        <span class="code-string">"spender"</span>: <span class="code-string">"0x68b3465833fb72A70ecDF485E0e4C7bD8665Fc45"</span>,
                        <span class="code-string">"value"</span>: <span class="code-string">"1000000"</span>,
                        <span class="code-string">"nonce"</span>: <span class="code-number">0</span>,
                        <span class="code-string">"deadline"</span>: <span class="code-number">1735689600</span>,
                    ]

                    <span class="code-keyword">try</span>? <span class="code-keyword">await</span> signTyped.<span class="code-func">signTypedData</span>(
                        <span class="code-property">domain</span>: domain,
                        <span class="code-property">primaryType</span>: <span class="code-string">"Permit"</span>,
                        <span class="code-property">types</span>: types,
                        <span class="code-property">message</span>: message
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Signature?</code></td><td>The resulting signature after signing.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last sign attempt.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a signing operation is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">signTypedData(domain:primaryType:types:message:)</code></h3>
      <p>Signs EIP-712 typed structured data.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">signTypedData</span>(
    <span class="code-property">domain</span>: <span class="code-type">EIP712Domain</span>,
    <span class="code-property">primaryType</span>: <span class="code-type">String</span>,
    <span class="code-property">types</span>: [<span class="code-type">String</span>: [<span class="code-type">EIP712Type</span>]],
    <span class="code-property">message</span>: [<span class="code-type">String</span>: <span class="code-keyword">Any</span>]
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseSignTransaction">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseSignTransaction</span>
        </a>
        <a href="#/hooks/UseVerifyMessage" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseVerifyMessage &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseVerifyMessage': {
    title: 'UseVerifyMessage',
    content: `
      <h1>UseVerifyMessage</h1>
      <p class="subtitle">Verify an EIP-191 signature.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">VerifyMessageView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">VerifyMessageView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> verifyMessage = <span class="code-type">UseVerifyMessage</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> verifyMessage.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> isValid = verifyMessage.data {
                <span class="code-type">Text</span>(isValid ? <span class="code-string">"Signature is valid"</span> : <span class="code-string">"Signature is invalid"</span>)
                    .<span class="code-func">foregroundStyle</span>(isValid ? .<span class="code-property">green</span> : .<span class="code-property">red</span>)
            }

            <span class="code-type">Button</span>(<span class="code-string">"Verify Signature"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">try</span>? <span class="code-keyword">await</span> verifyMessage.<span class="code-func">verify</span>(
                        <span class="code-property">address</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
                        <span class="code-property">message</span>: <span class="code-string">"Sign in to MyApp\\nNonce: abc123"</span>,
                        <span class="code-property">signature</span>: signature <span class="code-comment">// Signature from UseSignMessage</span>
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Bool?</code></td><td>Whether the signature is valid.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last verification attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">verify(address:message:signature:)</code></h3>
      <p>Verifies an EIP-191 <code class="code-inline">personal_sign</code> signature against an address and message.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">verify</span>(
    <span class="code-property">address</span>: <span class="code-type">Address</span>,
    <span class="code-property">message</span>: <span class="code-type">String</span>,
    <span class="code-property">signature</span>: <span class="code-type">Signature</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseSignTypedData">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseSignTypedData</span>
        </a>
        <a href="#/hooks/UseVerifyTypedData" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseVerifyTypedData &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseVerifyTypedData': {
    title: 'UseVerifyTypedData',
    content: `
      <h1>UseVerifyTypedData</h1>
      <p class="subtitle">Verify an EIP-712 typed data signature.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">VerifyTypedDataView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">VerifyTypedDataView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> verifyTyped = <span class="code-type">UseVerifyTypedData</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> verifyTyped.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> isValid = verifyTyped.data {
                <span class="code-type">Text</span>(isValid ? <span class="code-string">"Typed data signature is valid"</span> : <span class="code-string">"Typed data signature is invalid"</span>)
                    .<span class="code-func">foregroundStyle</span>(isValid ? .<span class="code-property">green</span> : .<span class="code-property">red</span>)
            }

            <span class="code-type">Button</span>(<span class="code-string">"Verify Typed Data Signature"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">let</span> domain = <span class="code-type">EIP712Domain</span>(
                        <span class="code-property">name</span>: <span class="code-string">"USD Coin"</span>,
                        <span class="code-property">version</span>: <span class="code-string">"2"</span>,
                        <span class="code-property">chainId</span>: <span class="code-number">1</span>,
                        <span class="code-property">verifyingContract</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>
                    )

                    <span class="code-keyword">let</span> types: [<span class="code-type">String</span>: [<span class="code-type">EIP712Type</span>]] = [
                        <span class="code-string">"Permit"</span>: [
                            <span class="code-type">EIP712Type</span>(<span class="code-property">name</span>: <span class="code-string">"owner"</span>, <span class="code-property">type</span>: <span class="code-string">"address"</span>),
                            <span class="code-type">EIP712Type</span>(<span class="code-property">name</span>: <span class="code-string">"spender"</span>, <span class="code-property">type</span>: <span class="code-string">"address"</span>),
                            <span class="code-type">EIP712Type</span>(<span class="code-property">name</span>: <span class="code-string">"value"</span>, <span class="code-property">type</span>: <span class="code-string">"uint256"</span>),
                            <span class="code-type">EIP712Type</span>(<span class="code-property">name</span>: <span class="code-string">"nonce"</span>, <span class="code-property">type</span>: <span class="code-string">"uint256"</span>),
                            <span class="code-type">EIP712Type</span>(<span class="code-property">name</span>: <span class="code-string">"deadline"</span>, <span class="code-property">type</span>: <span class="code-string">"uint256"</span>),
                        ]
                    ]

                    <span class="code-keyword">let</span> message: [<span class="code-type">String</span>: <span class="code-keyword">Any</span>] = [
                        <span class="code-string">"owner"</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
                        <span class="code-string">"spender"</span>: <span class="code-string">"0x68b3465833fb72A70ecDF485E0e4C7bD8665Fc45"</span>,
                        <span class="code-string">"value"</span>: <span class="code-string">"1000000"</span>,
                        <span class="code-string">"nonce"</span>: <span class="code-number">0</span>,
                        <span class="code-string">"deadline"</span>: <span class="code-number">1735689600</span>,
                    ]

                    <span class="code-keyword">try</span>? <span class="code-keyword">await</span> verifyTyped.<span class="code-func">verify</span>(
                        <span class="code-property">address</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
                        <span class="code-property">domain</span>: domain,
                        <span class="code-property">primaryType</span>: <span class="code-string">"Permit"</span>,
                        <span class="code-property">types</span>: types,
                        <span class="code-property">message</span>: message,
                        <span class="code-property">signature</span>: signature <span class="code-comment">// Signature from UseSignTypedData</span>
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Bool?</code></td><td>Whether the typed data signature is valid.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">(any Error)?</code></td><td>Error from the last verification attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">verify(address:domain:primaryType:types:message:signature:)</code></h3>
      <p>Verifies an EIP-712 typed data signature against an address, domain, types, and message.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">verify</span>(
    <span class="code-property">address</span>: <span class="code-type">Address</span>,
    <span class="code-property">domain</span>: <span class="code-type">EIP712Domain</span>,
    <span class="code-property">primaryType</span>: <span class="code-type">String</span>,
    <span class="code-property">types</span>: [<span class="code-type">String</span>: [<span class="code-type">EIP712Type</span>]],
    <span class="code-property">message</span>: [<span class="code-type">String</span>: <span class="code-keyword">Any</span>],
    <span class="code-property">signature</span>: <span class="code-type">Signature</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseVerifyMessage">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseVerifyMessage</span>
        </a>
        <a href="#/hooks/UseWatchAsset" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseWatchAsset &rarr;</span>
        </a>
      </div>
    `
  }
});
