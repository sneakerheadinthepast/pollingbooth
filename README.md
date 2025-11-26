# EncryptedPolling

Polling system with encrypted responses. Statistics computed without access to individual answers.

## Overview

EncryptedPolling enables polls where responses remain encrypted while statistics are computed privately.

## Features

- Encrypted poll creation
- Private participant responses
- Confidential result aggregation
- Encrypted response analytics
- Private filters and segmentation
- Public decryption of aggregated data

## Setup

```bash
npm install && npm run compile && npm run deploy
```

## Structure

```
EncryptedPolling/
├── polling/
│   ├── PollingSystem.sol
│   ├── ResponseCollector.sol
│   └── AnalyticsEngine.sol
├── deploy/
├── test/
└── ui/
```

## Contracts

- **PollingSystem** - Main polling system
- **ResponseCollector** - Encrypted response collection
- **AnalyticsEngine** - Private analytics

## Technology

- Zama FHEVM v0.9
- Hardhat
- React

MIT License


