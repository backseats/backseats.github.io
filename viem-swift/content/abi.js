registerPages({
  '/abi/types': {
    title: 'ABI Types',
    content: `
      <h1>ABI Types</h1>
      <p class="subtitle">Reference for ABIType and ABIValue enums used throughout the ABI encoding and decoding APIs.</p>

      <h2>ABIType</h2>
      <p>The <code class="code-inline">ABIType</code> enum represents all Solidity ABI types. It conforms to <code class="code-inline">Sendable</code>, <code class="code-inline">Equatable</code>, and <code class="code-inline">Hashable</code>.</p>

      <table>
        <thead>
          <tr><th>Case</th><th>Solidity Type</th><th>Example</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.uint(bits: Int)</code></td><td>uint8 ... uint256</td><td><code class="code-inline">.uint(bits: 256)</code></td></tr>
          <tr><td><code class="code-inline">.int(bits: Int)</code></td><td>int8 ... int256</td><td><code class="code-inline">.int(bits: 128)</code></td></tr>
          <tr><td><code class="code-inline">.address</code></td><td>address</td><td><code class="code-inline">.address</code></td></tr>
          <tr><td><code class="code-inline">.bool</code></td><td>bool</td><td><code class="code-inline">.bool</code></td></tr>
          <tr><td><code class="code-inline">.fixedBytes(Int)</code></td><td>bytes1 ... bytes32</td><td><code class="code-inline">.fixedBytes(32)</code></td></tr>
          <tr><td><code class="code-inline">.bytes</code></td><td>bytes</td><td><code class="code-inline">.bytes</code></td></tr>
          <tr><td><code class="code-inline">.string</code></td><td>string</td><td><code class="code-inline">.string</code></td></tr>
          <tr><td><code class="code-inline">.fixedArray(ABIType, Int)</code></td><td>T[N]</td><td><code class="code-inline">.fixedArray(.uint(bits: 256), 3)</code></td></tr>
          <tr><td><code class="code-inline">.dynamicArray(ABIType)</code></td><td>T[]</td><td><code class="code-inline">.dynamicArray(.address)</code></td></tr>
          <tr><td><code class="code-inline">.tuple([ABIType])</code></td><td>(T1, T2, ...)</td><td><code class="code-inline">.tuple([.address, .uint(bits: 256)])</code></td></tr>
        </tbody>
      </table>

      <h3>isDynamic</h3>
      <p>Returns <code class="code-inline">true</code> if the type is dynamically sized in the ABI encoding. Dynamic types include <code class="code-inline">.bytes</code>, <code class="code-inline">.string</code>, <code class="code-inline">.dynamicArray</code>, and any <code class="code-inline">.tuple</code> or <code class="code-inline">.fixedArray</code> containing a dynamic type.</p>
      <div class="code-block">
        <div class="code-block-header">IsDynamic.swift</div>
        <pre><span class="code-type">ABIType</span>.<span class="code-property">uint</span>(bits: <span class="code-number">256</span>).<span class="code-property">isDynamic</span>   <span class="code-comment">// false</span>
<span class="code-type">ABIType</span>.<span class="code-property">string</span>.<span class="code-property">isDynamic</span>              <span class="code-comment">// true</span>
<span class="code-type">ABIType</span>.<span class="code-property">dynamicArray</span>(.<span class="code-property">address</span>).<span class="code-property">isDynamic</span>  <span class="code-comment">// true</span>
<span class="code-type">ABIType</span>.<span class="code-property">fixedBytes</span>(<span class="code-number">32</span>).<span class="code-property">isDynamic</span>     <span class="code-comment">// false</span></pre>
      </div>

      <h3>parse(_:)</h3>
      <p>Parses a Solidity type string into an <code class="code-inline">ABIType</code>.</p>
      <div class="code-block">
        <div class="code-block-header">ParseType.swift</div>
        <pre><span class="code-keyword">let</span> type1 = <span class="code-type">ABIType</span>.<span class="code-func">parse</span>(<span class="code-string">"uint256"</span>)       <span class="code-comment">// .uint(bits: 256)</span>
<span class="code-keyword">let</span> type2 = <span class="code-type">ABIType</span>.<span class="code-func">parse</span>(<span class="code-string">"address[]"</span>)     <span class="code-comment">// .dynamicArray(.address)</span>
<span class="code-keyword">let</span> type3 = <span class="code-type">ABIType</span>.<span class="code-func">parse</span>(<span class="code-string">"bytes32"</span>)       <span class="code-comment">// .fixedBytes(32)</span>
<span class="code-keyword">let</span> type4 = <span class="code-type">ABIType</span>.<span class="code-func">parse</span>(<span class="code-string">"(address,uint256)"</span>)  <span class="code-comment">// .tuple([.address, .uint(bits: 256)])</span>
<span class="code-keyword">let</span> type5 = <span class="code-type">ABIType</span>.<span class="code-func">parse</span>(<span class="code-string">"uint256[3]"</span>)   <span class="code-comment">// .fixedArray(.uint(bits: 256), 3)</span></pre>
      </div>

      <h2>ABIValue</h2>
      <p>The <code class="code-inline">ABIValue</code> enum holds concrete values that correspond to <code class="code-inline">ABIType</code> cases. It conforms to <code class="code-inline">Sendable</code> and <code class="code-inline">Equatable</code>.</p>

      <table>
        <thead>
          <tr><th>Case</th><th>Associated Value</th><th>Example</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">.uint(BigUInt)</code></td><td><code class="code-inline">BigUInt</code></td><td><code class="code-inline">.uint(BigUInt(1000000))</code></td></tr>
          <tr><td><code class="code-inline">.int(BigInt)</code></td><td><code class="code-inline">BigInt</code></td><td><code class="code-inline">.int(BigInt(-42))</code></td></tr>
          <tr><td><code class="code-inline">.address(Address)</code></td><td><code class="code-inline">Address</code></td><td><code class="code-inline">.address("0xd8dA...")</code></td></tr>
          <tr><td><code class="code-inline">.bool(Bool)</code></td><td><code class="code-inline">Bool</code></td><td><code class="code-inline">.bool(true)</code></td></tr>
          <tr><td><code class="code-inline">.fixedBytes(Data)</code></td><td><code class="code-inline">Data</code></td><td><code class="code-inline">.fixedBytes(Data(...))</code></td></tr>
          <tr><td><code class="code-inline">.bytes(Data)</code></td><td><code class="code-inline">Data</code></td><td><code class="code-inline">.bytes(Data(...))</code></td></tr>
          <tr><td><code class="code-inline">.string(String)</code></td><td><code class="code-inline">String</code></td><td><code class="code-inline">.string("hello")</code></td></tr>
          <tr><td><code class="code-inline">.array([ABIValue])</code></td><td><code class="code-inline">[ABIValue]</code></td><td><code class="code-inline">.array([.uint(BigUInt(1)), .uint(BigUInt(2))])</code></td></tr>
          <tr><td><code class="code-inline">.tuple([ABIValue])</code></td><td><code class="code-inline">[ABIValue]</code></td><td><code class="code-inline">.tuple([.address("0x..."), .uint(BigUInt(100))])</code></td></tr>
        </tbody>
      </table>

      <nav class="page-nav">
        <a href="#/contract/decodeEventLog" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">decodeEventLog</span>
        </a>
        <a href="#/abi/encodeAbiParameters" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">encodeAbiParameters</span>
        </a>
      </nav>
    `
  },

  '/abi/encodeAbiParameters': {
    title: 'encodeAbiParameters',
    content: `
      <h1>encodeAbiParameters</h1>
      <p class="subtitle">Encodes an array of values to their ABI-encoded representation.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">EncodeAbiParameters.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> encoded = <span class="code-keyword">try</span> <span class="code-type">ABIEncoder</span>.<span class="code-func">encode</span>(
    types: [.<span class="code-property">address</span>, .<span class="code-property">uint</span>(bits: <span class="code-number">256</span>)],
    values: [
        .<span class="code-property">address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>),
        .<span class="code-property">uint</span>(<span class="code-type">BigUInt</span>(<span class="code-number">1000000</span>))
    ]
)
<span class="code-comment">// 0x000000000000000000000000d8da6bf269...</span></pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">EncodeArrays.swift</div>
        <pre><span class="code-comment">// Encoding a dynamic array</span>
<span class="code-keyword">let</span> encoded = <span class="code-keyword">try</span> <span class="code-type">ABIEncoder</span>.<span class="code-func">encode</span>(
    types: [.<span class="code-property">dynamicArray</span>(.<span class="code-property">uint</span>(bits: <span class="code-number">256</span>))],
    values: [
        .<span class="code-property">array</span>([
            .<span class="code-property">uint</span>(<span class="code-type">BigUInt</span>(<span class="code-number">100</span>)),
            .<span class="code-property">uint</span>(<span class="code-type">BigUInt</span>(<span class="code-number">200</span>)),
            .<span class="code-property">uint</span>(<span class="code-type">BigUInt</span>(<span class="code-number">300</span>))
        ])
    ]
)</pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">EncodeNested.swift</div>
        <pre><span class="code-comment">// Encoding a tuple with nested types</span>
<span class="code-keyword">let</span> encoded = <span class="code-keyword">try</span> <span class="code-type">ABIEncoder</span>.<span class="code-func">encode</span>(
    types: [.<span class="code-property">tuple</span>([.<span class="code-property">address</span>, .<span class="code-property">uint</span>(bits: <span class="code-number">256</span>), .<span class="code-property">bool</span>])],
    values: [
        .<span class="code-property">tuple</span>([
            .<span class="code-property">address</span>(<span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>),
            .<span class="code-property">uint</span>(<span class="code-type">BigUInt</span>(<span class="code-number">500</span>)),
            .<span class="code-property">bool</span>(<span class="code-keyword">true</span>)
        ])
    ]
)</pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">Data</code></p>
      <p>The ABI-encoded bytes representing the given types and values.</p>

      <h2>Parameters</h2>

      <h3>types <span class="param-type">[ABIType]</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">[ABIType]</code></li>
      </ul>
      <p>An array of ABI types describing the shape of the data to encode. See <a href="#/abi/types">ABI Types</a> for all available cases.</p>

      <h3>values <span class="param-type">[ABIValue]</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">[ABIValue]</code></li>
      </ul>
      <p>An array of values to encode. Each value must correspond to its matching type in the <code class="code-inline">types</code> array.</p>

      <nav class="page-nav">
        <a href="#/abi/types" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">ABI Types</span>
        </a>
        <a href="#/abi/decodeAbiParameters" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">decodeAbiParameters</span>
        </a>
      </nav>
    `
  },

  '/abi/decodeAbiParameters': {
    title: 'decodeAbiParameters',
    content: `
      <h1>decodeAbiParameters</h1>
      <p class="subtitle">Decodes ABI-encoded data back into an array of typed values.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">DecodeAbiParameters.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> values = <span class="code-keyword">try</span> <span class="code-type">ABIDecoder</span>.<span class="code-func">decode</span>(
    types: [.<span class="code-property">address</span>, .<span class="code-property">uint</span>(bits: <span class="code-number">256</span>)],
    data: encodedData
)
<span class="code-comment">// [.address("0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"), .uint(1000000)]</span></pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">ExtractValues.swift</div>
        <pre><span class="code-comment">// Extracting values from ABIValue cases</span>
<span class="code-keyword">let</span> values = <span class="code-keyword">try</span> <span class="code-type">ABIDecoder</span>.<span class="code-func">decode</span>(
    types: [.<span class="code-property">address</span>, .<span class="code-property">uint</span>(bits: <span class="code-number">256</span>), .<span class="code-property">bool</span>],
    data: encodedData
)

<span class="code-keyword">if</span> <span class="code-keyword">case</span> <span class="code-keyword">let</span> .<span class="code-property">address</span>(addr) = values[<span class="code-number">0</span>] {
    <span class="code-func">print</span>(addr) <span class="code-comment">// "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>
}

<span class="code-keyword">if</span> <span class="code-keyword">case</span> <span class="code-keyword">let</span> .<span class="code-property">uint</span>(amount) = values[<span class="code-number">1</span>] {
    <span class="code-func">print</span>(amount) <span class="code-comment">// 1000000</span>
}

<span class="code-keyword">if</span> <span class="code-keyword">case</span> <span class="code-keyword">let</span> .<span class="code-property">bool</span>(flag) = values[<span class="code-number">2</span>] {
    <span class="code-func">print</span>(flag) <span class="code-comment">// true</span>
}</pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">[ABIValue]</code></p>
      <p>An array of decoded <code class="code-inline">ABIValue</code> instances, one for each type provided.</p>

      <h2>Parameters</h2>

      <h3>types <span class="param-type">[ABIType]</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">[ABIType]</code></li>
      </ul>
      <p>An array of ABI types describing the shape of the data to decode. See <a href="#/abi/types">ABI Types</a> for all available cases.</p>

      <h3>data <span class="param-type">Data</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">Data</code></li>
      </ul>
      <p>The ABI-encoded bytes to decode.</p>

      <nav class="page-nav">
        <a href="#/abi/encodeAbiParameters" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">encodeAbiParameters</span>
        </a>
        <a href="#/abi/parseAbi" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">parseAbi</span>
        </a>
      </nav>
    `
  },

  '/abi/parseAbi': {
    title: 'parseAbi',
    content: `
      <h1>parseAbi</h1>
      <p class="subtitle">Parses an array of human-readable ABI signatures into structured ABIItem objects.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">ParseAbi.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> abi = <span class="code-keyword">try</span> <span class="code-func">parseAbi</span>([
    <span class="code-string">"function balanceOf(address owner) view returns (uint256)"</span>,
    <span class="code-string">"function transfer(address to, uint256 amount) returns (bool)"</span>,
    <span class="code-string">"event Transfer(address indexed from, address indexed to, uint256 value)"</span>,
    <span class="code-string">"error InsufficientBalance(address owner, uint256 balance)"</span>
])
<span class="code-comment">// [ABIItem.function(...), ABIItem.function(...), ABIItem.event(...), ABIItem.error(...)]</span></pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">AccessItems.swift</div>
        <pre><span class="code-comment">// Accessing parsed items</span>
<span class="code-keyword">for</span> item <span class="code-keyword">in</span> abi {
    <span class="code-func">print</span>(item.<span class="code-property">name</span>)
}

<span class="code-comment">// Filter by type</span>
<span class="code-keyword">let</span> functions = abi.<span class="code-func">compactMap</span> { item -> <span class="code-type">ABIFunction</span>? <span class="code-keyword">in</span>
    <span class="code-keyword">if</span> <span class="code-keyword">case</span> <span class="code-keyword">let</span> .<span class="code-property">function</span>(fn) = item { <span class="code-keyword">return</span> fn }
    <span class="code-keyword">return</span> <span class="code-keyword">nil</span>
}

<span class="code-keyword">let</span> events = abi.<span class="code-func">compactMap</span> { item -> <span class="code-type">ABIEvent</span>? <span class="code-keyword">in</span>
    <span class="code-keyword">if</span> <span class="code-keyword">case</span> <span class="code-keyword">let</span> .<span class="code-property">event</span>(ev) = item { <span class="code-keyword">return</span> ev }
    <span class="code-keyword">return</span> <span class="code-keyword">nil</span>
}

<span class="code-keyword">let</span> errors = abi.<span class="code-func">compactMap</span> { item -> <span class="code-type">ABIErrorDef</span>? <span class="code-keyword">in</span>
    <span class="code-keyword">if</span> <span class="code-keyword">case</span> <span class="code-keyword">let</span> .<span class="code-property">error</span>(err) = item { <span class="code-keyword">return</span> err }
    <span class="code-keyword">return</span> <span class="code-keyword">nil</span>
}</pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">[ABIItem]</code></p>
      <p>An array of <code class="code-inline">ABIItem</code> values. Each item is one of <code class="code-inline">.function(ABIFunction)</code>, <code class="code-inline">.event(ABIEvent)</code>, or <code class="code-inline">.error(ABIErrorDef)</code>.</p>

      <h2>Parameters</h2>

      <h3>signatures <span class="param-type">[String]</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">[String]</code></li>
      </ul>
      <p>An array of human-readable ABI signatures. Each string should describe a function, event, or error (e.g., <code class="code-inline">"function transfer(address,uint256) returns (bool)"</code>).</p>

      <nav class="page-nav">
        <a href="#/abi/decodeAbiParameters" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">decodeAbiParameters</span>
        </a>
        <a href="#/abi/parseAbiItem" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">parseAbiItem</span>
        </a>
      </nav>
    `
  },

  '/abi/parseAbiItem': {
    title: 'parseAbiItem',
    content: `
      <h1>parseAbiItem</h1>
      <p class="subtitle">Parses a single human-readable ABI signature into a structured ABIItem.</p>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">ParseAbiItem.swift</div>
        <pre><span class="code-keyword">import</span> ViemSwift

<span class="code-keyword">let</span> item = <span class="code-keyword">try</span> <span class="code-func">parseAbiItem</span>(
    <span class="code-string">"function transfer(address to, uint256 amount) returns (bool)"</span>
)</pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">AccessFunction.swift</div>
        <pre><span class="code-comment">// Accessing ABIFunction fields</span>
<span class="code-keyword">if</span> <span class="code-keyword">case</span> <span class="code-keyword">let</span> .<span class="code-property">function</span>(fn) = item {
    <span class="code-func">print</span>(fn.<span class="code-property">name</span>)             <span class="code-comment">// "transfer"</span>
    <span class="code-func">print</span>(fn.<span class="code-property">signature</span>)        <span class="code-comment">// "transfer(address,uint256)"</span>
    <span class="code-func">print</span>(fn.<span class="code-property">selector</span>)         <span class="code-comment">// 4 bytes: 0xa9059cbb</span>
    <span class="code-func">print</span>(fn.<span class="code-property">stateMutability</span>)  <span class="code-comment">// .nonpayable</span>

    <span class="code-keyword">for</span> input <span class="code-keyword">in</span> fn.<span class="code-property">inputs</span> {
        <span class="code-func">print</span>(input.<span class="code-property">name</span>, input.<span class="code-property">type</span>, input.<span class="code-property">parsedType</span>)
    }
    <span class="code-comment">// "to" "address" .address</span>
    <span class="code-comment">// "amount" "uint256" .uint(bits: 256)</span>

    <span class="code-keyword">for</span> output <span class="code-keyword">in</span> fn.<span class="code-property">outputs</span> {
        <span class="code-func">print</span>(output.<span class="code-property">type</span>, output.<span class="code-property">parsedType</span>)
    }
    <span class="code-comment">// "bool" .bool</span>
}</pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">ParseEvent.swift</div>
        <pre><span class="code-comment">// Parsing an event</span>
<span class="code-keyword">let</span> eventItem = <span class="code-keyword">try</span> <span class="code-func">parseAbiItem</span>(
    <span class="code-string">"event Transfer(address indexed from, address indexed to, uint256 value)"</span>
)

<span class="code-keyword">if</span> <span class="code-keyword">case</span> <span class="code-keyword">let</span> .<span class="code-property">event</span>(ev) = eventItem {
    <span class="code-func">print</span>(ev.<span class="code-property">name</span>)       <span class="code-comment">// "Transfer"</span>
    <span class="code-func">print</span>(ev.<span class="code-property">signature</span>)  <span class="code-comment">// "Transfer(address,address,uint256)"</span>
    <span class="code-func">print</span>(ev.<span class="code-property">topic0</span>)     <span class="code-comment">// 32 bytes: keccak256 of signature</span>

    <span class="code-keyword">for</span> input <span class="code-keyword">in</span> ev.<span class="code-property">inputs</span> {
        <span class="code-func">print</span>(input.<span class="code-property">name</span>, input.<span class="code-property">indexed</span>)
    }
    <span class="code-comment">// "from" true</span>
    <span class="code-comment">// "to" true</span>
    <span class="code-comment">// "value" false</span>
}</pre>
      </div>

      <div class="code-block">
        <div class="code-block-header">ParseError.swift</div>
        <pre><span class="code-comment">// Parsing an error</span>
<span class="code-keyword">let</span> errorItem = <span class="code-keyword">try</span> <span class="code-func">parseAbiItem</span>(
    <span class="code-string">"error InsufficientBalance(address owner, uint256 balance)"</span>
)

<span class="code-func">print</span>(errorItem.<span class="code-property">name</span>)  <span class="code-comment">// "InsufficientBalance"</span></pre>
      </div>

      <h2>Return Value</h2>
      <p><code class="code-inline">ABIItem</code></p>
      <p>A single <code class="code-inline">ABIItem</code> value: <code class="code-inline">.function(ABIFunction)</code>, <code class="code-inline">.event(ABIEvent)</code>, or <code class="code-inline">.error(ABIErrorDef)</code>.</p>

      <h2>Parameters</h2>

      <h3>signature <span class="param-type">String</span></h3>
      <ul>
        <li><strong>Type:</strong> <code class="code-inline">String</code></li>
      </ul>
      <p>A human-readable ABI signature string (e.g., <code class="code-inline">"function transfer(address to, uint256 amount) returns (bool)"</code>).</p>

      <nav class="page-nav">
        <a href="#/abi/parseAbi" class="page-nav-prev">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">parseAbi</span>
        </a>
        <a href="#/ens/getEnsAddress" class="page-nav-next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">getEnsAddress</span>
        </a>
      </nav>
    `
  }
});
