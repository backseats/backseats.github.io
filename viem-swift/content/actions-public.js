registerPages({
  '/actions/public/getBlockNumber': {
    title: 'getBlockNumber',
    content: `
      <h1>getBlockNumber</h1>
      <p class="subtitle">Returns the number of the most recent block seen.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetBlockNumber.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> blockNumber = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getBlockNumber</span>()
<span class="code-comment">// 19426587</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">BigUInt</code></p>
      <p>The current block number.</p>

      <nav class="page-nav">
        <a href="#/chains" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">Chains</span>
        </a>
        <a href="#/actions/public/getBlock" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getBlock</span>
        </a>
      </nav>
    `
  },

  '/actions/public/getBlock': {
    title: 'getBlock',
    content: `
      <h1>getBlock</h1>
      <p class="subtitle">Returns information about a block at a given block tag.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetBlock.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> block = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getBlock</span>()

<span class="code-func">print</span>(block.<span class="code-property">number</span>)     <span class="code-comment">// 19426587</span>
<span class="code-func">print</span>(block.<span class="code-property">hash</span>)       <span class="code-comment">// "0xabc..."</span>
<span class="code-func">print</span>(block.<span class="code-property">timestamp</span>)  <span class="code-comment">// 1710000000</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">Block</code></p>
      <p>A block object containing <code class="code-inline">number</code>, <code class="code-inline">hash</code>, <code class="code-inline">parentHash</code>, <code class="code-inline">timestamp</code>, <code class="code-inline">gasUsed</code>, <code class="code-inline">gasLimit</code>, <code class="code-inline">baseFeePerGas</code>, and <code class="code-inline">transactions</code>.</p>

      <h2>Parameters</h2>

      <h3>block <span class="param-type">BlockTag</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">BlockTag</code></li>
      </ul>
      <p>The block tag to query. Defaults to <code class="code-inline">.latest</code>.</p>
      <div class="code-block">
        <div class="code-block-header">GetBlockByTag.swift</div>
        <pre><span class="code-keyword">let</span> block = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getBlock</span>(block: .<span class="code-property">pending</span>)</pre>
      </div>

      <nav class="page-nav">
        <a href="#/actions/public/getBlockNumber" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getBlockNumber</span>
        </a>
        <a href="#/actions/public/getBalance" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getBalance</span>
        </a>
      </nav>
    `
  },

  '/actions/public/getBalance': {
    title: 'getBalance',
    content: `
      <h1>getBalance</h1>
      <p class="subtitle">Returns the balance of an address in wei.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetBalance.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> balance = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getBalance</span>(
    address: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>
)
<span class="code-comment">// 10000000000000000000 (10 ETH in wei)</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">BigUInt</code></p>
      <p>The balance in wei as a <code class="code-inline">BigUInt</code>.</p>

      <h2>Parameters</h2>

      <h3>address <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The address to check the balance for.</p>

      <h3>block <span class="param-type">BlockTag</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">BlockTag</code></li>
      </ul>
      <p>The block tag to query at. Defaults to <code class="code-inline">.latest</code>.</p>
      <div class="code-block">
        <div class="code-block-header">GetBalanceAtBlock.swift</div>
        <pre><span class="code-keyword">let</span> balance = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getBalance</span>(
    address: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
    block: .<span class="code-property">earliest</span>
)</pre>
      </div>

      <nav class="page-nav">
        <a href="#/actions/public/getBlock" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getBlock</span>
        </a>
        <a href="#/actions/public/getTransactionCount" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getTransactionCount</span>
        </a>
      </nav>
    `
  },

  '/actions/public/getTransactionCount': {
    title: 'getTransactionCount',
    content: `
      <h1>getTransactionCount</h1>
      <p class="subtitle">Returns the number of transactions (nonce) sent from an address.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetTransactionCount.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> nonce = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getTransactionCount</span>(
    address: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>
)
<span class="code-comment">// 420</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">BigUInt</code></p>
      <p>The number of transactions sent from the address (i.e., the nonce).</p>

      <h2>Parameters</h2>

      <h3>address <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The address to retrieve the transaction count for.</p>

      <h3>block <span class="param-type">BlockTag</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">BlockTag</code></li>
      </ul>
      <p>The block tag to query at. Defaults to <code class="code-inline">.latest</code>.</p>
      <div class="code-block">
        <div class="code-block-header">GetTransactionCountAtBlock.swift</div>
        <pre><span class="code-keyword">let</span> nonce = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getTransactionCount</span>(
    address: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
    block: .<span class="code-property">pending</span>
)</pre>
      </div>

      <nav class="page-nav">
        <a href="#/actions/public/getBalance" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getBalance</span>
        </a>
        <a href="#/actions/public/getTransaction" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getTransaction</span>
        </a>
      </nav>
    `
  },

  '/actions/public/getTransaction': {
    title: 'getTransaction',
    content: `
      <h1>getTransaction</h1>
      <p class="subtitle">Returns information about a transaction given its hash.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetTransaction.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> tx = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getTransaction</span>(
    hash: <span class="code-string">"0x88df016429689c079f3b2f6ad39fa052532c56795b733da78a91ebe6a713944b"</span>
)

<span class="code-func">print</span>(tx.<span class="code-property">from</span>)       <span class="code-comment">// "0xd8dA..."</span>
<span class="code-func">print</span>(tx.<span class="code-property">to</span>)         <span class="code-comment">// "0x1234..."</span>
<span class="code-func">print</span>(tx.<span class="code-property">value</span>)      <span class="code-comment">// 1000000000000000000</span>
<span class="code-func">print</span>(tx.<span class="code-property">gasPrice</span>)   <span class="code-comment">// 20000000000</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">TransactionResponse</code></p>
      <p>A transaction object containing <code class="code-inline">hash</code>, <code class="code-inline">from</code>, <code class="code-inline">to</code>, <code class="code-inline">value</code>, <code class="code-inline">nonce</code>, <code class="code-inline">gasPrice</code>, <code class="code-inline">maxFeePerGas</code>, <code class="code-inline">maxPriorityFeePerGas</code>, <code class="code-inline">gas</code>, <code class="code-inline">input</code>, <code class="code-inline">blockNumber</code>, <code class="code-inline">blockHash</code>, <code class="code-inline">transactionIndex</code>, and <code class="code-inline">chainId</code>.</p>

      <h2>Parameters</h2>

      <h3>hash <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The hash of the transaction to look up.</p>

      <nav class="page-nav">
        <a href="#/actions/public/getTransactionCount" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getTransactionCount</span>
        </a>
        <a href="#/actions/public/getTransactionReceipt" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getTransactionReceipt</span>
        </a>
      </nav>
    `
  },

  '/actions/public/getTransactionReceipt': {
    title: 'getTransactionReceipt',
    content: `
      <h1>getTransactionReceipt</h1>
      <p class="subtitle">Returns the receipt of a transaction that has been mined.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetTransactionReceipt.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> receipt = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getTransactionReceipt</span>(
    hash: <span class="code-string">"0x88df016429689c079f3b2f6ad39fa052532c56795b733da78a91ebe6a713944b"</span>
)

<span class="code-func">print</span>(receipt.<span class="code-property">status</span>)           <span class="code-comment">// .success</span>
<span class="code-func">print</span>(receipt.<span class="code-property">gasUsed</span>)          <span class="code-comment">// 21000</span>
<span class="code-func">print</span>(receipt.<span class="code-property">effectiveGasPrice</span>) <span class="code-comment">// 20000000000</span>
<span class="code-func">print</span>(receipt.<span class="code-property">logs</span>.<span class="code-property">count</span>)       <span class="code-comment">// 0</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">TransactionReceipt</code></p>
      <p>A receipt object containing <code class="code-inline">transactionHash</code>, <code class="code-inline">transactionIndex</code>, <code class="code-inline">blockHash</code>, <code class="code-inline">blockNumber</code>, <code class="code-inline">from</code>, <code class="code-inline">to</code>, <code class="code-inline">gasUsed</code>, <code class="code-inline">effectiveGasPrice</code>, <code class="code-inline">cumulativeGasUsed</code>, <code class="code-inline">status</code> (<code class="code-inline">.success</code> or <code class="code-inline">.failure</code>), and <code class="code-inline">logs</code>.</p>

      <h2>Parameters</h2>

      <h3>hash <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The hash of the transaction to get the receipt for.</p>

      <nav class="page-nav">
        <a href="#/actions/public/getTransaction" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getTransaction</span>
        </a>
        <a href="#/actions/public/waitForTransactionReceipt" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">waitForTransactionReceipt</span>
        </a>
      </nav>
    `
  },

  '/actions/public/waitForTransactionReceipt': {
    title: 'waitForTransactionReceipt',
    content: `
      <h1>waitForTransactionReceipt</h1>
      <p class="subtitle">Waits for a transaction to be mined and returns its receipt. Polls the node until the transaction is confirmed or the timeout is reached.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">WaitForTransactionReceipt.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> receipt = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">waitForTransactionReceipt</span>(
    hash: <span class="code-string">"0x88df016429689c079f3b2f6ad39fa052532c56795b733da78a91ebe6a713944b"</span>
)

<span class="code-func">print</span>(receipt.<span class="code-property">status</span>)  <span class="code-comment">// .success</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">TransactionReceipt</code></p>
      <p>The transaction receipt, identical to the type returned by <a href="#/actions/public/getTransactionReceipt"><code class="code-inline">getTransactionReceipt</code></a>.</p>

      <h2>Parameters</h2>

      <h3>hash <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The hash of the transaction to wait for.</p>

      <h3>confirmations <span class="param-type">Int</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">Int</code></li>
      </ul>
      <p>The number of confirmations to wait for before returning. Defaults to <code class="code-inline">1</code>.</p>
      <div class="code-block">
        <div class="code-block-header">WaitForConfirmations.swift</div>
        <pre><span class="code-keyword">let</span> receipt = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">waitForTransactionReceipt</span>(
    hash: txHash,
    confirmations: <span class="code-number">6</span>
)</pre>
      </div>

      <h3>pollingInterval <span class="param-type">TimeInterval</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">TimeInterval</code></li>
      </ul>
      <p>How often (in seconds) to poll for the receipt. Defaults to <code class="code-inline">1.0</code>.</p>

      <h3>timeout <span class="param-type">TimeInterval</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">TimeInterval</code></li>
      </ul>
      <p>Maximum time (in seconds) to wait before throwing a timeout error. Defaults to <code class="code-inline">120.0</code>.</p>
      <div class="code-block">
        <div class="code-block-header">WaitWithTimeout.swift</div>
        <pre><span class="code-keyword">let</span> receipt = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">waitForTransactionReceipt</span>(
    hash: txHash,
    confirmations: <span class="code-number">3</span>,
    pollingInterval: <span class="code-number">2.0</span>,
    timeout: <span class="code-number">60.0</span>
)</pre>
      </div>

      <nav class="page-nav">
        <a href="#/actions/public/getTransactionReceipt" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getTransactionReceipt</span>
        </a>
        <a href="#/actions/public/getGasPrice" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getGasPrice</span>
        </a>
      </nav>
    `
  },

  '/actions/public/getGasPrice': {
    title: 'getGasPrice',
    content: `
      <h1>getGasPrice</h1>
      <p class="subtitle">Returns the current gas price in wei.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetGasPrice.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> gasPrice = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getGasPrice</span>()
<span class="code-comment">// 20000000000 (20 Gwei)</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">BigUInt</code></p>
      <p>The current gas price in wei.</p>

      <nav class="page-nav">
        <a href="#/actions/public/waitForTransactionReceipt" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">waitForTransactionReceipt</span>
        </a>
        <a href="#/actions/public/estimateGas" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">estimateGas</span>
        </a>
      </nav>
    `
  },

  '/actions/public/estimateGas': {
    title: 'estimateGas',
    content: `
      <h1>estimateGas</h1>
      <p class="subtitle">Estimates the gas required to execute a transaction.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">EstimateGas.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> gas = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">estimateGas</span>(
    from: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>,
    to: <span class="code-string">"0x70997970C51812dc3A010C7d01b50e0d17dc79C8"</span>,
    value: <span class="code-number">1000000000000000000</span>,
    data: <span class="code-keyword">nil</span>
)
<span class="code-comment">// 21000</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">BigUInt</code></p>
      <p>The estimated gas units required for the transaction.</p>

      <h2>Parameters</h2>

      <h3>from <span class="param-type">String?</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String?</code></li>
      </ul>
      <p>The sender address. Optional.</p>

      <h3>to <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The recipient address.</p>

      <h3>value <span class="param-type">BigUInt?</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">BigUInt?</code></li>
      </ul>
      <p>The amount of wei to send. Optional.</p>

      <h3>data <span class="param-type">Data?</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">Data?</code></li>
      </ul>
      <p>The calldata for the transaction (e.g., an encoded contract call). Optional.</p>
      <div class="code-block">
        <div class="code-block-header">EstimateGasContract.swift</div>
        <pre><span class="code-keyword">let</span> gas = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">estimateGas</span>(
    from: <span class="code-keyword">nil</span>,
    to: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
    value: <span class="code-keyword">nil</span>,
    data: encodedTransferData
)</pre>
      </div>

      <nav class="page-nav">
        <a href="#/actions/public/getGasPrice" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getGasPrice</span>
        </a>
        <a href="#/actions/public/estimateFeesPerGas" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">estimateFeesPerGas</span>
        </a>
      </nav>
    `
  },

  '/actions/public/estimateFeesPerGas': {
    title: 'estimateFeesPerGas',
    content: `
      <h1>estimateFeesPerGas</h1>
      <p class="subtitle">Returns an estimate of EIP-1559 fees (maxFeePerGas and maxPriorityFeePerGas) for the current network conditions.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">EstimateFeesPerGas.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> fees = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">estimateFeesPerGas</span>()

<span class="code-func">print</span>(fees.<span class="code-property">maxFeePerGas</span>)         <span class="code-comment">// 25000000000</span>
<span class="code-func">print</span>(fees.<span class="code-property">maxPriorityFeePerGas</span>)  <span class="code-comment">// 1500000000</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">FeeEstimate</code></p>
      <p>An object containing <code class="code-inline">maxFeePerGas</code> and <code class="code-inline">maxPriorityFeePerGas</code>, both as <code class="code-inline">BigUInt</code>.</p>

      <nav class="page-nav">
        <a href="#/actions/public/estimateGas" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">estimateGas</span>
        </a>
        <a href="#/actions/public/getChainId" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getChainId</span>
        </a>
      </nav>
    `
  },

  '/actions/public/getChainId': {
    title: 'getChainId',
    content: `
      <h1>getChainId</h1>
      <p class="subtitle">Returns the chain ID of the connected network.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetChainId.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> chainId = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getChainId</span>()
<span class="code-comment">// 1</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">BigUInt</code></p>
      <p>The chain ID (e.g., <code class="code-inline">1</code> for Ethereum mainnet, <code class="code-inline">10</code> for Optimism, <code class="code-inline">8453</code> for Base).</p>

      <nav class="page-nav">
        <a href="#/actions/public/estimateFeesPerGas" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">estimateFeesPerGas</span>
        </a>
        <a href="#/actions/public/getLogs" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getLogs</span>
        </a>
      </nav>
    `
  },

  '/actions/public/getLogs': {
    title: 'getLogs',
    content: `
      <h1>getLogs</h1>
      <p class="subtitle">Returns event logs matching the given filter criteria.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetLogs.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> filter = <span class="code-type">LogFilter</span>(
    address: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
    topics: <span class="code-keyword">nil</span>,
    fromBlock: .<span class="code-property">latest</span>,
    toBlock: .<span class="code-property">latest</span>
)

<span class="code-keyword">let</span> logs = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getLogs</span>(filter: filter)

<span class="code-keyword">for</span> log <span class="code-keyword">in</span> logs {
    <span class="code-func">print</span>(log.<span class="code-property">address</span>)          <span class="code-comment">// "0xA0b8..."</span>
    <span class="code-func">print</span>(log.<span class="code-property">topics</span>)           <span class="code-comment">// [Data]</span>
    <span class="code-func">print</span>(log.<span class="code-property">transactionHash</span>)  <span class="code-comment">// "0x..."</span>
}</pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">[Log]</code></p>
      <p>An array of <code class="code-inline">Log</code> objects. Each log contains <code class="code-inline">address</code>, <code class="code-inline">topics</code>, <code class="code-inline">data</code>, <code class="code-inline">blockNumber</code>, <code class="code-inline">transactionHash</code>, <code class="code-inline">transactionIndex</code>, <code class="code-inline">blockHash</code>, <code class="code-inline">logIndex</code>, and <code class="code-inline">removed</code>.</p>

      <h2>Parameters</h2>

      <h3>filter <span class="param-type">LogFilter</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">LogFilter</code></li>
      </ul>
      <p>A filter object specifying which logs to retrieve.</p>
      <p><code class="code-inline">LogFilter</code> has the following properties:</p>
      <ul>
        <li><code class="code-inline">address</code> &mdash; <code class="code-inline">String?</code> &mdash; Contract address to filter by.</li>
        <li><code class="code-inline">topics</code> &mdash; <code class="code-inline">[Data]?</code> &mdash; Array of topic filters.</li>
        <li><code class="code-inline">fromBlock</code> &mdash; <code class="code-inline">BlockTag?</code> &mdash; Starting block.</li>
        <li><code class="code-inline">toBlock</code> &mdash; <code class="code-inline">BlockTag?</code> &mdash; Ending block.</li>
      </ul>

      <nav class="page-nav">
        <a href="#/actions/public/getChainId" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getChainId</span>
        </a>
        <a href="#/actions/public/getCode" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getCode</span>
        </a>
      </nav>
    `
  },

  '/actions/public/getCode': {
    title: 'getCode',
    content: `
      <h1>getCode</h1>
      <p class="subtitle">Returns the bytecode at a given contract address.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetCode.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> bytecode = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getCode</span>(
    address: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>
)

<span class="code-func">print</span>(bytecode.<span class="code-property">count</span>)  <span class="code-comment">// byte count of the deployed contract</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">Data</code></p>
      <p>The contract bytecode as raw <code class="code-inline">Data</code>. Returns empty data for EOA (non-contract) addresses.</p>

      <h2>Parameters</h2>

      <h3>address <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The address to retrieve the bytecode for.</p>

      <h3>block <span class="param-type">BlockTag</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">BlockTag</code></li>
      </ul>
      <p>The block tag to query at. Defaults to <code class="code-inline">.latest</code>.</p>

      <nav class="page-nav">
        <a href="#/actions/public/getLogs" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getLogs</span>
        </a>
        <a href="#/actions/public/getStorageAt" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getStorageAt</span>
        </a>
      </nav>
    `
  },

  '/actions/public/getStorageAt': {
    title: 'getStorageAt',
    content: `
      <h1>getStorageAt</h1>
      <p class="subtitle">Returns the value of a storage slot at a given address.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetStorageAt.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> value = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getStorageAt</span>(
    address: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
    key: <span class="code-string">"0x0"</span>
)

<span class="code-func">print</span>(value.<span class="code-property">hexEncodedString</span>())  <span class="code-comment">// "0x000...001"</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">Data</code></p>
      <p>The 32-byte storage value as raw <code class="code-inline">Data</code>.</p>

      <h2>Parameters</h2>

      <h3>address <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The contract address to read storage from.</p>

      <h3>key <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The hex-encoded storage slot to read (e.g., <code class="code-inline">"0x0"</code> for slot 0).</p>

      <h3>block <span class="param-type">BlockTag</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">BlockTag</code></li>
      </ul>
      <p>The block tag to query at. Defaults to <code class="code-inline">.latest</code>.</p>

      <nav class="page-nav">
        <a href="#/actions/public/getCode" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getCode</span>
        </a>
        <a href="#/actions/public/call" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">call</span>
        </a>
      </nav>
    `
  },

  '/actions/public/call': {
    title: 'call',
    content: `
      <h1>call</h1>
      <p class="subtitle">Executes a read-only call against a contract without creating a transaction. This is the low-level primitive behind contract reads.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">Call.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-comment">// Encode a balanceOf(address) call</span>
<span class="code-keyword">let</span> calldata = <span class="code-type">Data</span>(hex: <span class="code-string">"0x70a08231000000000000000000000000d8da6bf26964af9d7eed9e03e53415d37aa96045"</span>)

<span class="code-keyword">let</span> result = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">call</span>(
    to: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
    data: calldata
)

<span class="code-func">print</span>(result.<span class="code-property">hexEncodedString</span>())  <span class="code-comment">// ABI-encoded return value</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">Data</code></p>
      <p>The ABI-encoded return value from the contract call.</p>

      <h2>Parameters</h2>

      <h3>to <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The contract address to call.</p>

      <h3>data <span class="param-type">Data</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">Data</code></li>
      </ul>
      <p>The ABI-encoded function selector and arguments.</p>

      <h3>block <span class="param-type">BlockTag</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">BlockTag</code></li>
      </ul>
      <p>The block tag to execute the call against. Defaults to <code class="code-inline">.latest</code>.</p>
      <div class="code-block">
        <div class="code-block-header">CallAtBlock.swift</div>
        <pre><span class="code-keyword">let</span> result = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">call</span>(
    to: contractAddress,
    data: calldata,
    block: .<span class="code-property">pending</span>
)</pre>
      </div>

      <nav class="page-nav">
        <a href="#/actions/public/getStorageAt" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getStorageAt</span>
        </a>
        <a href="#/actions/public/getProof" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getProof</span>
        </a>
      </nav>
    `
  },

  '/actions/public/getProof': {
    title: 'getProof',
    content: `
      <h1>getProof</h1>
      <p class="subtitle">Returns the Merkle proof for an account and its storage slots (eth_getProof).</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetProof.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> proof = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getProof</span>(
    address: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
    storageKeys: [<span class="code-string">"0x0"</span>, <span class="code-string">"0x1"</span>]
)

<span class="code-func">print</span>(proof.<span class="code-property">balance</span>)       <span class="code-comment">// account balance</span>
<span class="code-func">print</span>(proof.<span class="code-property">nonce</span>)         <span class="code-comment">// account nonce</span>
<span class="code-func">print</span>(proof.<span class="code-property">codeHash</span>)      <span class="code-comment">// hash of the contract code</span>
<span class="code-func">print</span>(proof.<span class="code-property">storageHash</span>)   <span class="code-comment">// root of the storage trie</span>
<span class="code-func">print</span>(proof.<span class="code-property">accountProof</span>)  <span class="code-comment">// Merkle proof nodes</span>
<span class="code-func">print</span>(proof.<span class="code-property">storageProof</span>)  <span class="code-comment">// storage proofs per key</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">EthProof</code></p>
      <p>An object containing <code class="code-inline">address</code>, <code class="code-inline">accountProof</code>, <code class="code-inline">balance</code>, <code class="code-inline">codeHash</code>, <code class="code-inline">nonce</code>, <code class="code-inline">storageHash</code>, and <code class="code-inline">storageProof</code>.</p>

      <h2>Parameters</h2>

      <h3>address <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The address to retrieve the proof for.</p>

      <h3>storageKeys <span class="param-type">[String]</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">[String]</code></li>
      </ul>
      <p>An array of hex-encoded storage slot keys to include proofs for.</p>

      <h3>block <span class="param-type">BlockTag</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">BlockTag</code></li>
      </ul>
      <p>The block tag to query at. Defaults to <code class="code-inline">.latest</code>.</p>

      <nav class="page-nav">
        <a href="#/actions/public/call" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">call</span>
        </a>
        <a href="#/actions/public/watchBlockNumber" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">watchBlockNumber</span>
        </a>
      </nav>
    `
  },

  '/actions/public/watchBlockNumber': {
    title: 'watchBlockNumber',
    content: `
      <h1>watchBlockNumber</h1>
      <p class="subtitle">Returns an <code class="code-inline">AsyncStream</code> that emits the latest block number at a given polling interval.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">WatchBlockNumber.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> stream = client.<span class="code-func">watchBlockNumber</span>()

<span class="code-keyword">for</span> <span class="code-keyword">await</span> blockNumber <span class="code-keyword">in</span> stream {
    <span class="code-func">print</span>(<span class="code-string">"New block: </span>\\(blockNumber)<span class="code-string">"</span>)
}</pre>
      </div>

      <div class="callout info">
        <div class="callout-title">Note</div>
        <p><code class="code-inline">watchBlockNumber</code> is not an <code class="code-inline">async throws</code> method. It returns an <code class="code-inline">AsyncStream</code> synchronously, which you then iterate with <code class="code-inline">for await</code>.</p>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">AsyncStream&lt;BigUInt&gt;</code></p>
      <p>An asynchronous stream of block numbers. Each element is emitted when a new block is detected.</p>

      <h2>Parameters</h2>

      <h3>pollingInterval <span class="param-type">TimeInterval</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">TimeInterval</code></li>
      </ul>
      <p>How often (in seconds) to poll for new blocks. Defaults to <code class="code-inline">4.0</code>.</p>
      <div class="code-block">
        <div class="code-block-header">WatchBlockNumberFast.swift</div>
        <pre><span class="code-keyword">let</span> stream = client.<span class="code-func">watchBlockNumber</span>(pollingInterval: <span class="code-number">1.0</span>)

<span class="code-keyword">for</span> <span class="code-keyword">await</span> blockNumber <span class="code-keyword">in</span> stream {
    <span class="code-func">print</span>(<span class="code-string">"Block: </span>\\(blockNumber)<span class="code-string">"</span>)
}</pre>
      </div>

      <nav class="page-nav">
        <a href="#/actions/public/getProof" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getProof</span>
        </a>
        <a href="#/actions/public/watchBlocks" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">watchBlocks</span>
        </a>
      </nav>
    `
  },

  '/actions/public/watchBlocks': {
    title: 'watchBlocks',
    content: `
      <h1>watchBlocks</h1>
      <p class="subtitle">Returns an <code class="code-inline">AsyncStream</code> that emits full block objects as new blocks are produced.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">WatchBlocks.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> stream = client.<span class="code-func">watchBlocks</span>()

<span class="code-keyword">for</span> <span class="code-keyword">await</span> block <span class="code-keyword">in</span> stream {
    <span class="code-func">print</span>(<span class="code-string">"Block </span>\\(block.<span class="code-property">number</span>)<span class="code-string"> &mdash; gas used: </span>\\(block.<span class="code-property">gasUsed</span>)<span class="code-string">"</span>)
}</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Tip</div>
        <p>Use <code class="code-inline">includeTransactions: true</code> to receive full transaction objects inside each block. By default, only transaction hashes are included.</p>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">AsyncStream&lt;Block&gt;</code></p>
      <p>An asynchronous stream of <code class="code-inline">Block</code> objects.</p>

      <h2>Parameters</h2>

      <h3>pollingInterval <span class="param-type">TimeInterval</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">TimeInterval</code></li>
      </ul>
      <p>How often (in seconds) to poll for new blocks. Defaults to <code class="code-inline">4.0</code>.</p>

      <h3>includeTransactions <span class="param-type">Bool</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">Bool</code></li>
      </ul>
      <p>Whether to include full transaction objects in the block. Defaults to <code class="code-inline">false</code>.</p>
      <div class="code-block">
        <div class="code-block-header">WatchBlocksWithTxs.swift</div>
        <pre><span class="code-keyword">let</span> stream = client.<span class="code-func">watchBlocks</span>(
    pollingInterval: <span class="code-number">2.0</span>,
    includeTransactions: <span class="code-keyword">true</span>
)

<span class="code-keyword">for</span> <span class="code-keyword">await</span> block <span class="code-keyword">in</span> stream {
    <span class="code-func">print</span>(<span class="code-string">"Block </span>\\(block.<span class="code-property">number</span>)<span class="code-string"> has </span>\\(block.<span class="code-property">transactions</span>.<span class="code-property">count</span>)<span class="code-string"> transactions"</span>)
}</pre>
      </div>

      <nav class="page-nav">
        <a href="#/actions/public/watchBlockNumber" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">watchBlockNumber</span>
        </a>
        <a href="#/actions/wallet/sendTransaction" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">sendTransaction</span>
        </a>
      </nav>
    `
  }
});
