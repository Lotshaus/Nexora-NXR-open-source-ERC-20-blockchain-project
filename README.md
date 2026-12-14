<div align="center">

<a href="https://lotshaus.github.io/Nexora-NXR-open-source-ERC-20-blockchain-project/">
  <img src="./nexora.svg" width="380" alt="Nexora logo">
</a>

# Nexora · NXR

**An open-source ERC-20 token on Ethereum Sepolia — built to learn, test and experiment with Web3.**

<p>
  <img src="https://img.shields.io/badge/network-Sepolia-8f6cff?style=for-the-badge&labelColor=171225" alt="Network: Sepolia">
  <img src="https://img.shields.io/badge/standard-ERC--20-8f6cff?style=for-the-badge&labelColor=171225" alt="Standard: ERC-20">
  <img src="https://img.shields.io/badge/max%20supply-100M%20NXR-8f6cff?style=for-the-badge&labelColor=171225" alt="Max supply: 100M NXR">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-8f6cff?style=for-the-badge&labelColor=171225" alt="License: MIT"></a>
</p>

<p>
  <a href="https://lotshaus.github.io/Nexora-NXR-open-source-ERC-20-blockchain-project/"><b>🌐 Website</b></a>
  &nbsp;·&nbsp;
  <a href="https://eth-sepolia.blockscout.com/address/0x8B9F2eE3570D0b7d9c607ED6B3Ff13ab00F3638D"><b>🔎 Explorer</b></a>
  &nbsp;·&nbsp;
  <a href="./contracts/Nexora.sol"><b>📜 Contract</b></a>
  &nbsp;·&nbsp;
  <a href="#roadmap"><b>🗺️ Roadmap</b></a>
  &nbsp;·&nbsp;
  <a href="./CONTRIBUTING.md"><b>🤝 Contribute</b></a>
</p>

</div>

> [!WARNING]
> **Testnet only.** NXR lives on the Ethereum Sepolia testnet. It has no price, no real-world value and is not an investment. Never send real funds to the contract.

---

## ✨ Overview

**Nexora (NXR)** is an experimental, fully open-source ERC-20 project. It covers the path from a Solidity contract to a live project website — a hands-on playground for:

`Smart contracts` · `ERC-20` · `Tokenomics` · `Wallet integration` · `Block explorers` · `DApp development`

<table>
<tr>
<td width="50%" valign="top">

### 📊 At a glance

| | |
|:--|:--|
| **Token** | Nexora (`NXR`) |
| **Standard** | ERC-20 (OpenZeppelin) |
| **Network** | Ethereum Sepolia |
| **Chain ID** | `11155111` |
| **Decimals** | `18` |
| **Max supply** | 100,000,000 NXR |
| **Status** | 🧪 Testnet development |

</td>
<td width="50%" valign="top">

### 🚀 What's inside

- 🪙 **ERC-20 token** with a hard-capped max supply
- 🔥 **Burn** — any holder can burn their own NXR
- 🔐 **Owner mint** — capped by `MAX_SUPPLY`
- 🌐 **Landing page** with tokenomics and FAQ
- 📋 **One-click** contract address copy
- ✅ **Verified** contract on Blockscout

</td>
</tr>
</table>

---

## 📜 Contract

```text
0x8B9F2eE3570D0b7d9c607ED6B3Ff13ab00F3638D
```

[![View on Blockscout](https://img.shields.io/badge/View%20on-Blockscout-8f6cff?style=flat-square&labelColor=171225)](https://eth-sepolia.blockscout.com/address/0x8B9F2eE3570D0b7d9c607ED6B3Ff13ab00F3638D)

The source in [`contracts/Nexora.sol`](./contracts/Nexora.sol) builds on OpenZeppelin `ERC20` and `Ownable`:

| Function | Who can call | What it does |
|:--|:--|:--|
| `constructor` | deployer | Mints the full `MAX_SUPPLY` to the deployer, who becomes owner |
| `mint(to, amount)` | owner only | Mints new NXR, but never above `MAX_SUPPLY` |
| `burn(amount)` | any holder | Burns the caller's own NXR and lowers total supply |
| ERC-20 standard | anyone | `transfer`, `approve`, `transferFrom`, `balanceOf`, … |

> [!NOTE]
> Because burning lowers the total supply, the owner can mint again up to `MAX_SUPPLY`. The verified source on Blockscout is the reference for the deployed address.

---

## 🪙 Tokenomics

| Allocation | Share | Amount |
|:--|--:|--:|
| 🌍 Community / Ecosystem | **50%** | 50,000,000 NXR |
| 🛠️ Development | **20%** | 20,000,000 NXR |
| 🏦 Treasury | **15%** | 15,000,000 NXR |
| 💧 Liquidity | **10%** | 10,000,000 NXR |
| 🛡️ Reserve | **5%** | 5,000,000 NXR |
| **Total** | **100%** | **100,000,000 NXR** |

```text
Community   ██████████████████████████████████████████████████  50%
Development ████████████████████                                20%
Treasury    ███████████████                                     15%
Liquidity   ██████████                                          10%
Reserve     █████                                                5%
```

> [!NOTE]
> This is the **planned** distribution. In the current Sepolia test deployment the full supply is held by the deploying address.

---

<a id="roadmap"></a>

## 🗺️ Roadmap

| Phase | Focus | Status |
|:--|:--|:--|
| **01 · Foundation** | Token, branding, deployment, docs | ✅ Done |
| **02 · Web3** | Website, wallet and live contract data | 🚧 In progress |
| **03 · Developer** | Tests, CI, developer docs | 📅 Planned |
| **04 · Ecosystem** | Dashboard, analytics, tools | 📅 Planned |
| **05 · Future** | Governance, L2, security review | 🔬 Research |

<details>
<summary><b>01 · Foundation</b> — ✅ done</summary>

- [x] Nexora branding
- [x] NXR ERC-20 token with max supply
- [x] Ethereum Sepolia deployment
- [x] Contract verification
- [x] GitHub repository, MIT license
- [x] Security policy and contributing guidelines
- [x] README and website
- [x] Initial tokenomics

</details>

<details open>
<summary><b>02 · Web3</b> — 🚧 in progress</summary>

- [x] Landing page
- [x] Contract information and tokenomics
- [x] FAQ
- [x] Contract address copy
- [x] GitHub links
- [ ] Connect Wallet (MetaMask)
- [ ] Sepolia network detection
- [ ] Wallet address display
- [ ] Live NXR balance
- [ ] Live contract data
- [ ] Transaction links

</details>

<details>
<summary><b>03 · Developer</b> — 📅 planned</summary>

- [ ] Smart-contract test suite
- [ ] Local development environment
- [ ] GitHub Actions CI with automated tests
- [ ] Deployment documentation
- [ ] Contract interaction examples
- [ ] Developer and Web3 integration guide
- [ ] Versioned contract releases

</details>

<details>
<summary><b>04 · Ecosystem</b> — 📅 planned</summary>

- [ ] Nexora Web3 dashboard
- [ ] NXR holder interface
- [ ] Transaction history
- [ ] Token analytics and holder statistics
- [ ] Developer tools
- [ ] Community documentation
- [ ] Experimental DApp integrations

</details>

<details>
<summary><b>05 · Future</b> — 🔬 research</summary>

- [ ] Governance experiments
- [ ] Advanced smart-contract modules
- [ ] Layer-2 research
- [ ] Token utility experiments
- [ ] Independent security review
- [ ] Mainnet feasibility research
- [ ] Legal and compliance research

</details>

---

## 🛠️ Development

<p>
  <img src="https://img.shields.io/badge/Solidity-^0.8.20-8f6cff?style=flat-square&logo=solidity&logoColor=white&labelColor=171225" alt="Solidity ^0.8.20">
  <img src="https://img.shields.io/badge/OpenZeppelin-ERC20%20%2B%20Ownable-8f6cff?style=flat-square&labelColor=171225" alt="OpenZeppelin">
  <img src="https://img.shields.io/badge/JavaScript-vanilla-8f6cff?style=flat-square&logo=javascript&logoColor=white&labelColor=171225" alt="JavaScript">
  <img src="https://img.shields.io/badge/GitHub%20Pages-hosted-8f6cff?style=flat-square&logo=github&logoColor=white&labelColor=171225" alt="GitHub Pages">
</p>

### Run the website locally

The site is plain HTML, CSS and JavaScript — no build step.

```bash
git clone https://github.com/Lotshaus/Nexora-NXR-open-source-ERC-20-blockchain-project.git
cd Nexora-NXR-open-source-ERC-20-blockchain-project
npx serve .
```

Then open the printed local address.

### Project structure

```text
├── contracts/
│   └── Nexora.sol       # ERC-20 token contract
├── index.html           # Website
├── style.css            # Website styles
├── script.js            # UI logic
├── nexora.svg           # Logo
├── CONTRIBUTING.md
├── SECURITY.md
└── LICENSE
```

---

## 🔐 Security

- Built on audited **OpenZeppelin** contracts
- Minimal surface: one owner-only function (`mint`), always capped by `MAX_SUPPLY`
- Tested on Sepolia and verified on Blockscout
- Independent review required before any mainnet consideration

> [!CAUTION]
> Nexora has **not** been independently audited. Do not treat it as production-ready financial software.

Found a vulnerability? Do not disclose it publicly. Follow [`SECURITY.md`](./SECURITY.md) and use GitHub's private security reporting.

---

## 🤝 Contributing

Ideas, fixes and improvements are welcome.

1. Fork the repository
2. Create a branch: `git checkout -b feature/my-change`
3. Commit and test your changes
4. Open a pull request that explains what changed and why

See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for details.

---

## 📄 License

Released under the [MIT License](./LICENSE).

## ⚠️ Disclaimer

Nexora is an experimental educational project deployed only on the Ethereum Sepolia testnet. NXR is not an investment, security, financial product or payment asset, and has no intended monetary value.

---

<div align="center">

<img src="./nexora.svg" width="120" alt="Nexora">

**Nexora · NXR** — *Build · Experiment · Learn*

<sub>
  <a href="https://lotshaus.github.io/Nexora-NXR-open-source-ERC-20-blockchain-project/">Website</a> ·
  <a href="https://eth-sepolia.blockscout.com/address/0x8B9F2eE3570D0b7d9c607ED6B3Ff13ab00F3638D">Blockscout</a> ·
  <a href="https://github.com/Lotshaus/Nexora-NXR-open-source-ERC-20-blockchain-project">GitHub</a>
</sub>

</div>
