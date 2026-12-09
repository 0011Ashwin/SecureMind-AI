import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

// Helper to get absolute paths
const rootPath = path.resolve(__dirname, '..');

describe('Project Documentation and PDF Generation Artifacts', () => {
  it('should have the project workflow markdown file', () => {
    const mdPath = path.join(rootPath, 'docs', 'PROJECT_WORKFLOW.md');
    expect(fs.existsSync(mdPath)).toBe(true);
  });

  it('should contain the required sections in the workflow document', () => {
    const mdPath = path.join(rootPath, 'docs', 'PROJECT_WORKFLOW.md');
    if (fs.existsSync(mdPath)) {
      const content = fs.readFileSync(mdPath, 'utf-8');
      expect(content).toContain('Project Workflow');
      expect(content).toContain('Architectural Advantages');
      expect(content).toContain('System Workflow');
    } else {
      throw new Error('Markdown file not found');
    }
  });

  it('should have the PDF generation script', () => {
    const scriptPath = path.join(rootPath, 'scripts', 'generatePDF.js');
    expect(fs.existsSync(scriptPath)).toBe(true);
  });

  it('should reference the correct markdown file in the PDF script', () => {
    const scriptPath = path.join(rootPath, 'scripts', 'generatePDF.js');
    if (fs.existsSync(scriptPath)) {
      const content = fs.readFileSync(scriptPath, 'utf-8');
      expect(content).toContain('PROJECT_WORKFLOW.md');
      expect(content).toContain('puppeteer');
    } else {
      throw new Error('Script file not found');
    }
  });
});