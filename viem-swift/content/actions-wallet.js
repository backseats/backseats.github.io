registerPages({
  '/actions/wallet/sendTransaction': {
    title: 'sendTransaction',
    content: `
      <h1>sendTransaction</h1>
      <p class="subtitle">Sends a signed transaction to the network and returns the transaction hash.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SendTransaction.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> account = <span class="code-keyword">try</span> <span class="code-type">PrivateKeyAccount</span>(privateKey: <span class="code-string">"0x..."</span>)

<span class="code-keyword">let</span> wallet = <span class="code-type">WalletClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    account: account,
    transport: .<span class="code-func">http</span>()
)

<span class="code-keyword">let</span> hash = <span class="code-keyword">try</span> <span class="code-keyword">await</span> wallet.<span class="code-func">sendTransaction</span>(
    to: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
    value: <span class="code-type">Units</span>.<span class="code-func">parseEther</span>(<span class="code-string">"0.01"</span>)
)

<span class="code-func">print</span>(<span class="code-string">"Tx hash: </span>\\(hash)<span class="code-string">"</span>)</pre>
      </div>

      <div class="callout warning">
        <div class="callout-title">Warning</div>
        <p>Never hard-code private keys in source code or commit them to version control. Use environment variables, a keychain, or a secure enclave to manage keys in production.</p>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">String</code></p>
      <p>The transaction hash as a hex-encoded string (e.g. <code class="code-inline">"0xabc..."</code>). Use <code class="code-inline">getTransactionReceipt</code> on a <code class="code-inline">PublicClient</code> to wait for confirmation.</p>

      <h2>Parameters</h2>

      <h3>to</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The recipient address.</p>

      <h3>value</h3>
      <p><strong>Type:</strong> <code class="code-inline">BigUInt</code></p>
      <p>The amount of wei to send. Use <code class="code-inline">Units.parseEther(_:)</code> to convert from ETH.</p>

      <h3>data <span style="font-weight:normal; opacity:0.6">(optional)</span></h3>
      <p><strong>Type:</strong> <code class="code-inline">Data?</code></p>
      <p>Arbitrary calldata to include in the transaction. Defaults to <code class="code-inline">nil</code>.</p>

      <h3>nonce <span style="font-weight:normal; opacity:0.6">(optional)</span></h3>
      <p><strong>Type:</strong> <code class="code-inline">BigUInt?</code></p>
      <p>The sender's transaction count. Auto-filled from the network if not provided.</p>

      <h3>gasLimit <span style="font-weight:normal; opacity:0.6">(optional)</span></h3>
      <p><strong>Type:</strong> <code class="code-inline">BigUInt?</code></p>
      <p>Maximum gas units for the transaction. Auto-estimated if not provided.</p>

      <h3>maxFeePerGas <span style="font-weight:normal; opacity:0.6">(optional)</span></h3>
      <p><strong>Type:</strong> <code class="code-inline">BigUInt?</code></p>
      <p>Maximum total fee per gas (EIP-1559). Auto-filled from the latest base fee if not provided.</p>

      <h3>maxPriorityFeePerGas <span style="font-weight:normal; opacity:0.6">(optional)</span></h3>
      <p><strong>Type:</strong> <code class="code-inline">BigUInt?</code></p>
      <p>Maximum priority tip per gas (EIP-1559). Auto-filled if not provided.</p>

      <nav class="page-nav">
        <a href="#/actions/public/watchBlocks" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">watchBlocks</span>
        </a>
        <a href="#/actions/wallet/signTransaction" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">signTransaction</span>
        </a>
      </nav>
    `
  },

  '/actions/wallet/signTransaction': {
    title: 'signTransaction',
    content: `
      <h1>signTransaction</h1>
      <p class="subtitle">Signs an EIP-1559 transaction locally without broadcasting it to the network.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SignTransaction.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> account = <span class="code-keyword">try</span> <span class="code-type">PrivateKeyAccount</span>(privateKey: <span class="code-string">"0x..."</span>)

<span class="code-keyword">let</span> wallet = <span class="code-type">WalletClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    account: account,
    transport: .<span class="code-func">http</span>()
)

<span class="code-keyword">let</span> tx = <span class="code-type">TransactionEIP1559</span>(
    chainId: <span class="code-number">1</span>,
    nonce: <span class="code-number">42</span>,
    maxPriorityFeePerGas: <span class="code-type">Units</span>.<span class="code-func">parseGwei</span>(<span class="code-string">"2"</span>),
    maxFeePerGas: <span class="code-type">Units</span>.<span class="code-func">parseGwei</span>(<span class="code-string">"30"</span>),
    gasLimit: <span class="code-number">21000</span>,
    to: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
    value: <span class="code-type">Units</span>.<span class="code-func">parseEther</span>(<span class="code-string">"0.01"</span>),
    data: <span class="code-type">Data</span>(),
    accessList: []
)

<span class="code-keyword">let</span> signed = <span class="code-keyword">try</span> wallet.<span class="code-func">signTransaction</span>(tx)
<span class="code-func">print</span>(<span class="code-string">"Tx hash: </span>\\(signed.hash.<span class="code-property">hex</span>)<span class="code-string">"</span>)
<span class="code-func">print</span>(<span class="code-string">"v: </span>\\(signed.v)<span class="code-string">, r: </span>\\(signed.r)<span class="code-string">, s: </span>\\(signed.s)<span class="code-string">"</span>)</pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">TransactionEIP1559</code></p>
      <p>A signed copy of the transaction with <code class="code-inline">v</code>, <code class="code-inline">r</code>, and <code class="code-inline">s</code> signature fields populated and the transaction <code class="code-inline">hash</code> computed.</p>

      <h2>Parameters</h2>

      <h3>tx</h3>
      <p><strong>Type:</strong> <code class="code-inline">TransactionEIP1559</code></p>
      <p>The unsigned transaction to sign. Contains the following fields:</p>
      <ul>
        <li><code class="code-inline">chainId</code> &mdash; The chain identifier (e.g. <code class="code-inline">1</code> for mainnet).</li>
        <li><code class="code-inline">nonce</code> &mdash; The sender's transaction count.</li>
        <li><code class="code-inline">maxPriorityFeePerGas</code> &mdash; Tip per gas in wei.</li>
        <li><code class="code-inline">maxFeePerGas</code> &mdash; Max total fee per gas in wei.</li>
        <li><code class="code-inline">gasLimit</code> &mdash; Maximum gas units.</li>
        <li><code class="code-inline">to</code> &mdash; Recipient address.</li>
        <li><code class="code-inline">value</code> &mdash; Amount in wei.</li>
        <li><code class="code-inline">data</code> &mdash; Calldata as <code class="code-inline">Data</code>.</li>
        <li><code class="code-inline">accessList</code> &mdash; EIP-2930 access list.</li>
      </ul>

      <nav class="page-nav">
        <a href="#/actions/wallet/sendTransaction" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">sendTransaction</span>
        </a>
        <a href="#/actions/wallet/signMessage" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">signMessage</span>
        </a>
      </nav>
    `
  },

  '/actions/wallet/signMessage': {
    title: 'signMessage',
    content: `
      <h1>signMessage</h1>
      <p class="subtitle">Signs a message with the account's private key using the EIP-191 personal message prefix.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SignMessage.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> account = <span class="code-keyword">try</span> <span class="code-type">PrivateKeyAccount</span>(privateKey: <span class="code-string">"0x..."</span>)

<span class="code-keyword">let</span> wallet = <span class="code-type">WalletClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    account: account,
    transport: .<span class="code-func">http</span>()
)

<span class="code-keyword">let</span> signature = <span class="code-keyword">try</span> wallet.<span class="code-func">signMessage</span>(<span class="code-string">"Hello, Ethereum!"</span>)

<span class="code-func">print</span>(<span class="code-string">"Hex: </span>\\(signature.hex)<span class="code-string">"</span>)
<span class="code-func">print</span>(<span class="code-string">"v: </span>\\(signature.v)<span class="code-string">"</span>)
<span class="code-func">print</span>(<span class="code-string">"r: </span>\\(signature.r)<span class="code-string">"</span>)
<span class="code-func">print</span>(<span class="code-string">"s: </span>\\(signature.s)<span class="code-string">"</span>)</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Signature struct</div>
        <p>The returned <code class="code-inline">Signature</code> contains:</p>
        <ul>
          <li><code class="code-inline">v</code> (<code class="code-inline">UInt8</code>) &mdash; Recovery identifier (27 or 28).</li>
          <li><code class="code-inline">r</code> (<code class="code-inline">BigUInt</code>) &mdash; First 32 bytes of the signature.</li>
          <li><code class="code-inline">s</code> (<code class="code-inline">BigUInt</code>) &mdash; Second 32 bytes of the signature.</li>
          <li><code class="code-inline">yParity</code> (<code class="code-inline">UInt8</code>) &mdash; 0 or 1, the normalized parity value.</li>
          <li><code class="code-inline">serialized</code> (<code class="code-inline">Data</code>) &mdash; The 65-byte compact signature.</li>
          <li><code class="code-inline">hex</code> (<code class="code-inline">String</code>) &mdash; Hex-encoded signature string.</li>
        </ul>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">Signature</code></p>
      <p>An EIP-191 personal-sign signature. The message is prefixed with <code class="code-inline">"\\x19Ethereum Signed Message:\\n"</code> and the message length before hashing and signing.</p>

      <h2>Parameters</h2>

      <h3>message</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The UTF-8 message to sign.</p>

      <nav class="page-nav">
        <a href="#/actions/wallet/signTransaction" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">signTransaction</span>
        </a>
        <a href="#/actions/wallet/signTypedData" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">signTypedData</span>
        </a>
      </nav>
    `
  },

  '/actions/wallet/signTypedData': {
    title: 'signTypedData',
    content: `
      <h1>signTypedData</h1>
      <p class="subtitle">Signs EIP-712 typed structured data using the account's private key.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SignTypedData.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> account = <span class="code-keyword">try</span> <span class="code-type">PrivateKeyAccount</span>(privateKey: <span class="code-string">"0x..."</span>)

<span class="code-keyword">let</span> wallet = <span class="code-type">WalletClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    account: account,
    transport: .<span class="code-func">http</span>()
)

<span class="code-keyword">let</span> domain = <span class="code-type">Domain</span>(
    name: <span class="code-string">"My DApp"</span>,
    version: <span class="code-string">"1"</span>,
    chainId: <span class="code-number">1</span>,
    verifyingContract: <span class="code-string">"0xCcCCccccCCCCcCCCCCCcCcCccCcCCCcCcccccccC"</span>
)

<span class="code-keyword">let</span> types: [<span class="code-type">String</span>: [<span class="code-type">TypeField</span>]] = [
    <span class="code-string">"Mail"</span>: [
        <span class="code-type">TypeField</span>(name: <span class="code-string">"from"</span>, type: <span class="code-string">"address"</span>),
        <span class="code-type">TypeField</span>(name: <span class="code-string">"to"</span>, type: <span class="code-string">"address"</span>),
        <span class="code-type">TypeField</span>(name: <span class="code-string">"contents"</span>, type: <span class="code-string">"string"</span>)
    ]
]

<span class="code-keyword">let</span> message: [<span class="code-type">String</span>: <span class="code-type">Any</span>] = [
    <span class="code-string">"from"</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
    <span class="code-string">"to"</span>: <span class="code-string">"0xbBbBBBBbbBBBbbbBbbBbbbbBBbBbbbbBbBbbBBbB"</span>,
    <span class="code-string">"contents"</span>: <span class="code-string">"Hello, Bob!"</span>
]

<span class="code-keyword">let</span> signature = <span class="code-keyword">try</span> wallet.<span class="code-func">signTypedData</span>(
    domain: domain,
    primaryType: <span class="code-string">"Mail"</span>,
    types: types,
    message: message
)

<span class="code-func">print</span>(<span class="code-string">"Signature: </span>\\(signature.hex)<span class="code-string">"</span>)</pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">Signature</code></p>
      <p>An EIP-712 signature over the structured data. See <a href="#/actions/wallet/signMessage">signMessage</a> for <code class="code-inline">Signature</code> struct details.</p>

      <h2>Parameters</h2>

      <h3>domain</h3>
      <p><strong>Type:</strong> <code class="code-inline">Domain</code></p>
      <p>The EIP-712 domain separator. All fields are optional:</p>
      <ul>
        <li><code class="code-inline">name</code> (<code class="code-inline">String?</code>) &mdash; Human-readable name of the signing domain.</li>
        <li><code class="code-inline">version</code> (<code class="code-inline">String?</code>) &mdash; Signing domain version.</li>
        <li><code class="code-inline">chainId</code> (<code class="code-inline">UInt64?</code>) &mdash; Chain identifier.</li>
        <li><code class="code-inline">verifyingContract</code> (<code class="code-inline">String?</code>) &mdash; Address of the verifying contract.</li>
        <li><code class="code-inline">salt</code> (<code class="code-inline">Data?</code>) &mdash; Disambiguating salt.</li>
      </ul>

      <h3>primaryType</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The name of the primary type being signed (must be a key in <code class="code-inline">types</code>).</p>

      <h3>types</h3>
      <p><strong>Type:</strong> <code class="code-inline">[String: [TypeField]]</code></p>
      <p>A dictionary mapping type names to their field definitions. Each <code class="code-inline">TypeField</code> has a <code class="code-inline">name</code> (<code class="code-inline">String</code>) and <code class="code-inline">type</code> (<code class="code-inline">String</code>).</p>

      <h3>message</h3>
      <p><strong>Type:</strong> <code class="code-inline">[String: Any]</code></p>
      <p>The structured data to sign. Keys must match the fields defined in the <code class="code-inline">primaryType</code>.</p>

      <nav class="page-nav">
        <a href="#/actions/wallet/signMessage" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">signMessage</span>
        </a>
        <a href="#/actions/wallet/writeContract" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">writeContract</span>
        </a>
      </nav>
    `
  },

  '/actions/wallet/writeContract': {
    title: 'writeContract',
    content: `
      <h1>writeContract</h1>
      <p class="subtitle">Sends a transaction that calls a smart contract function and returns the transaction hash.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">WriteContract.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> account = <span class="code-keyword">try</span> <span class="code-type">PrivateKeyAccount</span>(privateKey: <span class="code-string">"0x..."</span>)

<span class="code-keyword">let</span> wallet = <span class="code-type">WalletClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    account: account,
    transport: .<span class="code-func">http</span>()
)

<span class="code-comment">// Transfer 100 USDC to a recipient</span>
<span class="code-keyword">let</span> usdcAddress = <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>

<span class="code-keyword">let</span> hash = <span class="code-keyword">try</span> <span class="code-keyword">await</span> wallet.<span class="code-func">writeContract</span>(
    address: usdcAddress,
    functionSignature: <span class="code-string">"transfer(address,uint256)"</span>,
    args: [
        .<span class="code-func">address</span>(<span class="code-type">Address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>)),
        .<span class="code-func">uint</span>(<span class="code-type">BigUInt</span>(<span class="code-number">100</span>) * <span class="code-type">BigUInt</span>(<span class="code-number">10</span>).<span class="code-func">power</span>(<span class="code-number">6</span>))  <span class="code-comment">// 100 USDC (6 decimals)</span>
    ]
)

<span class="code-func">print</span>(<span class="code-string">"Transfer tx: </span>\\(hash)<span class="code-string">"</span>)</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Tip</div>
        <p>The <code class="code-inline">functionSignature</code> is a human-readable ABI string like <code class="code-inline">"transfer(address,uint256)"</code>. The selector is computed automatically from this string.</p>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">String</code></p>
      <p>The transaction hash. Use <code class="code-inline">getTransactionReceipt</code> on a <code class="code-inline">PublicClient</code> to confirm the transaction was mined.</p>

      <h2>Parameters</h2>

      <h3>address</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The contract address to call.</p>

      <h3>functionSignature</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>A human-readable function signature, e.g. <code class="code-inline">"transfer(address,uint256)"</code>. The 4-byte selector is derived automatically.</p>

      <h3>args</h3>
      <p><strong>Type:</strong> <code class="code-inline">[ABIValue]</code></p>
      <p>The function arguments, encoded using the <code class="code-inline">ABIValue</code> enum:</p>
      <ul>
        <li><code class="code-inline">.address(Address("0x..."))</code> &mdash; An Ethereum address.</li>
        <li><code class="code-inline">.uint(BigUInt)</code> &mdash; An unsigned integer.</li>
        <li><code class="code-inline">.int(BigInt)</code> &mdash; A signed integer.</li>
        <li><code class="code-inline">.bool(Bool)</code> &mdash; A boolean.</li>
        <li><code class="code-inline">.string(String)</code> &mdash; A dynamic string.</li>
        <li><code class="code-inline">.bytes(Data)</code> &mdash; Dynamic byte array.</li>
        <li><code class="code-inline">.fixedBytes(Data)</code> &mdash; Fixed-size byte array.</li>
      </ul>

      <h3>value <span style="font-weight:normal; opacity:0.6">(optional)</span></h3>
      <p><strong>Type:</strong> <code class="code-inline">BigUInt?</code></p>
      <p>Amount of wei to send with the transaction. Required for payable functions, defaults to <code class="code-inline">nil</code>.</p>

      <nav class="page-nav">
        <a href="#/actions/wallet/signTypedData" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">signTypedData</span>
        </a>
        <a href="#/actions/wallet/prepareTransaction" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">prepareTransaction</span>
        </a>
      </nav>
    `
  },

  '/actions/wallet/prepareTransaction': {
    title: 'prepareTransaction',
    content: `
      <h1>prepareTransactionRequest</h1>
      <p class="subtitle">Auto-fills missing transaction fields (nonce, gas estimates, fees) by querying the network.</p>

      <div class="callout info">
        <div class="callout-title">Info</div>
        <p>This method lives on <code class="code-inline">PublicClient</code>, not <code class="code-inline">WalletClient</code>. It queries the network to fill in gas and nonce values that you can then use to build a transaction for signing.</p>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">PrepareTransaction.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> publicClient = <span class="code-type">PublicClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    transport: .<span class="code-func">http</span>()
)

<span class="code-keyword">let</span> prepared = <span class="code-keyword">try</span> <span class="code-keyword">await</span> publicClient.<span class="code-func">prepareTransactionRequest</span>(
    from: <span class="code-string">"0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"</span>,
    to: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
    value: <span class="code-type">Units</span>.<span class="code-func">parseEther</span>(<span class="code-string">"1.0"</span>)
)

<span class="code-func">print</span>(<span class="code-string">"Nonce: </span>\\(prepared.nonce)<span class="code-string">"</span>)
<span class="code-func">print</span>(<span class="code-string">"Gas limit: </span>\\(prepared.gasLimit)<span class="code-string">"</span>)
<span class="code-func">print</span>(<span class="code-string">"Max fee: </span>\\(prepared.maxFeePerGas)<span class="code-string">"</span>)
<span class="code-func">print</span>(<span class="code-string">"Priority fee: </span>\\(prepared.maxPriorityFeePerGas)<span class="code-string">"</span>)

<span class="code-comment">// Use prepared values to build a transaction for signing</span>
<span class="code-keyword">let</span> tx = <span class="code-type">TransactionEIP1559</span>(
    chainId: <span class="code-number">1</span>,
    nonce: prepared.<span class="code-property">nonce</span>,
    maxPriorityFeePerGas: prepared.<span class="code-property">maxPriorityFeePerGas</span>,
    maxFeePerGas: prepared.<span class="code-property">maxFeePerGas</span>,
    gasLimit: prepared.<span class="code-property">gasLimit</span>,
    to: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
    value: <span class="code-type">Units</span>.<span class="code-func">parseEther</span>(<span class="code-string">"1.0"</span>),
    data: <span class="code-type">Data</span>(),
    accessList: []
)</pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">PreparedTransaction</code></p>
      <p>A struct containing the network-derived transaction fields:</p>
      <ul>
        <li><code class="code-inline">nonce</code> (<code class="code-inline">BigUInt</code>) &mdash; The sender's current transaction count.</li>
        <li><code class="code-inline">maxPriorityFeePerGas</code> (<code class="code-inline">BigUInt</code>) &mdash; Suggested priority tip.</li>
        <li><code class="code-inline">maxFeePerGas</code> (<code class="code-inline">BigUInt</code>) &mdash; Suggested max fee based on latest base fee.</li>
        <li><code class="code-inline">gasLimit</code> (<code class="code-inline">BigUInt</code>) &mdash; Estimated gas required.</li>
      </ul>

      <h2>Parameters</h2>

      <h3>from</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The sender address. Used to look up the nonce and estimate gas.</p>

      <h3>to</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The recipient address.</p>

      <h3>value <span style="font-weight:normal; opacity:0.6">(optional)</span></h3>
      <p><strong>Type:</strong> <code class="code-inline">BigUInt?</code></p>
      <p>Amount of wei to include in the gas estimate. Defaults to <code class="code-inline">nil</code>.</p>

      <h3>data <span style="font-weight:normal; opacity:0.6">(optional)</span></h3>
      <p><strong>Type:</strong> <code class="code-inline">Data?</code></p>
      <p>Calldata for the transaction. Affects gas estimation for contract calls.</p>

      <h3>nonce <span style="font-weight:normal; opacity:0.6">(optional)</span></h3>
      <p><strong>Type:</strong> <code class="code-inline">BigUInt?</code></p>
      <p>Override the nonce instead of fetching it from the network.</p>

      <h3>gasLimit <span style="font-weight:normal; opacity:0.6">(optional)</span></h3>
      <p><strong>Type:</strong> <code class="code-inline">BigUInt?</code></p>
      <p>Override the gas limit instead of estimating it.</p>

      <h3>maxFeePerGas <span style="font-weight:normal; opacity:0.6">(optional)</span></h3>
      <p><strong>Type:</strong> <code class="code-inline">BigUInt?</code></p>
      <p>Override the max fee per gas instead of deriving it from the base fee.</p>

      <h3>maxPriorityFeePerGas <span style="font-weight:normal; opacity:0.6">(optional)</span></h3>
      <p><strong>Type:</strong> <code class="code-inline">BigUInt?</code></p>
      <p>Override the priority fee instead of using the network suggestion.</p>

      <nav class="page-nav">
        <a href="#/actions/wallet/writeContract" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">writeContract</span>
        </a>
        <a href="#/accounts/overview" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Accounts Overview</span>
        </a>
      </nav>
    `
  }
});
