registerPages({
  '/utilities/formatEther': {
    title: 'formatEther',
    content: `
      <h1>formatEther</h1>
      <p class="subtitle">Converts a <code class="code-inline">BigUInt</code> wei value to a human-readable ether string with 18 decimals.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">FormatEther.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> result = <span class="code-type">Units</span>.<span class="code-func">formatEther</span>(<span class="code-type">BigUInt</span>(<span class="code-number">1000000000000000000</span>))
<span class="code-comment">// "1"</span>

<span class="code-keyword">let</span> result2 = <span class="code-type">Units</span>.<span class="code-func">formatEther</span>(<span class="code-type">BigUInt</span>(<span class="code-number">500000000000000000</span>))
<span class="code-comment">// "0.5"</span>

<span class="code-keyword">let</span> result3 = <span class="code-type">Units</span>.<span class="code-func">formatEther</span>(<span class="code-type">BigUInt</span>(<span class="code-number">1500000000000000000</span>))
<span class="code-comment">// "1.5"</span></pre>
      </div>

      <h2>Return Value</h2>
      <p>A <code class="code-inline">String</code> representing the value in ether.</p>

      <h2>Parameters</h2>
      <h3>value</h3>
      <p><strong>Type:</strong> <code class="code-inline">BigUInt</code></p>
      <p>The wei value to format. This is divided by 10<sup>18</sup> to produce the ether string.</p>

      <nav class="page-nav">
        <a href="#/ens/normalize" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">normalize</span>
        </a>
        <a href="#/utilities/parseEther" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">parseEther</span>
        </a>
      </nav>
    `
  },

  '/utilities/parseEther': {
    title: 'parseEther',
    content: `
      <h1>parseEther</h1>
      <p class="subtitle">Parses a string ether value into a <code class="code-inline">BigUInt</code> wei value with 18 decimals of precision.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">ParseEther.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> wei = <span class="code-keyword">try</span> <span class="code-type">Units</span>.<span class="code-func">parseEther</span>(<span class="code-string">"1.5"</span>)
<span class="code-comment">// 1500000000000000000 (BigUInt)</span>

<span class="code-keyword">let</span> oneEth = <span class="code-keyword">try</span> <span class="code-type">Units</span>.<span class="code-func">parseEther</span>(<span class="code-string">"1"</span>)
<span class="code-comment">// 1000000000000000000 (BigUInt)</span>

<span class="code-keyword">let</span> small = <span class="code-keyword">try</span> <span class="code-type">Units</span>.<span class="code-func">parseEther</span>(<span class="code-string">"0.01"</span>)
<span class="code-comment">// 10000000000000000 (BigUInt)</span></pre>
      </div>

      <h2>Return Value</h2>
      <p>A <code class="code-inline">BigUInt</code> representing the value in wei.</p>

      <h2>Parameters</h2>
      <h3>value</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The ether value as a string (e.g. <code class="code-inline">"1.5"</code>). Throws if the string is not a valid number.</p>

      <nav class="page-nav">
        <a href="#/utilities/formatEther" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">formatEther</span>
        </a>
        <a href="#/utilities/formatGwei" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">formatGwei</span>
        </a>
      </nav>
    `
  },

  '/utilities/formatGwei': {
    title: 'formatGwei',
    content: `
      <h1>formatGwei</h1>
      <p class="subtitle">Converts a <code class="code-inline">BigUInt</code> wei value to a human-readable gwei string with 9 decimals.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">FormatGwei.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> result = <span class="code-type">Units</span>.<span class="code-func">formatGwei</span>(<span class="code-type">BigUInt</span>(<span class="code-number">1000000000</span>))
<span class="code-comment">// "1"</span>

<span class="code-keyword">let</span> result2 = <span class="code-type">Units</span>.<span class="code-func">formatGwei</span>(<span class="code-type">BigUInt</span>(<span class="code-number">30000000000</span>))
<span class="code-comment">// "30"</span></pre>
      </div>

      <h2>Return Value</h2>
      <p>A <code class="code-inline">String</code> representing the value in gwei.</p>

      <h2>Parameters</h2>
      <h3>value</h3>
      <p><strong>Type:</strong> <code class="code-inline">BigUInt</code></p>
      <p>The wei value to format. This is divided by 10<sup>9</sup> to produce the gwei string.</p>

      <nav class="page-nav">
        <a href="#/utilities/parseEther" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">parseEther</span>
        </a>
        <a href="#/utilities/parseGwei" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">parseGwei</span>
        </a>
      </nav>
    `
  },

  '/utilities/parseGwei': {
    title: 'parseGwei',
    content: `
      <h1>parseGwei</h1>
      <p class="subtitle">Parses a string gwei value into a <code class="code-inline">BigUInt</code> wei value with 9 decimals of precision.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">ParseGwei.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> wei = <span class="code-keyword">try</span> <span class="code-type">Units</span>.<span class="code-func">parseGwei</span>(<span class="code-string">"30"</span>)
<span class="code-comment">// 30000000000 (BigUInt)</span>

<span class="code-keyword">let</span> wei2 = <span class="code-keyword">try</span> <span class="code-type">Units</span>.<span class="code-func">parseGwei</span>(<span class="code-string">"1.5"</span>)
<span class="code-comment">// 1500000000 (BigUInt)</span></pre>
      </div>

      <h2>Return Value</h2>
      <p>A <code class="code-inline">BigUInt</code> representing the value in wei.</p>

      <h2>Parameters</h2>
      <h3>value</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The gwei value as a string. Throws if the string is not a valid number.</p>

      <nav class="page-nav">
        <a href="#/utilities/formatGwei" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">formatGwei</span>
        </a>
        <a href="#/utilities/formatUnits" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">formatUnits</span>
        </a>
      </nav>
    `
  },

  '/utilities/formatUnits': {
    title: 'formatUnits',
    content: `
      <h1>formatUnits</h1>
      <p class="subtitle">Converts a <code class="code-inline">BigUInt</code> value to a human-readable string with the specified number of decimals.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">FormatUnits.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-comment">// Format USDC (6 decimals)</span>
<span class="code-keyword">let</span> usdc = <span class="code-type">Units</span>.<span class="code-func">formatUnits</span>(<span class="code-type">BigUInt</span>(<span class="code-number">1000000</span>), decimals: <span class="code-number">6</span>)
<span class="code-comment">// "1"</span>

<span class="code-keyword">let</span> usdc2 = <span class="code-type">Units</span>.<span class="code-func">formatUnits</span>(<span class="code-type">BigUInt</span>(<span class="code-number">1500000</span>), decimals: <span class="code-number">6</span>)
<span class="code-comment">// "1.5"</span>

<span class="code-comment">// Default is 18 decimals (ether)</span>
<span class="code-keyword">let</span> eth = <span class="code-type">Units</span>.<span class="code-func">formatUnits</span>(<span class="code-type">BigUInt</span>(<span class="code-number">1000000000000000000</span>))
<span class="code-comment">// "1"</span></pre>
      </div>

      <h2>Return Value</h2>
      <p>A <code class="code-inline">String</code> representing the formatted value.</p>

      <h2>Parameters</h2>
      <h3>value</h3>
      <p><strong>Type:</strong> <code class="code-inline">BigUInt</code></p>
      <p>The raw integer value to format.</p>

      <h3>decimals</h3>
      <p><strong>Type:</strong> <code class="code-inline">Int</code> &mdash; <strong>Default:</strong> <code class="code-inline">18</code></p>
      <p>The number of decimal places. Use <code class="code-inline">6</code> for USDC, <code class="code-inline">9</code> for gwei, <code class="code-inline">18</code> for ether.</p>

      <nav class="page-nav">
        <a href="#/utilities/parseGwei" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">parseGwei</span>
        </a>
        <a href="#/utilities/parseUnits" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">parseUnits</span>
        </a>
      </nav>
    `
  },

  '/utilities/parseUnits': {
    title: 'parseUnits',
    content: `
      <h1>parseUnits</h1>
      <p class="subtitle">Parses a string value into a <code class="code-inline">BigUInt</code> with the specified number of decimals.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">ParseUnits.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-comment">// Parse USDC (6 decimals)</span>
<span class="code-keyword">let</span> amount = <span class="code-keyword">try</span> <span class="code-type">Units</span>.<span class="code-func">parseUnits</span>(<span class="code-string">"1.5"</span>, decimals: <span class="code-number">6</span>)
<span class="code-comment">// 1500000 (BigUInt)</span>

<span class="code-keyword">let</span> amount2 = <span class="code-keyword">try</span> <span class="code-type">Units</span>.<span class="code-func">parseUnits</span>(<span class="code-string">"100"</span>, decimals: <span class="code-number">6</span>)
<span class="code-comment">// 100000000 (BigUInt)</span>

<span class="code-comment">// Default is 18 decimals (ether)</span>
<span class="code-keyword">let</span> eth = <span class="code-keyword">try</span> <span class="code-type">Units</span>.<span class="code-func">parseUnits</span>(<span class="code-string">"1"</span>)
<span class="code-comment">// 1000000000000000000 (BigUInt)</span></pre>
      </div>

      <h2>Return Value</h2>
      <p>A <code class="code-inline">BigUInt</code> representing the parsed value in its smallest unit.</p>

      <h2>Parameters</h2>
      <h3>value</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The decimal string to parse. Throws if the string is not a valid number.</p>

      <h3>decimals</h3>
      <p><strong>Type:</strong> <code class="code-inline">Int</code> &mdash; <strong>Default:</strong> <code class="code-inline">18</code></p>
      <p>The number of decimal places. Use <code class="code-inline">6</code> for USDC, <code class="code-inline">9</code> for gwei, <code class="code-inline">18</code> for ether.</p>

      <nav class="page-nav">
        <a href="#/utilities/formatUnits" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">formatUnits</span>
        </a>
        <a href="#/utilities/keccak256" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">keccak256</span>
        </a>
      </nav>
    `
  },

  '/utilities/keccak256': {
    title: 'keccak256',
    content: `
      <h1>keccak256</h1>
      <p class="subtitle">Computes the Keccak-256 hash of the given data or string. Returns a 32-byte <code class="code-inline">Data</code> value.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">Keccak256.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-comment">// Hash raw bytes</span>
<span class="code-keyword">let</span> data = <span class="code-type">Data</span>([<span class="code-number">0x01</span>, <span class="code-number">0x02</span>, <span class="code-number">0x03</span>])
<span class="code-keyword">let</span> hash = <span class="code-type">Keccak256</span>.<span class="code-func">hash</span>(data: data)
<span class="code-comment">// 32 bytes of Data</span>

<span class="code-comment">// Hash a string (UTF-8 encoded first)</span>
<span class="code-keyword">let</span> hash2 = <span class="code-type">Keccak256</span>.<span class="code-func">hash</span>(string: <span class="code-string">"hello world"</span>)
<span class="code-comment">// 32 bytes of Data</span></pre>
      </div>

      <div class="callout info">
        <p class="callout-title">Performance</p>
        <p>The Keccak-256 implementation uses a C-based library for optimal performance, making it suitable for high-throughput hashing scenarios.</p>
      </div>

      <h2>Return Value</h2>
      <p>A 32-byte <code class="code-inline">Data</code> value containing the Keccak-256 hash.</p>

      <h2>Parameters</h2>
      <h3>data</h3>
      <p><strong>Type:</strong> <code class="code-inline">Data</code></p>
      <p>The raw bytes to hash.</p>

      <h3>string</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>A string to hash. The string is UTF-8 encoded before hashing.</p>

      <nav class="page-nav">
        <a href="#/utilities/parseUnits" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">parseUnits</span>
        </a>
        <a href="#/utilities/sha256" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">sha256</span>
        </a>
      </nav>
    `
  },

  '/utilities/sha256': {
    title: 'sha256',
    content: `
      <h1>sha256</h1>
      <p class="subtitle">Computes the SHA-256 hash of the given data or string. Returns a 32-byte <code class="code-inline">Data</code> value.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SHA256.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-comment">// Hash raw bytes</span>
<span class="code-keyword">let</span> data = <span class="code-type">Data</span>([<span class="code-number">0x01</span>, <span class="code-number">0x02</span>, <span class="code-number">0x03</span>])
<span class="code-keyword">let</span> hash = <span class="code-type">SHA256Hasher</span>.<span class="code-func">hash</span>(data: data)
<span class="code-comment">// 32 bytes of Data</span>

<span class="code-comment">// Hash a string (UTF-8 encoded first)</span>
<span class="code-keyword">let</span> hash2 = <span class="code-type">SHA256Hasher</span>.<span class="code-func">hash</span>(string: <span class="code-string">"hello world"</span>)
<span class="code-comment">// 32 bytes of Data</span></pre>
      </div>

      <h2>Return Value</h2>
      <p>A 32-byte <code class="code-inline">Data</code> value containing the SHA-256 hash.</p>

      <h2>Parameters</h2>
      <h3>data</h3>
      <p><strong>Type:</strong> <code class="code-inline">Data</code></p>
      <p>The raw bytes to hash.</p>

      <h3>string</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>A string to hash. The string is UTF-8 encoded before hashing.</p>

      <nav class="page-nav">
        <a href="#/utilities/keccak256" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">keccak256</span>
        </a>
        <a href="#/utilities/hashMessage" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">hashMessage</span>
        </a>
      </nav>
    `
  },

  '/utilities/hashMessage': {
    title: 'hashMessage',
    content: `
      <h1>hashMessage</h1>
      <p class="subtitle">Hashes a message using the <a href="https://eips.ethereum.org/EIPS/eip-191" target="_blank">EIP-191</a> format: <code class="code-inline">keccak256("\\x19Ethereum Signed Message:\\n" + len + message)</code>.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">HashMessage.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-comment">// Hash a string message</span>
<span class="code-keyword">let</span> hash = <span class="code-type">MessageHash</span>.<span class="code-func">hashMessage</span>(<span class="code-string">"hello world"</span>)
<span class="code-comment">// 32 bytes of Data (EIP-191 prefixed hash)</span>

<span class="code-comment">// Hash raw bytes</span>
<span class="code-keyword">let</span> data = <span class="code-type">Data</span>([<span class="code-number">0x01</span>, <span class="code-number">0x02</span>, <span class="code-number">0x03</span>])
<span class="code-keyword">let</span> hash2 = <span class="code-type">MessageHash</span>.<span class="code-func">hashMessage</span>(data)
<span class="code-comment">// 32 bytes of Data</span></pre>
      </div>

      <div class="callout info">
        <p class="callout-title">EIP-191</p>
        <p>This function prepends the standard Ethereum signed message prefix before hashing with Keccak-256. This is the same hash that wallets produce when signing personal messages.</p>
      </div>

      <h2>Return Value</h2>
      <p>A 32-byte <code class="code-inline">Data</code> value containing the EIP-191 message hash.</p>

      <h2>Parameters</h2>
      <h3>message (String)</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The human-readable message to hash.</p>

      <h3>message (Data)</h3>
      <p><strong>Type:</strong> <code class="code-inline">Data</code></p>
      <p>Raw bytes to hash with the EIP-191 prefix.</p>

      <nav class="page-nav">
        <a href="#/utilities/sha256" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">sha256</span>
        </a>
        <a href="#/utilities/hashTypedData" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">hashTypedData</span>
        </a>
      </nav>
    `
  },

  '/utilities/hashTypedData': {
    title: 'hashTypedData',
    content: `
      <h1>hashTypedData</h1>
      <p class="subtitle">Hashes <a href="https://eips.ethereum.org/EIPS/eip-712" target="_blank">EIP-712</a> typed structured data: <code class="code-inline">keccak256("\\x19\\x01" + domainSeparator + hashStruct)</code>.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">HashTypedData.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> domain = <span class="code-type">Domain</span>(
    name: <span class="code-string">"MyDApp"</span>,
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
    <span class="code-string">"to"</span>: <span class="code-string">"0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"</span>,
    <span class="code-string">"contents"</span>: <span class="code-string">"Hello!"</span>
]

<span class="code-keyword">let</span> hash = <span class="code-keyword">try</span> <span class="code-type">TypedDataHash</span>.<span class="code-func">hash</span>(
    domain: domain,
    primaryType: <span class="code-string">"Mail"</span>,
    types: types,
    message: message
)
<span class="code-comment">// 32 bytes of Data</span></pre>
      </div>

      <h2>Return Value</h2>
      <p>A 32-byte <code class="code-inline">Data</code> value containing the EIP-712 hash.</p>

      <h2>Parameters</h2>
      <h3>domain</h3>
      <p><strong>Type:</strong> <code class="code-inline">Domain</code></p>
      <p>The EIP-712 domain separator fields (name, version, chainId, verifyingContract).</p>

      <h3>primaryType</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The name of the primary type being hashed (e.g. <code class="code-inline">"Mail"</code>).</p>

      <h3>types</h3>
      <p><strong>Type:</strong> <code class="code-inline">[String: [TypeField]]</code></p>
      <p>A dictionary mapping type names to their field definitions.</p>

      <h3>message</h3>
      <p><strong>Type:</strong> <code class="code-inline">[String: Any]</code></p>
      <p>The structured data to hash, matching the fields in <code class="code-inline">primaryType</code>.</p>

      <nav class="page-nav">
        <a href="#/utilities/hashMessage" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">hashMessage</span>
        </a>
        <a href="#/utilities/isAddress" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">isAddress</span>
        </a>
      </nav>
    `
  },

  '/utilities/isAddress': {
    title: 'isAddress',
    content: `
      <h1>isAddress</h1>
      <p class="subtitle">Returns whether a string is a valid Ethereum address with <a href="https://eips.ethereum.org/EIPS/eip-55" target="_blank">EIP-55</a> checksum validation.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">IsAddress.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> valid = <span class="code-func">isAddress</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>)
<span class="code-comment">// true</span>

<span class="code-keyword">let</span> invalid = <span class="code-func">isAddress</span>(<span class="code-string">"0xinvalid"</span>)
<span class="code-comment">// false</span>

<span class="code-comment">// Wrong checksum casing</span>
<span class="code-keyword">let</span> badChecksum = <span class="code-func">isAddress</span>(<span class="code-string">"0xd8da6bf26964af9d7eed9e03e53415d37aa96045"</span>)
<span class="code-comment">// false</span></pre>
      </div>

      <h2>Return Value</h2>
      <p>A <code class="code-inline">Bool</code> &mdash; <code class="code-inline">true</code> if the address is valid and passes EIP-55 checksum validation.</p>

      <h2>Parameters</h2>
      <h3>value</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The string to validate as an Ethereum address.</p>

      <nav class="page-nav">
        <a href="#/utilities/hashTypedData" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">hashTypedData</span>
        </a>
        <a href="#/utilities/getAddress" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getAddress</span>
        </a>
      </nav>
    `
  },

  '/utilities/getAddress': {
    title: 'getAddress',
    content: `
      <h1>getAddress</h1>
      <p class="subtitle">Returns the <a href="https://eips.ethereum.org/EIPS/eip-55" target="_blank">EIP-55</a> checksummed version of an Ethereum address. Throws on invalid input.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetAddress.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-comment">// Lowercase to checksummed</span>
<span class="code-keyword">let</span> address = <span class="code-keyword">try</span> <span class="code-func">getAddress</span>(<span class="code-string">"0xd8da6bf26964af9d7eed9e03e53415d37aa96045"</span>)
<span class="code-comment">// "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>

<span class="code-comment">// Already checksummed (returned as-is)</span>
<span class="code-keyword">let</span> same = <span class="code-keyword">try</span> <span class="code-func">getAddress</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>)
<span class="code-comment">// "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span></pre>
      </div>

      <h2>Return Value</h2>
      <p>A <code class="code-inline">String</code> containing the EIP-55 checksummed address.</p>

      <h2>Parameters</h2>
      <h3>value</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The address to checksum. Throws if the string is not a valid 20-byte hex address.</p>

      <nav class="page-nav">
        <a href="#/utilities/isAddress" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">isAddress</span>
        </a>
        <a href="#/utilities/verifyMessage" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">verifyMessage</span>
        </a>
      </nav>
    `
  },

  '/utilities/verifyMessage': {
    title: 'verifyMessage',
    content: `
      <h1>verifyMessage</h1>
      <p class="subtitle">Verifies that an <a href="https://eips.ethereum.org/EIPS/eip-191" target="_blank">EIP-191</a> signed message was produced by the given address.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">VerifyMessage.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-comment">// Sign then verify</span>
<span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>(
    privateKey: <span class="code-string">"0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"</span>
)

<span class="code-keyword">let</span> signature = <span class="code-keyword">try</span> account.<span class="code-func">signMessage</span>(<span class="code-string">"hello world"</span>)

<span class="code-keyword">let</span> valid = <span class="code-keyword">try</span> <span class="code-func">verifyMessage</span>(
    address: account.<span class="code-property">address</span>.<span class="code-property">checksummed</span>,
    message: <span class="code-string">"hello world"</span>,
    signature: signature
)
<span class="code-comment">// true</span></pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">VerifyRawBytes.swift</div>
        <pre><span class="code-comment">// Verify with raw Data message</span>
<span class="code-keyword">let</span> data = <span class="code-type">Data</span>([<span class="code-number">0x01</span>, <span class="code-number">0x02</span>, <span class="code-number">0x03</span>])
<span class="code-keyword">let</span> sig = <span class="code-keyword">try</span> account.<span class="code-func">signMessage</span>(data)

<span class="code-keyword">let</span> valid = <span class="code-keyword">try</span> <span class="code-func">verifyMessage</span>(
    address: account.<span class="code-property">address</span>.<span class="code-property">checksummed</span>,
    message: data,
    signature: sig
)
<span class="code-comment">// true</span></pre>
      </div>

      <h2>Return Value</h2>
      <p>A <code class="code-inline">Bool</code> &mdash; <code class="code-inline">true</code> if the signature was produced by the given address.</p>

      <h2>Parameters</h2>
      <h3>address</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The expected signer address.</p>

      <h3>message</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code> or <code class="code-inline">Data</code></p>
      <p>The original message that was signed.</p>

      <h3>signature</h3>
      <p><strong>Type:</strong> <code class="code-inline">Signature</code></p>
      <p>The signature to verify.</p>

      <nav class="page-nav">
        <a href="#/utilities/getAddress" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getAddress</span>
        </a>
        <a href="#/utilities/verifyTypedData" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">verifyTypedData</span>
        </a>
      </nav>
    `
  },

  '/utilities/verifyTypedData': {
    title: 'verifyTypedData',
    content: `
      <h1>verifyTypedData</h1>
      <p class="subtitle">Verifies that an <a href="https://eips.ethereum.org/EIPS/eip-712" target="_blank">EIP-712</a> typed data signature was produced by the given address.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">VerifyTypedData.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>(
    privateKey: <span class="code-string">"0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"</span>
)

<span class="code-keyword">let</span> domain = <span class="code-type">Domain</span>(
    name: <span class="code-string">"MyDApp"</span>,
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
    <span class="code-string">"to"</span>: <span class="code-string">"0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"</span>,
    <span class="code-string">"contents"</span>: <span class="code-string">"Hello!"</span>
]

<span class="code-keyword">let</span> signature = <span class="code-keyword">try</span> account.<span class="code-func">signTypedData</span>(
    domain: domain,
    primaryType: <span class="code-string">"Mail"</span>,
    types: types,
    message: message
)

<span class="code-keyword">let</span> valid = <span class="code-keyword">try</span> <span class="code-func">verifyTypedData</span>(
    address: account.<span class="code-property">address</span>.<span class="code-property">checksummed</span>,
    domain: domain,
    primaryType: <span class="code-string">"Mail"</span>,
    types: types,
    message: message,
    signature: signature
)
<span class="code-comment">// true</span></pre>
      </div>

      <h2>Return Value</h2>
      <p>A <code class="code-inline">Bool</code> &mdash; <code class="code-inline">true</code> if the signature was produced by the given address.</p>

      <h2>Parameters</h2>
      <h3>address</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The expected signer address.</p>

      <h3>domain</h3>
      <p><strong>Type:</strong> <code class="code-inline">Domain</code></p>
      <p>The EIP-712 domain separator fields.</p>

      <h3>primaryType</h3>
      <p><strong>Type:</strong> <code class="code-inline">String</code></p>
      <p>The name of the primary type.</p>

      <h3>types</h3>
      <p><strong>Type:</strong> <code class="code-inline">[String: [TypeField]]</code></p>
      <p>A dictionary mapping type names to their field definitions.</p>

      <h3>message</h3>
      <p><strong>Type:</strong> <code class="code-inline">[String: Any]</code></p>
      <p>The structured data that was signed.</p>

      <h3>signature</h3>
      <p><strong>Type:</strong> <code class="code-inline">Signature</code></p>
      <p>The signature to verify.</p>

      <nav class="page-nav">
        <a href="#/utilities/verifyMessage" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">verifyMessage</span>
        </a>
        <a href="#/glossary/types" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Types</span>
        </a>
      </nav>
    `
  }
});
