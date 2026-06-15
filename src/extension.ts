import * as vscode from 'vscode';
import axios from 'axios';

export function activate(context: vscode.ExtensionContext) {

    let disposable = vscode.commands.registerCommand('ai-debug-agent.run', async () => {

        const input = await vscode.window.showInputBox({
            prompt: "Paste your error here"
        });

        if (!input) return;

        try {
            const response = await axios.post("http://127.0.0.1:8000/debug", {
                input: input
            });

const panel = vscode.window.createWebviewPanel(
    'aiDebugger',
    'AI Debugger',
    vscode.ViewColumn.Beside,
    {}
);

panel.webview.html = `
    <html>
    <body style="font-family: sans-serif; padding: 10px;">
        <h2>🛠 AI Debug Result</h2>
        <pre>${response.data.output}</pre>
    </body>
    </html>
`;
        } catch (error) {
            vscode.window.showErrorMessage("Failed to connect to AI Debugger API");
        }
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}