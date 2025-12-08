import { IInputs, IOutputs } from "./generated/ManifestTypes";

export class EngagementScorecard implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    
    private _container: HTMLDivElement;
    private _scorecardContainer: HTMLDivElement;
    private _scorecardHeader: HTMLDivElement;
    private _scorecardTitle: HTMLHeadingElement;
    private _scoreSection: HTMLDivElement;
    private _scoreValue: HTMLDivElement;
    private _scoreLabel: HTMLDivElement;
    private _metricsSection: HTMLDivElement;
    private _metric1Element: HTMLDivElement;
    private _metric2Element: HTMLDivElement;
    private _metric3Element: HTMLDivElement;

    /**
     * Empty constructor.
     */
    constructor() {
        // Empty
    }

    /**
     * Used to initialize the control instance. Controls can kick off remote server calls and other initialization actions here.
     * Data-set values are not initialized here, use updateView.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to property names defined in the manifest, as well as utility functions.
     * @param notifyOutputChanged A callback method to alert the framework that the control has new outputs ready to be retrieved asynchronously.
     * @param state A piece of data that persists in one session for a single user. Can be set at any point in a controls life cycle by calling 'setControlState' in the Mode interface.
     * @param container If a control is marked control-type='standard', it will receive an empty div element within which it can render its content.
     */
    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary,
        container: HTMLDivElement
    ): void {
        this._container = container;
        
        // Create main scorecard container
        this._scorecardContainer = document.createElement("div");
        this._scorecardContainer.className = "engagement-scorecard";
        
        // Create header section
        this._scorecardHeader = document.createElement("div");
        this._scorecardHeader.className = "scorecard-header";
        
        this._scorecardTitle = document.createElement("h3");
        this._scorecardTitle.className = "scorecard-title";
        
        this._scorecardHeader.appendChild(this._scorecardTitle);
        
        // Create score section (main display)
        this._scoreSection = document.createElement("div");
        this._scoreSection.className = "score-section";
        
        this._scoreValue = document.createElement("div");
        this._scoreValue.className = "score-value";
        
        this._scoreLabel = document.createElement("div");
        this._scoreLabel.className = "score-label";
        this._scoreLabel.textContent = "Overall Score";
        
        this._scoreSection.appendChild(this._scoreValue);
        this._scoreSection.appendChild(this._scoreLabel);
        
        // Create metrics section (three smaller displays)
        this._metricsSection = document.createElement("div");
        this._metricsSection.className = "metrics-section";
        
        // Create individual metric elements
        this._metric1Element = this.createMetricElement("metric1");
        this._metric2Element = this.createMetricElement("metric2");
        this._metric3Element = this.createMetricElement("metric3");
        
        this._metricsSection.appendChild(this._metric1Element);
        this._metricsSection.appendChild(this._metric2Element);
        this._metricsSection.appendChild(this._metric3Element);
        
        // Assemble the scorecard
        this._scorecardContainer.appendChild(this._scorecardHeader);
        this._scorecardContainer.appendChild(this._scoreSection);
        this._scorecardContainer.appendChild(this._metricsSection);
        
        // Add to main container
        this._container.appendChild(this._scorecardContainer);
    }

    /**
     * Creates a metric element
     * @param metricType The type of metric (metric1, metric2, metric3)
     * @returns HTMLDivElement
     */
    private createMetricElement(metricType: string): HTMLDivElement {
        const metricElement = document.createElement("div");
        metricElement.className = `metric-item ${metricType}`;
        
        const metricValue = document.createElement("div");
        metricValue.className = "metric-value";
        metricValue.textContent = "0";
        
        const metricLabel = document.createElement("div");
        metricLabel.className = "metric-label";
        
        metricElement.appendChild(metricValue);
        metricElement.appendChild(metricLabel);
        
        return metricElement;
    }

    /**
     * Calculates the engagement score based on the selected method
     * @param metric1 First metric value
     * @param metric2 Second metric value
     * @param metric3 Third metric value
     * @param method Scoring method (weighted, average, sum)
     * @param weight1 Weight for first metric
     * @param weight2 Weight for second metric
     * @param weight3 Weight for third metric
     * @returns Calculated score
     */
    private calculateScore(
        metric1: number, 
        metric2: number, 
        metric3: number,
        method: string,
        weight1 = 0.4,
        weight2 = 0.3,
        weight3 = 0.3
    ): number {
        // Handle null/undefined values
        const m1 = metric1 || 0;
        const m2 = metric2 || 0;
        const m3 = metric3 || 0;
        
        switch (method) {
            case "weighted": {
                // Normalize weights to ensure they sum to 1
                const totalWeight = weight1 + weight2 + weight3;
                const normalizedW1 = weight1 / totalWeight;
                const normalizedW2 = weight2 / totalWeight;
                const normalizedW3 = weight3 / totalWeight;
                
                return (m1 * normalizedW1) + (m2 * normalizedW2) + (m3 * normalizedW3);
            }
                
            case "average": {
                return (m1 + m2 + m3) / 3;
            }
                
            case "sum": {
                return m1 + m2 + m3;
            }
                
            default: {
                return (m1 + m2 + m3) / 3; // Default to average
            }
        }
    }

    /**
     * Formats numbers for display
     * @param value The number to format
     * @param format The format type (number or percentage)
     * @returns Formatted string
     */
    private formatNumber(value: number, format = "number"): string {
        if (value === null || value === undefined || isNaN(value)) {
            return "0";
        }
        
        switch (format) {
            case "percentage":
                return `${Math.round(value)}%`;
            default:
                return new Intl.NumberFormat('en-US').format(Math.round(value));
        }
    }

    /**
     * Applies styling based on theme and background preferences
     * @param colorTheme The color theme
     * @param backgroundStyle The background style preference
     */
    private applyStyling(colorTheme?: string | null, backgroundStyle?: string | null, cardHeight?: number): void {
        // Remove existing style classes
        const themeClasses = ["theme-blue", "theme-green", "theme-orange", "theme-purple", "theme-red"];
        const backgroundClasses = ["bg-white", "bg-clear"];
        
        [...themeClasses, ...backgroundClasses].forEach(cls => 
            this._scorecardContainer.classList.remove(cls)
        );
        
        // Apply background style
        const normalizedBackground = backgroundStyle?.toLowerCase().trim() || "gradient";
        if (normalizedBackground === "white") {
            this._scorecardContainer.classList.add("bg-white");
        } else if (normalizedBackground === "clear") {
            this._scorecardContainer.classList.add("bg-clear");
        }
        
        // Apply color theme
        const normalizedTheme = colorTheme?.toLowerCase().trim() || "blue";
        if (themeClasses.includes(`theme-${normalizedTheme}`)) {
            this._scorecardContainer.classList.add(`theme-${normalizedTheme}`);
        } else {
            this._scorecardContainer.classList.add("theme-blue"); // Default theme
        }
        
        // Apply card height
        const height = cardHeight && cardHeight > 0 ? cardHeight : 280;
        this._scorecardContainer.style.minHeight = `${height}px`;
    }

    /**
     * Gets the score level description based on the calculated score
     * @param score The calculated score
     * @param method The scoring method used
     * @returns Score level description
     */
    private getScoreLevel(score: number, method: string): string {
        if (method === "percentage" || (method === "weighted" && score <= 100)) {
            if (score >= 90) return "Excellent";
            if (score >= 75) return "Good";
            if (score >= 50) return "Fair";
            return "Needs Improvement";
        }
        
        // For other scoring methods, use relative ranges
        if (score >= 80) return "High";
        if (score >= 50) return "Medium";
        return "Low";
    }

    /**
     * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
     */
    public updateView(context: ComponentFramework.Context<IInputs>): void {
        // Get metric values
        const metric1Value = context.parameters.metric1Value.raw || 0;
        const metric2Value = context.parameters.metric2Value.raw || 0;
        const metric3Value = context.parameters.metric3Value.raw || 0;
        
        // Get labels
        const metric1Label = context.parameters.metric1Label.raw || "Interactions";
        const metric2Label = context.parameters.metric2Label.raw || "Response Rate";
        const metric3Label = context.parameters.metric3Label.raw || "Satisfaction";
        
        // Get scoring settings
        const scoringMethod = context.parameters.scoringMethod.raw || "weighted";
        const metric1Weight = context.parameters.metric1Weight.raw || 0.4;
        const metric2Weight = context.parameters.metric2Weight.raw || 0.3;
        const metric3Weight = context.parameters.metric3Weight.raw || 0.3;
        
        // Get display settings
        const scorecardTitle = context.parameters.scorecardTitle.raw || "Engagement Score";
        const scoreFormat = context.parameters.scoreFormat.raw || "number";
        const colorTheme = context.parameters.colorTheme.raw || "blue";
        const backgroundStyle = context.parameters.backgroundStyle?.raw || "gradient";
        
        // Update scorecard title
        this._scorecardTitle.textContent = scorecardTitle;
        
        // Calculate the engagement score
        const calculatedScore = this.calculateScore(
            metric1Value, 
            metric2Value, 
            metric3Value, 
            scoringMethod,
            metric1Weight,
            metric2Weight,
            metric3Weight
        );
        
        // Update score display
        this._scoreValue.textContent = this.formatNumber(calculatedScore, scoreFormat);
        
        // Update score level indicator
        const scoreLevel = this.getScoreLevel(calculatedScore, scoreFormat);
        this._scoreLabel.textContent = `Overall Score - ${scoreLevel}`;
        
        // Update individual metrics
        const metric1ValueEl = this._metric1Element.querySelector('.metric-value') as HTMLElement;
        const metric1LabelEl = this._metric1Element.querySelector('.metric-label') as HTMLElement;
        metric1ValueEl.textContent = this.formatNumber(metric1Value);
        metric1LabelEl.textContent = metric1Label;
        
        const metric2ValueEl = this._metric2Element.querySelector('.metric-value') as HTMLElement;
        const metric2LabelEl = this._metric2Element.querySelector('.metric-label') as HTMLElement;
        metric2ValueEl.textContent = this.formatNumber(metric2Value);
        metric2LabelEl.textContent = metric2Label;
        
        const metric3ValueEl = this._metric3Element.querySelector('.metric-value') as HTMLElement;
        const metric3LabelEl = this._metric3Element.querySelector('.metric-label') as HTMLElement;
        metric3ValueEl.textContent = this.formatNumber(metric3Value);
        metric3LabelEl.textContent = metric3Label;
        
        // Apply styling and height
        const cardHeight = context.parameters.cardHeight?.raw ?? 280;
        this.applyStyling(colorTheme, backgroundStyle, cardHeight);
        
        // Enhanced debug logging
        console.log("=== Engagement Scorecard Debug Info ===");
        console.log("Raw parameter values:");
        console.log("- metric1Value.raw:", context.parameters.metric1Value.raw);
        console.log("- metric2Value.raw:", context.parameters.metric2Value.raw); 
        console.log("- metric3Value.raw:", context.parameters.metric3Value.raw);
        console.log("Processed values:", { metric1Value, metric2Value, metric3Value });
        console.log("Scoring method:", scoringMethod);
        console.log("Weights:", { metric1Weight, metric2Weight, metric3Weight });
        console.log("Calculated Score:", calculatedScore);
        
        // Check if all values are zero (might indicate rollup not calculated)
        if (metric1Value === 0 && metric2Value === 0 && metric3Value === 0) {
            console.warn("⚠️ All metric values are 0 - this might indicate:");
            console.warn("  1. Rollup fields haven't been calculated yet");
            console.warn("  2. Data fields are empty/null");
            console.warn("  3. Fields are not properly bound to data");
        }
    }

    /**
     * It is called by the framework prior to a control receiving new data.
     * @returns an object based on nomenclature defined in manifest, expecting object[s] for property marked as "bound" or "output"
     */
    public getOutputs(): IOutputs {
        return {};
    }

    /**
     * Called when the control is to be removed from the DOM tree. Controls should use this call for cleanup.
     * i.e. cancelling any pending remote calls, removing listeners, etc.
     */
    public destroy(): void {
        if (this._container && this._scorecardContainer) {
            this._container.removeChild(this._scorecardContainer);
        }
    }
}