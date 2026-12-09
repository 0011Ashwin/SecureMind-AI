# Project Workflow & Architectural Advantages

## 1. Executive Summary
The Security Command Center is a cybersecurity copilot leveraging Google Gemini AI for real-time threat detection and log analysis. This document outlines the system's data flow, architectural patterns, and key advantages.

## 2. System Workflow

### 2.1. High-Level Architecture
The application follows a strict separation of concerns, dividing the system into three main layers:
1.  **Presentation Layer (React UI)**: Handles user input, state management, and visual feedback.
2.  **Service Layer (GeminiService)**: Encapsulates AI interactions, prompt engineering, and response parsing.
3.  **AI Infrastructure (Google Gemini)**: Provides reasoning, structured output enforcement, and web grounding.

### 2.2. Data Flow: Phishing Analysis
1.  **User Input**: The user pastes suspicious email or URL content into the `Phishing Analysis Core` tab.
2.  **State Update**: `App.tsx` updates the local state (`isAnalyzing: true`), triggering loading indicators in the UI.
3.  **Service Call**: `handleAnalyze` invokes `geminiService.analyzePhishing(input)`.
4.  **AI Processing**:
    *   The service sends the content to `gemini-3-flash-preview`.
    *   **Prompt Engineering**: The model is instructed to act as a cybersecurity analyst.
    *   **Structured Output**: The `PHISHING_SCHEMA` enforces a JSON response with specific fields (`threat_type`, `risk_level`, etc.).
    *   **Grounding**: The model utilizes `googleSearch` tool to verify threats against live web data, returning `grounding_sources`.
5.  **Response Parsing**: The service parses the JSON response and extracts grounding metadata.
6.  **UI Update**:
    *   The result is displayed in `AnalysisResult` and `RiskIndicator` components.
    *   The analysis is appended to the `history` array.
    *   `localStorage` persists the new history item for offline access and trend analysis.

### 2.3. Data Flow: Log Analysis
1.  **User Input**: The user pastes raw system logs (SSH, Authentication, etc.).
2.  **Service Call**: `geminiService.analyzeLogs(input)` is triggered.
3.  **Deep Reasoning**:
    *   The request is routed to `gemini-3-pro-preview`.
    *   **Thinking Budget**: A `thinkingBudget` of 16,384 tokens is allocated to allow the model to deeply analyze patterns and lateral movements before generating the response.
4.  **Pattern Recognition**: The model identifies brute-force attempts, credential stuffing, or anomalies based on the `LOG_SCHEMA`.
5.  **Output**: A structured JSON object is returned, detailing the `possible_attack` and `recommended_actions`.

## 3. Architectural Advantages

### 3.1. Type Safety & Reliability
*   **Strict Schemas**: By defining `PHISHING_SCHEMA` and `LOG_SCHEMA`, the application guarantees that AI responses are always valid, parseable JSON. This eliminates the need for fragile string matching or error-prone parsing.
*   **End-to-End Typing**: Using TypeScript across `types.ts`, `App.tsx`, and `geminiService.ts` ensures that data structures are consistent from the UI down to the service layer.

### 3.2. Separation of Concerns
*   **Modular UI**: Components like `Dashboard`, `HistoryView`, and `AnalysisResult` are isolated. This allows for independent development and testing of UI features without impacting the core logic.
*   **Encapsulated AI Service**: `GeminiService` is a dedicated class that handles all AI-specific logic. If the underlying AI provider or model changes, only this service needs to be updated, leaving the UI untouched.

### 3.3. Enhanced Explainability
*   **Grounding Sources**: The phishing analyzer returns `grounding_sources` (URLs and titles from web searches). This provides users with verifiable evidence for the AI's conclusions, building trust in the automated risk assessment.
*   **Actionable Insights**: The schemas require `recommended_actions`, ensuring that the output is not just diagnostic but prescriptive, guiding users on how to mitigate risks.

### 3.4. Performance & Caching
*   **Local Persistence**: By storing analysis history in `localStorage`, the app provides instant access to previous scans without re-querying the AI, improving perceived performance and saving API costs.
*   **Model Optimization**: The system intelligently routes simple phishing checks to a faster model (`flash-preview`) and complex log analysis to a deeper model (`pro-preview` with thinking budget), balancing cost and accuracy.

## 4. Technical Specifications
*   **Frontend**: React 18, Vite, TypeScript
*   **Styling**: Tailwind CSS
*   **AI Provider**: Google GenAI SDK
*   **Models**: gemini-3-flash-preview, gemini-3-pro-preview