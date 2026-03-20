registerPages({
  '/contract/readContract': {
    title: 'readContract',
    content: `
      <h1>readContract</h1>
      <p class="subtitle">Calls a read-only function on a deployed contract via <code class="code-inline">PublicClient</code>.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">ReadContract.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">ViemSwift</span>

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(<span class="code-property">chain</span>: .<span class="code-property">mainnet</span>, <span class="code-property">transport</span>: .<span class="code-func">http</span>())

<span class="code-comment">// Read USDC balance of vitalik.eth</span>
<span class="code-keyword">let</span> result = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">readContract</span>(
    <span class="code-property">address</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
    <span class="code-property">functionSignature</span>: <span class="code-string">"balanceOf(address)"</span>,
    <span class="code-property">args</span>: [.<span class="code-func">address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>)],
    <span class="code-property">outputTypes</span>: [.<span class="code-func">uint</span>(<span class="code-property">bits</span>: <span class="code-number">256</span>)]
)

<span class="code-comment">// result is [ABIValue] — extract the uint</span>
<span class="code-keyword">if</span> <span class="code-keyword">case</span> .<span class="code-func">uint</span>(<span class="code-keyword">let</span> balance) = result[<span class="code-number">0</span>] {
    <span class="code-func">print</span>(<span class="code-string">"USDC balance: </span>\(balance)<span class="code-string">"</span>)
}</pre>
      </div>

      <h2>Return Value</h2>
      <p>Returns <code class="code-inline">[ABIValue]</code> &mdash; an array of decoded output values matching the provided <code class="code-inline">outputTypes</code>.</p>

      <h2>Parameters</h2>

      <h3>address</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">String</code></li></ul>
      <p>The contract address to call.</p>

      <h3>functionSignature</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">String</code></li></ul>
      <p>The Solidity function signature, e.g. <code class="code-inline">"balanceOf(address)"</code>.</p>

      <h3>args</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">[ABIValue]</code> &mdash; default <code class="code-inline">[]</code></li></ul>
      <p>The arguments to pass to the function.</p>

      <h3>outputTypes</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">[ABIType]</code></li></ul>
      <p>The expected return types used to decode the response.</p>

      <h3>block</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">BlockTag</code> &mdash; default <code class="code-inline">.latest</code></li></ul>
      <p>The block to read state from.</p>

      <div class="page-nav">
        <a href="#/accounts/recoverAddress">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; recoverAddress</span>
        </a>
        <a href="#/contract/writeContract">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">writeContract &rarr;</span>
        </a>
      </div>
    `
  },

  '/contract/writeContract': {
    title: 'writeContract',
    content: `
      <h1>writeContract</h1>
      <p class="subtitle">Executes a state-changing function on a contract via <code class="code-inline">WalletClient</code>.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">WriteContract.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">ViemSwift</span>

<span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>(<span class="code-property">privateKey</span>: <span class="code-string">"0xac0974bec..."</span>)
<span class="code-keyword">let</span> wallet = <span class="code-type">WalletClient</span>(
    <span class="code-property">chain</span>: .<span class="code-property">mainnet</span>,
    <span class="code-property">account</span>: account,
    <span class="code-property">transport</span>: .<span class="code-func">http</span>()
)

<span class="code-comment">// Transfer 100 USDC (6 decimals)</span>
<span class="code-keyword">let</span> hash = <span class="code-keyword">try</span> <span class="code-keyword">await</span> wallet.<span class="code-func">writeContract</span>(
    <span class="code-property">address</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
    <span class="code-property">functionSignature</span>: <span class="code-string">"transfer(address,uint256)"</span>,
    <span class="code-property">args</span>: [
        .<span class="code-func">address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>),
        .<span class="code-func">uint</span>(<span class="code-type">BigUInt</span>(<span class="code-number">100_000_000</span>))
    ]
)

<span class="code-func">print</span>(<span class="code-string">"Tx hash: </span>\(hash)<span class="code-string">"</span>)</pre>
      </div>

      <h2>Return Value</h2>
      <p>Returns <code class="code-inline">String</code> &mdash; the transaction hash.</p>

      <h2>Parameters</h2>

      <h3>address</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">String</code></li></ul>
      <p>The contract address to write to.</p>

      <h3>functionSignature</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">String</code></li></ul>
      <p>The Solidity function signature, e.g. <code class="code-inline">"transfer(address,uint256)"</code>.</p>

      <h3>args</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">[ABIValue]</code></li></ul>
      <p>The arguments to pass to the function.</p>

      <h3>value</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">BigUInt?</code> &mdash; default <code class="code-inline">nil</code></li></ul>
      <p>Amount of ETH (in wei) to send with the transaction. Used for payable functions.</p>

      <div class="page-nav">
        <a href="#/contract/readContract">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; readContract</span>
        </a>
        <a href="#/contract/simulateContract">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">simulateContract &rarr;</span>
        </a>
      </div>
    `
  },

  '/contract/simulateContract': {
    title: 'simulateContract',
    content: `
      <h1>simulateContract</h1>
      <p class="subtitle">Simulates a contract write without sending a transaction. Useful for validating inputs and checking for reverts.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SimulateContract.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">ViemSwift</span>

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(<span class="code-property">chain</span>: .<span class="code-property">mainnet</span>, <span class="code-property">transport</span>: .<span class="code-func">http</span>())

<span class="code-comment">// Simulate a USDC transfer to check for reverts</span>
<span class="code-keyword">let</span> data = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">simulateContract</span>(
    <span class="code-property">address</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
    <span class="code-property">functionSignature</span>: <span class="code-string">"transfer(address,uint256)"</span>,
    <span class="code-property">args</span>: [
        .<span class="code-func">address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>),
        .<span class="code-func">uint</span>(<span class="code-type">BigUInt</span>(<span class="code-number">100_000_000</span>))
    ]
)

<span class="code-func">print</span>(<span class="code-string">"Simulation returned: </span>\(data.<span class="code-property">hexString</span>)<span class="code-string">"</span>)</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Simulate Before Writing</div>
        <p>Always simulate a contract call before writing. This catches reverts, insufficient balances, and other errors without spending gas.</p>
      </div>

      <h2>Return Value</h2>
      <p>Returns <code class="code-inline">Data</code> &mdash; the raw return data from the simulated call.</p>

      <h2>Parameters</h2>

      <h3>address</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">String</code></li></ul>
      <p>The contract address to simulate against.</p>

      <h3>functionSignature</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">String</code></li></ul>
      <p>The Solidity function signature.</p>

      <h3>args</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">[ABIValue]</code> &mdash; default <code class="code-inline">[]</code></li></ul>
      <p>The arguments to pass to the function.</p>

      <h3>value</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">BigUInt?</code> &mdash; default <code class="code-inline">nil</code></li></ul>
      <p>Amount of ETH (in wei) to simulate sending with the call.</p>

      <div class="page-nav">
        <a href="#/contract/writeContract">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; writeContract</span>
        </a>
        <a href="#/contract/deployContract">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">deployContract &rarr;</span>
        </a>
      </div>
    `
  },

  '/contract/deployContract': {
    title: 'deployContract',
    content: `
      <h1>deployContract</h1>
      <p class="subtitle">Deploys a contract to the network via <code class="code-inline">WalletClient</code>.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">DeployContract.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">ViemSwift</span>

<span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>(<span class="code-property">privateKey</span>: <span class="code-string">"0xac0974bec..."</span>)
<span class="code-keyword">let</span> wallet = <span class="code-type">WalletClient</span>(
    <span class="code-property">chain</span>: .<span class="code-property">mainnet</span>,
    <span class="code-property">account</span>: account,
    <span class="code-property">transport</span>: .<span class="code-func">http</span>()
)

<span class="code-comment">// Deploy a contract with constructor args</span>
<span class="code-keyword">let</span> hash = <span class="code-keyword">try</span> <span class="code-keyword">await</span> wallet.<span class="code-func">deployContract</span>(
    <span class="code-property">bytecode</span>: contractBytecode,
    <span class="code-property">constructorArgs</span>: [
        .<span class="code-func">string</span>(<span class="code-string">"My Token"</span>),
        .<span class="code-func">string</span>(<span class="code-string">"MTK"</span>),
        .<span class="code-func">uint</span>(<span class="code-type">BigUInt</span>(<span class="code-number">1_000_000</span>))
    ],
    <span class="code-property">constructorTypes</span>: [.<span class="code-property">string</span>, .<span class="code-property">string</span>, .<span class="code-func">uint</span>(<span class="code-property">bits</span>: <span class="code-number">256</span>)]
)

<span class="code-func">print</span>(<span class="code-string">"Deploy tx: </span>\(hash)<span class="code-string">"</span>)</pre>
      </div>

      <div class="callout info">
        <div class="callout-title">Encoding Deploy Data</div>
        <p>You can also use <code class="code-inline">encodeDeployData(bytecode:constructorArgs:constructorTypes:)</code> to build the deploy data without sending a transaction.</p>
      </div>

      <h2>Return Value</h2>
      <p>Returns <code class="code-inline">String</code> &mdash; the deployment transaction hash.</p>

      <h2>Parameters</h2>

      <h3>bytecode</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">Data</code></li></ul>
      <p>The compiled contract bytecode.</p>

      <h3>constructorArgs</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">[ABIValue]?</code> &mdash; default <code class="code-inline">nil</code></li></ul>
      <p>Arguments to pass to the contract constructor.</p>

      <h3>constructorTypes</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">[ABIType]?</code> &mdash; default <code class="code-inline">nil</code></li></ul>
      <p>The types of the constructor parameters, used for ABI encoding.</p>

      <h3>value</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">BigUInt?</code> &mdash; default <code class="code-inline">nil</code></li></ul>
      <p>Amount of ETH (in wei) to send with the deployment. Used for payable constructors.</p>

      <h3>gasLimit</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">BigUInt?</code> &mdash; default <code class="code-inline">nil</code></li></ul>
      <p>Optional gas limit override. If omitted, gas is estimated automatically.</p>

      <div class="page-nav">
        <a href="#/contract/simulateContract">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; simulateContract</span>
        </a>
        <a href="#/contract/getContract">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getContract &rarr;</span>
        </a>
      </div>
    `
  },

  '/contract/getContract': {
    title: 'getContract',
    content: `
      <h1>getContract</h1>
      <p class="subtitle">Creates a <code class="code-inline">GetContract</code> instance for convenient read, write, and event interactions with a single contract.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetContract.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">ViemSwift</span>

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(<span class="code-property">chain</span>: .<span class="code-property">mainnet</span>, <span class="code-property">transport</span>: .<span class="code-func">http</span>())

<span class="code-keyword">let</span> usdc = <span class="code-type">GetContract</span>(
    <span class="code-property">address</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
    <span class="code-property">abi</span>: erc20ABI,
    <span class="code-property">client</span>: client,
    <span class="code-property">walletClient</span>: wallet
)

<span class="code-comment">// Read balance</span>
<span class="code-keyword">let</span> balance = <span class="code-keyword">try</span> <span class="code-keyword">await</span> usdc.<span class="code-func">read</span>(
    <span class="code-string">"balanceOf"</span>,
    <span class="code-property">args</span>: [.<span class="code-func">address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>)],
    <span class="code-property">outputTypes</span>: [.<span class="code-func">uint</span>(<span class="code-property">bits</span>: <span class="code-number">256</span>)]
)

<span class="code-comment">// Write (requires walletClient)</span>
<span class="code-keyword">let</span> hash = <span class="code-keyword">try</span> <span class="code-keyword">await</span> usdc.<span class="code-func">write</span>(
    <span class="code-string">"transfer"</span>,
    <span class="code-property">args</span>: [
        .<span class="code-func">address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>),
        .<span class="code-func">uint</span>(<span class="code-type">BigUInt</span>(<span class="code-number">100_000_000</span>))
    ]
)

<span class="code-comment">// Get Transfer events</span>
<span class="code-keyword">if</span> <span class="code-keyword">let</span> transferEvent = usdc.<span class="code-func">event</span>(<span class="code-property">named</span>: <span class="code-string">"Transfer"</span>) {
    <span class="code-keyword">let</span> logs = <span class="code-keyword">try</span> <span class="code-keyword">await</span> usdc.<span class="code-func">getEvents</span>(
        <span class="code-property">event</span>: transferEvent,
        <span class="code-property">fromBlock</span>: .<span class="code-func">number</span>(<span class="code-number">19_000_000</span>)
    )
}</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">ABI Lookup</div>
        <p>Use <code class="code-inline">function(named:)</code> and <code class="code-inline">event(named:)</code> to look up ABI items by name from the contract's ABI.</p>
      </div>

      <h2>Return Value</h2>
      <p>Returns a <code class="code-inline">GetContract</code> instance with <code class="code-inline">read</code>, <code class="code-inline">write</code>, <code class="code-inline">simulate</code>, and <code class="code-inline">getEvents</code> methods.</p>

      <h2>Parameters</h2>

      <h3>address</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">String</code></li></ul>
      <p>The contract address.</p>

      <h3>abi</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">[ABIItem]</code></li></ul>
      <p>The contract ABI.</p>

      <h3>client</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">PublicClient</code></li></ul>
      <p>The public client used for reads and event queries.</p>

      <h3>walletClient</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">WalletClient?</code> &mdash; default <code class="code-inline">nil</code></li></ul>
      <p>Optional wallet client required for <code class="code-inline">write</code> and <code class="code-inline">simulate</code> calls.</p>

      <div class="page-nav">
        <a href="#/contract/deployContract">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; deployContract</span>
        </a>
        <a href="#/contract/multicall">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">multicall &rarr;</span>
        </a>
      </div>
    `
  },

  '/contract/multicall': {
    title: 'multicall',
    content: `
      <h1>multicall</h1>
      <p class="subtitle">Batches multiple contract reads into a single RPC call using the <a href="https://www.multicall3.com/">Multicall3</a> contract.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">Multicall.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">ViemSwift</span>

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(<span class="code-property">chain</span>: .<span class="code-property">mainnet</span>, <span class="code-property">transport</span>: .<span class="code-func">http</span>())

<span class="code-keyword">let</span> usdc = <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>

<span class="code-comment">// Basic multicall — returns raw data</span>
<span class="code-keyword">let</span> results = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">multicall</span>(<span class="code-property">calls</span>: [
    <span class="code-type">MulticallCall</span>(
        <span class="code-property">target</span>: usdc,
        <span class="code-property">functionSignature</span>: <span class="code-string">"balanceOf(address)"</span>,
        <span class="code-property">args</span>: [.<span class="code-func">address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>)],
        <span class="code-property">allowFailure</span>: <span class="code-keyword">true</span>
    ),
    <span class="code-type">MulticallCall</span>(
        <span class="code-property">target</span>: usdc,
        <span class="code-property">functionSignature</span>: <span class="code-string">"totalSupply()"</span>,
        <span class="code-property">args</span>: [],
        <span class="code-property">allowFailure</span>: <span class="code-keyword">true</span>
    )
])

<span class="code-keyword">for</span> result <span class="code-keyword">in</span> results {
    <span class="code-func">print</span>(<span class="code-string">"Success: </span>\(result.<span class="code-property">success</span>)<span class="code-string">, data: </span>\(result.<span class="code-property">returnData</span>.<span class="code-property">hexString</span>)<span class="code-string">"</span>)
}</pre>
      </div>

      <h3>With Decoding</h3>
      <div class="code-block">
        <div class="code-block-header">MulticallWithDecode.swift</div>
        <pre><span class="code-comment">// multicallWithDecode — returns decoded ABIValues</span>
<span class="code-keyword">let</span> decoded = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">multicallWithDecode</span>(<span class="code-property">calls</span>: [
    (
        <span class="code-property">call</span>: <span class="code-type">MulticallCall</span>(
            <span class="code-property">target</span>: usdc,
            <span class="code-property">functionSignature</span>: <span class="code-string">"balanceOf(address)"</span>,
            <span class="code-property">args</span>: [.<span class="code-func">address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>)],
            <span class="code-property">allowFailure</span>: <span class="code-keyword">true</span>
        ),
        <span class="code-property">outputTypes</span>: [.<span class="code-func">uint</span>(<span class="code-property">bits</span>: <span class="code-number">256</span>)]
    ),
    (
        <span class="code-property">call</span>: <span class="code-type">MulticallCall</span>(
            <span class="code-property">target</span>: usdc,
            <span class="code-property">functionSignature</span>: <span class="code-string">"decimals()"</span>,
            <span class="code-property">args</span>: [],
            <span class="code-property">allowFailure</span>: <span class="code-keyword">true</span>
        ),
        <span class="code-property">outputTypes</span>: [.<span class="code-func">uint</span>(<span class="code-property">bits</span>: <span class="code-number">8</span>)]
    )
])

<span class="code-keyword">if</span> <span class="code-keyword">let</span> decoded {
    <span class="code-keyword">for</span> (success, values) <span class="code-keyword">in</span> decoded {
        <span class="code-func">print</span>(<span class="code-string">"</span>\(success)<span class="code-string">: </span>\(values)<span class="code-string">"</span>)
    }
}</pre>
      </div>

      <div class="callout info">
        <div class="callout-title">Multicall3</div>
        <p>Multicall uses the <a href="https://www.multicall3.com/">Multicall3</a> contract deployed at a canonical address on most EVM chains. This batches multiple <code class="code-inline">eth_call</code> requests into a single RPC round-trip.</p>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">multicall</code> returns <code class="code-inline">[MulticallResult]</code> with <code class="code-inline">success: Bool</code> and <code class="code-inline">returnData: Data</code>.</p>
      <p><code class="code-inline">multicallWithDecode</code> returns <code class="code-inline">[(success: Bool, values: [ABIValue])]?</code> with decoded values.</p>

      <h2>Parameters</h2>

      <h3>calls</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">[MulticallCall]</code> or <code class="code-inline">[(call: MulticallCall, outputTypes: [ABIType])]</code></li></ul>
      <p>The batch of contract calls to execute. Each <code class="code-inline">MulticallCall</code> has a <code class="code-inline">target</code> address, <code class="code-inline">callData</code> (or use the convenience init with <code class="code-inline">functionSignature</code> and <code class="code-inline">args</code>), and <code class="code-inline">allowFailure</code> flag.</p>

      <h3>block</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">BlockTag</code> &mdash; default <code class="code-inline">.latest</code></li></ul>
      <p>The block to read state from.</p>

      <div class="page-nav">
        <a href="#/contract/getContract">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; getContract</span>
        </a>
        <a href="#/contract/getContractEvents">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getContractEvents &rarr;</span>
        </a>
      </div>
    `
  },

  '/contract/getContractEvents': {
    title: 'getContractEvents',
    content: `
      <h1>getContractEvents</h1>
      <p class="subtitle">Queries past event logs emitted by a contract via <code class="code-inline">PublicClient</code>.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetContractEvents.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">ViemSwift</span>

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(<span class="code-property">chain</span>: .<span class="code-property">mainnet</span>, <span class="code-property">transport</span>: .<span class="code-func">http</span>())

<span class="code-comment">// Query USDC Transfer events</span>
<span class="code-keyword">let</span> transferEvent = <span class="code-type">ABIEvent</span>(
    <span class="code-property">name</span>: <span class="code-string">"Transfer"</span>,
    <span class="code-property">inputs</span>: [
        .<span class="code-func">init</span>(<span class="code-property">name</span>: <span class="code-string">"from"</span>, <span class="code-property">type</span>: .<span class="code-property">address</span>, <span class="code-property">indexed</span>: <span class="code-keyword">true</span>),
        .<span class="code-func">init</span>(<span class="code-property">name</span>: <span class="code-string">"to"</span>, <span class="code-property">type</span>: .<span class="code-property">address</span>, <span class="code-property">indexed</span>: <span class="code-keyword">true</span>),
        .<span class="code-func">init</span>(<span class="code-property">name</span>: <span class="code-string">"value"</span>, <span class="code-property">type</span>: .<span class="code-func">uint</span>(<span class="code-property">bits</span>: <span class="code-number">256</span>), <span class="code-property">indexed</span>: <span class="code-keyword">false</span>)
    ]
)

<span class="code-keyword">let</span> logs = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getContractEvents</span>(
    <span class="code-property">address</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
    <span class="code-property">event</span>: transferEvent,
    <span class="code-property">fromBlock</span>: .<span class="code-func">number</span>(<span class="code-number">19_000_000</span>),
    <span class="code-property">toBlock</span>: .<span class="code-func">number</span>(<span class="code-number">19_000_100</span>)
)

<span class="code-keyword">for</span> log <span class="code-keyword">in</span> logs {
    <span class="code-func">print</span>(<span class="code-string">"</span>\(log.<span class="code-property">eventName</span>)<span class="code-string">: </span>\(log.<span class="code-property">args</span>)<span class="code-string">"</span>)
}</pre>
      </div>

      <h2>Return Value</h2>
      <p>Returns <code class="code-inline">[ContractEventLog]</code> &mdash; each containing <code class="code-inline">eventName</code>, <code class="code-inline">args: [String: ABIValue]</code>, and the underlying <code class="code-inline">log: Log</code>.</p>

      <h2>Parameters</h2>

      <h3>address</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">String</code></li></ul>
      <p>The contract address to query events from.</p>

      <h3>event</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">ABIEvent</code></li></ul>
      <p>The event definition to filter for.</p>

      <h3>fromBlock</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">BlockTag?</code> &mdash; default <code class="code-inline">nil</code></li></ul>
      <p>Start of the block range to query.</p>

      <h3>toBlock</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">BlockTag?</code> &mdash; default <code class="code-inline">nil</code></li></ul>
      <p>End of the block range to query.</p>

      <div class="page-nav">
        <a href="#/contract/multicall">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; multicall</span>
        </a>
        <a href="#/contract/encodeFunctionData">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">encodeFunctionData &rarr;</span>
        </a>
      </div>
    `
  },

  '/contract/encodeFunctionData': {
    title: 'encodeFunctionData',
    content: `
      <h1>encodeFunctionData</h1>
      <p class="subtitle">Encodes a function call into ABI-encoded calldata.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">EncodeFunctionData.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">ViemSwift</span>

<span class="code-comment">// Encode a transfer(address,uint256) call</span>
<span class="code-keyword">let</span> data = <span class="code-keyword">try</span> <span class="code-type">ABIEncoder</span>.<span class="code-func">encodeFunctionData</span>(
    <span class="code-property">signature</span>: <span class="code-string">"transfer(address,uint256)"</span>,
    <span class="code-property">values</span>: [
        .<span class="code-func">address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>),
        .<span class="code-func">uint</span>(<span class="code-type">BigUInt</span>(<span class="code-number">100_000_000</span>))
    ]
)

<span class="code-func">print</span>(<span class="code-string">"Calldata: </span>\(data.<span class="code-property">hexString</span>)<span class="code-string">"</span>)</pre>
      </div>

      <h2>Return Value</h2>
      <p>Returns <code class="code-inline">Data</code> &mdash; the 4-byte selector followed by ABI-encoded arguments.</p>

      <h2>Parameters</h2>

      <h3>signature</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">String</code></li></ul>
      <p>The Solidity function signature, e.g. <code class="code-inline">"transfer(address,uint256)"</code>.</p>

      <h3>values</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">[ABIValue]</code></li></ul>
      <p>The function arguments to encode.</p>

      <div class="page-nav">
        <a href="#/contract/getContractEvents">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; getContractEvents</span>
        </a>
        <a href="#/contract/decodeFunctionData">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">decodeFunctionData &rarr;</span>
        </a>
      </div>
    `
  },

  '/contract/decodeFunctionData': {
    title: 'decodeFunctionData',
    content: `
      <h1>decodeFunctionData</h1>
      <p class="subtitle">Decodes ABI-encoded calldata back into its function name and argument values.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">DecodeFunctionData.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">ViemSwift</span>

<span class="code-comment">// Decode calldata for transfer(address,uint256)</span>
<span class="code-keyword">let</span> (functionName, values) = <span class="code-keyword">try</span> <span class="code-type">ABIDecoder</span>.<span class="code-func">decodeFunctionData</span>(
    <span class="code-property">signature</span>: <span class="code-string">"transfer(address,uint256)"</span>,
    <span class="code-property">data</span>: calldata
)

<span class="code-func">print</span>(<span class="code-string">"Function: </span>\(functionName)<span class="code-string">"</span>) <span class="code-comment">// "transfer"</span>
<span class="code-func">print</span>(<span class="code-string">"Args: </span>\(values)<span class="code-string">"</span>)       <span class="code-comment">// [.address(...), .uint(...)]</span></pre>
      </div>

      <h2>Return Value</h2>
      <p>Returns <code class="code-inline">(String, [ABIValue])</code> &mdash; a tuple of the function name and decoded argument values.</p>

      <h2>Parameters</h2>

      <h3>signature</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">String</code></li></ul>
      <p>The Solidity function signature to decode against.</p>

      <h3>data</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">Data</code></li></ul>
      <p>The ABI-encoded calldata (including the 4-byte selector).</p>

      <div class="page-nav">
        <a href="#/contract/encodeFunctionData">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; encodeFunctionData</span>
        </a>
        <a href="#/contract/decodeFunctionResult">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">decodeFunctionResult &rarr;</span>
        </a>
      </div>
    `
  },

  '/contract/decodeFunctionResult': {
    title: 'decodeFunctionResult',
    content: `
      <h1>decodeFunctionResult</h1>
      <p class="subtitle">Decodes the return data from an <code class="code-inline">eth_call</code> into typed values.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">DecodeFunctionResult.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">ViemSwift</span>

<span class="code-comment">// Decode a uint256 return value from balanceOf</span>
<span class="code-keyword">let</span> values = <span class="code-keyword">try</span> <span class="code-type">ABIDecoder</span>.<span class="code-func">decodeFunctionResult</span>(
    <span class="code-property">types</span>: [.<span class="code-func">uint</span>(<span class="code-property">bits</span>: <span class="code-number">256</span>)],
    <span class="code-property">data</span>: returnData
)

<span class="code-keyword">if</span> <span class="code-keyword">case</span> .<span class="code-func">uint</span>(<span class="code-keyword">let</span> balance) = values[<span class="code-number">0</span>] {
    <span class="code-func">print</span>(<span class="code-string">"Balance: </span>\(balance)<span class="code-string">"</span>)
}</pre>
      </div>

      <h2>Return Value</h2>
      <p>Returns <code class="code-inline">[ABIValue]</code> &mdash; the decoded return values matching the provided types.</p>

      <h2>Parameters</h2>

      <h3>types</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">[ABIType]</code></li></ul>
      <p>The expected return types to decode the data against.</p>

      <h3>data</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">Data</code></li></ul>
      <p>The raw return data from an <code class="code-inline">eth_call</code>.</p>

      <div class="page-nav">
        <a href="#/contract/decodeFunctionData">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; decodeFunctionData</span>
        </a>
        <a href="#/contract/encodeEventTopics">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">encodeEventTopics &rarr;</span>
        </a>
      </div>
    `
  },

  '/contract/encodeEventTopics': {
    title: 'encodeEventTopics',
    content: `
      <h1>encodeEventTopics</h1>
      <p class="subtitle">Encodes indexed event parameters into topics for log filtering.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">EncodeEventTopics.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">ViemSwift</span>

<span class="code-keyword">let</span> transferEvent = <span class="code-type">ABIEvent</span>(
    <span class="code-property">name</span>: <span class="code-string">"Transfer"</span>,
    <span class="code-property">inputs</span>: [
        .<span class="code-func">init</span>(<span class="code-property">name</span>: <span class="code-string">"from"</span>, <span class="code-property">type</span>: .<span class="code-property">address</span>, <span class="code-property">indexed</span>: <span class="code-keyword">true</span>),
        .<span class="code-func">init</span>(<span class="code-property">name</span>: <span class="code-string">"to"</span>, <span class="code-property">type</span>: .<span class="code-property">address</span>, <span class="code-property">indexed</span>: <span class="code-keyword">true</span>),
        .<span class="code-func">init</span>(<span class="code-property">name</span>: <span class="code-string">"value"</span>, <span class="code-property">type</span>: .<span class="code-func">uint</span>(<span class="code-property">bits</span>: <span class="code-number">256</span>), <span class="code-property">indexed</span>: <span class="code-keyword">false</span>)
    ]
)

<span class="code-comment">// Filter for transfers FROM a specific address (nil = any)</span>
<span class="code-keyword">let</span> topics = <span class="code-keyword">try</span> <span class="code-func">encodeEventTopics</span>(
    <span class="code-property">event</span>: transferEvent,
    <span class="code-property">args</span>: [
        .<span class="code-func">address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>),
        <span class="code-keyword">nil</span>
    ]
)

<span class="code-func">print</span>(<span class="code-string">"Topics: </span>\(topics)<span class="code-string">"</span>)</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Wildcard Filtering</div>
        <p>Pass <code class="code-inline">nil</code> for any indexed parameter you want to match all values. Only indexed parameters can be used as topic filters.</p>
      </div>

      <h2>Return Value</h2>
      <p>Returns <code class="code-inline">[Data?]</code> &mdash; the encoded topics, where <code class="code-inline">nil</code> entries represent wildcards.</p>

      <h2>Parameters</h2>

      <h3>event</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">ABIEvent</code></li></ul>
      <p>The event definition with indexed parameter metadata.</p>

      <h3>args</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">[ABIValue?]</code></li></ul>
      <p>The indexed argument values to encode. Use <code class="code-inline">nil</code> for wildcard matching.</p>

      <div class="page-nav">
        <a href="#/contract/decodeFunctionResult">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; decodeFunctionResult</span>
        </a>
        <a href="#/contract/decodeEventLog">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">decodeEventLog &rarr;</span>
        </a>
      </div>
    `
  },

  '/contract/decodeEventLog': {
    title: 'decodeEventLog',
    content: `
      <h1>decodeEventLog</h1>
      <p class="subtitle">Decodes a raw event log into a named, typed <code class="code-inline">DecodedEventLog</code>.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">DecodeEventLog.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">ViemSwift</span>

<span class="code-keyword">let</span> transferEvent = <span class="code-type">ABIEvent</span>(
    <span class="code-property">name</span>: <span class="code-string">"Transfer"</span>,
    <span class="code-property">inputs</span>: [
        .<span class="code-func">init</span>(<span class="code-property">name</span>: <span class="code-string">"from"</span>, <span class="code-property">type</span>: .<span class="code-property">address</span>, <span class="code-property">indexed</span>: <span class="code-keyword">true</span>),
        .<span class="code-func">init</span>(<span class="code-property">name</span>: <span class="code-string">"to"</span>, <span class="code-property">type</span>: .<span class="code-property">address</span>, <span class="code-property">indexed</span>: <span class="code-keyword">true</span>),
        .<span class="code-func">init</span>(<span class="code-property">name</span>: <span class="code-string">"value"</span>, <span class="code-property">type</span>: .<span class="code-func">uint</span>(<span class="code-property">bits</span>: <span class="code-number">256</span>), <span class="code-property">indexed</span>: <span class="code-keyword">false</span>)
    ]
)

<span class="code-comment">// Decode a raw log from an eth_getLogs response</span>
<span class="code-keyword">let</span> decoded = <span class="code-keyword">try</span> <span class="code-func">decodeEventLog</span>(
    <span class="code-property">event</span>: transferEvent,
    <span class="code-property">topics</span>: log.<span class="code-property">topics</span>,
    <span class="code-property">data</span>: log.<span class="code-property">data</span>
)

<span class="code-func">print</span>(<span class="code-string">"Event: </span>\(decoded.<span class="code-property">eventName</span>)<span class="code-string">"</span>)  <span class="code-comment">// "Transfer"</span>
<span class="code-func">print</span>(<span class="code-string">"From: </span>\(decoded.<span class="code-property">args</span>[<span class="code-string">"from"</span>]!)<span class="code-string">"</span>)
<span class="code-func">print</span>(<span class="code-string">"To: </span>\(decoded.<span class="code-property">args</span>[<span class="code-string">"to"</span>]!)<span class="code-string">"</span>)
<span class="code-func">print</span>(<span class="code-string">"Value: </span>\(decoded.<span class="code-property">args</span>[<span class="code-string">"value"</span>]!)<span class="code-string">"</span>)</pre>
      </div>

      <h2>Return Value</h2>
      <p>Returns <code class="code-inline">DecodedEventLog</code> with:</p>
      <ul>
        <li><code class="code-inline">eventName: String</code> &mdash; the name of the event</li>
        <li><code class="code-inline">args: [String: ABIValue]</code> &mdash; named arguments keyed by parameter name</li>
      </ul>

      <h2>Parameters</h2>

      <h3>event</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">ABIEvent</code></li></ul>
      <p>The event definition used to decode the log.</p>

      <h3>topics</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">[Data]</code></li></ul>
      <p>The log topics array. The first topic is the event signature hash; subsequent topics are indexed parameter values.</p>

      <h3>data</h3>
      <ul><li><strong>Type:</strong> <code class="code-inline">Data</code></li></ul>
      <p>The non-indexed log data.</p>

      <div class="page-nav">
        <a href="#/contract/encodeEventTopics">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; encodeEventTopics</span>
        </a>
        <a href="#/abi/types">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">ABI Types &rarr;</span>
        </a>
      </div>
    `
  }
});
