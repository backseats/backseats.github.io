registerPages({
  '/hooks/UseEnsAddress': {
    title: 'UseEnsAddress',
    content: `
      <h1>UseEnsAddress</h1>
      <p class="subtitle">Resolve an ENS name to an Ethereum address.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">EnsAddressView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">EnsAddressView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> ensAddress = <span class="code-type">UseEnsAddress</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> ensAddress.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> address = ensAddress.data {
                <span class="code-type">Text</span>(<span class="code-string">"Resolved: \\(address.hex)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> ensAddress.<span class="code-func">fetch</span>(<span class="code-property">name</span>: <span class="code-string">"vitalik.eth"</span>)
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Address?</code></td><td>The resolved Ethereum address for the ENS name.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(name:)</code></h3>
      <p>Resolves an ENS name to its corresponding Ethereum address.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">name</span>: <span class="code-type">String</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseGasPrice">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseGasPrice</span>
        </a>
        <a href="#/hooks/UseEnsAvatar" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseEnsAvatar &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseEnsAvatar': {
    title: 'UseEnsAvatar',
    content: `
      <h1>UseEnsAvatar</h1>
      <p class="subtitle">Get the avatar URL for an ENS name.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">EnsAvatarView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">EnsAvatarView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> ensAvatar = <span class="code-type">UseEnsAvatar</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> ensAvatar.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> urlString = ensAvatar.data,
                      <span class="code-keyword">let</span> url = <span class="code-type">URL</span>(<span class="code-property">string</span>: urlString) {
                <span class="code-type">AsyncImage</span>(<span class="code-property">url</span>: url) { image <span class="code-keyword">in</span>
                    image
                        .<span class="code-func">resizable</span>()
                        .<span class="code-func">frame</span>(<span class="code-property">width</span>: <span class="code-number">64</span>, <span class="code-property">height</span>: <span class="code-number">64</span>)
                        .<span class="code-func">clipShape</span>(<span class="code-type">Circle</span>())
                } <span class="code-property">placeholder</span>: {
                    <span class="code-type">ProgressView</span>()
                }
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> ensAvatar.<span class="code-func">fetch</span>(<span class="code-property">name</span>: <span class="code-string">"vitalik.eth"</span>)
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">String?</code></td><td>The avatar URL for the ENS name.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(name:)</code></h3>
      <p>Fetches the avatar URL associated with the given ENS name.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">name</span>: <span class="code-type">String</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseEnsAddress">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseEnsAddress</span>
        </a>
        <a href="#/hooks/UseEnsName" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseEnsName &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseEnsName': {
    title: 'UseEnsName',
    content: `
      <h1>UseEnsName</h1>
      <p class="subtitle">Reverse resolve an address to its ENS name.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">EnsNameView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">EnsNameView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> ensName = <span class="code-type">UseEnsName</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> ensName.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> name = ensName.data {
                <span class="code-type">Text</span>(name)
                    .<span class="code-func">font</span>(.<span class="code-property">headline</span>)
            } <span class="code-keyword">else</span> {
                <span class="code-type">Text</span>(<span class="code-string">"0xd8dA...6045"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> ensName.<span class="code-func">fetch</span>(
                <span class="code-property">address</span>: <span class="code-string">"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"</span>
            )
        }
    }
}</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Mainnet Only</div>
        <p>ENS resolution only works on Ethereum mainnet (chain ID 1). Make sure your <code class="code-inline">WagmiConfig</code> includes mainnet as a supported chain when using ENS hooks.</p>
      </div>

      <h2>Properties</h2>
      <table>
        <thead>
          <tr><th>Property</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">String?</code></td><td>The ENS name for the address (e.g. <code class="code-inline">"vitalik.eth"</code>).</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(address:)</code></h3>
      <p>Reverse resolves an Ethereum address to its primary ENS name.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">address</span>: <span class="code-type">Address</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseEnsAvatar">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseEnsAvatar</span>
        </a>
        <a href="#/hooks/UseEnsResolver" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseEnsResolver &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseEnsResolver': {
    title: 'UseEnsResolver',
    content: `
      <h1>UseEnsResolver</h1>
      <p class="subtitle">Get the resolver contract address for an ENS name.</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">EnsResolverView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">EnsResolverView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> ensResolver = <span class="code-type">UseEnsResolver</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> ensResolver.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> resolver = ensResolver.data {
                <span class="code-type">Text</span>(<span class="code-string">"Resolver: \\(resolver.hex)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> ensResolver.<span class="code-func">fetch</span>(<span class="code-property">name</span>: <span class="code-string">"vitalik.eth"</span>)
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">Address?</code></td><td>The resolver contract address for the ENS name.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(name:)</code></h3>
      <p>Fetches the resolver contract address for the given ENS name.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">name</span>: <span class="code-type">String</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseEnsName">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseEnsName</span>
        </a>
        <a href="#/hooks/UseEnsText" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseEnsText &rarr;</span>
        </a>
      </div>
    `
  },

  '/hooks/UseEnsText': {
    title: 'UseEnsText',
    content: `
      <h1>UseEnsText</h1>
      <p class="subtitle">Get a text record from ENS (e.g., url, description, com.twitter, com.github).</p>

      <h2>Import</h2>
      <div class="code-block">
        <div class="code-block-header">Swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span></pre>
      </div>

      <h2>Usage</h2>
      <div class="code-block">
        <div class="code-block-header">EnsTextView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">EnsTextView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> ensText = <span class="code-type">UseEnsText</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .leading) {
            <span class="code-keyword">if</span> ensText.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> twitter = ensText.data {
                <span class="code-type">Text</span>(<span class="code-string">"Twitter: @\\(twitter)"</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> ensText.<span class="code-func">fetch</span>(
                <span class="code-property">name</span>: <span class="code-string">"vitalik.eth"</span>,
                <span class="code-property">key</span>: <span class="code-string">"com.twitter"</span>
            )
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
          <tr><td><code class="code-inline">data</code></td><td><code class="code-inline">String?</code></td><td>The text record value for the given key.</td></tr>
          <tr><td><code class="code-inline">error</code></td><td><code class="code-inline">Error?</code></td><td>Error from the last fetch attempt.</td></tr>
          <tr><td><code class="code-inline">isLoading</code></td><td><code class="code-inline">Bool</code></td><td>Whether the hook is currently loading.</td></tr>
          <tr><td><code class="code-inline">isPending</code></td><td><code class="code-inline">Bool</code></td><td>Whether a fetch is in progress.</td></tr>
        </tbody>
      </table>

      <h2>Methods</h2>
      <h3><code class="code-inline">fetch(name:key:)</code></h3>
      <p>Fetches a text record for the given ENS name and key. Common keys include <code class="code-inline">url</code>, <code class="code-inline">description</code>, <code class="code-inline">com.twitter</code>, and <code class="code-inline">com.github</code>.</p>
      <div class="code-block">
        <div class="code-block-header">Signature</div>
        <pre><span class="code-keyword">func</span> <span class="code-func">fetch</span>(
    <span class="code-property">name</span>: <span class="code-type">String</span>,
    <span class="code-property">key</span>: <span class="code-type">String</span>
) <span class="code-keyword">async throws</span></pre>
      </div>

      <h3><code class="code-inline">reset()</code></h3>
      <p>Resets the hook state, clearing <code class="code-inline">data</code>, <code class="code-inline">error</code>, and loading flags.</p>

      <div class="page-nav">
        <a href="#/hooks/UseEnsResolver">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; UseEnsResolver</span>
        </a>
        <a href="#/hooks/UseSignMessage" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">UseSignMessage &rarr;</span>
        </a>
      </div>
    `
  }
});
