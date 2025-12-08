import { IInputs, IOutputs } from "./generated/ManifestTypes";

export class PipelineAttainment implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _container: HTMLDivElement;
    private _context: ComponentFramework.Context<IInputs>;
    private _notifyOutputChanged: () => void;

    /**
     * Used to initialize the control instance. Controls can kick off remote server calls and other initialization actions here.
     * Data-set values are not initialized here, use updateView.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to property names defined in the manifest, as well as utility functions.
     * @param notifyOutputChanged A callback method to alert the framework that the control has new outputs ready to be retrieved asynchronously.
     * @param state A piece of data that persists in one session for a single user. Can be set at any point in a controls life cycle by calling 'setControlState' in the Mode interface.
     * @param container If a control is marked control-type='standard', it will receive an empty div element within which it can render its content.
     */
    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        this._context = context;
        this._container = container;
        this._notifyOutputChanged = notifyOutputChanged;
        
        // Initialize the container
        this.renderControl();
    }

    /**
     * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
     */
    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._context = context;
        this.renderControl();
    }

    /**
     * Renders the Pipeline Attainment control
     */
    private renderControl(): void {
        // Clear existing content
        this._container.innerHTML = '';

        // Get property values
        const boundGoalAmount = this._context.parameters.goalAmount.raw;
        const staticGoalAmount = this._context.parameters.staticGoalAmount.raw || 0;
        const goalAmount = boundGoalAmount !== null && boundGoalAmount !== undefined ? boundGoalAmount : staticGoalAmount;
        const revenueAmount = this._context.parameters.revenueAmount.raw || 0;
        const boundPeriodLabel = this._context.parameters.periodLabel.raw;
        const staticPeriodLabel = this._context.parameters.staticPeriodLabel.raw || "";
        const periodLabel = boundPeriodLabel !== null && boundPeriodLabel !== undefined && boundPeriodLabel !== "" 
            ? boundPeriodLabel 
            : (staticPeriodLabel || "Current Period");
        const themeColor = this._context.parameters.themeColor.raw || "Blue";
        const customColor = this._context.parameters.customColor.raw || "";
        const cardHeight = this._context.parameters.cardHeight.raw || 150;

        console.log('Pipeline Attainment Debug:', {
            boundGoalAmount,
            staticGoalAmount,
            goalAmount,
            revenueAmount,
            boundPeriodLabel,
            staticPeriodLabel,
            periodLabel,
            themeColor,
            customColor,
            cardHeight
        });

        // Calculate metrics
        const attainmentPercentage = goalAmount > 0 ? (revenueAmount / goalAmount) * 100 : 0;
        const remainingAmount = Math.max(0, goalAmount - revenueAmount);

        // Create main container
        const mainContainer = document.createElement('div');
        mainContainer.className = 'pipeline-attainment-container';
        
        // Apply theme
        this.applyStyling(mainContainer, themeColor, customColor, cardHeight);

        // Create header section
        const headerSection = document.createElement('div');
        headerSection.className = 'attainment-header';

        const periodLabelDiv = document.createElement('div');
        periodLabelDiv.className = 'period-label';
        periodLabelDiv.textContent = periodLabel;
        headerSection.appendChild(periodLabelDiv);

        const attainmentPercentageDiv = document.createElement('div');
        attainmentPercentageDiv.className = 'attainment-percentage';
        attainmentPercentageDiv.textContent = this.formatPercentage(attainmentPercentage);
        headerSection.appendChild(attainmentPercentageDiv);

        const attainmentLabelDiv = document.createElement('div');
        attainmentLabelDiv.className = 'attainment-label';
        attainmentLabelDiv.textContent = 'Goal Attainment';
        headerSection.appendChild(attainmentLabelDiv);

        mainContainer.appendChild(headerSection);

        // Create metrics grid
        const metricsGrid = document.createElement('div');
        metricsGrid.className = 'metrics-grid';

        // Goal Amount
        const goalMetric = this.createMetricItem('Goal Amount', this.formatNumber(goalAmount));
        metricsGrid.appendChild(goalMetric);

        // Revenue Amount
        const revenueMetric = this.createMetricItem('Revenue', this.formatNumber(revenueAmount));
        metricsGrid.appendChild(revenueMetric);

        // Remaining Amount (full width)
        const remainingMetric = this.createMetricItem('Remaining', this.formatNumber(remainingAmount));
        remainingMetric.className += ' remaining-amount';
        metricsGrid.appendChild(remainingMetric);

        mainContainer.appendChild(metricsGrid);
        this._container.appendChild(mainContainer);
    }

    /**
     * Creates a metric item element
     */
    private createMetricItem(label: string, value: string): HTMLDivElement {
        const metricItem = document.createElement('div');
        metricItem.className = 'metric-item';

        const metricLabel = document.createElement('div');
        metricLabel.className = 'metric-label';
        metricLabel.textContent = label;
        metricItem.appendChild(metricLabel);

        const metricValue = document.createElement('div');
        metricValue.className = 'metric-value';
        metricValue.textContent = value;
        metricItem.appendChild(metricValue);

        return metricItem;
    }

    /**
     * Applies styling based on theme and custom color
     */
    private applyStyling(container: HTMLDivElement, themeColor: string, customColor: string, cardHeight: number): void {
        // Set card height
        container.style.height = `${cardHeight}px`;
        
        // Apply theme class
        const themeClass = `theme-${themeColor.toLowerCase()}`;
        container.classList.add(themeClass);

        // Apply custom color if specified
        if (themeColor === "Custom" && customColor) {
            const color = customColor.startsWith('#') ? customColor : `#${customColor}`;
            // Create a gradient with the custom color
            const lighterColor = this.lightenColor(color, 20);
            container.style.background = `linear-gradient(135deg, ${color} 0%, ${lighterColor} 100%)`;
        }
    }

    /**
     * Lightens a hex color by a percentage
     */
    private lightenColor(color: string, percent: number): string {
        const num = parseInt(color.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) + amt;
        const B = (num >> 8 & 0x00FF) + amt;
        const G = (num & 0x0000FF) + amt;
        return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 + (B < 255 ? B < 1 ? 0 : B : 255) * 0x100 + (G < 255 ? G < 1 ? 0 : G : 255)).toString(16).slice(1);
    }

    /**
     * Formats a number based on its type and value
     */
    private formatNumber(value: number): string {
        if (value === 0) return '0';
        
        // Check if the value looks like currency (large numbers)
        if (Math.abs(value) >= 1000) {
            const formatter = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
            });
            return formatter.format(value);
        } else {
            // Format as regular number for smaller values
            const formatter = new Intl.NumberFormat('en-US', {
                minimumFractionDigits: 0,
                maximumFractionDigits: 2
            });
            return formatter.format(value);
        }
    }

    /**
     * Formats a number as currency (backwards compatibility)
     */
    private formatCurrency(value: number): string {
        return this.formatNumber(value);
    }

    /**
     * Formats a number as percentage
     */
    private formatPercentage(value: number): string {
        if (value === 0) return '0%';
        
        return `${Math.round(value)}%`;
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
        // Add code to cleanup control if necessary
    }
}