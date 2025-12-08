import { IInputs, IOutputs } from "./generated/ManifestTypes";

export class OpportunitySummary implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _container: HTMLDivElement;
    private _summaryContainer: HTMLDivElement;
    private _headerElement: HTMLDivElement;
    private _titleElement: HTMLHeadingElement;
    private _periodElement: HTMLParagraphElement;
    private _metricsContainer: HTMLDivElement;
    private _wonMetric: HTMLDivElement;
    private _lostMetric: HTMLDivElement;
    private _openMetric: HTMLDivElement;
    private _context: ComponentFramework.Context<IInputs>;
    private _notifyOutputChanged: () => void;

    constructor() {
        // Constructor logic if needed
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        this._context = context;
        this._notifyOutputChanged = notifyOutputChanged;
        this._container = container;

        this.createSummaryCard();
    }

    private createSummaryCard(): void {
        // Main container
        this._summaryContainer = document.createElement("div");
        this._summaryContainer.className = "opportunity-summary";
        
        // Header section
        this._headerElement = document.createElement("div");
        this._headerElement.className = "opportunity-header";
        
        this._titleElement = document.createElement("h3");
        this._titleElement.className = "opportunity-title";
        this._titleElement.textContent = "Opportunity Summary";
        
        this._periodElement = document.createElement("p");
        this._periodElement.className = "opportunity-period";
        this._periodElement.textContent = "Last 12 Months";
        
        this._headerElement.appendChild(this._titleElement);
        this._headerElement.appendChild(this._periodElement);
        
        // Metrics container
        this._metricsContainer = document.createElement("div");
        this._metricsContainer.className = "opportunity-metrics";
        
        // Create individual metric cards
        this._wonMetric = this.createMetricElement("won");
        this._lostMetric = this.createMetricElement("lost");
        this._openMetric = this.createMetricElement("open");
        
        this._metricsContainer.appendChild(this._wonMetric);
        this._metricsContainer.appendChild(this._lostMetric);
        this._metricsContainer.appendChild(this._openMetric);
        
        // Assemble the card
        this._summaryContainer.appendChild(this._headerElement);
        this._summaryContainer.appendChild(this._metricsContainer);
        
        this._container.appendChild(this._summaryContainer);
    }

    private createMetricElement(type: "won" | "lost" | "open"): HTMLDivElement {
        const metricElement = document.createElement("div");
        metricElement.className = `opportunity-metric ${type}`;
        
        const metricValue = document.createElement("div");
        metricValue.className = "metric-value";
        metricValue.textContent = "0";
        
        const metricLabel = document.createElement("div");
        metricLabel.className = "metric-label";
        
        metricElement.appendChild(metricValue);
        metricElement.appendChild(metricLabel);
        
        return metricElement;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._context = context;

        // Get opportunity values
        const wonOpportunities = context.parameters.wonOpportunities.raw || 0;
        const lostOpportunities = context.parameters.lostOpportunities.raw || 0;
        const openOpportunities = context.parameters.openOpportunities.raw || 0;
        
        // Get labels
        const wonLabel = context.parameters.wonLabel.raw || "WON OPPS";
        const lostLabel = context.parameters.lostLabel.raw || "LOST OPPS";
        const openLabel = context.parameters.openLabel.raw || "OPEN OPPS";
        
        // Get display settings
        const cardTitle = context.parameters.cardTitle.raw || "Opportunity Summary";
        const timePeriodLabel = context.parameters.timePeriodLabel.raw || "Last 12 Months";
        const colorTheme = context.parameters.colorTheme.raw || "green";
        const backgroundStyle = context.parameters.backgroundStyle?.raw || "gradient";
        const cardHeight = context.parameters.cardHeight?.raw || 280;
        
        // Update header
        this._titleElement.textContent = cardTitle;
        this._periodElement.textContent = timePeriodLabel;
        
        // Update metric values and labels
        const wonValueEl = this._wonMetric.querySelector('.metric-value') as HTMLElement;
        const wonLabelEl = this._wonMetric.querySelector('.metric-label') as HTMLElement;
        wonValueEl.textContent = this.formatNumber(wonOpportunities);
        wonLabelEl.textContent = wonLabel;
        
        const lostValueEl = this._lostMetric.querySelector('.metric-value') as HTMLElement;
        const lostLabelEl = this._lostMetric.querySelector('.metric-label') as HTMLElement;
        lostValueEl.textContent = this.formatNumber(lostOpportunities);
        lostLabelEl.textContent = lostLabel;
        
        const openValueEl = this._openMetric.querySelector('.metric-value') as HTMLElement;
        const openLabelEl = this._openMetric.querySelector('.metric-label') as HTMLElement;
        openValueEl.textContent = this.formatNumber(openOpportunities);
        openLabelEl.textContent = openLabel;
        
        // Apply styling and height
        this.applyStyling(colorTheme, backgroundStyle, cardHeight);
        
        // Calculate win rate for additional context
        const totalClosed = wonOpportunities + lostOpportunities;
        const winRate = totalClosed > 0 ? ((wonOpportunities / totalClosed) * 100).toFixed(1) : 0;
        
        // Debug logging
        console.log("=== Opportunity Summary Debug Info ===");
        console.log("Opportunities:", { won: wonOpportunities, lost: lostOpportunities, open: openOpportunities });
        console.log("Win Rate:", `${winRate}%`);
        console.log("Total Closed:", totalClosed);
        console.log("Labels:", { wonLabel, lostLabel, openLabel });
    }

    private formatNumber(value: number): string {
        if (value === null || value === undefined) {
            return "0";
        }
        
        // Format large numbers with commas
        return value.toLocaleString();
    }

    private applyStyling(colorTheme?: string | null, backgroundStyle?: string | null, cardHeight?: number): void {
        // Remove existing style classes
        const themeClasses = ["theme-blue", "theme-green", "theme-orange", "theme-purple", "theme-red"];
        const backgroundClasses = ["bg-white", "bg-clear"];
        
        [...themeClasses, ...backgroundClasses].forEach(cls => 
            this._summaryContainer.classList.remove(cls)
        );
        
        // Apply background style
        const normalizedBackground = backgroundStyle?.toLowerCase().trim() || "gradient";
        if (normalizedBackground === "white") {
            this._summaryContainer.classList.add("bg-white");
        } else if (normalizedBackground === "clear") {
            this._summaryContainer.classList.add("bg-clear");
        }
        
        // Apply color theme
        const normalizedTheme = colorTheme?.toLowerCase().trim() || "green";
        if (themeClasses.includes(`theme-${normalizedTheme}`)) {
            this._summaryContainer.classList.add(`theme-${normalizedTheme}`);
        } else {
            this._summaryContainer.classList.add("theme-green"); // Default theme for opportunities
        }
        
        // Apply card height
        const height = cardHeight && cardHeight > 0 ? cardHeight : 280;
        this._summaryContainer.style.minHeight = `${height}px`;
    }

    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // Cleanup logic if needed
    }
}