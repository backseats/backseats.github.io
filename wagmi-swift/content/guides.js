registerPages({
  '/guides/connect-wallet': {
    title: 'Connect Wallet',
    content: `
      <h1>Connect Wallet</h1>
      <p class="subtitle">Step-by-step guide to connecting, displaying, and disconnecting wallets in your SwiftUI app.</p>

      <h2>1. Configure Connectors</h2>
      <p>Start by creating a <code class="code-inline">WagmiConfig</code> with the wallet connectors you want to support. wagmi-swift ships with <code class="code-inline">WalletConnectConnector</code> and <code class="code-inline">CoinbaseWalletConnector</code> out of the box.</p>
      <div class="code-block">
        <div class="code-block-header">Config.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">let</span> config = <span class="code-type">WagmiConfig</span>(
    <span class="code-property">chains</span>: [.mainnet, .base, .arbitrum],
    <span class="code-property">connectors</span>: [
        <span class="code-type">WalletConnectConnector</span>(
            <span class="code-property">projectId</span>: <span class="code-string">"YOUR_WALLETCONNECT_PROJECT_ID"</span>
        ),
        <span class="code-type">CoinbaseWalletConnector</span>(
            <span class="code-property">callbackURL</span>: <span class="code-string">"myapp://callback"</span>
        ),
    ]
)</pre>
      </div>

      <p>Inject the config into your SwiftUI view hierarchy via <code class="code-inline">.environment(config)</code> so all views can access it.</p>
      <div class="code-block">
        <div class="code-block-header">App.swift</div>
        <pre><span class="code-keyword">@main</span>
<span class="code-keyword">struct</span> <span class="code-type">MyDApp</span>: <span class="code-type">App</span> {
    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">Scene</span> {
        <span class="code-type">WindowGroup</span> {
            <span class="code-type">ContentView</span>()
                .<span class="code-func">environment</span>(config)
        }
    }
}</pre>
      </div>

      <h2>2. List Available Connectors</h2>
      <p>Use <code class="code-inline">UseConnect</code> to access the configured connectors and trigger a connection. The <code class="code-inline">connectors</code> property returns an array of all available connectors from your config.</p>
      <div class="code-block">
        <div class="code-block-header">ConnectView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">ConnectView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> connect = <span class="code-type">UseConnect</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">spacing</span>: <span class="code-number">12</span>) {
            <span class="code-type">Text</span>(<span class="code-string">"Choose a Wallet"</span>)
                .<span class="code-func">font</span>(.<span class="code-property">headline</span>)

            <span class="code-type">ForEach</span>(connect.connectors, <span class="code-property">id</span>: \\.id) { connector <span class="code-keyword">in</span>
                <span class="code-type">Button</span>(connector.name) {
                    <span class="code-type">Task</span> {
                        <span class="code-keyword">do</span> {
                            <span class="code-keyword">try</span> <span class="code-keyword">await</span> connect.<span class="code-func">connect</span>(
                                <span class="code-property">connector</span>: connector
                            )
                        } <span class="code-keyword">catch</span> {
                            <span class="code-func">print</span>(<span class="code-string">"Connection failed: \\(error)"</span>)
                        }
                    }
                }
                .<span class="code-func">disabled</span>(connect.isPending)
            }

            <span class="code-keyword">if</span> connect.isPending {
                <span class="code-type">ProgressView</span>()
            }
        }
    }
}</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Connector Icons</div>
        <p>Each connector exposes a <code class="code-inline">name</code> property (e.g., "WalletConnect", "Coinbase Wallet") that you can use for button labels.</p>
      </div>

      <h2>3. Show Connected State</h2>
      <p>Use <code class="code-inline">UseAccount</code> to read the connected wallet's address, chain, and connection status.</p>
      <div class="code-block">
        <div class="code-block-header">AccountView.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">AccountView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> account = <span class="code-type">UseAccount</span>(<span class="code-property">config</span>: config)

        <span class="code-keyword">if</span> account.isConnected {
            <span class="code-type">VStack</span>(<span class="code-property">spacing</span>: <span class="code-number">8</span>) {
                <span class="code-type">Text</span>(<span class="code-string">"Connected"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">headline</span>)

                <span class="code-keyword">if let</span> address = account.address {
                    <span class="code-type">Text</span>(address.checksummed)
                        .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                        .<span class="code-func">monospaced</span>()
                }

                <span class="code-keyword">if let</span> chainId = account.chainId {
                    <span class="code-type">Text</span>(<span class="code-string">"Chain ID: \\(chainId)"</span>)
                }
            }
        } <span class="code-keyword">else</span> {
            <span class="code-type">Text</span>(<span class="code-string">"Not connected"</span>)
        }
    }
}</pre>
      </div>

      <h2>4. Disconnect</h2>
      <p>Use <code class="code-inline">UseDisconnect</code> to let the user disconnect their wallet.</p>
      <div class="code-block">
        <div class="code-block-header">DisconnectButton.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">DisconnectButton</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> disconnect = <span class="code-type">UseDisconnect</span>(<span class="code-property">config</span>: config)

        <span class="code-type">Button</span>(<span class="code-string">"Disconnect"</span>) {
            <span class="code-type">Task</span> {
                <span class="code-keyword">await</span> disconnect.<span class="code-func">disconnect</span>()
            }
        }
    }
}</pre>
      </div>

      <h2>5. Auto-Reconnect on Launch</h2>
      <p>Use <code class="code-inline">UseReconnect</code> to restore the previous wallet session when the app launches. Call it inside a <code class="code-inline">.task {}</code> modifier so it runs automatically on view appearance.</p>
      <div class="code-block">
        <div class="code-block-header">ContentView.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">ContentView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> account = <span class="code-type">UseAccount</span>(<span class="code-property">config</span>: config)
        <span class="code-keyword">let</span> reconnect = <span class="code-type">UseReconnect</span>(<span class="code-property">config</span>: config)

        <span class="code-type">Group</span> {
            <span class="code-keyword">if</span> account.isConnected {
                <span class="code-type">AccountView</span>()
            } <span class="code-keyword">else</span> {
                <span class="code-type">ConnectView</span>()
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> reconnect.<span class="code-func">reconnect</span>()
        }
    }
}</pre>
      </div>

      <div class="callout info">
        <div class="callout-title">Session Persistence</div>
        <p><code class="code-inline">UseReconnect</code> attempts to restore the last active connector session from the keychain. If the session has expired or the user previously disconnected, it silently does nothing.</p>
      </div>

      <h2>Full Example</h2>
      <p>Here is a complete view that combines all the pieces: connect, display account info, and disconnect.</p>
      <div class="code-block">
        <div class="code-block-header">WalletView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">WalletView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> account = <span class="code-type">UseAccount</span>(<span class="code-property">config</span>: config)
        <span class="code-keyword">let</span> connect = <span class="code-type">UseConnect</span>(<span class="code-property">config</span>: config)
        <span class="code-keyword">let</span> disconnect = <span class="code-type">UseDisconnect</span>(<span class="code-property">config</span>: config)
        <span class="code-keyword">let</span> reconnect = <span class="code-type">UseReconnect</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">spacing</span>: <span class="code-number">16</span>) {
            <span class="code-keyword">if</span> account.isConnected {
                <span class="code-type">Text</span>(account.address?.checksummed ?? <span class="code-string">""</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                    .<span class="code-func">monospaced</span>()

                <span class="code-type">Text</span>(<span class="code-string">"Chain: \\(account.chainId ?? 0)"</span>)

                <span class="code-type">Button</span>(<span class="code-string">"Disconnect"</span>) {
                    <span class="code-type">Task</span> {
                        <span class="code-keyword">await</span> disconnect.<span class="code-func">disconnect</span>()
                    }
                }
            } <span class="code-keyword">else</span> {
                <span class="code-type">ForEach</span>(connect.connectors, <span class="code-property">id</span>: \\.id) { connector <span class="code-keyword">in</span>
                    <span class="code-type">Button</span>(connector.name) {
                        <span class="code-type">Task</span> {
                            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> connect.<span class="code-func">connect</span>(
                                <span class="code-property">connector</span>: connector
                            )
                        }
                    }
                }
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> reconnect.<span class="code-func">reconnect</span>()
        }
    }
}</pre>
      </div>

      <div class="page-nav">
        <a href="#/installation">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; Installation</span>
        </a>
        <a href="#/guides/send-transaction" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Send Transaction &rarr;</span>
        </a>
      </div>
    `
  },

  '/guides/send-transaction': {
    title: 'Send Transaction',
    content: `
      <h1>Send Transaction</h1>
      <p class="subtitle">Send ETH transactions and wait for on-chain confirmation using wagmi-swift hooks.</p>

      <h2>Basic Transaction</h2>
      <p>Use <code class="code-inline">UseSendTransaction</code> to send a transaction. You need an account (either from a connected wallet or a <code class="code-inline">PrivateKeyAccount</code>) to sign the transaction.</p>
      <div class="code-block">
        <div class="code-block-header">SendView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">SendView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">@State</span> <span class="code-keyword">private var</span> txHash: <span class="code-type">String</span>?
    <span class="code-keyword">@State</span> <span class="code-keyword">private var</span> errorMessage: <span class="code-type">String</span>?

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> sendTx = <span class="code-type">UseSendTransaction</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">spacing</span>: <span class="code-number">16</span>) {
            <span class="code-type">Button</span>(<span class="code-string">"Send 0.01 ETH"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">do</span> {
                        <span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>(
                            <span class="code-property">privateKey</span>: <span class="code-string">"0x..."</span>
                        )

                        <span class="code-keyword">let</span> hash = <span class="code-keyword">try</span> <span class="code-keyword">await</span> sendTx.<span class="code-func">sendTransaction</span>(
                            <span class="code-property">account</span>: account,
                            <span class="code-property">to</span>: <span class="code-string">"0xRecipientAddress..."</span>,
                            <span class="code-property">value</span>: <span class="code-number">10_000_000_000_000_000</span>, <span class="code-comment">// 0.01 ETH in wei</span>
                            <span class="code-property">data</span>: <span class="code-keyword">nil</span>
                        )

                        txHash = hash
                    } <span class="code-keyword">catch</span> {
                        errorMessage = error.<span class="code-property">localizedDescription</span>
                    }
                }
            }
            .<span class="code-func">disabled</span>(sendTx.isPending)

            <span class="code-keyword">if</span> sendTx.isPending {
                <span class="code-type">ProgressView</span>(<span class="code-string">"Sending..."</span>)
            }

            <span class="code-keyword">if let</span> hash = txHash {
                <span class="code-type">Text</span>(<span class="code-string">"Tx: \\(hash)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                    .<span class="code-func">monospaced</span>()
            }

            <span class="code-keyword">if let</span> error = errorMessage {
                <span class="code-type">Text</span>(error)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
            }
        }
    }
}</pre>
      </div>

      <div class="callout warning">
        <div class="callout-title">Private Keys</div>
        <p>Never hardcode private keys in production code. The <code class="code-inline">PrivateKeyAccount</code> example above is for testing only. In production, use a wallet connector to sign transactions.</p>
      </div>

      <h2>Wait for Confirmation</h2>
      <p>After sending a transaction, use <code class="code-inline">UseTransactionReceipt</code> to wait for on-chain confirmation. Pass the transaction hash returned from <code class="code-inline">sendTransaction</code>.</p>
      <div class="code-block">
        <div class="code-block-header">SendWithReceiptView.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">SendWithReceiptView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">@State</span> <span class="code-keyword">private var</span> txHash: <span class="code-type">String</span>?

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> sendTx = <span class="code-type">UseSendTransaction</span>(<span class="code-property">config</span>: config)
        <span class="code-keyword">let</span> receipt = <span class="code-type">UseTransactionReceipt</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">spacing</span>: <span class="code-number">16</span>) {
            <span class="code-type">Button</span>(<span class="code-string">"Send Transaction"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">do</span> {
                        <span class="code-keyword">let</span> hash = <span class="code-keyword">try</span> <span class="code-keyword">await</span> sendTx.<span class="code-func">sendTransaction</span>(
                            <span class="code-property">account</span>: account,
                            <span class="code-property">to</span>: <span class="code-string">"0xRecipientAddress..."</span>,
                            <span class="code-property">value</span>: <span class="code-number">10_000_000_000_000_000</span>,
                            <span class="code-property">data</span>: <span class="code-keyword">nil</span>
                        )

                        txHash = hash

                        <span class="code-comment">// Wait for confirmation</span>
                        <span class="code-keyword">try</span> <span class="code-keyword">await</span> receipt.<span class="code-func">fetch</span>(
                            <span class="code-property">hash</span>: hash
                        )
                    } <span class="code-keyword">catch</span> {
                        <span class="code-func">print</span>(<span class="code-string">"Error: \\(error)"</span>)
                    }
                }
            }
            .<span class="code-func">disabled</span>(sendTx.isPending)

            <span class="code-keyword">if</span> receipt.isLoading {
                <span class="code-type">ProgressView</span>(<span class="code-string">"Waiting for confirmation..."</span>)
            }

            <span class="code-keyword">if let</span> data = receipt.data {
                <span class="code-type">Text</span>(<span class="code-string">"Confirmed in block \\(data.blockNumber)"</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">green</span>)
            }
        }
    }
}</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Transaction Lifecycle</div>
        <p>A typical flow is: send the transaction to get a hash, then poll for the receipt. <code class="code-inline">UseTransactionReceipt</code> handles the polling automatically &mdash; once confirmed, <code class="code-inline">receipt.data</code> is populated and your view updates.</p>
      </div>

      <h2>Error Handling</h2>
      <p>Wrap transaction calls in <code class="code-inline">do</code>/<code class="code-inline">catch</code> blocks to handle failures gracefully. Common errors include insufficient funds, gas estimation failure, and user rejection (when using a wallet connector).</p>
      <div class="code-block">
        <div class="code-block-header">ErrorHandling.swift</div>
        <pre><span class="code-type">Task</span> {
    <span class="code-keyword">do</span> {
        <span class="code-keyword">let</span> hash = <span class="code-keyword">try</span> <span class="code-keyword">await</span> sendTx.<span class="code-func">sendTransaction</span>(
            <span class="code-property">account</span>: account,
            <span class="code-property">to</span>: recipient,
            <span class="code-property">value</span>: amount,
            <span class="code-property">data</span>: <span class="code-keyword">nil</span>
        )
        <span class="code-func">print</span>(<span class="code-string">"Success: \\(hash)"</span>)
    } <span class="code-keyword">catch let</span> error <span class="code-keyword">as</span> <span class="code-type">ConnectorError</span> {
        <span class="code-keyword">switch</span> error {
        <span class="code-keyword">case</span> .userRejected:
            <span class="code-func">print</span>(<span class="code-string">"User cancelled the transaction"</span>)
        <span class="code-keyword">default</span>:
            <span class="code-func">print</span>(<span class="code-string">"Connector error: \\(error)"</span>)
        }
    } <span class="code-keyword">catch</span> {
        <span class="code-func">print</span>(<span class="code-string">"Unexpected error: \\(error)"</span>)
    }
}</pre>
      </div>

      <div class="page-nav">
        <a href="#/guides/connect-wallet">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; Connect Wallet</span>
        </a>
        <a href="#/guides/read-contract" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Read from Contract &rarr;</span>
        </a>
      </div>
    `
  },

  '/guides/read-contract': {
    title: 'Read from Contract',
    content: `
      <h1>Read from Contract</h1>
      <p class="subtitle">Read on-chain data from smart contracts using human-readable function signatures.</p>

      <h2>Single Contract Read</h2>
      <p>Use <code class="code-inline">UseReadContract</code> to call a read-only function on a smart contract. Provide the contract address, a human-readable function signature, arguments, and expected output types.</p>
      <div class="code-block">
        <div class="code-block-header">BalanceOfView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">BalanceOfView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">let</span> tokenAddress: <span class="code-type">String</span>
    <span class="code-keyword">let</span> walletAddress: <span class="code-type">String</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> readContract = <span class="code-type">UseReadContract</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> readContract.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> data = readContract.data {
                <span class="code-comment">// data is [ABIValue]</span>
                <span class="code-keyword">if case</span> .<span class="code-func">uint256</span>(<span class="code-keyword">let</span> balance) = data.first {
                    <span class="code-type">Text</span>(<span class="code-string">"Balance: \\(balance)"</span>)
                }
            } <span class="code-keyword">else if let</span> error = readContract.error {
                <span class="code-type">Text</span>(<span class="code-string">"Error: \\(error.localizedDescription)"</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> readContract.<span class="code-func">fetch</span>(
                <span class="code-property">address</span>: tokenAddress,
                <span class="code-property">functionSignature</span>: <span class="code-string">"balanceOf(address)"</span>,
                <span class="code-property">args</span>: [walletAddress],
                <span class="code-property">outputTypes</span>: [.uint256]
            )
        }
    }
}</pre>
      </div>

      <div class="callout info">
        <div class="callout-title">Function Signatures</div>
        <p>wagmi-swift uses human-readable function signatures like <code class="code-inline">"balanceOf(address)"</code> instead of raw ABI JSON. The library encodes the call data automatically using Keccak-256 selector hashing and ABI encoding.</p>
      </div>

      <h2>Handling Return Values</h2>
      <p>The <code class="code-inline">data</code> property returns an array of <code class="code-inline">[ABIValue]</code>. Each element corresponds to a return value from the contract function. Use pattern matching to extract the typed value.</p>
      <div class="code-block">
        <div class="code-block-header">ABIValues.swift</div>
        <pre><span class="code-comment">// Single uint256 return</span>
<span class="code-keyword">if case</span> .<span class="code-func">uint256</span>(<span class="code-keyword">let</span> value) = data.first {
    <span class="code-func">print</span>(<span class="code-string">"Value: \\(value)"</span>)
}

<span class="code-comment">// String return</span>
<span class="code-keyword">if case</span> .<span class="code-func">string</span>(<span class="code-keyword">let</span> name) = data.first {
    <span class="code-func">print</span>(<span class="code-string">"Name: \\(name)"</span>)
}

<span class="code-comment">// Boolean return</span>
<span class="code-keyword">if case</span> .<span class="code-func">bool</span>(<span class="code-keyword">let</span> isApproved) = data.first {
    <span class="code-func">print</span>(<span class="code-string">"Approved: \\(isApproved)"</span>)
}

<span class="code-comment">// Address return</span>
<span class="code-keyword">if case</span> .<span class="code-func">address</span>(<span class="code-keyword">let</span> owner) = data.first {
    <span class="code-func">print</span>(<span class="code-string">"Owner: \\(owner)"</span>)
}</pre>
      </div>

      <h2>Batch Reads</h2>
      <p>Use <code class="code-inline">UseReadContracts</code> to read multiple contract values in a single call. Pass an array of <code class="code-inline">ContractReadCall</code> structs.</p>
      <div class="code-block">
        <div class="code-block-header">TokenInfoView.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">TokenInfoView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">let</span> tokenAddress: <span class="code-type">String</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> readContracts = <span class="code-type">UseReadContracts</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .<span class="code-property">leading</span>, <span class="code-property">spacing</span>: <span class="code-number">8</span>) {
            <span class="code-keyword">if</span> readContracts.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> results = readContracts.data {
                <span class="code-comment">// results is [[ABIValue]]</span>
                <span class="code-keyword">if case</span> .<span class="code-func">string</span>(<span class="code-keyword">let</span> name) = results[<span class="code-number">0</span>].first {
                    <span class="code-type">Text</span>(<span class="code-string">"Name: \\(name)"</span>)
                }
                <span class="code-keyword">if case</span> .<span class="code-func">string</span>(<span class="code-keyword">let</span> symbol) = results[<span class="code-number">1</span>].first {
                    <span class="code-type">Text</span>(<span class="code-string">"Symbol: \\(symbol)"</span>)
                }
                <span class="code-keyword">if case</span> .<span class="code-func">uint256</span>(<span class="code-keyword">let</span> decimals) = results[<span class="code-number">2</span>].first {
                    <span class="code-type">Text</span>(<span class="code-string">"Decimals: \\(decimals)"</span>)
                }
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">let</span> calls: [<span class="code-type">ContractReadCall</span>] = [
                <span class="code-type">ContractReadCall</span>(
                    <span class="code-property">address</span>: tokenAddress,
                    <span class="code-property">functionSignature</span>: <span class="code-string">"name()"</span>,
                    <span class="code-property">args</span>: [],
                    <span class="code-property">outputTypes</span>: [.string]
                ),
                <span class="code-type">ContractReadCall</span>(
                    <span class="code-property">address</span>: tokenAddress,
                    <span class="code-property">functionSignature</span>: <span class="code-string">"symbol()"</span>,
                    <span class="code-property">args</span>: [],
                    <span class="code-property">outputTypes</span>: [.string]
                ),
                <span class="code-type">ContractReadCall</span>(
                    <span class="code-property">address</span>: tokenAddress,
                    <span class="code-property">functionSignature</span>: <span class="code-string">"decimals()"</span>,
                    <span class="code-property">args</span>: [],
                    <span class="code-property">outputTypes</span>: [.uint256]
                ),
            ]

            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> readContracts.<span class="code-func">fetch</span>(
                <span class="code-property">contracts</span>: calls
            )
        }
    }
}</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Output Types</div>
        <p>The <code class="code-inline">outputTypes</code> parameter tells wagmi-swift how to decode the raw bytes returned by the contract. Common types include <code class="code-inline">.uint256</code>, <code class="code-inline">.string</code>, <code class="code-inline">.bool</code>, <code class="code-inline">.address</code>, and <code class="code-inline">.bytes</code>. The order must match the function's return types.</p>
      </div>

      <div class="page-nav">
        <a href="#/guides/send-transaction">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; Send Transaction</span>
        </a>
        <a href="#/guides/write-contract" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Write to Contract &rarr;</span>
        </a>
      </div>
    `
  },

  '/guides/write-contract': {
    title: 'Write to Contract',
    content: `
      <h1>Write to Contract</h1>
      <p class="subtitle">Execute state-changing contract functions with a simulate-then-write pattern.</p>

      <h2>Simulate First</h2>
      <p>Before writing to a contract, use <code class="code-inline">UseSimulateContract</code> to perform a dry-run. This catches errors (like reverts) without spending gas.</p>
      <div class="code-block">
        <div class="code-block-header">SimulateView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">ApproveView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">let</span> tokenAddress: <span class="code-type">String</span>
    <span class="code-keyword">let</span> spender: <span class="code-type">String</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> simulate = <span class="code-type">UseSimulateContract</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-type">Button</span>(<span class="code-string">"Simulate Approve"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">do</span> {
                        <span class="code-keyword">try</span> <span class="code-keyword">await</span> simulate.<span class="code-func">fetch</span>(
                            <span class="code-property">address</span>: tokenAddress,
                            <span class="code-property">functionSignature</span>: <span class="code-string">"approve(address,uint256)"</span>,
                            <span class="code-property">args</span>: [spender, <span class="code-string">"1000000000000000000"</span>]
                        )
                    } <span class="code-keyword">catch</span> {
                        <span class="code-func">print</span>(<span class="code-string">"Simulation failed: \\(error)"</span>)
                    }
                }
            }

            <span class="code-keyword">if let</span> data = simulate.data {
                <span class="code-type">Text</span>(<span class="code-string">"Simulation succeeded"</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">green</span>)
            }

            <span class="code-keyword">if let</span> error = simulate.error {
                <span class="code-type">Text</span>(<span class="code-string">"Would revert: \\(error.localizedDescription)"</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
            }
        }
    }
}</pre>
      </div>

      <h2>Write to Contract</h2>
      <p>Use <code class="code-inline">UseWriteContract</code> to execute the actual transaction. The <code class="code-inline">writeContract</code> method takes an account, contract address, function signature, arguments, and an optional ETH value.</p>
      <div class="code-block">
        <div class="code-block-header">WriteContractView.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">WriteContractView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">let</span> tokenAddress: <span class="code-type">String</span>
    <span class="code-keyword">let</span> spender: <span class="code-type">String</span>
    <span class="code-keyword">@State</span> <span class="code-keyword">private var</span> txHash: <span class="code-type">String</span>?

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> writeContract = <span class="code-type">UseWriteContract</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">spacing</span>: <span class="code-number">16</span>) {
            <span class="code-type">Button</span>(<span class="code-string">"Approve Token"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">do</span> {
                        <span class="code-keyword">let</span> account = <span class="code-type">PrivateKeyAccount</span>(
                            <span class="code-property">privateKey</span>: <span class="code-string">"0x..."</span>
                        )

                        <span class="code-keyword">let</span> hash = <span class="code-keyword">try</span> <span class="code-keyword">await</span> writeContract.<span class="code-func">writeContract</span>(
                            <span class="code-property">account</span>: account,
                            <span class="code-property">address</span>: tokenAddress,
                            <span class="code-property">functionSignature</span>: <span class="code-string">"approve(address,uint256)"</span>,
                            <span class="code-property">args</span>: [spender, <span class="code-string">"1000000000000000000"</span>],
                            <span class="code-property">value</span>: <span class="code-number">0</span>
                        )

                        txHash = hash
                    } <span class="code-keyword">catch</span> {
                        <span class="code-func">print</span>(<span class="code-string">"Write failed: \\(error)"</span>)
                    }
                }
            }
            .<span class="code-func">disabled</span>(writeContract.isPending)

            <span class="code-keyword">if let</span> hash = txHash {
                <span class="code-type">Text</span>(<span class="code-string">"Tx: \\(hash)"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                    .<span class="code-func">monospaced</span>()
            }
        }
    }
}</pre>
      </div>

      <h2>Simulate-Then-Write Pattern</h2>
      <p>The recommended pattern is to simulate the call first, then write only if simulation succeeds. This saves users from wasting gas on transactions that would revert.</p>
      <div class="code-block">
        <div class="code-block-header">SimulateThenWrite.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">SafeWriteView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">@State</span> <span class="code-keyword">private var</span> status: <span class="code-type">String</span> = <span class="code-string">""</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> simulate = <span class="code-type">UseSimulateContract</span>(<span class="code-property">config</span>: config)
        <span class="code-keyword">let</span> writeContract = <span class="code-type">UseWriteContract</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-type">Button</span>(<span class="code-string">"Transfer Tokens"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">do</span> {
                        <span class="code-comment">// Step 1: Simulate</span>
                        status = <span class="code-string">"Simulating..."</span>
                        <span class="code-keyword">try</span> <span class="code-keyword">await</span> simulate.<span class="code-func">fetch</span>(
                            <span class="code-property">address</span>: <span class="code-string">"0xTokenAddress..."</span>,
                            <span class="code-property">functionSignature</span>: <span class="code-string">"transfer(address,uint256)"</span>,
                            <span class="code-property">args</span>: [<span class="code-string">"0xRecipient..."</span>, <span class="code-string">"1000000"</span>]
                        )

                        <span class="code-comment">// Step 2: Write (only if simulate succeeded)</span>
                        status = <span class="code-string">"Sending..."</span>
                        <span class="code-keyword">let</span> hash = <span class="code-keyword">try</span> <span class="code-keyword">await</span> writeContract.<span class="code-func">writeContract</span>(
                            <span class="code-property">account</span>: account,
                            <span class="code-property">address</span>: <span class="code-string">"0xTokenAddress..."</span>,
                            <span class="code-property">functionSignature</span>: <span class="code-string">"transfer(address,uint256)"</span>,
                            <span class="code-property">args</span>: [<span class="code-string">"0xRecipient..."</span>, <span class="code-string">"1000000"</span>],
                            <span class="code-property">value</span>: <span class="code-number">0</span>
                        )

                        status = <span class="code-string">"Confirmed: \\(hash)"</span>
                    } <span class="code-keyword">catch</span> {
                        status = <span class="code-string">"Failed: \\(error.localizedDescription)"</span>
                    }
                }
            }

            <span class="code-type">Text</span>(status)
                .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
        }
    }
}</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Why Simulate?</div>
        <p>Simulation runs the transaction against the current chain state without broadcasting it. If the contract would revert (e.g., insufficient allowance, paused contract), you find out before paying gas. Always simulate before writing in production apps.</p>
      </div>

      <div class="page-nav">
        <a href="#/guides/read-contract">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; Read from Contract</span>
        </a>
        <a href="#/guides/sign-message" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Sign Message &rarr;</span>
        </a>
      </div>
    `
  },

  '/guides/sign-message': {
    title: 'Sign Message',
    content: `
      <h1>Sign Message</h1>
      <p class="subtitle">Sign plaintext messages, EIP-712 typed data, and verify signatures on-chain.</p>

      <h2>Sign a Message</h2>
      <p>Use <code class="code-inline">UseSignMessage</code> to sign a plaintext string with the connected wallet. This produces an EIP-191 personal signature.</p>
      <div class="code-block">
        <div class="code-block-header">SignMessageView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">SignMessageView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">@State</span> <span class="code-keyword">private var</span> message = <span class="code-string">"Hello, Ethereum!"</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> signMessage = <span class="code-type">UseSignMessage</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">spacing</span>: <span class="code-number">16</span>) {
            <span class="code-type">TextField</span>(<span class="code-string">"Message"</span>, <span class="code-property">text</span>: $message)
                .<span class="code-func">textFieldStyle</span>(.<span class="code-property">roundedBorder</span>)

            <span class="code-type">Button</span>(<span class="code-string">"Sign Message"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">do</span> {
                        <span class="code-keyword">try</span> <span class="code-keyword">await</span> signMessage.<span class="code-func">signMessage</span>(message)
                    } <span class="code-keyword">catch</span> {
                        <span class="code-func">print</span>(<span class="code-string">"Signing failed: \\(error)"</span>)
                    }
                }
            }
            .<span class="code-func">disabled</span>(signMessage.isPending)

            <span class="code-keyword">if</span> signMessage.isPending {
                <span class="code-type">ProgressView</span>(<span class="code-string">"Signing..."</span>)
            }

            <span class="code-keyword">if let</span> signature = signMessage.data {
                <span class="code-type">Text</span>(<span class="code-string">"Signature:"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">headline</span>)
                <span class="code-type">Text</span>(signature)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                    .<span class="code-func">monospaced</span>()
                    .<span class="code-func">textSelection</span>(.<span class="code-property">enabled</span>)
            }
        }
        .<span class="code-func">padding</span>()
    }
}</pre>
      </div>

      <h2>Sign Typed Data (EIP-712)</h2>
      <p>Use <code class="code-inline">UseSignTypedData</code> for structured, typed data signing as defined by <a href="https://eips.ethereum.org/EIPS/eip-712">EIP-712</a>. This is commonly used for gasless approvals (permits), order signing, and other off-chain attestations.</p>
      <div class="code-block">
        <div class="code-block-header">SignTypedDataView.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">SignTypedDataView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> signTypedData = <span class="code-type">UseSignTypedData</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">spacing</span>: <span class="code-number">16</span>) {
            <span class="code-type">Button</span>(<span class="code-string">"Sign Permit"</span>) {
                <span class="code-type">Task</span> {
                    <span class="code-keyword">do</span> {
                        <span class="code-keyword">try</span> <span class="code-keyword">await</span> signTypedData.<span class="code-func">signTypedData</span>(
                            <span class="code-property">domain</span>: [
                                <span class="code-string">"name"</span>: <span class="code-string">"MyToken"</span>,
                                <span class="code-string">"version"</span>: <span class="code-string">"1"</span>,
                                <span class="code-string">"chainId"</span>: <span class="code-string">"1"</span>,
                                <span class="code-string">"verifyingContract"</span>: <span class="code-string">"0xTokenAddress..."</span>
                            ],
                            <span class="code-property">types</span>: [
                                <span class="code-string">"Permit"</span>: [
                                    [<span class="code-string">"name"</span>: <span class="code-string">"owner"</span>, <span class="code-string">"type"</span>: <span class="code-string">"address"</span>],
                                    [<span class="code-string">"name"</span>: <span class="code-string">"spender"</span>, <span class="code-string">"type"</span>: <span class="code-string">"address"</span>],
                                    [<span class="code-string">"name"</span>: <span class="code-string">"value"</span>, <span class="code-string">"type"</span>: <span class="code-string">"uint256"</span>],
                                    [<span class="code-string">"name"</span>: <span class="code-string">"nonce"</span>, <span class="code-string">"type"</span>: <span class="code-string">"uint256"</span>],
                                    [<span class="code-string">"name"</span>: <span class="code-string">"deadline"</span>, <span class="code-string">"type"</span>: <span class="code-string">"uint256"</span>],
                                ]
                            ],
                            <span class="code-property">primaryType</span>: <span class="code-string">"Permit"</span>,
                            <span class="code-property">message</span>: [
                                <span class="code-string">"owner"</span>: <span class="code-string">"0xOwnerAddress..."</span>,
                                <span class="code-string">"spender"</span>: <span class="code-string">"0xSpenderAddress..."</span>,
                                <span class="code-string">"value"</span>: <span class="code-string">"1000000000000000000"</span>,
                                <span class="code-string">"nonce"</span>: <span class="code-string">"0"</span>,
                                <span class="code-string">"deadline"</span>: <span class="code-string">"1893456000"</span>,
                            ]
                        )
                    } <span class="code-keyword">catch</span> {
                        <span class="code-func">print</span>(<span class="code-string">"Signing failed: \\(error)"</span>)
                    }
                }
            }

            <span class="code-keyword">if let</span> signature = signTypedData.data {
                <span class="code-type">Text</span>(signature)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                    .<span class="code-func">monospaced</span>()
            }
        }
    }
}</pre>
      </div>

      <h2>Verify a Signature</h2>
      <p>Use <code class="code-inline">UseVerifyMessage</code> to verify that a signature was produced by a specific address. This calls the on-chain <code class="code-inline">ecrecover</code> precompile.</p>
      <div class="code-block">
        <div class="code-block-header">VerifyView.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">VerifyView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">let</span> message: <span class="code-type">String</span>
    <span class="code-keyword">let</span> signature: <span class="code-type">String</span>
    <span class="code-keyword">let</span> address: <span class="code-type">String</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> verify = <span class="code-type">UseVerifyMessage</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">spacing</span>: <span class="code-number">12</span>) {
            <span class="code-keyword">if</span> verify.isLoading {
                <span class="code-type">ProgressView</span>(<span class="code-string">"Verifying..."</span>)
            } <span class="code-keyword">else if let</span> isValid = verify.data {
                <span class="code-type">Text</span>(isValid ? <span class="code-string">"Valid signature"</span> : <span class="code-string">"Invalid signature"</span>)
                    .<span class="code-func">foregroundStyle</span>(isValid ? .<span class="code-property">green</span> : .<span class="code-property">red</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> verify.<span class="code-func">fetch</span>(
                <span class="code-property">address</span>: address,
                <span class="code-property">message</span>: message,
                <span class="code-property">signature</span>: signature
            )
        }
    }
}</pre>
      </div>

      <div class="callout info">
        <div class="callout-title">EIP-191 vs EIP-712</div>
        <p><code class="code-inline">UseSignMessage</code> signs a plaintext string using EIP-191 (personal_sign). <code class="code-inline">UseSignTypedData</code> signs structured data using EIP-712, which shows the user a readable breakdown of the data being signed in their wallet. Use EIP-712 when you need the user to understand exactly what they are signing.</p>
      </div>

      <div class="page-nav">
        <a href="#/guides/write-contract">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; Write to Contract</span>
        </a>
        <a href="#/guides/ens" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">ENS Integration &rarr;</span>
        </a>
      </div>
    `
  },

  '/guides/ens': {
    title: 'ENS Integration',
    content: `
      <h1>ENS Integration</h1>
      <p class="subtitle">Resolve ENS names, addresses, avatars, and text records in your SwiftUI app.</p>

      <h2>Resolve Address to ENS Name</h2>
      <p>Use <code class="code-inline">UseEnsName</code> to look up the primary ENS name for an Ethereum address (reverse resolution).</p>
      <div class="code-block">
        <div class="code-block-header">EnsNameView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">EnsNameView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">let</span> address: <span class="code-type">String</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> ensName = <span class="code-type">UseEnsName</span>(<span class="code-property">config</span>: config)

        <span class="code-type">Group</span> {
            <span class="code-keyword">if</span> ensName.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> name = ensName.data {
                <span class="code-type">Text</span>(name) <span class="code-comment">// e.g., "vitalik.eth"</span>
                    .<span class="code-func">font</span>(.<span class="code-property">headline</span>)
            } <span class="code-keyword">else</span> {
                <span class="code-type">Text</span>(address.<span class="code-func">prefix</span>(<span class="code-number">10</span>) + <span class="code-string">"..."</span>)
                    .<span class="code-func">monospaced</span>()
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> ensName.<span class="code-func">fetch</span>(
                <span class="code-property">address</span>: address
            )
        }
    }
}</pre>
      </div>

      <h2>Resolve ENS Name to Address</h2>
      <p>Use <code class="code-inline">UseEnsAddress</code> for forward resolution &mdash; converting an ENS name to its Ethereum address.</p>
      <div class="code-block">
        <div class="code-block-header">EnsAddressView.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">EnsAddressView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">let</span> name: <span class="code-type">String</span> <span class="code-comment">// e.g., "vitalik.eth"</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> ensAddress = <span class="code-type">UseEnsAddress</span>(<span class="code-property">config</span>: config)

        <span class="code-type">Group</span> {
            <span class="code-keyword">if</span> ensAddress.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> address = ensAddress.data {
                <span class="code-type">Text</span>(address)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                    .<span class="code-func">monospaced</span>()
            } <span class="code-keyword">else if let</span> error = ensAddress.error {
                <span class="code-type">Text</span>(<span class="code-string">"Not found"</span>)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">secondary</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> ensAddress.<span class="code-func">fetch</span>(
                <span class="code-property">name</span>: name
            )
        }
    }
}</pre>
      </div>

      <h2>Get ENS Avatar</h2>
      <p>Use <code class="code-inline">UseEnsAvatar</code> to fetch the avatar URL associated with an ENS name. This can be an HTTPS URL, IPFS URI, or on-chain SVG.</p>
      <div class="code-block">
        <div class="code-block-header">EnsAvatarView.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">EnsAvatarView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">let</span> name: <span class="code-type">String</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> ensAvatar = <span class="code-type">UseEnsAvatar</span>(<span class="code-property">config</span>: config)

        <span class="code-type">Group</span> {
            <span class="code-keyword">if</span> ensAvatar.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> avatarURL = ensAvatar.data {
                <span class="code-type">AsyncImage</span>(<span class="code-property">url</span>: <span class="code-type">URL</span>(<span class="code-property">string</span>: avatarURL)) { image <span class="code-keyword">in</span>
                    image
                        .<span class="code-func">resizable</span>()
                        .<span class="code-func">frame</span>(<span class="code-property">width</span>: <span class="code-number">64</span>, <span class="code-property">height</span>: <span class="code-number">64</span>)
                        .<span class="code-func">clipShape</span>(<span class="code-type">Circle</span>())
                } <span class="code-property">placeholder</span>: {
                    <span class="code-type">ProgressView</span>()
                }
            } <span class="code-keyword">else</span> {
                <span class="code-type">Image</span>(<span class="code-property">systemName</span>: <span class="code-string">"person.circle"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">largeTitle</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> ensAvatar.<span class="code-func">fetch</span>(
                <span class="code-property">name</span>: name
            )
        }
    }
}</pre>
      </div>

      <h2>Get ENS Text Records</h2>
      <p>Use <code class="code-inline">UseEnsText</code> to retrieve text records set on an ENS name, such as <code class="code-inline">com.twitter</code>, <code class="code-inline">url</code>, <code class="code-inline">description</code>, or any custom key.</p>
      <div class="code-block">
        <div class="code-block-header">EnsTextView.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">EnsTextView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">let</span> name: <span class="code-type">String</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> ensTwitter = <span class="code-type">UseEnsText</span>(<span class="code-property">config</span>: config)
        <span class="code-keyword">let</span> ensUrl = <span class="code-type">UseEnsText</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .<span class="code-property">leading</span>, <span class="code-property">spacing</span>: <span class="code-number">8</span>) {
            <span class="code-keyword">if let</span> twitter = ensTwitter.data {
                <span class="code-type">Text</span>(<span class="code-string">"Twitter: @\\(twitter)"</span>)
            }

            <span class="code-keyword">if let</span> url = ensUrl.data {
                <span class="code-type">Link</span>(url, <span class="code-property">destination</span>: <span class="code-type">URL</span>(<span class="code-property">string</span>: url)!)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">async</span> <span class="code-keyword">let</span> twitter: () = ensTwitter.<span class="code-func">fetch</span>(
                <span class="code-property">name</span>: name,
                <span class="code-property">key</span>: <span class="code-string">"com.twitter"</span>
            )
            <span class="code-keyword">async</span> <span class="code-keyword">let</span> url: () = ensUrl.<span class="code-func">fetch</span>(
                <span class="code-property">name</span>: name,
                <span class="code-property">key</span>: <span class="code-string">"url"</span>
            )
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> (twitter, url)
        }
    }
}</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Combine ENS Hooks</div>
        <p>In practice, you'll often combine multiple ENS hooks to build a rich user profile card &mdash; showing the ENS name, avatar, and social links alongside the wallet address.</p>
      </div>

      <h2>Full Profile Example</h2>
      <div class="code-block">
        <div class="code-block-header">EnsProfileView.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">EnsProfileView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">let</span> address: <span class="code-type">String</span>

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> ensName = <span class="code-type">UseEnsName</span>(<span class="code-property">config</span>: config)
        <span class="code-keyword">let</span> ensAvatar = <span class="code-type">UseEnsAvatar</span>(<span class="code-property">config</span>: config)

        <span class="code-type">HStack</span>(<span class="code-property">spacing</span>: <span class="code-number">12</span>) {
            <span class="code-keyword">if let</span> avatarURL = ensAvatar.data {
                <span class="code-type">AsyncImage</span>(<span class="code-property">url</span>: <span class="code-type">URL</span>(<span class="code-property">string</span>: avatarURL)) { image <span class="code-keyword">in</span>
                    image.<span class="code-func">resizable</span>()
                        .<span class="code-func">frame</span>(<span class="code-property">width</span>: <span class="code-number">48</span>, <span class="code-property">height</span>: <span class="code-number">48</span>)
                        .<span class="code-func">clipShape</span>(<span class="code-type">Circle</span>())
                } <span class="code-property">placeholder</span>: {
                    <span class="code-type">Circle</span>()
                        .<span class="code-func">fill</span>(.<span class="code-property">gray</span>.<span class="code-func">opacity</span>(<span class="code-number">0.3</span>))
                        .<span class="code-func">frame</span>(<span class="code-property">width</span>: <span class="code-number">48</span>, <span class="code-property">height</span>: <span class="code-number">48</span>)
                }
            }

            <span class="code-type">VStack</span>(<span class="code-property">alignment</span>: .<span class="code-property">leading</span>) {
                <span class="code-type">Text</span>(ensName.data ?? <span class="code-string">"Unknown"</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">headline</span>)
                <span class="code-type">Text</span>(address.<span class="code-func">prefix</span>(<span class="code-number">10</span>) + <span class="code-string">"..."</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                    .<span class="code-func">monospaced</span>()
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">secondary</span>)
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> ensName.<span class="code-func">fetch</span>(
                <span class="code-property">address</span>: address
            )
            <span class="code-keyword">if let</span> name = ensName.data {
                <span class="code-keyword">try</span>? <span class="code-keyword">await</span> ensAvatar.<span class="code-func">fetch</span>(
                    <span class="code-property">name</span>: name
                )
            }
        }
    }
}</pre>
      </div>

      <div class="page-nav">
        <a href="#/guides/sign-message">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; Sign Message</span>
        </a>
        <a href="#/guides/error-handling" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">Error Handling &rarr;</span>
        </a>
      </div>
    `
  },

  '/guides/error-handling': {
    title: 'Error Handling',
    content: `
      <h1>Error Handling</h1>
      <p class="subtitle">Understand wagmi-swift error types and handle failures gracefully in your SwiftUI app.</p>

      <h2>Error Types</h2>
      <p>wagmi-swift defines several error enums that cover different failure scenarios. All errors conform to Swift's <code class="code-inline">Error</code> protocol and can be caught in <code class="code-inline">do</code>/<code class="code-inline">catch</code> blocks.</p>

      <h3>ConfigError</h3>
      <p>Thrown when there is a problem with the <code class="code-inline">WagmiConfig</code> setup or state.</p>
      <div class="code-block">
        <div class="code-block-header">ConfigError.swift</div>
        <pre><span class="code-keyword">enum</span> <span class="code-type">ConfigError</span>: <span class="code-type">Error</span> {
    <span class="code-keyword">case</span> noConnectorAvailable
    <span class="code-comment">// No connectors were configured in WagmiConfig</span>

    <span class="code-keyword">case</span> notConnected
    <span class="code-comment">// Attempted an action that requires a connected wallet</span>

    <span class="code-keyword">case</span> <span class="code-func">chainNotConfigured</span>(<span class="code-type">Int</span>)
    <span class="code-comment">// The requested chain ID was not included in the config's chains array</span>
}</pre>
      </div>

      <h3>ConnectorError</h3>
      <p>Thrown during wallet connection, signing, or transaction submission via a connector.</p>
      <div class="code-block">
        <div class="code-block-header">ConnectorError.swift</div>
        <pre><span class="code-keyword">enum</span> <span class="code-type">ConnectorError</span>: <span class="code-type">Error</span> {
    <span class="code-keyword">case</span> connectionFailed
    <span class="code-comment">// The connector could not establish a connection</span>

    <span class="code-keyword">case</span> userRejected
    <span class="code-comment">// The user rejected the request in their wallet</span>

    <span class="code-keyword">case</span> sessionExpired
    <span class="code-comment">// The WalletConnect or Coinbase Wallet session is no longer valid</span>

    <span class="code-keyword">case</span> <span class="code-func">unsupportedChain</span>(<span class="code-type">Int</span>)
    <span class="code-comment">// The connected wallet does not support the requested chain</span>

    <span class="code-keyword">case</span> <span class="code-func">custom</span>(<span class="code-type">String</span>)
    <span class="code-comment">// A connector-specific error with a description</span>
}</pre>
      </div>

      <h3>StorageError</h3>
      <p>Thrown when persisting or retrieving session data from the keychain fails.</p>
      <div class="code-block">
        <div class="code-block-header">StorageError.swift</div>
        <pre><span class="code-keyword">enum</span> <span class="code-type">StorageError</span>: <span class="code-type">Error</span> {
    <span class="code-keyword">case</span> <span class="code-func">keychainError</span>(<span class="code-property">status</span>: <span class="code-type">OSStatus</span>)
    <span class="code-comment">// A macOS/iOS Keychain Services operation failed</span>
}</pre>
      </div>

      <h2>Handling Errors in Views</h2>
      <p>The standard pattern is to wrap async hook calls in a <code class="code-inline">do</code>/<code class="code-inline">catch</code> inside a <code class="code-inline">Task</code> block, then display the error in the UI.</p>
      <div class="code-block">
        <div class="code-block-header">ErrorHandlingView.swift</div>
        <pre><span class="code-keyword">import</span> <span class="code-type">SwiftUI</span>
<span class="code-keyword">import</span> <span class="code-type">Wagmi</span>

<span class="code-keyword">struct</span> <span class="code-type">ErrorHandlingView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config
    <span class="code-keyword">@State</span> <span class="code-keyword">private var</span> errorMessage: <span class="code-type">String</span>?

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> connect = <span class="code-type">UseConnect</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span>(<span class="code-property">spacing</span>: <span class="code-number">16</span>) {
            <span class="code-type">ForEach</span>(connect.connectors, <span class="code-property">id</span>: \\.id) { connector <span class="code-keyword">in</span>
                <span class="code-type">Button</span>(connector.name) {
                    <span class="code-type">Task</span> {
                        <span class="code-keyword">do</span> {
                            errorMessage = <span class="code-keyword">nil</span>
                            <span class="code-keyword">try</span> <span class="code-keyword">await</span> connect.<span class="code-func">connect</span>(
                                <span class="code-property">connector</span>: connector
                            )
                        } <span class="code-keyword">catch let</span> error <span class="code-keyword">as</span> <span class="code-type">ConnectorError</span> {
                            <span class="code-keyword">switch</span> error {
                            <span class="code-keyword">case</span> .userRejected:
                                errorMessage = <span class="code-string">"You rejected the connection request."</span>
                            <span class="code-keyword">case</span> .connectionFailed:
                                errorMessage = <span class="code-string">"Could not connect. Please try again."</span>
                            <span class="code-keyword">case</span> .sessionExpired:
                                errorMessage = <span class="code-string">"Session expired. Please reconnect."</span>
                            <span class="code-keyword">case</span> .<span class="code-func">unsupportedChain</span>(<span class="code-keyword">let</span> chainId):
                                errorMessage = <span class="code-string">"Chain \\(chainId) is not supported."</span>
                            <span class="code-keyword">case</span> .<span class="code-func">custom</span>(<span class="code-keyword">let</span> msg):
                                errorMessage = msg
                            }
                        } <span class="code-keyword">catch let</span> error <span class="code-keyword">as</span> <span class="code-type">ConfigError</span> {
                            <span class="code-keyword">switch</span> error {
                            <span class="code-keyword">case</span> .noConnectorAvailable:
                                errorMessage = <span class="code-string">"No wallet connectors configured."</span>
                            <span class="code-keyword">case</span> .notConnected:
                                errorMessage = <span class="code-string">"Wallet is not connected."</span>
                            <span class="code-keyword">case</span> .<span class="code-func">chainNotConfigured</span>(<span class="code-keyword">let</span> chainId):
                                errorMessage = <span class="code-string">"Chain \\(chainId) not in config."</span>
                            }
                        } <span class="code-keyword">catch</span> {
                            errorMessage = error.<span class="code-property">localizedDescription</span>
                        }
                    }
                }
            }

            <span class="code-keyword">if let</span> errorMessage {
                <span class="code-type">Text</span>(errorMessage)
                    .<span class="code-func">foregroundStyle</span>(.<span class="code-property">red</span>)
                    .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
            }
        }
    }
}</pre>
      </div>

      <h2>Hook Error Property</h2>
      <p>Every hook also exposes an <code class="code-inline">error</code> property that is set automatically when an async operation fails. You can use this instead of (or in addition to) manual <code class="code-inline">do</code>/<code class="code-inline">catch</code> handling.</p>
      <div class="code-block">
        <div class="code-block-header">HookErrorView.swift</div>
        <pre><span class="code-keyword">struct</span> <span class="code-type">HookErrorView</span>: <span class="code-type">View</span> {
    <span class="code-keyword">@Environment</span>(<span class="code-type">WagmiConfig</span>.<span class="code-keyword">self</span>) <span class="code-keyword">var</span> config

    <span class="code-keyword">var</span> body: <span class="code-keyword">some</span> <span class="code-type">View</span> {
        <span class="code-keyword">let</span> readContract = <span class="code-type">UseReadContract</span>(<span class="code-property">config</span>: config)

        <span class="code-type">VStack</span> {
            <span class="code-keyword">if</span> readContract.isLoading {
                <span class="code-type">ProgressView</span>()
            } <span class="code-keyword">else if let</span> data = readContract.data {
                <span class="code-type">Text</span>(<span class="code-string">"Success"</span>)
            } <span class="code-keyword">else if let</span> error = readContract.error {
                <span class="code-type">VStack</span> {
                    <span class="code-type">Text</span>(<span class="code-string">"Something went wrong"</span>)
                        .<span class="code-func">font</span>(.<span class="code-property">headline</span>)
                    <span class="code-type">Text</span>(error.<span class="code-property">localizedDescription</span>)
                        .<span class="code-func">font</span>(.<span class="code-property">caption</span>)
                        .<span class="code-func">foregroundStyle</span>(.<span class="code-property">secondary</span>)

                    <span class="code-type">Button</span>(<span class="code-string">"Retry"</span>) {
                        <span class="code-type">Task</span> {
                            readContract.<span class="code-func">reset</span>()
                            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> readContract.<span class="code-func">fetch</span>(
                                <span class="code-property">address</span>: <span class="code-string">"0xTokenAddress..."</span>,
                                <span class="code-property">functionSignature</span>: <span class="code-string">"totalSupply()"</span>,
                                <span class="code-property">args</span>: [],
                                <span class="code-property">outputTypes</span>: [.uint256]
                            )
                        }
                    }
                }
            }
        }
        .<span class="code-func">task</span> {
            <span class="code-keyword">try</span>? <span class="code-keyword">await</span> readContract.<span class="code-func">fetch</span>(
                <span class="code-property">address</span>: <span class="code-string">"0xTokenAddress..."</span>,
                <span class="code-property">functionSignature</span>: <span class="code-string">"totalSupply()"</span>,
                <span class="code-property">args</span>: [],
                <span class="code-property">outputTypes</span>: [.uint256]
            )
        }
    }
}</pre>
      </div>

      <div class="callout tip">
        <div class="callout-title">Reset Before Retry</div>
        <p>Call <code class="code-inline">reset()</code> on a hook before retrying a failed operation. This clears the previous <code class="code-inline">error</code> and <code class="code-inline">data</code> state, giving the UI a clean slate to show the loading indicator.</p>
      </div>

      <div class="callout warning">
        <div class="callout-title">Don't Swallow Errors</div>
        <p>While <code class="code-inline">try?</code> is convenient for fire-and-forget calls (like in <code class="code-inline">.task {}</code>), prefer explicit <code class="code-inline">do</code>/<code class="code-inline">catch</code> for user-initiated actions so you can show meaningful error messages.</p>
      </div>

      <div class="page-nav">
        <a href="#/guides/ens">
          <span class="page-nav-label">Previous</span>
          <span class="page-nav-title">&larr; ENS Integration</span>
        </a>
        <a href="#/config/wagmi-config" class="next">
          <span class="page-nav-label">Next</span>
          <span class="page-nav-title">WagmiConfig &rarr;</span>
        </a>
      </div>
    `
  }
});
