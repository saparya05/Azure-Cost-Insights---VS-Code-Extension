"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.estimateCostsForResources = exports.parseResourcesFromText = void 0;
const node_fetch_1 = require("node-fetch");
const vmPricingRules = {
    "Standard_D2a_v4": { meterName: "D2a v4/D2as v4 Spot" },
    "Standard_E4-2as_v6": { meterName: "E4-2as v6" },
    "Standard_D16as_v4": { meterName: "D16as v4 Low Priority" },
    // add more mappings here from your API data
};
function parseResourcesFromText(text) {
    // Simple regex-based parser example (improve as needed)
    const resources = [];
    const regex = /"type"\s*:\s*"([^"]+)"[\s\S]*?"name"\s*:\s*"([^"]+)"[\s\S]*?"properties"\s*:\s*{[\s\S]*?"vmSize"\s*:\s*"([^"]+)"/g;
    let match;
    while ((match = regex.exec(text)) !== null) {
        resources.push({
            type: match[1],
            name: match[2],
            size: match[3],
        });
    }
    return resources;
}
exports.parseResourcesFromText = parseResourcesFromText;
function estimateCostsForResources(resources) {
    return __awaiter(this, void 0, void 0, function* () {
        const preferredRegion = 'eastus';
        const estimatedMonthlyHours = 730; // Typical hours in a month
        const report = [];
        for (const res of resources) {
            if (!res.size) {
                report.push(Object.assign(Object.assign({}, res), { estimatedMonthly: 0, note: 'no size info' }));
                continue;
            }
            // Use broad filter by serviceName only to get all VM prices
            const filter = `serviceName eq 'Virtual Machines'`;
            const url = `https://prices.azure.com/api/retail/prices?$filter=${encodeURIComponent(filter)}`;
            try {
                console.log(`Fetching pricing for ${res.name || res.type} with size ${res.size}`);
                console.log(`URL: ${url}`);
                const response = yield (0, node_fetch_1.default)(url);
                const data = yield response.json();
                console.log(`Returned items count: ${data.Items.length}`);
                if (data.Items && data.Items.length > 0) {
                    // Try to find price by matching size (armSkuName) and preferred region
                    let priceItem = data.Items.find((i) => i.armSkuName === res.size && i.armRegionName === preferredRegion);
                    // fallback to any region match by size
                    if (!priceItem) {
                        priceItem = data.Items.find((i) => i.armSkuName === res.size);
                    }
                    // fallback to first item if no size match
                    if (!priceItem) {
                        priceItem = data.Items[0];
                    }
                    const pricePerHour = (priceItem === null || priceItem === void 0 ? void 0 : priceItem.retailPrice) || 0;
                    const estimatedMonthly = pricePerHour * estimatedMonthlyHours;
                    report.push(Object.assign(Object.assign({}, res), { estimatedMonthly, note: `price from region: ${priceItem.armRegionName}, sku: ${priceItem.armSkuName}` }));
                }
                else {
                    report.push(Object.assign(Object.assign({}, res), { estimatedMonthly: 0, note: 'no pricing info found' }));
                }
            }
            catch (error) {
                console.error('Pricing API fetch error:', error);
                report.push(Object.assign(Object.assign({}, res), { estimatedMonthly: 0, note: 'error fetching pricing' }));
            }
        }
        return report;
    });
}
exports.estimateCostsForResources = estimateCostsForResources;
//# sourceMappingURL=pricing.js.map