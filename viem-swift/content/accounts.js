registerPages({
  '/accounts/overview': {
    title: 'Local Accounts',
    content: `
      <p class="subtitle">Local accounts manage private keys in-process and sign transactions and messages directly in your Swift application. They are the foundation of all write operations in viem-swift.</p>

      <h2>Overview</h2>
      <p><code class="code-inline">PrivateKeyAccount</code> is the core account type in viem-swift. It holds a private key, derives the corresponding Ethereum address, and provides methods for signing messages, transactions, and typed data.</p>
      <p>There are three ways to create an account:</p>
      <ul>
        <li><strong>From a private key</strong> &mdash; Import an existing key as raw <code class="code-inline">Data</code> or a hex <code class="code-inline">String</code>.</li>
        <li><strong>Generate randomly</strong> &mdash; Create a new account with a cryptographically secure random key.</li>
        <li><strong>From a mnemonic</strong> &mdash; Derive an account from a BIP-39 seed phrase using BIP-44 derivation.</li>
      </ul>

      <h2>Usage</h2>

      <h3>From a Private Key</h3>
      <div class="code-block">
        <div class="code-block-header">FromPrivateKey.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>(
    privateKey: <span class="code-string">"0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"</span>
)

<span class="code-func">print</span>(account.<span class="code-property">address</span>.<span class="code-property">checksummed</span>)
<span class="code-comment">// "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"</span></pre>
      </div>

      <h3>Generate a Random Account</h3>
      <div class="code-block">
        <div class="code-block-header">RandomAccount.swift</div>
        <pre><span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>()

<span class="code-func">print</span>(account.<span class="code-property">address</span>.<span class="code-property">checksummed</span>)
<span class="code-comment">// A new random address each time</span></pre>
      </div>

      <h3>From a Mnemonic</h3>
      <div class="code-block">
        <div class="code-block-header">FromMnemonic.swift</div>
        <pre><span class="code-keyword">let</span> account = <span class="code-func">mnemonicToAccount</span>(
    <span class="code-string">"test test test test test test test test test test test junk"</span>
)

<span class="code-func">print</span>(account.<span class="code-property">address</span>.<span class="code-property">checksummed</span>)
<span class="code-comment">// "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"</span></pre>
      </div>

      <h2>Account Actions</h2>
      <p>Once you have a <code class="code-inline">PrivateKeyAccount</code>, you can use these signing methods:</p>
      <ul>
        <li><a href="#/accounts/signMessage"><strong>signMessage</strong></a> &mdash; Sign a human-readable message (EIP-191).</li>
        <li><a href="#/accounts/signTransaction"><strong>signTransaction</strong></a> &mdash; Sign an EIP-1559 transaction.</li>
        <li><a href="#/accounts/signTypedData"><strong>signTypedData</strong></a> &mdash; Sign structured data (EIP-712).</li>
      </ul>

      <h2>Recovery Utilities</h2>
      <ul>
        <li><a href="#/accounts/recoverAddress"><strong>recoverAddress</strong></a> &mdash; Recover the signer address from a hash and signature.</li>
        <li><a href="#/accounts/recoverAddress"><strong>recoverPublicKey</strong></a> &mdash; Recover the full public key from a hash and signature.</li>
      </ul>

      <nav class="page-nav">
        <a href="#/actions/wallet/prepareTransaction" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">prepareTransaction</span>
        </a>
        <a href="#/accounts/privateKey" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Private Key</span>
        </a>
      </nav>
    `
  },

  '/accounts/privateKey': {
    title: 'Private Key Account',
    content: `
      <p class="subtitle">Create accounts from private keys or generate new ones with cryptographically secure randomness. <code class="code-inline">PrivateKeyAccount</code> is a <code class="code-inline">Sendable</code> value type that can be safely passed across concurrency boundaries.</p>

      <h2>Usage</h2>

      <h3>From a Hex String</h3>
      <div class="code-block">
        <div class="code-block-header">FromHex.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>(
    privateKey: <span class="code-string">"0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"</span>
)

<span class="code-func">print</span>(account.<span class="code-property">address</span>.<span class="code-property">checksummed</span>)
<span class="code-comment">// "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"</span></pre>
      </div>

      <h3>From Raw Bytes</h3>
      <div class="code-block">
        <div class="code-block-header">FromData.swift</div>
        <pre><span class="code-keyword">let</span> keyData = <span class="code-type">Data</span>(hex: <span class="code-string">"ac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"</span>)
<span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>(privateKey: keyData)</pre>
      </div>

      <h3>Generate a Random Account</h3>
      <div class="code-block">
        <div class="code-block-header">RandomAccount.swift</div>
        <pre><span class="code-comment">// Generates 32 cryptographically secure random bytes via SecRandomCopyBytes</span>
<span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>()

<span class="code-func">print</span>(account.<span class="code-property">address</span>.<span class="code-property">checksummed</span>)
<span class="code-comment">// A unique address derived from the random key</span></pre>
      </div>

      <h2>Address Derivation</h2>
      <p>The Ethereum address is derived automatically from the private key using secp256k1 public key generation followed by Keccak-256 hashing. You can also derive an address without creating an account:</p>
      <div class="code-block">
        <div class="code-block-header">DeriveAddress.swift</div>
        <pre><span class="code-keyword">let</span> address = <span class="code-func">privateKeyToAddress</span>(
    <span class="code-string">"0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"</span>
)
<span class="code-func">print</span>(address.<span class="code-property">checksummed</span>)
<span class="code-comment">// "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"</span>

<span class="code-comment">// Also works with raw Data</span>
<span class="code-keyword">let</span> address2 = <span class="code-func">privateKeyToAddress</span>(keyData)</pre>
      </div>

      <div class="callout warning">
        <div class="callout-title">Warning</div>
        <p>Never hard-code private keys in your source code or commit them to version control. Use environment variables, the iOS Keychain, or a secure secrets manager. Private keys stored in memory should be zeroed out when no longer needed.</p>
      </div>

      <h2>Return Value</h2>
      <p>All initializers return a <code class="code-inline">PrivateKeyAccount</code> value with the following property:</p>
      <ul>
        <li><code class="code-inline">address</code> &mdash; <code class="code-inline">Address</code> &mdash; The EIP-55 checksummed Ethereum address derived from the public key.</li>
      </ul>

      <h2>Parameters</h2>

      <h3>privateKey (hex)</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>A <code class="code-inline">0x</code>-prefixed hex string representing 32 bytes of private key data.</p>

      <h3>privateKey (data)</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">Data</code></li>
      </ul>
      <p>A 32-byte <code class="code-inline">Data</code> value containing the raw private key bytes.</p>

      <nav class="page-nav">
        <a href="#/accounts/overview" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">Overview</span>
        </a>
        <a href="#/accounts/mnemonic" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Mnemonic</span>
        </a>
      </nav>
    `
  },

  '/accounts/mnemonic': {
    title: 'Mnemonic Account',
    content: `
      <p class="subtitle">Derive accounts from BIP-39 mnemonic seed phrases using BIP-44 hierarchical deterministic derivation. Supports 12, 15, 18, 21, and 24-word mnemonics.</p>

      <h2>Usage</h2>

      <h3>Derive an Account</h3>
      <div class="code-block">
        <div class="code-block-header">MnemonicAccount.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> account = <span class="code-func">mnemonicToAccount</span>(
    <span class="code-string">"test test test test test test test test test test test junk"</span>
)

<span class="code-func">print</span>(account.<span class="code-property">address</span>.<span class="code-property">checksummed</span>)
<span class="code-comment">// "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"</span></pre>
      </div>

      <h3>Derive an Address Only</h3>
      <div class="code-block">
        <div class="code-block-header">MnemonicAddress.swift</div>
        <pre><span class="code-keyword">let</span> address = <span class="code-func">mnemonicToAddress</span>(
    <span class="code-string">"test test test test test test test test test test test junk"</span>
)

<span class="code-func">print</span>(address.<span class="code-property">checksummed</span>)
<span class="code-comment">// "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"</span></pre>
      </div>

      <h3>Custom Derivation Path</h3>
      <p>The default BIP-44 path is <code class="code-inline">m/44'/60'/0'/0/0</code>. You can customize the account index, change, and address index, or provide a fully custom path.</p>
      <div class="code-block">
        <div class="code-block-header">CustomPath.swift</div>
        <pre><span class="code-keyword">let</span> mnemonic = <span class="code-string">"test test test test test test test test test test test junk"</span>

<span class="code-comment">// Second account: m/44'/60'/0'/0/1</span>
<span class="code-keyword">let</span> account1 = <span class="code-func">mnemonicToAccount</span>(mnemonic, addressIndex: <span class="code-number">1</span>)

<span class="code-comment">// Custom account index: m/44'/60'/2'/0/0</span>
<span class="code-keyword">let</span> account2 = <span class="code-func">mnemonicToAccount</span>(mnemonic, accountIndex: <span class="code-number">2</span>)

<span class="code-comment">// Fully custom path</span>
<span class="code-keyword">let</span> account3 = <span class="code-func">mnemonicToAccount</span>(mnemonic, path: <span class="code-string">"m/44'/60'/0'/1/0"</span>)</pre>
      </div>

      <h3>Deriving Multiple Accounts</h3>
      <div class="code-block">
        <div class="code-block-header">MultipleAccounts.swift</div>
        <pre><span class="code-keyword">let</span> mnemonic = <span class="code-string">"test test test test test test test test test test test junk"</span>

<span class="code-comment">// Derive the first 5 accounts from the same mnemonic</span>
<span class="code-keyword">let</span> accounts = (<span class="code-number">0</span>..&lt;<span class="code-number">5</span>).<span class="code-func">map</span> { index <span class="code-keyword">in</span>
    <span class="code-func">mnemonicToAccount</span>(mnemonic, addressIndex: index)
}

<span class="code-keyword">for</span> account <span class="code-keyword">in</span> accounts {
    <span class="code-func">print</span>(account.<span class="code-property">address</span>.<span class="code-property">checksummed</span>)
}</pre>
      </div>

      <h3>Derivation Path Helper</h3>
      <div class="code-block">
        <div class="code-block-header">DerivationPath.swift</div>
        <pre><span class="code-keyword">let</span> path = <span class="code-func">ethereumDerivationPath</span>(accountIndex: <span class="code-number">0</span>, change: <span class="code-number">0</span>, addressIndex: <span class="code-number">3</span>)
<span class="code-func">print</span>(path)
<span class="code-comment">// "m/44'/60'/0'/0/3"</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">mnemonicToAccount</code> returns a <code class="code-inline">PrivateKeyAccount</code> derived from the mnemonic at the specified path.</p>
      <p><code class="code-inline">mnemonicToAddress</code> returns an <code class="code-inline">Address</code> without constructing the full account object.</p>

      <h2>Parameters</h2>

      <h3>mnemonic</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>A BIP-39 mnemonic phrase. Supports 12, 15, 18, 21, or 24 words separated by spaces.</p>

      <h3>accountIndex</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">Int</code></li>
        <li><strong>Default:</strong> <code class="code-inline">0</code></li>
      </ul>
      <p>The account index in the BIP-44 path: <code class="code-inline">m/44'/60'/<strong>accountIndex</strong>'/change/addressIndex</code>.</p>

      <h3>change</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">Int</code></li>
        <li><strong>Default:</strong> <code class="code-inline">0</code></li>
      </ul>
      <p>The change value in the BIP-44 path. Use <code class="code-inline">0</code> for external addresses and <code class="code-inline">1</code> for internal (change) addresses.</p>

      <h3>addressIndex</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">Int</code></li>
        <li><strong>Default:</strong> <code class="code-inline">0</code></li>
      </ul>
      <p>The address index in the BIP-44 path. Increment this to derive multiple addresses under the same account.</p>

      <h3>path</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String?</code></li>
        <li><strong>Default:</strong> <code class="code-inline">nil</code></li>
      </ul>
      <p>A fully custom derivation path string. When provided, this overrides <code class="code-inline">accountIndex</code>, <code class="code-inline">change</code>, and <code class="code-inline">addressIndex</code>.</p>

      <nav class="page-nav">
        <a href="#/accounts/privateKey" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">Private Key</span>
        </a>
        <a href="#/accounts/signMessage" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">signMessage</span>
        </a>
      </nav>
    `
  },

  '/accounts/signMessage': {
    title: 'signMessage',
    content: `
      <p class="subtitle">Signs a message using <a href="https://eips.ethereum.org/EIPS/eip-191" target="_blank">EIP-191</a> personal sign format. Accepts both human-readable strings and raw byte data.</p>

      <h2>Usage</h2>

      <h3>Sign a String Message</h3>
      <div class="code-block">
        <div class="code-block-header">SignString.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>(
    privateKey: <span class="code-string">"0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"</span>
)

<span class="code-keyword">let</span> signature = account.<span class="code-func">signMessage</span>(<span class="code-string">"hello world"</span>)

<span class="code-func">print</span>(signature.<span class="code-property">hex</span>)
<span class="code-comment">// "0x..."  (132-character hex string)</span></pre>
      </div>

      <h3>Sign Raw Bytes</h3>
      <div class="code-block">
        <div class="code-block-header">SignData.swift</div>
        <pre><span class="code-keyword">let</span> data = <span class="code-type">Data</span>([<span class="code-number">0x68</span>, <span class="code-number">0x65</span>, <span class="code-number">0x6c</span>, <span class="code-number">0x6c</span>, <span class="code-number">0x6f</span>])

<span class="code-keyword">let</span> signature = account.<span class="code-func">signMessage</span>(data)</pre>
      </div>

      <div class="callout info">
        <div class="callout-title">EIP-191 Prefix</div>
        <p>Both overloads prepend the standard EIP-191 prefix <code class="code-inline">"\\x19Ethereum Signed Message:\\n" + message.count</code> before hashing with Keccak-256 and signing. This ensures the signed payload cannot be mistaken for a valid transaction.</p>
      </div>

      <h2>Return Value</h2>
      <p>Returns a <code class="code-inline">Signature</code> struct with the following fields:</p>
      <ul>
        <li><code class="code-inline">v</code> &mdash; <code class="code-inline">UInt8</code> &mdash; Recovery ID (<code class="code-inline">0</code> or <code class="code-inline">1</code>).</li>
        <li><code class="code-inline">r</code> &mdash; <code class="code-inline">BigUInt</code> &mdash; The r component of the ECDSA signature.</li>
        <li><code class="code-inline">s</code> &mdash; <code class="code-inline">BigUInt</code> &mdash; The s component of the ECDSA signature.</li>
        <li><code class="code-inline">yParity</code> &mdash; <code class="code-inline">UInt8</code> &mdash; Legacy recovery value (<code class="code-inline">27</code> or <code class="code-inline">28</code>).</li>
        <li><code class="code-inline">serialized</code> &mdash; <code class="code-inline">Data</code> &mdash; 65 bytes: <code class="code-inline">r || s || v</code>.</li>
        <li><code class="code-inline">hex</code> &mdash; <code class="code-inline">String</code> &mdash; The <code class="code-inline">0x</code>-prefixed hex representation of the serialized signature.</li>
      </ul>

      <h2>Parameters</h2>

      <h3>message (String)</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>A human-readable message to sign. The message is UTF-8 encoded, then prefixed with the EIP-191 header before signing.</p>

      <h3>message (Data)</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">Data</code></li>
      </ul>
      <p>Raw bytes to sign. The data is prefixed with the EIP-191 header using its byte length.</p>

      <nav class="page-nav">
        <a href="#/accounts/mnemonic" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">Mnemonic</span>
        </a>
        <a href="#/accounts/signTransaction" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">signTransaction</span>
        </a>
      </nav>
    `
  },

  '/accounts/signTransaction': {
    title: 'signTransaction',
    content: `
      <p class="subtitle">Signs an EIP-1559 transaction and returns a new copy of the transaction with the signature fields populated.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SignTransaction.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>(
    privateKey: <span class="code-string">"0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"</span>
)

<span class="code-comment">// Create an unsigned transaction</span>
<span class="code-keyword">var</span> tx = <span class="code-type">TransactionEIP1559</span>(
    chainId: <span class="code-number">1</span>,
    nonce: <span class="code-number">0</span>,
    to: <span class="code-type">Address</span>(<span class="code-string">"0x70997970C51812dc3A010C7d01b50e0d17dc79C8"</span>),
    value: <span class="code-number">1_000_000_000_000_000_000</span>, <span class="code-comment">// 1 ETH in wei</span>
    maxFeePerGas: <span class="code-number">20_000_000_000</span>,
    maxPriorityFeePerGas: <span class="code-number">1_000_000_000</span>,
    gasLimit: <span class="code-number">21_000</span>
)

<span class="code-comment">// Sign the transaction</span>
<span class="code-keyword">let</span> signedTx = account.<span class="code-func">signTransaction</span>(tx)

<span class="code-comment">// The signed transaction has v, r, s fields populated</span>
<span class="code-func">print</span>(signedTx.<span class="code-property">v</span>)  <span class="code-comment">// Recovery ID</span>
<span class="code-func">print</span>(signedTx.<span class="code-property">r</span>)  <span class="code-comment">// Signature r value</span>
<span class="code-func">print</span>(signedTx.<span class="code-property">s</span>)  <span class="code-comment">// Signature s value</span></pre>
      </div>

      <h2>Return Value</h2>
      <p>Returns a new <code class="code-inline">TransactionEIP1559</code> that is a copy of the input transaction with the following signature fields set:</p>
      <ul>
        <li><code class="code-inline">v</code> &mdash; <code class="code-inline">UInt8</code> &mdash; The recovery ID.</li>
        <li><code class="code-inline">r</code> &mdash; <code class="code-inline">BigUInt</code> &mdash; The ECDSA r component.</li>
        <li><code class="code-inline">s</code> &mdash; <code class="code-inline">BigUInt</code> &mdash; The ECDSA s component.</li>
      </ul>
      <p>The signed transaction can then be serialized and sent via <code class="code-inline">sendRawTransaction</code>.</p>

      <h2>Parameters</h2>

      <h3>tx</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">TransactionEIP1559</code></li>
      </ul>
      <p>An unsigned EIP-1559 transaction. Must include <code class="code-inline">chainId</code>, <code class="code-inline">nonce</code>, <code class="code-inline">to</code>, <code class="code-inline">value</code>, <code class="code-inline">maxFeePerGas</code>, <code class="code-inline">maxPriorityFeePerGas</code>, and <code class="code-inline">gasLimit</code>.</p>

      <nav class="page-nav">
        <a href="#/accounts/signMessage" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">signMessage</span>
        </a>
        <a href="#/accounts/signTypedData" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">signTypedData</span>
        </a>
      </nav>
    `
  },

  '/accounts/signTypedData': {
    title: 'signTypedData',
    content: `
      <p class="subtitle">Signs structured data according to <a href="https://eips.ethereum.org/EIPS/eip-712" target="_blank">EIP-712</a>. Commonly used for gasless approvals (Permit), order signing, and off-chain authorization.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">SignTypedData.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>(
    privateKey: <span class="code-string">"0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"</span>
)

<span class="code-comment">// Define the EIP-712 domain</span>
<span class="code-keyword">let</span> domain = <span class="code-type">Domain</span>(
    name: <span class="code-string">"Ether Mail"</span>,
    version: <span class="code-string">"1"</span>,
    chainId: <span class="code-number">1</span>,
    verifyingContract: <span class="code-string">"0xCcCCccccCCCCcCCCCCCcCcCccCcCCCcCcccccccC"</span>
)

<span class="code-comment">// Define the type schema</span>
<span class="code-keyword">let</span> types: [<span class="code-type">String</span>: [<span class="code-type">TypeField</span>]] = [
    <span class="code-string">"Person"</span>: [
        <span class="code-type">TypeField</span>(name: <span class="code-string">"name"</span>, type: <span class="code-string">"string"</span>),
        <span class="code-type">TypeField</span>(name: <span class="code-string">"wallet"</span>, type: <span class="code-string">"address"</span>)
    ],
    <span class="code-string">"Mail"</span>: [
        <span class="code-type">TypeField</span>(name: <span class="code-string">"from"</span>, type: <span class="code-string">"Person"</span>),
        <span class="code-type">TypeField</span>(name: <span class="code-string">"to"</span>, type: <span class="code-string">"Person"</span>),
        <span class="code-type">TypeField</span>(name: <span class="code-string">"contents"</span>, type: <span class="code-string">"string"</span>)
    ]
]

<span class="code-comment">// The message to sign</span>
<span class="code-keyword">let</span> message: [<span class="code-type">String</span>: <span class="code-keyword">Any</span>] = [
    <span class="code-string">"from"</span>: [<span class="code-string">"name"</span>: <span class="code-string">"Alice"</span>, <span class="code-string">"wallet"</span>: <span class="code-string">"0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"</span>],
    <span class="code-string">"to"</span>: [<span class="code-string">"name"</span>: <span class="code-string">"Bob"</span>, <span class="code-string">"wallet"</span>: <span class="code-string">"0x70997970C51812dc3A010C7d01b50e0d17dc79C8"</span>],
    <span class="code-string">"contents"</span>: <span class="code-string">"Hello, Bob!"</span>
]

<span class="code-keyword">let</span> signature = account.<span class="code-func">signTypedData</span>(
    domain: domain,
    primaryType: <span class="code-string">"Mail"</span>,
    types: types,
    message: message
)

<span class="code-func">print</span>(signature.<span class="code-property">hex</span>)</pre>
      </div>

      <h2>Return Value</h2>
      <p>Returns a <code class="code-inline">Signature</code> struct. See <a href="#/accounts/signMessage">signMessage</a> for the full list of fields.</p>

      <h2>Parameters</h2>

      <h3>domain</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">Domain</code></li>
      </ul>
      <p>The EIP-712 domain separator. All fields are optional but you should provide enough to uniquely identify the signing context:</p>
      <ul>
        <li><code class="code-inline">name</code> &mdash; <code class="code-inline">String?</code> &mdash; Human-readable name of the signing domain (e.g., the dApp or protocol name).</li>
        <li><code class="code-inline">version</code> &mdash; <code class="code-inline">String?</code> &mdash; The version of the domain object.</li>
        <li><code class="code-inline">chainId</code> &mdash; <code class="code-inline">Int?</code> &mdash; The EIP-155 chain ID.</li>
        <li><code class="code-inline">verifyingContract</code> &mdash; <code class="code-inline">String?</code> &mdash; The address of the contract that will verify the signature.</li>
        <li><code class="code-inline">salt</code> &mdash; <code class="code-inline">Data?</code> &mdash; An optional disambiguating salt.</li>
      </ul>

      <h3>primaryType</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>The name of the primary type being signed. Must match a key in the <code class="code-inline">types</code> dictionary.</p>

      <h3>types</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">[String: [TypeField]]</code></li>
      </ul>
      <p>A dictionary mapping type names to their field definitions. Each <code class="code-inline">TypeField</code> has a <code class="code-inline">name</code> (<code class="code-inline">String</code>) and a <code class="code-inline">type</code> (<code class="code-inline">String</code>) that references either a Solidity type or another type defined in this dictionary.</p>

      <h3>message</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">[String: Any]</code></li>
      </ul>
      <p>The data to sign, conforming to the structure defined by <code class="code-inline">primaryType</code>. Nested structs are represented as nested dictionaries.</p>

      <nav class="page-nav">
        <a href="#/accounts/signTransaction" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">signTransaction</span>
        </a>
        <a href="#/accounts/recoverAddress" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">recoverAddress</span>
        </a>
      </nav>
    `
  },

  '/accounts/recoverAddress': {
    title: 'recoverAddress',
    content: `
      <p class="subtitle">Recover the Ethereum address or public key that produced a given signature. Useful for verifying off-chain signatures on the client side.</p>

      <h2>Usage</h2>

      <h3>Recover the Signer Address</h3>
      <div class="code-block">
        <div class="code-block-header">RecoverAddress.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>(
    privateKey: <span class="code-string">"0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"</span>
)

<span class="code-comment">// Sign a message</span>
<span class="code-keyword">let</span> signature = account.<span class="code-func">signMessage</span>(<span class="code-string">"hello world"</span>)

<span class="code-comment">// Hash the message the same way EIP-191 does</span>
<span class="code-keyword">let</span> messageHash = <span class="code-func">hashMessage</span>(<span class="code-string">"hello world"</span>)

<span class="code-comment">// Recover the address from the hash and signature</span>
<span class="code-keyword">let</span> recovered = <span class="code-func">recoverAddress</span>(hash: messageHash, signature: signature)

<span class="code-func">print</span>(recovered.<span class="code-property">checksummed</span>)
<span class="code-comment">// "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"</span>

<span class="code-comment">// Verify it matches the original signer</span>
<span class="code-func">assert</span>(recovered == account.<span class="code-property">address</span>)</pre>
      </div>

      <h3>Recover the Public Key</h3>
      <div class="code-block">
        <div class="code-block-header">RecoverPublicKey.swift</div>
        <pre><span class="code-keyword">let</span> publicKey = <span class="code-func">recoverPublicKey</span>(hash: messageHash, signature: signature)

<span class="code-func">print</span>(publicKey.<span class="code-property">count</span>)
<span class="code-comment">// 65 (uncompressed public key: 0x04 || x || y)</span></pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Tip</div>
        <p>For the common case of verifying an EIP-191 signed message, consider using the higher-level <code class="code-inline">verifyMessage</code> utility which handles the message hashing automatically. The <code class="code-inline">recoverAddress</code> function is lower-level and works with any pre-computed hash.</p>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">recoverAddress</code> returns an <code class="code-inline">Address</code> &mdash; the Ethereum address derived from the recovered public key.</p>
      <p><code class="code-inline">recoverPublicKey</code> returns a <code class="code-inline">Data</code> value containing the 65-byte uncompressed public key.</p>

      <h2>Parameters</h2>

      <h3>hash</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">Data</code></li>
      </ul>
      <p>The 32-byte Keccak-256 hash that was signed. For EIP-191 messages, this is the hash of the prefixed message. For EIP-712 typed data, this is the hash of the encoded struct.</p>

      <h3>signature</h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">Signature</code></li>
      </ul>
      <p>The ECDSA signature to recover from. Must include a valid recovery ID (<code class="code-inline">v</code>).</p>

      <nav class="page-nav">
        <a href="#/accounts/signTypedData" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">signTypedData</span>
        </a>
        <a href="#/contract/readContract" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">readContract</span>
        </a>
      </nav>
    `
  }
});
