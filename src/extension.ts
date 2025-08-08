import * as vscode from 'vscode';
import { parseResourcesFromText, estimateCostsForResources } from './pricing';

export function activate(context: vscode.ExtensionContext) {
  console.log('Azure Cost Insights activated');

  const disposable = vscode.commands.registerCommand('azureCostInsights.estimateCosts', async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showErrorMessage('Open an ARM/Bicep/Terraform file to estimate costs.');
      return;
    }

    const text = editor.document.getText();
    vscode.window.withProgress({ location: vscode.ProgressLocation.Notification, title: 'Estimating Azure costs...' }, async (progress) => {
      try {
        progress.report({ message: 'Parsing resources...' });
        const resources = parseResourcesFromText(text);
        if (resources.length === 0) {
          vscode.window.showInformationMessage('No recognizable Azure resources found.');
          return;
        }

        progress.report({ message: `Found ${resources.length} resource(s). Fetching prices...` });
        const report = await estimateCostsForResources(resources);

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
      } catch (err: any) {
        console.error(err);
        vscode.window.showErrorMessage('Error estimating costs: ' + err.message);
      }
    });
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {}
