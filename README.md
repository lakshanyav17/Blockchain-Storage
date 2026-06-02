# Blockchain-Storage
A secure, decentralized, and auditable file storage system that integrates a hybrid blockchain framework with distributed file systems to eliminate reliance on central servers and optimize data integrity.

 ## Overview

Traditional cloud storage relies heavily on centralized servers, making them vulnerable to data breaches, unexpected server downtime, censorship, and single points of failure. 

This project implements a decentralized alternative by combining the transactional trust of blockchain technology with high-performance peer-to-peer storage networks. By double-hashing files and distributing them across **IPFS (InterPlanetary File System)** and **Swarm**, the platform ensures absolute data immutability, high fault tolerance, and verifiable integrity. 

**MetaMask** serves as the security gateway, eliminating traditional username/password authentication in favor of secure, wallet-based cryptographic signatures.

---

## Key Features

- **Decentralized Storage Architecture:** Eliminates centralized storage single points of failure by breaking up and distributing data assets across peer-to-peer networks.
- **Hybrid Storage Network:**
  - **IPFS:** Leverages content-addressable storage (CIDs) for fast, low-latency document routing and retrieval.
  - **Swarm:** Integrates with Ethereum-based state mechanisms to provide an incentivized, resilient, and censorship-resistant data persistence layer.
- **Cryptographic Integrity & Verification:** Implements hierarchical **Merkle Trees** to group data blocks. Root hashes are recorded on-chain, enabling instant tampering detection and lightweight dataset validation without downloading entire files.
- **Wallet-Based Authentication:** Employs **MetaMask** as the identity layer. Users securely authenticate, sign transactions, and interact with smart contracts using their unique cryptographic public-private key pairs.
- **Immutable Auditing & Traceability:** Records all file mutations, registrations, and access events transparently via smart contracts to provide definitive cross-organizational audit trails.

---

## System Workflow

The workflow below outlines how data moves through the system securely:

1. **Authentication:** The frontend connects to the blockchain network using the browser-injected **MetaMask** extension via `Ethers.js`.
2. **File Processing & Hashing:** When a file is uploaded, it is processed locally and grouped using a **Merkle Tree** structure to produce a unique verifiable root hash.
3. **Distributed Distribution:** Files are double-hashed and distributed across both **IPFS** and **Swarm** nodes:
   - IPFS maps the file to a unique Content Identifier (CID).
   - Swarm persisted blocks are held reliably across incentivized nodes.
4. **Smart Contract Recording:** The system executes a **Solidity** smart contract function containing file metadata (IPFS CID, Swarm address, Merkle root, and block timestamp).
5. **On-Chain Validation:** The host EVM network validates the state transition, immutably storing the references.

---

## Project Structure

This repository is organized into a full-stack architecture separating the decentralized storage protocols, blockchain smart contracts, and user application interfaces.

```text
blockchain-dfs-storage/
├── contracts/                  # Solidity Smart Contracts
│   ├── FileRegistry.sol        # Tracks metadata, hashes, access permissions
│   └── UserStorage.sol         # Manages user accounts and configurations
├── migrations/                 # Truffle/Hardhat deployment scripts
│   └── 1_deploy_contracts.js   
├── public/                     # Static assets for the client application
│   ├── favicon.ico
│   └── index.html
├── src/                        # Frontend Core Application
│   ├── assets/                 # Images, logos, and UI graphics
│   ├── components/             # Reusable UI components
│   │   ├── Dashboard.jsx       # User dashboard interface
│   │   ├── FileUpload.jsx      # Upload panel for staging files
│   │   ├── FileViewer.jsx      # File rendering/download interface
│   │   └── Navbar.jsx          # Header navigation element
│   ├── contracts/              # Compiled contract ABIs (generated post-compile)
│   │   └── FileRegistry.json   
│   ├── services/               # Integrations and network communication layers
│   │   ├── blockchain.js       # Web3.js / Ethers.js helper modules
│   │   └── dfsStorage.js       # Decentralized storage gateway client
│   ├── App.jsx                 # Main application controller
│   └── index.js                # React framework application mount point
├── test/                       # Smart Contract Test Suites
│   └── FileRegistry.test.js    # Automated functionality testing
├── .env.example                # Template for required environment variables
├── .gitignore                  # Specifies untracked files to ignore
├── hardhat.config.js           # Configuration for Ethereum development environment
├── package.json                # Project dependencies and operational scripts
└── README.md                   # Core project documentation and blueprints
```

---


## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript / React.js, Ethers.js
- **Smart Contracts:** Solidity
- **Development & Testing Framework:** Hardhat
- **Blockchain Network Integration:** Ethereum Virtual Machine (EVM) compatible networks (utilizing Proof of Stake)
- **Authentication Gateway:** MetaMask Web3 Wallet
- **Storage Subsystems:** IPFS, Swarm

---

## Project Repository Modules

The development workflow is divided into five core operational areas:

* **Module 1: System Architecture & Data Storage Models** Establishing the unified hybrid distributed file system framework and managing network orchestration parameters between IPFS and Swarm.
* **Module 2: Security & Integrity Mechanisms** Implementing standard cryptographic hashing functions, local Merkle tree computations, and Solidity data structures.
* **Module 3: MetaMask Authentication & Smart Contracts** Developing secure user-identity verification via wallet addresses, managing transaction-signing flows, and orchestrating gas fee handshakes.
* **Module 4: Frontend Development & Deployment** Building the web application interface, integrating Web3 hooks, and setting up testing profiles for end-to-end debugging.
* **Module 5: Performance Evaluation & Benchmarking** Running comparison benchmarks against traditional cloud infrastructures relative to retrieval latencies and network redundancy costs.

---

### Prerequisites

To run this project locally, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16.x or later)
- [npm](https://www.npmjs.com/) (installed automatically with Node)
- [MetaMask Browser Extension](https://metamask.io/)

### Local Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/hybrid-blockchain-dfs.git](https://github.com/YOUR_USERNAME/hybrid-blockchain-dfs.git)
   cd hybrid-blockchain-dfs
   ```

   ---
   
2. **Install project dependencies:**

```bash
npm install
```

---

3. **Configure environment variables:**
Create a .env file in the root directory and add your development network RPC URL and account private keys:

```
Code snippet
DEV_NETWORK_URL="[http://127.0.0.1:8545](http://127.0.0.1:8545)"
PRIVATE_KEY="your_wallet_private_key_here"
```
---

4. **Compile the Solidity Smart Contracts:**

```bash
npx hardhat compile
```
---

5. **Deploy to a Local Hardhat Network:**

```bash
npx hardhat run scripts/deploy.js --network localhost
```
---

6. **Launch the Client Interface:**

```bash
npm start
```

Open http://localhost:3000 to view it in your browser. Connect your MetaMask extension to the local network port to begin testing file uploads!

## Evaluation & Metrics
Comparative performance evaluations show how the hybrid model balances performance tradeoffs:

- Data Retrieval:
  
Combining networks increases retrieval speed, with IPFS providing low-latency content routing compared to standalone node fetching.

- Data Integrity: 

The dual-network setup paired with on-chain cryptographic proofs increases system resilience against single-point asset manipulation.

- Scalability: 

Offloading heavy file blobs to IPFS/Swarm and recording only short metadata strings keeps ledger sizes highly scalable.

---

## Future Scope

AI Engine Optimization: Integrating machine learning models for smart predictive file caching, automated access controls, and predictive storage optimization.

Quantum-Resistant Security: Implementing post-quantum cryptographic primitives to safeguard on-chain file references against future multi-bit computing threats.

Cross-Chain Interoperability: Enabling seamless metadata sharing across multiple heterogeneous blockchain networks.

Advanced Privacy Controls:

- Incorporating Zero-Knowledge Proofs (ZKPs) and attribute-based encryption to manage confidential access to highly sensitive datasets (e.g., healthcare and financial records).

---

## Contact

**Lakshanya V** - lakshanyav17@gmail.com
