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
exports.deactivate = exports.activate = void 0;
const vscode = require("vscode");
const pricing_1 = require("./pricing");
function activate(context) {
    console.log('Azure Cost Insights activated');
    const disposable = vscode.commands.registerCommand('azureCostInsights.estimateCosts', () => __awaiter(this, void 0, void 0, function* () {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage('Open an ARM/Bicep/Terraform file to estimate costs.');
            return;
        }
        const text = editor.document.getText();
        vscode.window.withProgress({ location: vscode.ProgressLocation.Notification, title: 'Estimating Azure costs...' }, (progress) => __awaiter(this, void 0, void 0, function* () {
            try {
                progress.report({ message: 'Parsing resources...' });
                const resources = (0, pricing_1.parseResourcesFromText)(text);
                if (resources.length === 0) {
                    vscode.window.showInformationMessage('No recognizable Azure resources found.');
                    return;
                }
                progress.report({ message: `Found ${resources.length} resource(s). Fetching prices...` });
                const report = yield (0, pricing_1.estimateCostsForResources)(resources);
                const total = report.reduce((s, r) => s + (r.estimatedMonthly || 0), 0);
                const lines = [`Azure Cost Insights — Estimated monthly cost: $${total.toFixed(2)}`];
                report.forEach(r => {
                    lines.push(`${r.name || r.type} — $${(r.estimatedMonthly || 0).toFixed(2)} (${r.note || 'estimate'})`);
                });
                const oc = vscode.window.createOutputChannel('Azure Cost Insights');
                oc.clear();
                oc.appendLine(lines.join('\n'));
                oc.show(true);
                vscode.window.showInformationMessage(`Estimated monthly cost: $${total.toFixed(2)} — details in 'Azure Cost Insights' output.`);
            }
            catch (err) {
                console.error(err);
                vscode.window.showErrorMessage('Error estimating costs: ' + err.message);
            }
        }));
    }));
    context.subscriptions.push(disposable);
}
exports.activate = activate;
function deactivate() { }
exports.deactivate = deactivate;
//# sourceMappingURL=extension.js.map