# Project Aether - Frontend Dashboard

This repository contains the user interface and live telemetry dashboard for Project Aether, an event-driven distributed service monitoring engine. The dashboard visualizes real-time metrics, system conditions, and latency statistics streamed directly from regional edge observers.

## Features

- **Real-Time Data Streaming**: Displays incoming observations instantaneously using continuous server-sent text streams.
- **High-Performance Presentation**: Renders sub-second telemetry metrics efficiently with zero manual polling overhead.
- **Responsive Telemetry Table**: Monitors network latency variants, regional sources, and unique tracking identifications in a clean, scannable console design.

## System Architecture

The frontend dashboard serves as the visualization component within a decoupled microservices network:
1. **Edge Observers**: Autonomous agents execute concurrent service checks utilizing lightweight execution threads and stream structural data to the central node via gRPC.
2. **Central Node**: The master architecture ingests gRPC streams, persists analytical logs to a time-series database, and pipes live updates out through a unified event broadcast layer.
3. **Presentation Layer**: This interface establishes a persistent connection to the central node, rendering binary network movements as readable visual data.

The backend core processing engine powering this dashboard is available at:
[Project Aether Backend Core](https://github.com/awais144506/aether)

## Prerequisites

Ensure the following environments are installed on your local machine:
- Node.js (Version 18.x or higher)

## Installation and Setup

### 1. Clone the Repository
```bash
git clone https://github.com/awais144506/aether-frontend
cd frontend
```
### 2. Install Project Dependencies
```bash
npm install
yarn install
pnpm install
```
### 3. Environment Configuration
```bash
NEXT_PUBLIC_API=http://localhost:4000
```
### 4. Initialize the Development Server
```bash
npm run dev
yarn dev
pnpm dev
```
Open http://localhost:3000 in your web browser to view the active telemetry panel.

## Synchronizing the Environment
To verify operational continuity between the frontend and backend systems:

<ol>
<li>Ensure the port designated inside NEXT_PUBLIC_API accurately targets the network port assigned to the Spring Boot application (default: 4000).</li>

<li>Upon initialization, the dashboard will display a live validation status at the top-right corner of the layout, confirming a healthy handshake with the central stream broadcaster.</li>
</ol>