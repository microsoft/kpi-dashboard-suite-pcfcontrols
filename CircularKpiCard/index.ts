import {IInputs, IOutputs} from "./generated/ManifestTypes";

export class CircularKpiCard implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _context: ComponentFramework.Context<IInputs>;
    private _container: HTMLDivElement;
    private _cardContainer: HTMLDivElement;
    private _titleElement: HTMLDivElement;
    private _progressContainer: HTMLDivElement;
    private _progressSvg: SVGSVGElement;
    private _progressCircle: SVGCircleElement;
    private _centerValue: HTMLDivElement;
    private _activityBreakdown: HTMLDivElement;
    private _actionButton: HTMLAnchorElement;
    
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
        this._context = context;
        this._container = container;
        
        // Create the main card container
        this._cardContainer = document.createElement("div");
        this._cardContainer.className = "circular-kpi-card";
        
        // Create card title
        this._titleElement = document.createElement("div");
        this._titleElement.className = "card-title";
        
        // Create circular progress container
        this._progressContainer = document.createElement("div");
        this._progressContainer.className = "circular-progress-container";
        
        // Create SVG for circular progress
        this._progressSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        this._progressSvg.setAttribute("class", "progress-circle");
        this._progressSvg.setAttribute("viewBox", "0 0 120 120");
        
        // Background circle (track)
        const backgroundCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        backgroundCircle.setAttribute("class", "progress-track");
        backgroundCircle.setAttribute("cx", "60");
        backgroundCircle.setAttribute("cy", "60");
        backgroundCircle.setAttribute("r", "56");
        
        // Progress circle
        this._progressCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        this._progressCircle.setAttribute("class", "progress-bar");
        this._progressCircle.setAttribute("cx", "60");
        this._progressCircle.setAttribute("cy", "60");
        this._progressCircle.setAttribute("r", "56");
        
        // Calculate circumference for progress animation
        const circumference = 2 * Math.PI * 56;
        this._progressCircle.style.strokeDasharray = `${circumference}`;
        this._progressCircle.style.strokeDashoffset = `${circumference}`;
        
        // Append circles to SVG
        this._progressSvg.appendChild(backgroundCircle);
        this._progressSvg.appendChild(this._progressCircle);
        
        // Create center value display
        this._centerValue = document.createElement("div");
        this._centerValue.className = "center-value";
        this._centerValue.innerHTML = `
            <div class="main-value">0</div>
            <div class="value-label">Value</div>
        `;
        
        // Append SVG and center value to progress container
        this._progressContainer.appendChild(this._progressSvg);
        this._progressContainer.appendChild(this._centerValue);
        
        // Create activity breakdown
        this._activityBreakdown = document.createElement("div");
        this._activityBreakdown.className = "activity-breakdown";
        
        // Create action button (similar to Salesforce "View" buttons)
        this._actionButton = document.createElement("a");
        this._actionButton.className = "action-button";
        this._actionButton.href = "#";
        this._actionButton.textContent = "View Details";
        
        // Append all elements to card container
        this._cardContainer.appendChild(this._titleElement);
        this._cardContainer.appendChild(this._progressContainer);
        this._cardContainer.appendChild(this._activityBreakdown);
        this._cardContainer.appendChild(this._actionButton);
        
        // Append card to main container
        this._container.appendChild(this._cardContainer);
    }

    /**
     * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
     */
    public updateView(context: ComponentFramework.Context<IInputs>): void {
        // Update title
        const title = context.parameters.cardTitle?.raw || "KPI Card";
        this._titleElement.textContent = title;
        
        // Get values
        const currentValue = context.parameters.currentValue?.raw || 0;
        const targetValue = context.parameters.targetValue?.raw;
        const progressPercentage = context.parameters.progressPercentage?.raw;
        const displayFormat = context.parameters.displayFormat?.raw || "number";
        
        // Calculate progress
        let progress = 0;
        if (progressPercentage !== null && progressPercentage !== undefined) {
            progress = Math.min(Math.max(progressPercentage, 0), 100);
        } else if (targetValue && targetValue > 0) {
            progress = Math.min(Math.max((currentValue / targetValue) * 100, 0), 100);
        }
        
        // Update center value
        const formattedValue = this.formatValue(currentValue, displayFormat);
        const mainValueElement = this._centerValue.querySelector(".main-value") as HTMLElement;
        const valueLabelElement = this._centerValue.querySelector(".value-label") as HTMLElement;
        
        if (mainValueElement) {
            mainValueElement.textContent = formattedValue;
        }
        if (valueLabelElement) {
            valueLabelElement.textContent = this.getValueLabel(displayFormat);
        }
        
        // Update progress circle
        this.updateProgress(progress);
        
        // Update activity breakdown
        this.updateActivityBreakdown(context);
        
        // Apply styling
        this.applyStyling(context);
    }

    /**
     * Updates the circular progress indicator
     * @param percentage Progress percentage (0-100)
     */
    private updateProgress(percentage: number): void {
        const circumference = 2 * Math.PI * 56;
        const offset = circumference - (percentage / 100) * circumference;
        
        this._progressCircle.style.strokeDashoffset = `${offset}`;
        this._progressCircle.classList.add("animated");
        
        // Add CSS custom property for animation
        this._progressCircle.style.setProperty("--progress", `${(percentage / 100) * circumference}`);
    }

    /**
     * Updates the activity breakdown section
     */
    private updateActivityBreakdown(context: ComponentFramework.Context<IInputs>): void {
        const showActivityBreakdown = context.parameters.showActivityBreakdown?.raw !== false;
        
        if (!showActivityBreakdown) {
            this._activityBreakdown.style.display = "none";
            return;
        }
        
        this._activityBreakdown.style.display = "flex";
        this._activityBreakdown.innerHTML = "";
        
        // Activity 1
        const activityType1 = context.parameters.activityType1?.raw;
        const activityCount1 = context.parameters.activityCount1?.raw;
        const activityColor1 = context.parameters.activityColor1?.raw || "#4CAF50";
        
        if (activityType1 && activityCount1 !== null && activityCount1 !== undefined) {
            const activity1 = this.createActivityItem(activityType1, activityCount1, activityColor1);
            this._activityBreakdown.appendChild(activity1);
        }
        
        // Activity 2
        const activityType2 = context.parameters.activityType2?.raw;
        const activityCount2 = context.parameters.activityCount2?.raw;
        const activityColor2 = context.parameters.activityColor2?.raw || "#2196F3";
        
        if (activityType2 && activityCount2 !== null && activityCount2 !== undefined) {
            const activity2 = this.createActivityItem(activityType2, activityCount2, activityColor2);
            this._activityBreakdown.appendChild(activity2);
        }
    }

    /**
     * Creates an activity breakdown item element
     */
    private createActivityItem(type: string, count: number, color: string): HTMLDivElement {
        const item = document.createElement("div");
        item.className = "activity-item";
        
        item.innerHTML = `
            <div class="activity-dot" style="background-color: ${color}"></div>
            <span class="activity-text">${type}</span>
            <span class="activity-count">${count}</span>
        `;
        
        return item;
    }

    /**
     * Applies styling based on configuration
     */
    private applyStyling(context: ComponentFramework.Context<IInputs>): void {
        // Card height
        const cardHeight = context.parameters.cardHeight?.raw || 280;
        this._cardContainer.style.minHeight = `${cardHeight}px`;
        
        // Colors
        const primaryColor = context.parameters.primaryColor?.raw || "#1976D2";
        const backgroundColor = context.parameters.backgroundColor?.raw || "#FFFFFF";
        
        this._cardContainer.style.backgroundColor = backgroundColor;
        this._progressCircle.style.stroke = primaryColor;
        
        // Update action button color
        this._actionButton.style.borderColor = primaryColor;
        this._actionButton.style.color = primaryColor;
        
        // Add theme class based on primary color
        const themeClass = this.getThemeClass(primaryColor);
        this._cardContainer.className = `circular-kpi-card ${themeClass}`;
    }

    /**
     * Formats a numeric value based on the specified format type
     */
    private formatValue(value: number, format: string): string {
        switch (format?.toLowerCase()) {
            case "currency":
                return new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0
                }).format(value);
                
            case "percentage":
                return `${value.toFixed(1)}%`;
                
            case "number":
            default:
                if (value >= 1000000) {
                    return `${(value / 1000000).toFixed(1)}M`;
                } else if (value >= 1000) {
                    return `${(value / 1000).toFixed(1)}K`;
                }
                return value.toFixed(0);
        }
    }

    /**
     * Gets the appropriate value label based on format
     */
    private getValueLabel(format: string): string {
        switch (format?.toLowerCase()) {
            case "currency":
                return "Revenue";
            case "percentage":
                return "Rate";
            case "number":
            default:
                return "Count";
        }
    }

    /**
     * Gets CSS theme class based on color
     */
    private getThemeClass(color: string): string {
        const colorLower = color.toLowerCase();
        
        if (colorLower.includes("green") || colorLower === "#4caf50") return "theme-green";
        if (colorLower.includes("red") || colorLower === "#f44336") return "theme-red";
        if (colorLower.includes("orange") || colorLower === "#ff9800") return "theme-orange";
        if (colorLower.includes("purple") || colorLower === "#9c27b0") return "theme-purple";
        
        return "theme-blue"; // default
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
        // Cleanup if needed
    }
}