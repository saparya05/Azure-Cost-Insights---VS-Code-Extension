# Azure Cost Insights - VS Code Extension

Estimate your Azure infrastructure monthly costs directly within VS Code!

---

## What is this?

Azure Cost Insights is a lightweight Visual Studio Code extension that analyzes your Azure ARM/Bicep/Terraform infrastructure files and provides an estimated monthly cost for your resources based on the latest Azure retail pricing API.

It helps developers and DevOps engineers quickly understand the potential costs of their cloud resources **without leaving their code editor**.

---

## Features

- Parses ARM templates, Bicep, or Terraform files to detect Azure resources.
- Fetches real-time pricing data from Azure Retail Prices API.
- Estimates monthly costs based on resource type, size, and region.
- Displays detailed cost breakdown in a dedicated VS Code output panel.
- Provides notifications with total estimated cost summary.

---

## Why use this?

- Get instant cost feedback during infrastructure development.
- Avoid surprises with unexpected cloud bills.
- Plan budgets more effectively by seeing cost impact early.
- Improve cloud cost awareness for teams and individuals.

---

## How it works (Behind the scenes)

1. The extension scans your open infrastructure-as-code file to identify Azure resource types and sizes.
2. For each resource, it queries the Azure Retail Prices API using appropriate filters (resource size, type, region).
3. It calculates estimated monthly costs by multiplying hourly prices with typical monthly usage hours (~730).
4. The extension shows a summary and detailed cost per resource in the VS Code output panel.

---

## What is the "$13.88" price?

This is an **estimated monthly cost** based on current Azure pricing for your resource configuration in the specified region. It is:

- An approximation, **not a guaranteed exact billing amount**.
- Based on publicly available retail prices and typical usage hours.
- Useful for budgeting and early cost insight.

---

## Technologies used

- **TypeScript:** For writing clean, type-safe JavaScript code.
- **Node.js & npm:** Runtime and package manager used for development and dependencies.
- **VS Code Extension API:** To create seamless editor integration.
- **Azure Retail Prices API:** To fetch real-time pricing data.
- **Regex parsing:** To extract resource information from code files.

---

## Prerequisites

- Visual Studio Code installed
- Node.js (v14 or above recommended)
- npm (comes with Node.js)

---

## Installation & Usage

1. Clone this repository
2. Run `npm install` to install dependencies
3. Run `npm run compile` to build the extension
4. Press `F5` in VS Code to launch the extension in a new window
5. Open an ARM, Bicep, or Terraform file containing Azure resources
6. Run the command **Azure Cost Insights: Estimate Costs** from the Command Palette (`Ctrl+Shift+P`)

---

## Future improvements

- Support for additional Azure resource types beyond VMs
- More accurate pricing by considering discounts or reserved instances
- Region selection UI and multi-region cost estimates
- Better parsing for Terraform and Bicep files
- Cache pricing data to reduce API calls and improve performance

---

## License

MIT License © Saparya Jagannath

---

## Contributions & Feedback

Feel free to open issues or submit pull requests! Your feedback and contributions are welcome.

---