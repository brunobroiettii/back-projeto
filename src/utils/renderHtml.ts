import { readFileSync } from 'fs';

// Função para ler o conteúdo do arquivo HTML
export function readHtmlFile(filePath: string): string {
    return readFileSync(filePath, 'utf-8');
}