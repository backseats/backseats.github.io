registerPages({
  '/clients/intro': {
    title: 'Introduction to Clients',
    content: `
      <p class="subtitle">Clients are the core interface for interacting with the Ethereum network in viem-swift. They provide a type-safe, Swift-native way to read blockchain data and send transactions.</p>

      <h2>Overview</h2>
      <p>viem-swift provides two client types, each modeled as a Swift <code class="code-inline">actor</code> for safe concurrency:</p>
      <ul>
        <li><strong>PublicClient</strong> &mdash; Read-only access to the blockchain. Query balances, block numbers, transaction receipts, call contracts, and more.</li>
        <li><strong>WalletClient</strong> &mdash; Sends transactions and signs messages. Requires a <code class="code-inline">PrivateKeyAccount</code> for signing.</li>
      </ul>

      <h2>Client Architecture</h2>
      <p>Every client needs two things: a <strong>chain</strong> that defines which network to connect to, and a <strong>transport</strong> that handles the underlying JSON-RPC communication.</p>

      <div class="code-block">
        <div class="code-block-header">ClientArchitecture.swift</div>
        <pre><span class="code-comment">// A transport connects clients to an Ethereum node</span>
<span class="code-keyword">let</span> transport = <span class="code-type">HTTPTransport</span>(url: <span class="code-string">"https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY"</span>)

<span class="code-comment">// PublicClient: read blockchain data</span>
<span class="code-keyword">let</span> publicClient = <span class="code-type">PublicClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    transport: transport
)

<span class="code-comment">// WalletClient: send transactions and sign</span>
<span class="code-keyword">let</span> account = <span class="code-keyword">try</span> <span class="code-type">PrivateKeyAccount</span>(privateKey: privateKey)
<span class="code-keyword">let</span> walletClient = <span class="code-type">WalletClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    account: account,
    transport: transport
)</pre>
      </div>

      <h2>Quick Example</h2>

      <div class="code-block">
        <div class="code-block-header">QuickStart.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-comment">// Create a public client with the default RPC</span>
<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-comment">// Read the latest block number</span>
<span class="code-keyword">let</span> blockNumber = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getBlockNumber</span>()
<span class="code-func">print</span>(<span class="code-string">"Latest block: </span>\\(blockNumber)<span class="code-string">"</span>)

<span class="code-comment">// Check an address balance</span>
<span class="code-keyword">let</span> balance = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getBalance</span>(address: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>)
<span class="code-func">print</span>(<span class="code-string">"Balance: </span>\\(balance)<span class="code-string"> wei"</span>)</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Tip</div>
        <p>Both client types are Swift <code class="code-inline">actor</code>s, which means all their methods are automatically thread-safe. You access them with <code class="code-inline">await</code> from any concurrency context.</p>
      </div>

      <h2>Transports</h2>
      <p>viem-swift ships with three transport types:</p>
      <ul>
        <li><a href="#/clients/transports/http"><strong>HTTPTransport</strong></a> &mdash; Standard JSON-RPC over HTTP. Best for most use cases.</li>
        <li><a href="#/clients/transports/websocket"><strong>WebSocketTransport</strong></a> &mdash; Persistent connection with subscription support. Ideal for real-time event streaming.</li>
        <li><a href="#/clients/transports/batch"><strong>BatchHTTPTransport</strong></a> &mdash; Batches multiple RPC calls into a single HTTP request for efficiency.</li>
      </ul>

      <nav class="page-nav">
        <a href="#/platform-support" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">Platform Support</span>
        </a>
        <a href="#/clients/public" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Public Client</span>
        </a>
      </nav>
    `
  },

  '/clients/public': {
    title: 'Public Client',
    content: `
      <p class="subtitle">The <code class="code-inline">PublicClient</code> actor provides read-only access to the Ethereum blockchain. Use it to fetch balances, block data, transaction receipts, call contracts, and more.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Import.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift</pre>
      </div>

      <h2>Usage</h2>
      <p>A <code class="code-inline">PublicClient</code> can be created with an explicit transport, an RPC URL string, or using the chain's default RPC endpoint.</p>

      <h3>With a Transport</h3>
      <div class="code-block">
        <div class="code-block-header">WithTransport.swift</div>
        <pre><span class="code-keyword">let</span> transport = <span class="code-type">HTTPTransport</span>(url: <span class="code-string">"https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY"</span>)

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    transport: transport
)</pre>
      </div>

      <h3>With an RPC URL String</h3>
      <div class="code-block">
        <div class="code-block-header">WithRPCURL.swift</div>
        <pre><span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    rpcURL: <span class="code-string">"https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY"</span>
)</pre>
      </div>

      <h3>With Default RPC</h3>
      <div class="code-block">
        <div class="code-block-header">WithDefaultRPC.swift</div>
        <pre><span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)</pre>
      </div>

      <h2>Parameters</h2>

      <h3>chain</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">Chain</code></td></tr>
        <tr><td><strong>Required</strong></td><td>Yes</td></tr>
      </table>
      <p>The target chain configuration. Use a predefined chain like <code class="code-inline">.mainnet</code> or <code class="code-inline">.sepolia</code>, or create a custom <code class="code-inline">Chain</code> struct. See <a href="#/chains">Chains</a>.</p>

      <h3>transport</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">HTTPTransport</code></td></tr>
        <tr><td><strong>Required</strong></td><td>No (use this <em>or</em> <code class="code-inline">rpcURL</code>)</td></tr>
      </table>
      <p>A pre-configured transport instance. Use this when you need to share a transport across multiple clients or configure a custom <code class="code-inline">URLSession</code>.</p>

      <h3>rpcURL</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">String</code></td></tr>
        <tr><td><strong>Required</strong></td><td>No (use this <em>or</em> <code class="code-inline">transport</code>)</td></tr>
      </table>
      <p>An RPC endpoint URL string. The client will create an <code class="code-inline">HTTPTransport</code> internally.</p>

      <h3>allowInsecure</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">Bool</code></td></tr>
        <tr><td><strong>Default</strong></td><td><code class="code-inline">false</code></td></tr>
      </table>
      <p>When using the <code class="code-inline">rpcURL</code> initializer, set to <code class="code-inline">true</code> to allow non-HTTPS connections. Only use this for local development nodes.</p>

      <h2>Available Actions</h2>
      <p>The <code class="code-inline">PublicClient</code> exposes the following methods:</p>
      <ul>
        <li><a href="#/actions/public/get-block-number"><code class="code-inline">getBlockNumber()</code></a> &mdash; Returns the current block number</li>
        <li><a href="#/actions/public/get-balance"><code class="code-inline">getBalance(address:block:)</code></a> &mdash; Returns the balance of an address in wei</li>
        <li><a href="#/actions/public/get-transaction-count"><code class="code-inline">getTransactionCount(address:block:)</code></a> &mdash; Returns the number of transactions sent from an address</li>
        <li><a href="#/actions/public/get-gas-price"><code class="code-inline">getGasPrice()</code></a> &mdash; Returns the current gas price</li>
        <li><a href="#/actions/public/get-chain-id"><code class="code-inline">getChainId()</code></a> &mdash; Returns the chain ID</li>
        <li><a href="#/actions/public/estimate-gas"><code class="code-inline">estimateGas(from:to:value:data:)</code></a> &mdash; Estimates gas for a transaction</li>
        <li><a href="#/actions/public/call"><code class="code-inline">call(to:data:block:)</code></a> &mdash; Executes a read-only call</li>
        <li><a href="#/actions/public/send-raw-transaction"><code class="code-inline">sendRawTransaction(data:)</code></a> &mdash; Sends a signed raw transaction</li>
        <li><a href="#/actions/public/get-max-priority-fee-per-gas"><code class="code-inline">getMaxPriorityFeePerGas()</code></a> &mdash; Returns the max priority fee per gas</li>
        <li><a href="#/actions/public/get-block"><code class="code-inline">getBlock(block:)</code></a> &mdash; Returns block information</li>
        <li><a href="#/actions/public/get-transaction"><code class="code-inline">getTransaction(hash:)</code></a> &mdash; Returns transaction details by hash</li>
        <li><a href="#/actions/public/get-transaction-receipt"><code class="code-inline">getTransactionReceipt(hash:)</code></a> &mdash; Returns the receipt of a mined transaction</li>
        <li><a href="#/actions/public/wait-for-transaction-receipt"><code class="code-inline">waitForTransactionReceipt(hash:confirmations:pollingInterval:timeout:)</code></a> &mdash; Waits for a transaction to be mined</li>
        <li><a href="#/actions/public/get-logs"><code class="code-inline">getLogs(filter:)</code></a> &mdash; Returns logs matching a filter</li>
        <li><a href="#/actions/public/estimate-fees-per-gas"><code class="code-inline">estimateFeesPerGas()</code></a> &mdash; Returns fee estimates for EIP-1559</li>
        <li><a href="#/actions/public/get-code"><code class="code-inline">getCode(address:block:)</code></a> &mdash; Returns the bytecode at an address</li>
        <li><a href="#/actions/public/get-storage-at"><code class="code-inline">getStorageAt(address:key:block:)</code></a> &mdash; Returns the value from a storage slot</li>
        <li><a href="#/actions/public/read-contract"><code class="code-inline">readContract(address:functionSignature:args:outputTypes:block:)</code></a> &mdash; Reads data from a smart contract</li>
        <li><a href="#/actions/public/multicall"><code class="code-inline">multicall(calls:block:)</code></a> &mdash; Batches multiple contract reads into one call</li>
      </ul>

      <div class="callout tip">
        <div class="callout-title">Tip</div>
        <p>For production applications, use an authenticated RPC provider like <a href="https://www.alchemy.com" target="_blank">Alchemy</a>, <a href="https://www.infura.io" target="_blank">Infura</a>, or <a href="https://www.quicknode.com" target="_blank">QuickNode</a>. The default public RPC endpoints have strict rate limits and are not suitable for production traffic.</p>
      </div>

      <nav class="page-nav">
        <a href="#/clients/intro" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">Introduction</span>
        </a>
        <a href="#/clients/wallet" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Wallet Client</span>
        </a>
      </nav>
    `
  },

  '/clients/wallet': {
    title: 'Wallet Client',
    content: `
      <p class="subtitle">The <code class="code-inline">WalletClient</code> actor provides the ability to send transactions, sign messages, and write to smart contracts. It requires a <code class="code-inline">PrivateKeyAccount</code> for cryptographic signing.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Import.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift</pre>
      </div>

      <h2>Usage</h2>

      <h3>With a Transport</h3>
      <div class="code-block">
        <div class="code-block-header">WithTransport.swift</div>
        <pre><span class="code-keyword">let</span> account = <span class="code-keyword">try</span> <span class="code-type">PrivateKeyAccount</span>(
    privateKey: <span class="code-string">"0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"</span>
)

<span class="code-keyword">let</span> transport = <span class="code-type">HTTPTransport</span>(url: <span class="code-string">"https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY"</span>)

<span class="code-keyword">let</span> walletClient = <span class="code-type">WalletClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    account: account,
    transport: transport
)</pre>
      </div>

      <h3>With an RPC URL String</h3>
      <div class="code-block">
        <div class="code-block-header">WithRPCURL.swift</div>
        <pre><span class="code-keyword">let</span> account = <span class="code-keyword">try</span> <span class="code-type">PrivateKeyAccount</span>(
    privateKey: <span class="code-string">"0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"</span>
)

<span class="code-keyword">let</span> walletClient = <span class="code-type">WalletClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    account: account,
    rpcURL: <span class="code-string">"https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY"</span>
)</pre>
      </div>

      <h3>With Default RPC</h3>
      <div class="code-block">
        <div class="code-block-header">WithDefaultRPC.swift</div>
        <pre><span class="code-keyword">let</span> account = <span class="code-keyword">try</span> <span class="code-type">PrivateKeyAccount</span>(
    privateKey: <span class="code-string">"0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"</span>
)

<span class="code-keyword">let</span> walletClient = <span class="code-type">WalletClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    account: account
)</pre>
      </div>

      <h2>Parameters</h2>

      <h3>chain</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">Chain</code></td></tr>
        <tr><td><strong>Required</strong></td><td>Yes</td></tr>
      </table>
      <p>The target chain configuration. See <a href="#/chains">Chains</a>.</p>

      <h3>account</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">PrivateKeyAccount</code></td></tr>
        <tr><td><strong>Required</strong></td><td>Yes</td></tr>
      </table>
      <p>The account used for signing transactions and messages. Created from a private key.</p>

      <h3>transport</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">HTTPTransport</code></td></tr>
        <tr><td><strong>Required</strong></td><td>No (use this <em>or</em> <code class="code-inline">rpcURL</code>)</td></tr>
      </table>
      <p>A pre-configured transport instance for RPC communication.</p>

      <h3>rpcURL</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">String</code></td></tr>
        <tr><td><strong>Required</strong></td><td>No (use this <em>or</em> <code class="code-inline">transport</code>)</td></tr>
      </table>
      <p>An RPC endpoint URL string. The client creates an <code class="code-inline">HTTPTransport</code> internally.</p>

      <h2>Available Actions</h2>
      <ul>
        <li><a href="#/actions/wallet/send-transaction"><code class="code-inline">sendTransaction(to:value:data:nonce:gasLimit:maxFeePerGas:maxPriorityFeePerGas:)</code></a> &mdash; Sends a transaction to the network</li>
        <li><a href="#/actions/wallet/write-contract"><code class="code-inline">writeContract(address:functionSignature:args:value:)</code></a> &mdash; Writes to a smart contract</li>
        <li><a href="#/actions/wallet/sign-transaction"><code class="code-inline">signTransaction(_:)</code></a> &mdash; Signs an EIP-1559 transaction without sending</li>
        <li><a href="#/actions/wallet/sign-message"><code class="code-inline">signMessage(_:)</code></a> &mdash; Signs a message with EIP-191 personal sign</li>
        <li><a href="#/actions/wallet/sign-typed-data"><code class="code-inline">signTypedData(domain:primaryType:types:message:)</code></a> &mdash; Signs EIP-712 typed structured data</li>
      </ul>

      <div class="callout warning">
        <div class="callout-title">Warning</div>
        <p>Never hardcode private keys in your source code. Use environment variables, secure keychain storage, or a secrets manager. The example keys shown in this documentation are well-known Hardhat test keys and should only be used in local development.</p>
      </div>

      <nav class="page-nav">
        <a href="#/clients/public" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">Public Client</span>
        </a>
        <a href="#/clients/transports/http" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">HTTP Transport</span>
        </a>
      </nav>
    `
  },

  '/clients/transports/http': {
    title: 'HTTP Transport',
    content: `
      <p class="subtitle">The <code class="code-inline">HTTPTransport</code> actor handles JSON-RPC communication with an Ethereum node over HTTP. It is the default and most common transport type.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Import.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift</pre>
      </div>

      <h2>Usage</h2>

      <h3>From a URL String</h3>
      <div class="code-block">
        <div class="code-block-header">FromString.swift</div>
        <pre><span class="code-keyword">let</span> transport = <span class="code-type">HTTPTransport</span>(
    url: <span class="code-string">"https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY"</span>
)

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    transport: transport
)</pre>
      </div>

      <h3>From a URL Object</h3>
      <div class="code-block">
        <div class="code-block-header">FromURL.swift</div>
        <pre><span class="code-keyword">let</span> url = <span class="code-type">URL</span>(string: <span class="code-string">"https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY"</span>)!

<span class="code-keyword">let</span> transport = <span class="code-type">HTTPTransport</span>(
    url: url,
    session: .<span class="code-property">shared</span>
)</pre>
      </div>

      <h3>With a Custom URLSession</h3>
      <div class="code-block">
        <div class="code-block-header">CustomSession.swift</div>
        <pre><span class="code-keyword">let</span> config = <span class="code-type">URLSessionConfiguration</span>.<span class="code-property">default</span>
config.<span class="code-property">timeoutIntervalForRequest</span> = <span class="code-number">30</span>
config.<span class="code-property">httpAdditionalHeaders</span> = [<span class="code-string">"X-Custom-Header"</span>: <span class="code-string">"value"</span>]

<span class="code-keyword">let</span> session = <span class="code-type">URLSession</span>(configuration: config)

<span class="code-keyword">let</span> transport = <span class="code-type">HTTPTransport</span>(
    url: <span class="code-type">URL</span>(string: <span class="code-string">"https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY"</span>)!,
    session: session
)</pre>
      </div>

      <h3>For Local Development</h3>
      <div class="code-block">
        <div class="code-block-header">LocalDev.swift</div>
        <pre><span class="code-comment">// Connect to a local Anvil/Hardhat node</span>
<span class="code-keyword">let</span> transport = <span class="code-type">HTTPTransport</span>(
    url: <span class="code-string">"http://127.0.0.1:8545"</span>,
    allowInsecure: <span class="code-keyword">true</span>
)</pre>
      </div>

      <h2>Parameters</h2>

      <h3>url</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">URL</code> or <code class="code-inline">String</code></td></tr>
        <tr><td><strong>Required</strong></td><td>Yes</td></tr>
      </table>
      <p>The HTTP endpoint of the Ethereum JSON-RPC node. Accepts either a <code class="code-inline">URL</code> object or a <code class="code-inline">String</code>.</p>

      <h3>session</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">URLSession</code></td></tr>
        <tr><td><strong>Default</strong></td><td><code class="code-inline">.shared</code></td></tr>
      </table>
      <p>The URL session used for HTTP requests. Available only on the <code class="code-inline">URL</code>-based initializer. Provide a custom session to configure timeouts, headers, or certificate pinning.</p>

      <h3>allowInsecure</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">Bool</code></td></tr>
        <tr><td><strong>Default</strong></td><td><code class="code-inline">false</code></td></tr>
      </table>
      <p>Set to <code class="code-inline">true</code> to allow non-HTTPS connections (e.g., <code class="code-inline">http://127.0.0.1:8545</code>). Only use this for local development nodes like Anvil or Hardhat.</p>

      <h2>Methods</h2>

      <h3>request</h3>
      <div class="code-block">
        <div class="code-block-header">Request.swift</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">request</span>&lt;<span class="code-type">T</span>: <span class="code-type">Decodable</span>&gt;(
    method: <span class="code-type">String</span>,
    params: [<span class="code-type">JSONRPCParam</span>]
) <span class="code-keyword">async</span> <span class="code-keyword">throws</span> -> <span class="code-type">T</span></pre>
      </div>
      <p>Sends a JSON-RPC 2.0 request to the node and decodes the response. You typically don't call this directly &mdash; use the higher-level client methods instead.</p>

      <div class="callout info">
        <div class="callout-title">Info</div>
        <p><code class="code-inline">HTTPTransport</code> communicates using the <a href="https://www.jsonrpc.org/specification" target="_blank">JSON-RPC 2.0</a> protocol. Each request includes a method name (e.g., <code class="code-inline">eth_blockNumber</code>) and an array of parameters. The transport handles serialization, HTTP communication, and error mapping automatically.</p>
      </div>

      <nav class="page-nav">
        <a href="#/clients/wallet" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">Wallet Client</span>
        </a>
        <a href="#/clients/transports/websocket" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">WebSocket Transport</span>
        </a>
      </nav>
    `
  },

  '/clients/transports/websocket': {
    title: 'WebSocket Transport',
    content: `
      <p class="subtitle">The <code class="code-inline">WebSocketTransport</code> actor provides a persistent WebSocket connection to an Ethereum node, enabling real-time subscriptions for new blocks, pending transactions, and log events.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Import.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift</pre>
      </div>

      <h2>Usage</h2>

      <h3>Basic Connection</h3>
      <div class="code-block">
        <div class="code-block-header">BasicUsage.swift</div>
        <pre><span class="code-keyword">let</span> transport = <span class="code-type">WebSocketTransport</span>(
    url: <span class="code-string">"wss://eth-mainnet.g.alchemy.com/v2/YOUR_KEY"</span>
)

<span class="code-comment">// Open the WebSocket connection</span>
<span class="code-keyword">await</span> transport.<span class="code-func">connect</span>()

<span class="code-comment">// Use it with a PublicClient</span>
<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(
    chain: .<span class="code-property">mainnet</span>,
    transport: transport
)

<span class="code-keyword">let</span> blockNumber = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getBlockNumber</span>()

<span class="code-comment">// Close the connection when done</span>
<span class="code-keyword">await</span> transport.<span class="code-func">disconnect</span>()</pre>
      </div>

      <h3>Subscribing to Events</h3>
      <div class="code-block">
        <div class="code-block-header">Subscriptions.swift</div>
        <pre><span class="code-keyword">let</span> transport = <span class="code-type">WebSocketTransport</span>(
    url: <span class="code-string">"wss://eth-mainnet.g.alchemy.com/v2/YOUR_KEY"</span>
)
<span class="code-keyword">await</span> transport.<span class="code-func">connect</span>()

<span class="code-comment">// Subscribe to new block headers</span>
<span class="code-keyword">let</span> subscriptionId = <span class="code-keyword">try</span> <span class="code-keyword">await</span> transport.<span class="code-func">subscribe</span>(
    params: [.<span class="code-func">string</span>(<span class="code-string">"newHeads"</span>)]
) { notification <span class="code-keyword">in</span>
    <span class="code-func">print</span>(<span class="code-string">"New block received: </span>\\(notification)<span class="code-string">"</span>)
}

<span class="code-comment">// Subscribe to contract events (e.g., ERC-20 Transfer)</span>
<span class="code-keyword">let</span> logsSubId = <span class="code-keyword">try</span> <span class="code-keyword">await</span> transport.<span class="code-func">subscribe</span>(
    params: [
        .<span class="code-func">string</span>(<span class="code-string">"logs"</span>),
        .<span class="code-func">object</span>([
            <span class="code-string">"address"</span>: <span class="code-string">"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"</span>,
            <span class="code-string">"topics"</span>: [<span class="code-string">"0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef"</span>]
        ])
    ]
) { notification <span class="code-keyword">in</span>
    <span class="code-func">print</span>(<span class="code-string">"Transfer event: </span>\\(notification)<span class="code-string">"</span>)
}

<span class="code-comment">// Unsubscribe when no longer needed</span>
<span class="code-keyword">try</span> <span class="code-keyword">await</span> transport.<span class="code-func">unsubscribe</span>(subscriptionId: subscriptionId)
<span class="code-keyword">try</span> <span class="code-keyword">await</span> transport.<span class="code-func">unsubscribe</span>(subscriptionId: logsSubId)

<span class="code-keyword">await</span> transport.<span class="code-func">disconnect</span>()</pre>
      </div>

      <h2>Parameters</h2>

      <h3>url</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">URL</code> or <code class="code-inline">String</code></td></tr>
        <tr><td><strong>Required</strong></td><td>Yes</td></tr>
      </table>
      <p>The WebSocket endpoint of the Ethereum node. Must use the <code class="code-inline">wss://</code> scheme (or <code class="code-inline">ws://</code> if <code class="code-inline">allowInsecure</code> is <code class="code-inline">true</code>).</p>

      <h3>session</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">URLSession</code></td></tr>
        <tr><td><strong>Default</strong></td><td><code class="code-inline">.shared</code></td></tr>
      </table>
      <p>The URL session used for the WebSocket connection. Available only on the <code class="code-inline">URL</code>-based initializer.</p>

      <h3>allowInsecure</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">Bool</code></td></tr>
        <tr><td><strong>Default</strong></td><td><code class="code-inline">false</code></td></tr>
      </table>
      <p>Set to <code class="code-inline">true</code> to allow non-TLS WebSocket connections (<code class="code-inline">ws://</code>).</p>

      <h2>Methods</h2>

      <h3>connect / disconnect</h3>
      <p>Call <code class="code-inline">connect()</code> to open the WebSocket connection and <code class="code-inline">disconnect()</code> to close it. Always disconnect when you're done to free resources.</p>

      <h3>subscribe</h3>
      <div class="code-block">
        <div class="code-block-header">Subscribe.swift</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">subscribe</span>(
    params: [<span class="code-type">JSONRPCParam</span>],
    handler: <span class="code-keyword">@Sendable</span> <span class="code-keyword">@escaping</span> (<span class="code-type">SubscriptionNotification</span>) -> <span class="code-type">Void</span>
) <span class="code-keyword">async</span> <span class="code-keyword">throws</span> -> <span class="code-type">String</span></pre>
      </div>
      <p>Creates an <code class="code-inline">eth_subscribe</code> subscription. Returns a subscription ID that can be passed to <code class="code-inline">unsubscribe</code>. The handler is called for each matching event.</p>

      <h3>unsubscribe</h3>
      <div class="code-block">
        <div class="code-block-header">Unsubscribe.swift</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">unsubscribe</span>(subscriptionId: <span class="code-type">String</span>) <span class="code-keyword">async</span> <span class="code-keyword">throws</span></pre>
      </div>
      <p>Cancels an active subscription by its ID.</p>

      <div class="callout info">
        <div class="callout-title">Info</div>
        <p>Not all RPC providers support WebSocket connections or all subscription types. Check your provider's documentation for supported <code class="code-inline">eth_subscribe</code> methods.</p>
      </div>

      <nav class="page-nav">
        <a href="#/clients/transports/http" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">HTTP Transport</span>
        </a>
        <a href="#/clients/transports/batch" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Batch Transport</span>
        </a>
      </nav>
    `
  },

  '/clients/transports/batch': {
    title: 'Batch Transport',
    content: `
      <p class="subtitle">The <code class="code-inline">BatchHTTPTransport</code> actor batches multiple JSON-RPC calls into a single HTTP request, reducing network overhead when you need to make many RPC calls at once.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Import.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift</pre>
      </div>

      <h2>Usage</h2>

      <div class="code-block">
        <div class="code-block-header">BatchUsage.swift</div>
        <pre><span class="code-keyword">let</span> transport = <span class="code-type">BatchHTTPTransport</span>(
    url: <span class="code-type">URL</span>(string: <span class="code-string">"https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY"</span>)!,
    batchSize: <span class="code-number">50</span>,
    batchWait: <span class="code-number">0.01</span>
)

<span class="code-comment">// Individual requests are automatically batched</span>
<span class="code-keyword">async</span> <span class="code-keyword">let</span> blockNumber: <span class="code-type">String</span> = transport.<span class="code-func">request</span>(
    method: <span class="code-string">"eth_blockNumber"</span>,
    params: []
)
<span class="code-keyword">async</span> <span class="code-keyword">let</span> gasPrice: <span class="code-type">String</span> = transport.<span class="code-func">request</span>(
    method: <span class="code-string">"eth_gasPrice"</span>,
    params: []
)

<span class="code-keyword">let</span> results = <span class="code-keyword">try</span> <span class="code-keyword">await</span> (blockNumber, gasPrice)</pre>
      </div>

      <h3>Explicit Batch Request</h3>
      <div class="code-block">
        <div class="code-block-header">ExplicitBatch.swift</div>
        <pre><span class="code-keyword">let</span> transport = <span class="code-type">BatchHTTPTransport</span>(
    url: <span class="code-type">URL</span>(string: <span class="code-string">"https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY"</span>)!
)

<span class="code-comment">// Send multiple calls in a single HTTP request</span>
<span class="code-keyword">let</span> results = <span class="code-keyword">try</span> <span class="code-keyword">await</span> transport.<span class="code-func">batchRequest</span>(methods: [
    (method: <span class="code-string">"eth_blockNumber"</span>, params: []),
    (method: <span class="code-string">"eth_gasPrice"</span>, params: []),
    (method: <span class="code-string">"eth_getBalance"</span>, params: [
        .<span class="code-func">string</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>),
        .<span class="code-func">string</span>(<span class="code-string">"latest"</span>)
    ])
])

<span class="code-comment">// results is [Data] — one response per call</span>
<span class="code-keyword">for</span> result <span class="code-keyword">in</span> results {
    <span class="code-func">print</span>(<span class="code-type">String</span>(data: result, encoding: .<span class="code-property">utf8</span>) ?? <span class="code-string">"N/A"</span>)
}</pre>
      </div>

      <h2>Parameters</h2>

      <h3>url</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">URL</code></td></tr>
        <tr><td><strong>Required</strong></td><td>Yes</td></tr>
      </table>
      <p>The HTTP endpoint of the Ethereum JSON-RPC node.</p>

      <h3>batchSize</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">Int</code></td></tr>
        <tr><td><strong>Default</strong></td><td><code class="code-inline">100</code></td></tr>
      </table>
      <p>The maximum number of RPC calls to include in a single batch request. If more calls are queued, they are split into multiple batches.</p>

      <h3>batchWait</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">TimeInterval</code></td></tr>
        <tr><td><strong>Default</strong></td><td><code class="code-inline">0</code> (no delay)</td></tr>
      </table>
      <p>The time in seconds to wait before sending a batch. Set a small value (e.g., <code class="code-inline">0.01</code>) to allow concurrent requests to be grouped together.</p>

      <h3>allowInsecure</h3>
      <table>
        <tr><td><strong>Type</strong></td><td><code class="code-inline">Bool</code></td></tr>
        <tr><td><strong>Default</strong></td><td><code class="code-inline">false</code></td></tr>
      </table>
      <p>Set to <code class="code-inline">true</code> to allow non-HTTPS connections.</p>

      <div class="callout tip">
        <div class="callout-title">Tip</div>
        <p>Batch transports are particularly useful when fetching data for multiple addresses or tokens simultaneously. They reduce the number of HTTP round trips, which can significantly improve performance in data-heavy applications.</p>
      </div>

      <nav class="page-nav">
        <a href="#/clients/transports/websocket" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">WebSocket Transport</span>
        </a>
        <a href="#/chains" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Chains</span>
        </a>
      </nav>
    `
  },

  '/chains': {
    title: 'Chains',
    content: `
      <p class="subtitle">The <code class="code-inline">Chain</code> struct defines an EVM-compatible network configuration. viem-swift ships with 50+ predefined chains ready to use.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Import.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift</pre>
      </div>

      <h2>Usage</h2>

      <div class="code-block">
        <div class="code-block-header">PredefinedChains.swift</div>
        <pre><span class="code-comment">// Use a predefined chain</span>
<span class="code-keyword">let</span> ethClient = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)
<span class="code-keyword">let</span> baseClient = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">base</span>)
<span class="code-keyword">let</span> arbClient = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">arbitrum</span>)

<span class="code-comment">// Access chain properties</span>
<span class="code-keyword">let</span> chain = <span class="code-type">Chain</span>.<span class="code-property">mainnet</span>
<span class="code-func">print</span>(chain.<span class="code-property">name</span>)             <span class="code-comment">// "Ethereum"</span>
<span class="code-func">print</span>(chain.<span class="code-property">id</span>)               <span class="code-comment">// 1</span>
<span class="code-func">print</span>(chain.<span class="code-property">nativeCurrency</span>)   <span class="code-comment">// NativeCurrency(name: "Ether", symbol: "ETH", decimals: 18)</span></pre>
      </div>

      <h2>Supported Chains</h2>

      <h3>Ethereum</h3>
      <table>
        <tr><th>Chain</th><th>ID</th><th>Static Property</th></tr>
        <tr><td>Ethereum</td><td>1</td><td><code class="code-inline">.mainnet</code></td></tr>
        <tr><td>Sepolia</td><td>11155111</td><td><code class="code-inline">.sepolia</code></td></tr>
        <tr><td>Holesky</td><td>17000</td><td><code class="code-inline">.holesky</code></td></tr>
      </table>

      <h3>L2 Rollups</h3>
      <table>
        <tr><th>Chain</th><th>ID</th><th>Static Property</th></tr>
        <tr><td>Base</td><td>8453</td><td><code class="code-inline">.base</code></td></tr>
        <tr><td>Base Sepolia</td><td>84532</td><td><code class="code-inline">.baseSepolia</code></td></tr>
        <tr><td>Optimism</td><td>10</td><td><code class="code-inline">.optimism</code></td></tr>
        <tr><td>Optimism Sepolia</td><td>11155420</td><td><code class="code-inline">.optimismSepolia</code></td></tr>
        <tr><td>Arbitrum One</td><td>42161</td><td><code class="code-inline">.arbitrum</code></td></tr>
        <tr><td>Arbitrum Nova</td><td>42170</td><td><code class="code-inline">.arbitrumNova</code></td></tr>
        <tr><td>Arbitrum Sepolia</td><td>421614</td><td><code class="code-inline">.arbitrumSepolia</code></td></tr>
        <tr><td>Polygon</td><td>137</td><td><code class="code-inline">.polygon</code></td></tr>
        <tr><td>Polygon Amoy</td><td>80002</td><td><code class="code-inline">.polygonAmoy</code></td></tr>
        <tr><td>Polygon zkEVM</td><td>1101</td><td><code class="code-inline">.polygonZkEvm</code></td></tr>
        <tr><td>zkSync Era</td><td>324</td><td><code class="code-inline">.zkSync</code></td></tr>
        <tr><td>zkSync Sepolia</td><td>300</td><td><code class="code-inline">.zkSyncSepolia</code></td></tr>
        <tr><td>Scroll</td><td>534352</td><td><code class="code-inline">.scroll</code></td></tr>
        <tr><td>Scroll Sepolia</td><td>534351</td><td><code class="code-inline">.scrollSepolia</code></td></tr>
        <tr><td>Linea</td><td>59144</td><td><code class="code-inline">.linea</code></td></tr>
        <tr><td>Linea Sepolia</td><td>59141</td><td><code class="code-inline">.lineaSepolia</code></td></tr>
        <tr><td>Mantle</td><td>5000</td><td><code class="code-inline">.mantle</code></td></tr>
        <tr><td>Blast</td><td>81457</td><td><code class="code-inline">.blast</code></td></tr>
        <tr><td>Mode</td><td>34443</td><td><code class="code-inline">.mode</code></td></tr>
        <tr><td>Zora</td><td>7777777</td><td><code class="code-inline">.zora</code></td></tr>
        <tr><td>Zora Sepolia</td><td>999999999</td><td><code class="code-inline">.zoraSepolia</code></td></tr>
        <tr><td>Fraxtal</td><td>252</td><td><code class="code-inline">.fraxtal</code></td></tr>
        <tr><td>opBNB</td><td>204</td><td><code class="code-inline">.opBNB</code></td></tr>
        <tr><td>Taiko</td><td>167000</td><td><code class="code-inline">.taiko</code></td></tr>
        <tr><td>Kroma</td><td>255</td><td><code class="code-inline">.kroma</code></td></tr>
        <tr><td>Immutable zkEVM</td><td>13371</td><td><code class="code-inline">.immutableZkEvm</code></td></tr>
        <tr><td>BOB</td><td>60808</td><td><code class="code-inline">.bob</code></td></tr>
        <tr><td>Redstone</td><td>690</td><td><code class="code-inline">.redstone</code></td></tr>
        <tr><td>Ink</td><td>57073</td><td><code class="code-inline">.ink</code></td></tr>
        <tr><td>Soneium</td><td>1868</td><td><code class="code-inline">.soneium</code></td></tr>
        <tr><td>Abstract</td><td>2741</td><td><code class="code-inline">.abstract_</code></td></tr>
        <tr><td>Morph</td><td>2818</td><td><code class="code-inline">.morph</code></td></tr>
        <tr><td>Swell Chain</td><td>1923</td><td><code class="code-inline">.swellchain</code></td></tr>
        <tr><td>Cyber</td><td>7560</td><td><code class="code-inline">.cyber</code></td></tr>
        <tr><td>Shape</td><td>360</td><td><code class="code-inline">.shape</code></td></tr>
        <tr><td>Gravity</td><td>1625</td><td><code class="code-inline">.gravity</code></td></tr>
        <tr><td>zkLink Nova</td><td>810180</td><td><code class="code-inline">.zkLinkNova</code></td></tr>
        <tr><td>Manta Pacific</td><td>169</td><td><code class="code-inline">.mantaPacific</code></td></tr>
      </table>

      <h3>Alt L1s</h3>
      <table>
        <tr><th>Chain</th><th>ID</th><th>Static Property</th></tr>
        <tr><td>Avalanche C-Chain</td><td>43114</td><td><code class="code-inline">.avalanche</code></td></tr>
        <tr><td>Avalanche Fuji</td><td>43113</td><td><code class="code-inline">.avalancheFuji</code></td></tr>
        <tr><td>BNB Smart Chain</td><td>56</td><td><code class="code-inline">.bsc</code></td></tr>
        <tr><td>BNB Smart Chain Testnet</td><td>97</td><td><code class="code-inline">.bscTestnet</code></td></tr>
        <tr><td>Gnosis</td><td>100</td><td><code class="code-inline">.gnosis</code></td></tr>
        <tr><td>Fantom</td><td>250</td><td><code class="code-inline">.fantom</code></td></tr>
        <tr><td>Celo</td><td>42220</td><td><code class="code-inline">.celo</code></td></tr>
        <tr><td>Cronos</td><td>25</td><td><code class="code-inline">.cronos</code></td></tr>
        <tr><td>Moonbeam</td><td>1284</td><td><code class="code-inline">.moonbeam</code></td></tr>
        <tr><td>Moonriver</td><td>1285</td><td><code class="code-inline">.moonriver</code></td></tr>
        <tr><td>Aurora</td><td>1313161554</td><td><code class="code-inline">.aurora</code></td></tr>
        <tr><td>Metis</td><td>1088</td><td><code class="code-inline">.metis</code></td></tr>
        <tr><td>Filecoin</td><td>314</td><td><code class="code-inline">.filecoin</code></td></tr>
        <tr><td>Kava</td><td>2222</td><td><code class="code-inline">.kava</code></td></tr>
        <tr><td>Canto</td><td>7700</td><td><code class="code-inline">.canto</code></td></tr>
        <tr><td>Harmony</td><td>1666600000</td><td><code class="code-inline">.harmony</code></td></tr>
        <tr><td>Fuse</td><td>122</td><td><code class="code-inline">.fuse</code></td></tr>
        <tr><td>Evmos</td><td>9001</td><td><code class="code-inline">.evmos</code></td></tr>
        <tr><td>Kaia</td><td>8217</td><td><code class="code-inline">.kaia</code></td></tr>
        <tr><td>Flare</td><td>14</td><td><code class="code-inline">.flare</code></td></tr>
        <tr><td>Rootstock</td><td>30</td><td><code class="code-inline">.rootstock</code></td></tr>
        <tr><td>Sei</td><td>1329</td><td><code class="code-inline">.sei</code></td></tr>
        <tr><td>Berachain</td><td>80094</td><td><code class="code-inline">.berachain</code></td></tr>
        <tr><td>Ronin</td><td>2020</td><td><code class="code-inline">.ronin</code></td></tr>
        <tr><td>Chiliz</td><td>88888</td><td><code class="code-inline">.chiliz</code></td></tr>
        <tr><td>LUKSO</td><td>42</td><td><code class="code-inline">.lukso</code></td></tr>
        <tr><td>IoTeX</td><td>4689</td><td><code class="code-inline">.ioTeX</code></td></tr>
        <tr><td>PulseChain</td><td>369</td><td><code class="code-inline">.pulsechain</code></td></tr>
        <tr><td>Astar</td><td>592</td><td><code class="code-inline">.astar</code></td></tr>
        <tr><td>Sonic</td><td>146</td><td><code class="code-inline">.sonic</code></td></tr>
      </table>

      <h3>App-Specific</h3>
      <table>
        <tr><th>Chain</th><th>ID</th><th>Static Property</th></tr>
        <tr><td>Degen</td><td>666666666</td><td><code class="code-inline">.degen</code></td></tr>
        <tr><td>ApeChain</td><td>33139</td><td><code class="code-inline">.apeChain</code></td></tr>
        <tr><td>Lisk</td><td>1135</td><td><code class="code-inline">.lisk</code></td></tr>
        <tr><td>Xai</td><td>660279</td><td><code class="code-inline">.xai</code></td></tr>
        <tr><td>Unichain</td><td>130</td><td><code class="code-inline">.unichain</code></td></tr>
        <tr><td>Lens</td><td>232</td><td><code class="code-inline">.lens</code></td></tr>
        <tr><td>Sophon</td><td>50104</td><td><code class="code-inline">.sophon</code></td></tr>
        <tr><td>Treasure</td><td>61166</td><td><code class="code-inline">.treasure</code></td></tr>
        <tr><td>Story</td><td>1516</td><td><code class="code-inline">.story</code></td></tr>
        <tr><td>Plume</td><td>98866</td><td><code class="code-inline">.plume</code></td></tr>
      </table>

      <h2>Chain Struct</h2>

      <div class="code-block">
        <div class="code-block-header">ChainStruct.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">Chain</span>: <span class="code-type">Sendable</span> {
    <span class="code-keyword">let</span> id: <span class="code-type">Int</span>
    <span class="code-keyword">let</span> name: <span class="code-type">String</span>
    <span class="code-keyword">let</span> nativeCurrency: <span class="code-type">NativeCurrency</span>
    <span class="code-keyword">let</span> rpcUrls: [<span class="code-type">String</span>]
    <span class="code-keyword">let</span> blockExplorers: [<span class="code-type">BlockExplorer</span>]
}</pre>
      </div>

      <table>
        <tr><th>Field</th><th>Type</th><th>Description</th></tr>
        <tr><td><code class="code-inline">id</code></td><td><code class="code-inline">Int</code></td><td>The unique chain ID (e.g., 1 for Ethereum mainnet)</td></tr>
        <tr><td><code class="code-inline">name</code></td><td><code class="code-inline">String</code></td><td>Human-readable chain name</td></tr>
        <tr><td><code class="code-inline">nativeCurrency</code></td><td><code class="code-inline">NativeCurrency</code></td><td>The native currency (name, symbol, decimals)</td></tr>
        <tr><td><code class="code-inline">rpcUrls</code></td><td><code class="code-inline">[String]</code></td><td>Default public RPC endpoint URLs</td></tr>
        <tr><td><code class="code-inline">blockExplorers</code></td><td><code class="code-inline">[BlockExplorer]</code></td><td>Block explorer configurations</td></tr>
      </table>

      <h2>Custom Chain</h2>
      <p>Create a custom <code class="code-inline">Chain</code> for networks not included in the predefined list:</p>

      <div class="code-block">
        <div class="code-block-header">CustomChain.swift</div>
        <pre><span class="code-keyword">let</span> myChain = <span class="code-type">Chain</span>(
    id: <span class="code-number">12345</span>,
    name: <span class="code-string">"My Custom Chain"</span>,
    nativeCurrency: <span class="code-type">NativeCurrency</span>(
        name: <span class="code-string">"MyCoin"</span>,
        symbol: <span class="code-string">"MYC"</span>,
        decimals: <span class="code-number">18</span>
    ),
    rpcUrls: [<span class="code-string">"https://rpc.mychain.io"</span>],
    blockExplorers: [
        <span class="code-type">BlockExplorer</span>(
            name: <span class="code-string">"MyChain Explorer"</span>,
            url: <span class="code-string">"https://explorer.mychain.io"</span>
        )
    ]
)

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: myChain)</pre>
      </div>

      <div class="callout info">
        <div class="callout-title">Info</div>
        <p>When using a predefined chain with no explicit transport or RPC URL, the client uses the first URL from the chain's <code class="code-inline">rpcUrls</code> array. These are public endpoints with rate limits. For production use, pass your own RPC provider URL.</p>
      </div>

      <nav class="page-nav">
        <a href="#/clients/transports/batch" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">Batch Transport</span>
        </a>
        <a href="#/actions/public/intro" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Public Actions</span>
        </a>
      </nav>
    `
  }
});
