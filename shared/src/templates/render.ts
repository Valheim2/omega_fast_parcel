import fs from "fs";
import path from "path";

function getTemplatesDir(): string {
    // dist structure: dist/templates after copy; dev: src/templates
    const distDir = path.resolve(__dirname, "../templates");
    if (fs.existsSync(distDir)) return distDir;
    const srcDir = path.resolve(__dirname, "../../src/templates");
    return srcDir;
}

export function renderTemplate(templateName: string, data: Record<string, unknown>): string {
    const templatesDir = getTemplatesDir();
    const templatePath = path.join(templatesDir, `${templateName}.html`);
    if (!fs.existsSync(templatePath)) {
        throw new Error(`TEMPLATE_NOT_FOUND:${templateName}`);
    }
    let html = fs.readFileSync(templatePath, "utf8");
    html = html.replace(/{{\s*([\w.]+)\s*}}/g, (_, key: string) => {
        const value = key.split(".").reduce<any>((acc, k) => (acc ? acc[k] : undefined), data);
        return value == null ? "" : String(value);
    });
    return html;
}


