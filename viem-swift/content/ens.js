registerPages({
  '/ens/getEnsAddress': {
    title: 'getEnsAddress',
    content: `
      <h1>getEnsAddress</h1>
      <p class="subtitle">Resolves an ENS name to its associated Ethereum address.</p>

      <div class="callout info">
        <p class="callout-title">Mainnet Required</p>
        <p>ENS resolution requires a mainnet client since the ENS registry lives on mainnet.</p>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetEnsAddress.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> address = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getEnsAddress</span>(
    name: <span class="code-string">"vitalik.eth"</span>
)
<span class="code-comment">// "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">Address</code></p>
      <p>The Ethereum address that the ENS name resolves to.</p>

      <h2>Parameters</h2>

      <h3>name <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The ENS name to resolve (e.g., <code class="code-inline">"vitalik.eth"</code>).</p>

      <nav class="page-nav">
        <a href="#/abi/parseAbiItem" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">parseAbiItem</span>
        </a>
        <a href="#/ens/getEnsName" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getEnsName</span>
        </a>
      </nav>
    `
  },

  '/ens/getEnsName': {
    title: 'getEnsName',
    content: `
      <h1>getEnsName</h1>
      <p class="subtitle">Performs reverse resolution to get the primary ENS name for an Ethereum address.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetEnsName.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> name = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getEnsName</span>(
    address: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>
)
<span class="code-comment">// Optional("vitalik.eth")</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">String?</code></p>
      <p>The primary ENS name for the address, or <code class="code-inline">nil</code> if no reverse record is set.</p>

      <h2>Parameters</h2>

      <h3>address <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The Ethereum address to look up (e.g., <code class="code-inline">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</code>).</p>

      <nav class="page-nav">
        <a href="#/ens/getEnsAddress" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getEnsAddress</span>
        </a>
        <a href="#/ens/getEnsAvatar" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getEnsAvatar</span>
        </a>
      </nav>
    `
  },

  '/ens/getEnsAvatar': {
    title: 'getEnsAvatar',
    content: `
      <h1>getEnsAvatar</h1>
      <p class="subtitle">Gets the avatar URL associated with an ENS name.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetEnsAvatar.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> avatarUrl = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getEnsAvatar</span>(
    name: <span class="code-string">"vitalik.eth"</span>
)
<span class="code-comment">// Optional("https://...")</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">String?</code></p>
      <p>The avatar URL for the ENS name, or <code class="code-inline">nil</code> if no avatar is set.</p>

      <h2>Parameters</h2>

      <h3>name <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The ENS name to look up the avatar for (e.g., <code class="code-inline">"vitalik.eth"</code>).</p>

      <nav class="page-nav">
        <a href="#/ens/getEnsName" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getEnsName</span>
        </a>
        <a href="#/ens/getEnsText" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getEnsText</span>
        </a>
      </nav>
    `
  },

  '/ens/getEnsText': {
    title: 'getEnsText',
    content: `
      <h1>getEnsText</h1>
      <p class="subtitle">Gets an arbitrary text record associated with an ENS name.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetEnsText.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> twitter = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getEnsText</span>(
    name: <span class="code-string">"vitalik.eth"</span>,
    key: <span class="code-string">"com.twitter"</span>
)
<span class="code-comment">// Optional("VitalikButerin")</span></pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">CommonTextKeys.swift</div>
        <pre><span class="code-comment">// Common text record keys</span>
<span class="code-keyword">let</span> email = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getEnsText</span>(name: <span class="code-string">"nick.eth"</span>, key: <span class="code-string">"email"</span>)
<span class="code-keyword">let</span> url = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getEnsText</span>(name: <span class="code-string">"nick.eth"</span>, key: <span class="code-string">"url"</span>)
<span class="code-keyword">let</span> description = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getEnsText</span>(name: <span class="code-string">"nick.eth"</span>, key: <span class="code-string">"description"</span>)
<span class="code-keyword">let</span> github = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getEnsText</span>(name: <span class="code-string">"nick.eth"</span>, key: <span class="code-string">"com.github"</span>)</pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">String?</code></p>
      <p>The text record value, or <code class="code-inline">nil</code> if the record is not set.</p>

      <h2>Parameters</h2>

      <h3>name <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The ENS name to look up (e.g., <code class="code-inline">"vitalik.eth"</code>).</p>

      <h3>key <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The text record key to retrieve. Common keys include <code class="code-inline">"email"</code>, <code class="code-inline">"url"</code>, <code class="code-inline">"description"</code>, <code class="code-inline">"com.twitter"</code>, and <code class="code-inline">"com.github"</code>.</p>

      <nav class="page-nav">
        <a href="#/ens/getEnsAvatar" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getEnsAvatar</span>
        </a>
        <a href="#/ens/getEnsResolver" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getEnsResolver</span>
        </a>
      </nav>
    `
  },

  '/ens/getEnsResolver': {
    title: 'getEnsResolver',
    content: `
      <h1>getEnsResolver</h1>
      <p class="subtitle">Gets the resolver contract address for an ENS name.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">GetEnsResolver.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> client = <span class="code-type">PublicClient</span>(chain: .<span class="code-property">mainnet</span>)

<span class="code-keyword">let</span> resolver = <span class="code-keyword">try</span> <span class="code-keyword">await</span> client.<span class="code-func">getEnsResolver</span>(
    name: <span class="code-string">"vitalik.eth"</span>
)
<span class="code-comment">// "0x4976fb03C32e5B8cfe2b6cCB31c09Ba78EBaBa41"</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">Address</code></p>
      <p>The address of the resolver contract responsible for this ENS name.</p>

      <h2>Parameters</h2>

      <h3>name <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The ENS name to look up the resolver for (e.g., <code class="code-inline">"vitalik.eth"</code>).</p>

      <nav class="page-nav">
        <a href="#/ens/getEnsText" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getEnsText</span>
        </a>
        <a href="#/ens/namehash" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">namehash</span>
        </a>
      </nav>
    `
  },

  '/ens/namehash': {
    title: 'namehash',
    content: `
      <h1>namehash</h1>
      <p class="subtitle">Hashes an ENS name into its node hash using the recursive keccak256 algorithm defined in EIP-137.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">Namehash.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> node = <span class="code-type">ENS</span>.<span class="code-func">namehash</span>(<span class="code-string">"vitalik.eth"</span>)
<span class="code-comment">// 32 bytes: 0xee6c4522aab0003e8d14cd40a6af439055fd2577951148c14b6cea9a53475835</span></pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">NamehashAlgorithm.swift</div>
        <pre><span class="code-comment">// How namehash works (recursive keccak256):</span>
<span class="code-comment">//   namehash("")           = 0x0000...0000  (32 zero bytes)</span>
<span class="code-comment">//   namehash("eth")        = keccak256(namehash("") + keccak256("eth"))</span>
<span class="code-comment">//   namehash("vitalik.eth") = keccak256(namehash("eth") + keccak256("vitalik"))</span>

<span class="code-keyword">let</span> ethNode = <span class="code-type">ENS</span>.<span class="code-func">namehash</span>(<span class="code-string">"eth"</span>)
<span class="code-keyword">let</span> subNode = <span class="code-type">ENS</span>.<span class="code-func">namehash</span>(<span class="code-string">"sub.vitalik.eth"</span>)</pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">Data</code></p>
      <p>A 32-byte <code class="code-inline">Data</code> value representing the namehash of the ENS name.</p>

      <h2>Parameters</h2>

      <h3>name <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The ENS name to hash (e.g., <code class="code-inline">"vitalik.eth"</code>). The name is normalized before hashing.</p>

      <nav class="page-nav">
        <a href="#/ens/getEnsResolver" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">getEnsResolver</span>
        </a>
        <a href="#/ens/normalize" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">normalize</span>
        </a>
      </nav>
    `
  },

  '/ens/normalize': {
    title: 'normalize',
    content: `
      <h1>normalize</h1>
      <p class="subtitle">Normalizes an ENS name by lowercasing and trimming whitespace.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">Normalize.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> normalized = <span class="code-type">ENS</span>.<span class="code-func">normalize</span>(<span class="code-string">"Vitalik.ETH"</span>)
<span class="code-comment">// "vitalik.eth"</span></pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">NormalizeExamples.swift</div>
        <pre><span class="code-keyword">let</span> name1 = <span class="code-type">ENS</span>.<span class="code-func">normalize</span>(<span class="code-string">"  Nick.ETH  "</span>)
<span class="code-comment">// "nick.eth"</span>

<span class="code-keyword">let</span> name2 = <span class="code-type">ENS</span>.<span class="code-func">normalize</span>(<span class="code-string">"SUB.Vitalik.Eth"</span>)
<span class="code-comment">// "sub.vitalik.eth"</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">String</code></p>
      <p>The normalized ENS name, lowercased and trimmed of leading and trailing whitespace.</p>

      <h2>Parameters</h2>

      <h3>name <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The ENS name to normalize (e.g., <code class="code-inline">"Vitalik.ETH"</code>).</p>

      <nav class="page-nav">
        <a href="#/ens/namehash" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">namehash</span>
        </a>
        <a href="#/utilities/formatEther" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">formatEther</span>
        </a>
      </nav>
    `
  }
});
