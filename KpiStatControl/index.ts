import { IInputs, IOutputs } from "./generated/ManifestTypes";

export class KpiStatControl implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _container: HTMLDivElement;
    private _kpiContainer: HTMLDivElement;
    private _kpiLabel: HTMLDivElement;
    private _kpiValue: HTMLDivElement;
    private _kpiTrend: HTMLDivElement;
    private _context: ComponentFramework.Context<IInputs>;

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
        
        // Create the main KPI container
        this._kpiContainer = document.createElement("div");
        this._kpiContainer.className = "kpi-stat-container";
        
        // Create the label element
        this._kpiLabel = document.createElement("div");
        this._kpiLabel.className = "kpi-label";
        
        // Create the value element
        this._kpiValue = document.createElement("div");
        this._kpiValue.className = "kpi-value";
        
        // Create the trend element
        this._kpiTrend = document.createElement("div");
        this._kpiTrend.className = "kpi-trend";
        
        // Append elements to the container
        this._kpiContainer.appendChild(this._kpiLabel);
        this._kpiContainer.appendChild(this._kpiValue);
        this._kpiContainer.appendChild(this._kpiTrend);
        
        // Append to the main container
        this._container.appendChild(this._kpiContainer);
    }

    /**
     * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
     */
    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._context = context;
        
        // Debug the entire context parameters first
        console.log("KPI Debug - All parameters:", context.parameters);
        console.log("KPI Debug - kpiValue parameter:", context.parameters.kpiValue);
        console.log("KPI Debug - kpiValue.raw:", context.parameters.kpiValue?.raw);
        console.log("KPI Debug - kpiValue.formatted:", context.parameters.kpiValue?.formatted);
        
        // Get the KPI value
        const kpiValue = context.parameters.kpiValue.raw;
        const kpiLabel = context.parameters.kpiLabel.raw || "KPI";
        const kpiFormat = context.parameters.kpiFormat.raw || "number";
        const showTrend = context.parameters.showTrend.raw || false;
        const trendValue = context.parameters.trendValue.raw;
        const customColor = context.parameters.customColor.raw;
        const backgroundStyle = context.parameters.backgroundStyle?.raw || "gradient";
        const gradientStartColor = context.parameters.gradientStartColor?.raw;
        const gradientEndColor = context.parameters.gradientEndColor?.raw;

        // Debug logging - remove this after testing
        console.log("KPI Debug - Raw value:", kpiValue);
        console.log("KPI Debug - Format:", kpiFormat);
        console.log("KPI Debug - Label:", kpiLabel);

        // Update the label
        this._kpiLabel.textContent = kpiLabel || "KPI";

        // Format and update the value
        if (kpiValue !== null && kpiValue !== undefined) {
            try {
                const formattedValue = this.formatValue(kpiValue, kpiFormat);
                console.log("KPI Debug - Formatted value:", formattedValue);
                this._kpiValue.textContent = formattedValue;
                this._kpiContainer.classList.remove("kpi-stat-loading");
            } catch (error) {
                console.error("KPI Debug - Error formatting value:", error);
                // Fallback to simple string conversion
                this._kpiValue.textContent = `$${kpiValue.toLocaleString()}`;
            }
        } else {
            console.log("KPI Debug - No value received");
            this._kpiValue.textContent = "--";
            this._kpiContainer.classList.add("kpi-stat-loading");
        }

        // Handle trend display
        if (showTrend && trendValue !== null && trendValue !== undefined && kpiValue !== null && kpiValue !== undefined) {
            this.updateTrend(kpiValue, trendValue);
            this._kpiTrend.style.display = "flex";
        } else {
            this._kpiTrend.style.display = "none";
        }

        // Apply styling and height
        const cardHeight = context.parameters.cardHeight?.raw || 280;
        this.applyStyling(customColor, backgroundStyle, gradientStartColor, gradientEndColor, cardHeight);
    }

    /**
     * Formats the KPI value based on the specified format type
     * @param value The numeric value to format
     * @param format The format type (number, currency, percentage)
     * @returns Formatted string representation
     */
    private formatValue(value: number, format: string): string {
        try {
            console.log("KPI Debug - Formatting value:", value, "as", format);
            
            // Use simple fallback formatting first
            let result: string;
            
            switch (format) {
                case "currency":
                    // Simple currency formatting that should always work
                    result = new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD'
                    }).format(value);
                    break;
                
                case "percentage":
                    result = `${(value).toFixed(1)}%`;
                    break;
                
                default: // number
                    result = value.toLocaleString();
                    break;
            }
            
            console.log("KPI Debug - Format result:", result);
            return result;
        } catch (error) {
            console.error("KPI Debug - Formatting error:", error);
            // Ultimate fallback
            return `$${value.toLocaleString()}`;
        }
    }

    /**
     * Updates the trend indicator based on current vs previous values
     * @param currentValue Current KPI value
     * @param previousValue Previous KPI value for comparison
     */
    private updateTrend(currentValue: number, previousValue: number): void {
        const difference = currentValue - previousValue;
        const percentChange = previousValue !== 0 ? (difference / previousValue) * 100 : 0;
        
        // Clear existing classes
        this._kpiTrend.classList.remove("positive", "negative", "neutral");
        
        let trendIcon = "";
        let trendText = "";
        let trendClass = "";
        
        if (difference > 0) {
            trendIcon = "▲";
            trendClass = "positive";
            trendText = `+${Math.abs(percentChange).toFixed(1)}%`;
        } else if (difference < 0) {
            trendIcon = "▼";
            trendClass = "negative";
            trendText = `-${Math.abs(percentChange).toFixed(1)}%`;
        } else {
            trendIcon = "●";
            trendClass = "neutral";
            trendText = "0%";
        }
        
        this._kpiTrend.classList.add(trendClass);
        this._kpiTrend.innerHTML = `<span class="kpi-trend-icon">${trendIcon}</span>${trendText}`;
    }

    /**
     * Applies styling (color theme and background style) to the KPI container
     * @param colorTheme The color theme name
     * @param backgroundStyle The background style preference
     */
    private applyStyling(colorTheme?: string | null, backgroundStyle?: string | null, gradientStartColor?: string | null, gradientEndColor?: string | null, cardHeight?: number): void {
        // Remove existing classes
        const colorClasses = ["custom-red", "custom-green", "custom-blue", "custom-orange", "custom-purple"];
        const backgroundClasses = ["bg-white", "bg-clear"];
        const textColorClasses = ["text-red", "text-green", "text-blue", "text-orange", "text-purple"];
        
        [...colorClasses, ...backgroundClasses, ...textColorClasses].forEach(cls => 
            this._kpiContainer.classList.remove(cls)
        );
        
        const normalizedBackground = backgroundStyle?.toLowerCase().trim() || "gradient";
        const normalizedColor = colorTheme?.toLowerCase().trim();
        
        // Apply background style
        if (normalizedBackground === "white") {
            this._kpiContainer.classList.add("bg-white");
            // For white background, apply text color instead of gradient
            if (normalizedColor && ["red", "green", "blue", "orange", "purple"].includes(normalizedColor)) {
                this._kpiContainer.classList.add(`text-${normalizedColor}`);
            }
        } else if (normalizedBackground === "clear") {
            this._kpiContainer.classList.add("bg-clear");
            // For clear background, apply text color instead of gradient
            if (normalizedColor && ["red", "green", "blue", "orange", "purple"].includes(normalizedColor)) {
                this._kpiContainer.classList.add(`text-${normalizedColor}`);
            }
        } else {
            // Gradient background (default)
            if (gradientStartColor && gradientEndColor) {
                // Use custom gradient colors
                this._kpiContainer.style.background = `linear-gradient(135deg, ${gradientStartColor}, ${gradientEndColor})`;
                // Ensure text is white for custom gradients
                this._kpiContainer.style.color = "white";
            } else if (normalizedColor && colorClasses.includes(`custom-${normalizedColor}`)) {
                // Use predefined gradient colors
                this._kpiContainer.classList.add(`custom-${normalizedColor}`);
            }
        }
        
        // Apply card height
        const height = cardHeight && cardHeight > 0 ? cardHeight : 280;
        this._kpiContainer.style.minHeight = `${height}px`;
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
        // Clean up any resources
        if (this._container && this._kpiContainer) {
            this._container.removeChild(this._kpiContainer);
        }
    }
}
