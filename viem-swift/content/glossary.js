registerPages({
  '/glossary/types': {
    title: 'Types',
    content: `
      <h1>Types</h1>
      <p class="subtitle">Reference for all major types in viem-swift.</p>

      <h3>Address</h3>
      <p>A 20-byte Ethereum address with <a href="https://eips.ethereum.org/EIPS/eip-55" target="_blank">EIP-55</a> checksum validation. Can be initialized from a <code class="code-inline">String</code> or <code class="code-inline">Data</code>.</p>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">checksummed</code></td><td><code class="code-inline">String</code></td><td>The EIP-55 checksummed address string</td></tr>
          <tr><td><code class="code-inline">lowercased</code></td><td><code class="code-inline">String</code></td><td>The address as a lowercased hex string</td></tr>
        </tbody>
      </table>
      <div class="code-block">
        <div class="code-block-header">Address.swift</div>
        <pre><span class="code-keyword">let</span> address: <span class="code-type">Address</span> = <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>
<span class="code-property">address</span>.<span class="code-property">checksummed</span>  <span class="code-comment">// "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>
<span class="code-property">address</span>.<span class="code-property">lowercased</span>  <span class="code-comment">// "0xd8da6bf26964af9d7eed9e03e53415d37aa96045"</span></pre>
      </div>

      <h3>Hex</h3>
      <p>A validated <code class="code-inline">0x</code>-prefixed hexadecimal string. Can be initialized from a <code class="code-inline">String</code> or <code class="code-inline">Data</code>.</p>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">string</code></td><td><code class="code-inline">String</code></td><td>The raw hex string including the <code class="code-inline">0x</code> prefix</td></tr>
          <tr><td><code class="code-inline">count</code></td><td><code class="code-inline">Int</code></td><td>The number of bytes represented</td></tr>
          <tr><td><code class="code-inline">isEmpty</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hex string represents zero bytes</td></tr>
        </tbody>
      </table>
      <div class="code-block">
        <div class="code-block-header">Hex.swift</div>
        <pre><span class="code-keyword">let</span> hex: <span class="code-type">Hex</span> = <span class="code-string">"0xdeadbeef"</span>
hex.<span class="code-property">string</span>   <span class="code-comment">// "0xdeadbeef"</span>
hex.<span class="code-property">count</span>    <span class="code-comment">// 4</span>
hex.<span class="code-property">isEmpty</span>  <span class="code-comment">// false</span></pre>
      </div>

      <h3>Chain</h3>
      <p>Network configuration describing an EVM-compatible blockchain.</p>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">id</code></td><td><code class="code-inline">Int</code></td><td>The chain ID (e.g. 1 for Ethereum mainnet)</td></tr>
          <tr><td><code class="code-inline">name</code></td><td><code class="code-inline">String</code></td><td>Human-readable chain name</td></tr>
          <tr><td><code class="code-inline">nativeCurrency</code></td><td><code class="code-inline">NativeCurrency</code></td><td>The chain's native currency (name, symbol, decimals)</td></tr>
          <tr><td><code class="code-inline">rpcUrls</code></td><td><code class="code-inline">[String]</code></td><td>RPC endpoint URLs</td></tr>
          <tr><td><code class="code-inline">blockExplorers</code></td><td><code class="code-inline">[BlockExplorer]</code></td><td>Block explorer configurations</td></tr>
        </tbody>
      </table>
      <div class="code-block">
        <div class="code-block-header">Chain.swift</div>
        <pre><span class="code-keyword">let</span> chain = <span class="code-type">Chain</span>.<span class="code-property">mainnet</span>
chain.<span class="code-property">id</span>    <span class="code-comment">// 1</span>
chain.<span class="code-property">name</span>  <span class="code-comment">// "Ethereum"</span></pre>
      </div>

      <h3>BlockTag</h3>
      <p>An enum representing a block identifier, used when querying blockchain state at a specific point in time.</p>
      <table>
        <thead>
          <tr><th>Case</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.latest</code></td><td>The most recently mined block</td></tr>
          <tr><td><code class="code-inline">.earliest</code></td><td>The genesis block</td></tr>
          <tr><td><code class="code-inline">.pending</code></td><td>The pending state/transactions</td></tr>
          <tr><td><code class="code-inline">.safe</code></td><td>The latest safe head block</td></tr>
          <tr><td><code class="code-inline">.finalized</code></td><td>The latest finalized block</td></tr>
          <tr><td><code class="code-inline">.number(BigUInt)</code></td><td>A specific block number</td></tr>
        </tbody>
      </table>
      <div class="code-block">
        <div class="code-block-header">BlockTag.swift</div>
        <pre><span class="code-keyword">let</span> tag: <span class="code-type">BlockTag</span> = .<span class="code-property">latest</span>
<span class="code-keyword">let</span> specific: <span class="code-type">BlockTag</span> = .<span class="code-func">number</span>(<span class="code-type">BigUInt</span>(<span class="code-number">17_000_000</span>))</pre>
      </div>

      <h3>Block</h3>
      <p>Represents an Ethereum block returned from the RPC.</p>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">number</code></td><td><code class="code-inline">BigUInt</code></td><td>The block number</td></tr>
          <tr><td><code class="code-inline">hash</code></td><td><code class="code-inline">Data</code></td><td>The block hash</td></tr>
          <tr><td><code class="code-inline">parentHash</code></td><td><code class="code-inline">Data</code></td><td>Hash of the parent block</td></tr>
          <tr><td><code class="code-inline">timestamp</code></td><td><code class="code-inline">BigUInt</code></td><td>Unix timestamp of the block</td></tr>
          <tr><td><code class="code-inline">gasUsed</code></td><td><code class="code-inline">BigUInt</code></td><td>Total gas used by all transactions in the block</td></tr>
          <tr><td><code class="code-inline">gasLimit</code></td><td><code class="code-inline">BigUInt</code></td><td>Maximum gas allowed in the block</td></tr>
          <tr><td><code class="code-inline">baseFeePerGas</code></td><td><code class="code-inline">BigUInt?</code></td><td>Base fee per gas (post EIP-1559)</td></tr>
          <tr><td><code class="code-inline">transactions</code></td><td><code class="code-inline">[Data]</code></td><td>Transaction hashes included in the block</td></tr>
        </tbody>
      </table>

      <h3>TransactionResponse</h3>
      <p>A transaction object as returned from an RPC call.</p>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">hash</code></td><td><code class="code-inline">Data</code></td><td>Transaction hash</td></tr>
          <tr><td><code class="code-inline">from</code></td><td><code class="code-inline">Address</code></td><td>Sender address</td></tr>
          <tr><td><code class="code-inline">to</code></td><td><code class="code-inline">Address?</code></td><td>Recipient address (nil for contract creation)</td></tr>
          <tr><td><code class="code-inline">value</code></td><td><code class="code-inline">BigUInt</code></td><td>Value transferred in wei</td></tr>
          <tr><td><code class="code-inline">nonce</code></td><td><code class="code-inline">BigUInt</code></td><td>Sender's nonce</td></tr>
          <tr><td><code class="code-inline">gasPrice</code></td><td><code class="code-inline">BigUInt?</code></td><td>Gas price (legacy transactions)</td></tr>
          <tr><td><code class="code-inline">maxFeePerGas</code></td><td><code class="code-inline">BigUInt?</code></td><td>Max fee per gas (EIP-1559)</td></tr>
          <tr><td><code class="code-inline">maxPriorityFeePerGas</code></td><td><code class="code-inline">BigUInt?</code></td><td>Max priority fee per gas (EIP-1559)</td></tr>
          <tr><td><code class="code-inline">gas</code></td><td><code class="code-inline">BigUInt</code></td><td>Gas limit</td></tr>
          <tr><td><code class="code-inline">input</code></td><td><code class="code-inline">Data</code></td><td>Calldata</td></tr>
          <tr><td><code class="code-inline">blockNumber</code></td><td><code class="code-inline">BigUInt?</code></td><td>Block number (nil if pending)</td></tr>
          <tr><td><code class="code-inline">blockHash</code></td><td><code class="code-inline">Data?</code></td><td>Block hash (nil if pending)</td></tr>
          <tr><td><code class="code-inline">transactionIndex</code></td><td><code class="code-inline">BigUInt?</code></td><td>Index within the block</td></tr>
          <tr><td><code class="code-inline">chainId</code></td><td><code class="code-inline">Int?</code></td><td>Chain ID</td></tr>
        </tbody>
      </table>

      <h3>TransactionReceipt</h3>
      <p>A receipt returned after a transaction has been mined.</p>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">transactionHash</code></td><td><code class="code-inline">Data</code></td><td>Transaction hash</td></tr>
          <tr><td><code class="code-inline">transactionIndex</code></td><td><code class="code-inline">BigUInt</code></td><td>Index within the block</td></tr>
          <tr><td><code class="code-inline">blockHash</code></td><td><code class="code-inline">Data</code></td><td>Block hash</td></tr>
          <tr><td><code class="code-inline">blockNumber</code></td><td><code class="code-inline">BigUInt</code></td><td>Block number</td></tr>
          <tr><td><code class="code-inline">from</code></td><td><code class="code-inline">Address</code></td><td>Sender address</td></tr>
          <tr><td><code class="code-inline">to</code></td><td><code class="code-inline">Address?</code></td><td>Recipient address</td></tr>
          <tr><td><code class="code-inline">gasUsed</code></td><td><code class="code-inline">BigUInt</code></td><td>Gas consumed by the transaction</td></tr>
          <tr><td><code class="code-inline">effectiveGasPrice</code></td><td><code class="code-inline">BigUInt</code></td><td>Actual gas price paid</td></tr>
          <tr><td><code class="code-inline">cumulativeGasUsed</code></td><td><code class="code-inline">BigUInt</code></td><td>Total gas used in the block up to this transaction</td></tr>
          <tr><td><code class="code-inline">status</code></td><td><code class="code-inline">TransactionReceiptStatus</code></td><td><code class="code-inline">.success</code> or <code class="code-inline">.failure</code></td></tr>
          <tr><td><code class="code-inline">logs</code></td><td><code class="code-inline">[Log]</code></td><td>Event logs emitted during execution</td></tr>
        </tbody>
      </table>

      <h3>TransactionEIP1559</h3>
      <p>An EIP-1559 transaction used for signing and serialization.</p>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">chainId</code></td><td><code class="code-inline">Int</code></td><td>Chain ID</td></tr>
          <tr><td><code class="code-inline">nonce</code></td><td><code class="code-inline">BigUInt</code></td><td>Sender's nonce</td></tr>
          <tr><td><code class="code-inline">maxPriorityFeePerGas</code></td><td><code class="code-inline">BigUInt</code></td><td>Max priority fee (tip)</td></tr>
          <tr><td><code class="code-inline">maxFeePerGas</code></td><td><code class="code-inline">BigUInt</code></td><td>Max total fee per gas</td></tr>
          <tr><td><code class="code-inline">gasLimit</code></td><td><code class="code-inline">BigUInt</code></td><td>Gas limit</td></tr>
          <tr><td><code class="code-inline">to</code></td><td><code class="code-inline">Address?</code></td><td>Recipient address</td></tr>
          <tr><td><code class="code-inline">value</code></td><td><code class="code-inline">BigUInt</code></td><td>Value in wei</td></tr>
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Data</code></td><td>Calldata</td></tr>
          <tr><td><code class="code-inline">accessList</code></td><td><code class="code-inline">[AccessListItem]</code></td><td>EIP-2930 access list</td></tr>
          <tr><td><code class="code-inline">v</code></td><td><code class="code-inline">UInt8?</code></td><td>Signature recovery id</td></tr>
          <tr><td><code class="code-inline">r</code></td><td><code class="code-inline">BigUInt?</code></td><td>Signature r value</td></tr>
          <tr><td><code class="code-inline">s</code></td><td><code class="code-inline">BigUInt?</code></td><td>Signature s value</td></tr>
          <tr><td><code class="code-inline">hash</code></td><td><code class="code-inline">Data?</code></td><td>Transaction hash (available after signing)</td></tr>
        </tbody>
      </table>
      <p><strong>Properties &amp; Methods</strong></p>
      <table>
        <thead>
          <tr><th>Name</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">isSigned</code></td><td><code class="code-inline">Bool</code></td><td>Whether the transaction has been signed</td></tr>
          <tr><td><code class="code-inline">serialize()</code></td><td><code class="code-inline">Data</code></td><td>RLP-encodes the signed transaction</td></tr>
          <tr><td><code class="code-inline">serializeForSigning()</code></td><td><code class="code-inline">Data</code></td><td>RLP-encodes the transaction for signing (without signature fields)</td></tr>
          <tr><td><code class="code-inline">signingHash()</code></td><td><code class="code-inline">Data</code></td><td>Keccak-256 hash of the serialized-for-signing payload</td></tr>
        </tbody>
      </table>

      <h3>Log</h3>
      <p>An event log emitted during transaction execution.</p>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">address</code></td><td><code class="code-inline">Address</code></td><td>Contract that emitted the event</td></tr>
          <tr><td><code class="code-inline">topics</code></td><td><code class="code-inline">[Data]</code></td><td>Indexed event parameters (first entry is the event signature)</td></tr>
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Data</code></td><td>Non-indexed event parameters (ABI-encoded)</td></tr>
          <tr><td><code class="code-inline">blockNumber</code></td><td><code class="code-inline">BigUInt</code></td><td>Block number containing the log</td></tr>
          <tr><td><code class="code-inline">transactionHash</code></td><td><code class="code-inline">Data</code></td><td>Hash of the transaction that produced the log</td></tr>
          <tr><td><code class="code-inline">transactionIndex</code></td><td><code class="code-inline">BigUInt</code></td><td>Transaction index within the block</td></tr>
          <tr><td><code class="code-inline">blockHash</code></td><td><code class="code-inline">Data</code></td><td>Hash of the block containing the log</td></tr>
          <tr><td><code class="code-inline">logIndex</code></td><td><code class="code-inline">BigUInt</code></td><td>Index of the log within the block</td></tr>
          <tr><td><code class="code-inline">removed</code></td><td><code class="code-inline">Bool</code></td><td>Whether the log was removed due to a chain reorganization</td></tr>
        </tbody>
      </table>

      <h3>LogFilter</h3>
      <p>A filter used with <a href="#/actions/getLogs"><code class="code-inline">getLogs</code></a> to query event logs.</p>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">address</code></td><td><code class="code-inline">String?</code></td><td>Contract address to filter by</td></tr>
          <tr><td><code class="code-inline">topics</code></td><td><code class="code-inline">[Data]?</code></td><td>Topic filters (event signature and indexed params)</td></tr>
          <tr><td><code class="code-inline">fromBlock</code></td><td><code class="code-inline">BlockTag?</code></td><td>Start block</td></tr>
          <tr><td><code class="code-inline">toBlock</code></td><td><code class="code-inline">BlockTag?</code></td><td>End block</td></tr>
        </tbody>
      </table>

      <h3>Signature</h3>
      <p>An ECDSA signature produced by signing a message or transaction.</p>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">v</code></td><td><code class="code-inline">UInt8</code></td><td>Recovery id</td></tr>
          <tr><td><code class="code-inline">r</code></td><td><code class="code-inline">BigUInt</code></td><td>Signature r component</td></tr>
          <tr><td><code class="code-inline">s</code></td><td><code class="code-inline">BigUInt</code></td><td>Signature s component</td></tr>
          <tr><td><code class="code-inline">yParity</code></td><td><code class="code-inline">UInt8</code></td><td>Y-parity (0 or 1)</td></tr>
          <tr><td><code class="code-inline">serialized</code></td><td><code class="code-inline">Data</code></td><td>65-byte serialized signature (r + s + v)</td></tr>
          <tr><td><code class="code-inline">hex</code></td><td><code class="code-inline">String</code></td><td>Hex-encoded serialized signature</td></tr>
        </tbody>
      </table>

      <h3>FeeEstimate</h3>
      <p>An EIP-1559 fee estimate returned by <a href="#/actions/estimateFeesPerGas"><code class="code-inline">estimateFeesPerGas</code></a>.</p>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">maxFeePerGas</code></td><td><code class="code-inline">BigUInt</code></td><td>Recommended max fee per gas</td></tr>
          <tr><td><code class="code-inline">maxPriorityFeePerGas</code></td><td><code class="code-inline">BigUInt</code></td><td>Recommended max priority fee per gas</td></tr>
        </tbody>
      </table>

      <h3>EthProof</h3>
      <p>A Merkle proof for account state, returned by <a href="#/actions/getProof"><code class="code-inline">getProof</code></a>.</p>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">address</code></td><td><code class="code-inline">Address</code></td><td>The account address</td></tr>
          <tr><td><code class="code-inline">accountProof</code></td><td><code class="code-inline">[Data]</code></td><td>Merkle proof nodes for the account</td></tr>
          <tr><td><code class="code-inline">balance</code></td><td><code class="code-inline">BigUInt</code></td><td>Account balance in wei</td></tr>
          <tr><td><code class="code-inline">codeHash</code></td><td><code class="code-inline">Data</code></td><td>Hash of the account's contract code</td></tr>
          <tr><td><code class="code-inline">nonce</code></td><td><code class="code-inline">BigUInt</code></td><td>Account nonce</td></tr>
          <tr><td><code class="code-inline">storageHash</code></td><td><code class="code-inline">Data</code></td><td>Root hash of the account's storage trie</td></tr>
          <tr><td><code class="code-inline">storageProof</code></td><td><code class="code-inline">[StorageProof]</code></td><td>Merkle proofs for requested storage slots</td></tr>
        </tbody>
      </table>

      <h3>Domain</h3>
      <p>An EIP-712 domain separator used for typed data signing. All fields are optional.</p>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">name</code></td><td><code class="code-inline">String?</code></td><td>Name of the signing domain</td></tr>
          <tr><td><code class="code-inline">version</code></td><td><code class="code-inline">String?</code></td><td>Version of the signing domain</td></tr>
          <tr><td><code class="code-inline">chainId</code></td><td><code class="code-inline">Int?</code></td><td>Chain ID</td></tr>
          <tr><td><code class="code-inline">verifyingContract</code></td><td><code class="code-inline">String?</code></td><td>Address of the verifying contract</td></tr>
          <tr><td><code class="code-inline">salt</code></td><td><code class="code-inline">Data?</code></td><td>Disambiguating salt</td></tr>
        </tbody>
      </table>
      <div class="code-block">
        <div class="code-block-header">Domain.swift</div>
        <pre><span class="code-keyword">let</span> domain = <span class="code-type">Domain</span>(
    name: <span class="code-string">"MyDApp"</span>,
    version: <span class="code-string">"1"</span>,
    chainId: <span class="code-number">1</span>,
    verifyingContract: <span class="code-string">"0xCcCCccccCCCCcCCCCCCcCcCccCcCCCcCcccccccC"</span>
)</pre>
      </div>

      <h3>ABIType</h3>
      <p>A runtime enum representing all Solidity ABI types. See the <a href="#/abi/types">ABI Types</a> page for detailed usage.</p>
      <table>
        <thead>
          <tr><th>Case</th><th>Solidity Equivalent</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.uint(bits: Int)</code></td><td>uint8 ... uint256</td></tr>
          <tr><td><code class="code-inline">.int(bits: Int)</code></td><td>int8 ... int256</td></tr>
          <tr><td><code class="code-inline">.address</code></td><td>address</td></tr>
          <tr><td><code class="code-inline">.bool</code></td><td>bool</td></tr>
          <tr><td><code class="code-inline">.fixedBytes(Int)</code></td><td>bytes1 ... bytes32</td></tr>
          <tr><td><code class="code-inline">.bytes</code></td><td>bytes</td></tr>
          <tr><td><code class="code-inline">.string</code></td><td>string</td></tr>
          <tr><td><code class="code-inline">.fixedArray(ABIType, Int)</code></td><td>T[N]</td></tr>
          <tr><td><code class="code-inline">.dynamicArray(ABIType)</code></td><td>T[]</td></tr>
          <tr><td><code class="code-inline">.tuple([ABIType])</code></td><td>(T1, T2, ...)</td></tr>
        </tbody>
      </table>

      <h3>ABIValue</h3>
      <p>A runtime enum holding concrete values that correspond to <code class="code-inline">ABIType</code> cases.</p>
      <table>
        <thead>
          <tr><th>Case</th><th>Associated Value</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.uint(BigUInt)</code></td><td><code class="code-inline">BigUInt</code></td></tr>
          <tr><td><code class="code-inline">.int(BigInt)</code></td><td><code class="code-inline">BigInt</code></td></tr>
          <tr><td><code class="code-inline">.address(Address)</code></td><td><code class="code-inline">Address</code></td></tr>
          <tr><td><code class="code-inline">.bool(Bool)</code></td><td><code class="code-inline">Bool</code></td></tr>
          <tr><td><code class="code-inline">.fixedBytes(Data)</code></td><td><code class="code-inline">Data</code></td></tr>
          <tr><td><code class="code-inline">.bytes(Data)</code></td><td><code class="code-inline">Data</code></td></tr>
          <tr><td><code class="code-inline">.string(String)</code></td><td><code class="code-inline">String</code></td></tr>
          <tr><td><code class="code-inline">.array([ABIValue])</code></td><td><code class="code-inline">[ABIValue]</code></td></tr>
          <tr><td><code class="code-inline">.tuple([ABIValue])</code></td><td><code class="code-inline">[ABIValue]</code></td></tr>
        </tbody>
      </table>

      <h3>ABIItem</h3>
      <p>A parsed ABI entry representing a function, event, or error definition from a JSON ABI.</p>
      <table>
        <thead>
          <tr><th>Case</th><th>Associated Value</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.function(ABIFunction)</code></td><td><code class="code-inline">ABIFunction</code></td><td>A contract function definition</td></tr>
          <tr><td><code class="code-inline">.event(ABIEvent)</code></td><td><code class="code-inline">ABIEvent</code></td><td>A contract event definition</td></tr>
          <tr><td><code class="code-inline">.error(ABIErrorDef)</code></td><td><code class="code-inline">ABIErrorDef</code></td><td>A contract error definition</td></tr>
        </tbody>
      </table>

      <nav class="page-nav">
        <a href="#/utilities/verifyTypedData" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">verifyTypedData</span>
        </a>
        <a href="#/glossary/errors" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Errors</span>
        </a>
      </nav>
    `
  },

  '/glossary/errors': {
    title: 'Errors',
    content: `
      <h1>Errors</h1>
      <p class="subtitle">Reference for all error types thrown by viem-swift.</p>

      <div class="callout tip">
        <p class="callout-title">Tip</p>
        <p>All viem-swift errors conform to Swift's <code class="code-inline">Error</code> protocol. Use <code class="code-inline">do</code>/<code class="code-inline">catch</code> with pattern matching to handle specific cases:</p>
        <div class="code-block">
          <div class="code-block-header">ErrorHandling.swift</div>
          <pre><span class="code-keyword">do</span> {
    <span class="code-keyword">let</span> address: <span class="code-type">Address</span> = <span class="code-keyword">try</span> <span class="code-type">Address</span>(<span class="code-string">"invalid"</span>)
} <span class="code-keyword">catch let</span> error <span class="code-keyword">as</span> <span class="code-type">AddressError</span> {
    <span class="code-keyword">switch</span> error {
    <span class="code-keyword">case</span> .<span class="code-property">invalidLength</span>:
        <span class="code-func">print</span>(<span class="code-string">"Wrong length"</span>)
    <span class="code-keyword">case</span> .<span class="code-property">invalidCharacter</span>:
        <span class="code-func">print</span>(<span class="code-string">"Bad character"</span>)
    <span class="code-keyword">case</span> .<span class="code-property">invalidChecksum</span>:
        <span class="code-func">print</span>(<span class="code-string">"Checksum mismatch"</span>)
    }
}</pre>
        </div>
      </div>

      <h3>ABIError</h3>
      <p>Errors thrown during ABI encoding and decoding operations.</p>
      <table>
        <thead>
          <tr><th>Case</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.invalidType(String)</code></td><td>The provided type string could not be parsed as a valid ABI type</td></tr>
          <tr><td><code class="code-inline">.encodingOverflow(type:bits:)</code></td><td>The value exceeds the maximum for the specified bit width</td></tr>
          <tr><td><code class="code-inline">.typeMismatch(expected:got:)</code></td><td>The value type does not match the expected ABI type</td></tr>
          <tr><td><code class="code-inline">.invalidFixedBytesLength(expected:got:)</code></td><td>Fixed bytes data length does not match the declared size</td></tr>
          <tr><td><code class="code-inline">.decodingFailed(String)</code></td><td>A general decoding failure with a descriptive message</td></tr>
          <tr><td><code class="code-inline">.invalidOffset(Int)</code></td><td>An offset pointer in the ABI-encoded data is out of bounds</td></tr>
          <tr><td><code class="code-inline">.dataTooShort(expected:got:)</code></td><td>The data buffer is shorter than expected for the type</td></tr>
        </tbody>
      </table>
      <div class="code-block">
        <div class="code-block-header">ABIError.swift</div>
        <pre><span class="code-keyword">enum</span> <span class="code-type">ABIError</span>: <span class="code-type">Error</span> {
    <span class="code-keyword">case</span> <span class="code-property">invalidType</span>(<span class="code-type">String</span>)
    <span class="code-keyword">case</span> <span class="code-property">encodingOverflow</span>(type: <span class="code-type">String</span>, bits: <span class="code-type">Int</span>)
    <span class="code-keyword">case</span> <span class="code-property">typeMismatch</span>(expected: <span class="code-type">String</span>, got: <span class="code-type">String</span>)
    <span class="code-keyword">case</span> <span class="code-property">invalidFixedBytesLength</span>(expected: <span class="code-type">Int</span>, got: <span class="code-type">Int</span>)
    <span class="code-keyword">case</span> <span class="code-property">decodingFailed</span>(<span class="code-type">String</span>)
    <span class="code-keyword">case</span> <span class="code-property">invalidOffset</span>(<span class="code-type">Int</span>)
    <span class="code-keyword">case</span> <span class="code-property">dataTooShort</span>(expected: <span class="code-type">Int</span>, got: <span class="code-type">Int</span>)
}</pre>
      </div>

      <h3>AddressError</h3>
      <p>Errors thrown when validating or parsing Ethereum addresses.</p>
      <table>
        <thead>
          <tr><th>Case</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.invalidLength</code></td><td>The address does not have the required 20-byte (40 hex character) length</td></tr>
          <tr><td><code class="code-inline">.invalidCharacter</code></td><td>The address contains non-hexadecimal characters</td></tr>
          <tr><td><code class="code-inline">.invalidChecksum</code></td><td>The address has mixed-case characters but fails EIP-55 checksum validation</td></tr>
        </tbody>
      </table>
      <div class="code-block">
        <div class="code-block-header">AddressError.swift</div>
        <pre><span class="code-keyword">enum</span> <span class="code-type">AddressError</span>: <span class="code-type">Error</span> {
    <span class="code-keyword">case</span> <span class="code-property">invalidLength</span>
    <span class="code-keyword">case</span> <span class="code-property">invalidCharacter</span>
    <span class="code-keyword">case</span> <span class="code-property">invalidChecksum</span>
}</pre>
      </div>

      <h3>HexError</h3>
      <p>Errors thrown when validating or parsing hex strings.</p>
      <table>
        <thead>
          <tr><th>Case</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.invalidCharacter</code></td><td>The string contains characters outside the valid hex range (0-9, a-f, A-F)</td></tr>
          <tr><td><code class="code-inline">.oddLength</code></td><td>The hex string (excluding the <code class="code-inline">0x</code> prefix) has an odd number of characters</td></tr>
        </tbody>
      </table>
      <div class="code-block">
        <div class="code-block-header">HexError.swift</div>
        <pre><span class="code-keyword">enum</span> <span class="code-type">HexError</span>: <span class="code-type">Error</span> {
    <span class="code-keyword">case</span> <span class="code-property">invalidCharacter</span>
    <span class="code-keyword">case</span> <span class="code-property">oddLength</span>
}</pre>
      </div>

      <h3>TransportError</h3>
      <p>Errors thrown by the HTTP and WebSocket transports when communicating with an RPC endpoint.</p>
      <table>
        <thead>
          <tr><th>Case</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.invalidResponse</code></td><td>The RPC response could not be parsed as valid JSON-RPC</td></tr>
          <tr><td><code class="code-inline">.httpError(statusCode: Int)</code></td><td>The HTTP request returned a non-2xx status code</td></tr>
          <tr><td><code class="code-inline">.nullResult</code></td><td>The RPC returned a null result where a value was expected</td></tr>
          <tr><td><code class="code-inline">.invalidURL(String)</code></td><td>The provided URL string is not a valid URL</td></tr>
          <tr><td><code class="code-inline">.insecureURL(String)</code></td><td>The URL uses <code class="code-inline">http://</code> instead of <code class="code-inline">https://</code></td></tr>
        </tbody>
      </table>
      <div class="code-block">
        <div class="code-block-header">TransportError.swift</div>
        <pre><span class="code-keyword">enum</span> <span class="code-type">TransportError</span>: <span class="code-type">Error</span> {
    <span class="code-keyword">case</span> <span class="code-property">invalidResponse</span>
    <span class="code-keyword">case</span> <span class="code-property">httpError</span>(statusCode: <span class="code-type">Int</span>)
    <span class="code-keyword">case</span> <span class="code-property">nullResult</span>
    <span class="code-keyword">case</span> <span class="code-property">invalidURL</span>(<span class="code-type">String</span>)
    <span class="code-keyword">case</span> <span class="code-property">insecureURL</span>(<span class="code-type">String</span>)
}</pre>
      </div>

      <h3>WebSocketError</h3>
      <p>Errors specific to WebSocket transport connections.</p>
      <table>
        <thead>
          <tr><th>Case</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.notConnected</code></td><td>Attempted to send a message before the WebSocket connection was established</td></tr>
          <tr><td><code class="code-inline">.disconnected</code></td><td>The WebSocket connection was closed unexpectedly</td></tr>
          <tr><td><code class="code-inline">.unknownMessageType</code></td><td>Received a WebSocket message in an unrecognized format</td></tr>
        </tbody>
      </table>
      <div class="code-block">
        <div class="code-block-header">WebSocketError.swift</div>
        <pre><span class="code-keyword">enum</span> <span class="code-type">WebSocketError</span>: <span class="code-type">Error</span> {
    <span class="code-keyword">case</span> <span class="code-property">notConnected</span>
    <span class="code-keyword">case</span> <span class="code-property">disconnected</span>
    <span class="code-keyword">case</span> <span class="code-property">unknownMessageType</span>
}</pre>
      </div>

      <h3>TransactionParseError</h3>
      <p>Errors thrown when parsing raw transaction data from RLP-encoded bytes.</p>
      <table>
        <thead>
          <tr><th>Case</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.malformedRLP</code></td><td>The raw data is not valid RLP encoding</td></tr>
          <tr><td><code class="code-inline">.unexpectedFieldCount</code></td><td>The RLP list has an unexpected number of fields for the transaction type</td></tr>
          <tr><td><code class="code-inline">.unsupportedTransactionType</code></td><td>The transaction type byte is not recognized</td></tr>
        </tbody>
      </table>
      <div class="code-block">
        <div class="code-block-header">TransactionParseError.swift</div>
        <pre><span class="code-keyword">enum</span> <span class="code-type">TransactionParseError</span>: <span class="code-type">Error</span> {
    <span class="code-keyword">case</span> <span class="code-property">malformedRLP</span>
    <span class="code-keyword">case</span> <span class="code-property">unexpectedFieldCount</span>
    <span class="code-keyword">case</span> <span class="code-property">unsupportedTransactionType</span>
}</pre>
      </div>

      <h3>RLPError</h3>
      <p>Errors thrown during RLP (Recursive Length Prefix) encoding and decoding.</p>
      <table>
        <thead>
          <tr><th>Case</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.malformedData</code></td><td>The input data is not valid RLP</td></tr>
          <tr><td><code class="code-inline">.unexpectedEndOfData</code></td><td>The data ended before the expected length was reached</td></tr>
          <tr><td><code class="code-inline">.invalidLengthPrefix</code></td><td>The length prefix byte is invalid for the data that follows</td></tr>
        </tbody>
      </table>
      <div class="code-block">
        <div class="code-block-header">RLPError.swift</div>
        <pre><span class="code-keyword">enum</span> <span class="code-type">RLPError</span>: <span class="code-type">Error</span> {
    <span class="code-keyword">case</span> <span class="code-property">malformedData</span>
    <span class="code-keyword">case</span> <span class="code-property">unexpectedEndOfData</span>
    <span class="code-keyword">case</span> <span class="code-property">invalidLengthPrefix</span>
}</pre>
      </div>

      <nav class="page-nav">
        <a href="#/glossary/types" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">Types</span>
        </a>
        <a href="#/getting-started" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Getting Started</span>
        </a>
      </nav>
    `
  }
});
