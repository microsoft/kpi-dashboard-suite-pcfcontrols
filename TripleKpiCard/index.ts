import { IInputs, IOutputs } from "./generated/ManifestTypes";

export class TripleKpiCard implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    
    private _container: HTMLDivElement;
    private _cardContainer: HTMLDivElement;
    private _cardHeader: HTMLDivElement;
    private _cardTitle: HTMLHeadingElement;
    private _cardSubtitle: HTMLParagraphElement;
    private _metricsContainer: HTMLDivElement;
    private _phoneCallsItem: HTMLDivElement;
    private _emailsItem: HTMLDivElement;
    private _meetingsItem: HTMLDivElement;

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
        
        // Create main card container
        this._cardContainer = document.createElement("div");
        this._cardContainer.className = "triple-kpi-card";
        
        // Create card header
        this._cardHeader = document.createElement("div");
        this._cardHeader.className = "card-header";
        
        this._cardTitle = document.createElement("h3");
        this._cardTitle.className = "card-title";
        
        this._cardSubtitle = document.createElement("p");
        this._cardSubtitle.className = "card-subtitle";
        this._cardSubtitle.textContent = "Last 90 Days";
        
        this._cardHeader.appendChild(this._cardTitle);
        this._cardHeader.appendChild(this._cardSubtitle);
        
        // Create metrics container
        this._metricsContainer = document.createElement("div");
        this._metricsContainer.className = "kpi-metrics";
        
        // Create phone calls KPI item
        this._phoneCallsItem = this.createKpiItem("phone-calls");
        
        // Create emails KPI item
        this._emailsItem = this.createKpiItem("emails");
        
        // Create meetings KPI item  
        this._meetingsItem = this.createKpiItem("meetings");
        
        // Append all items to metrics container
        this._metricsContainer.appendChild(this._phoneCallsItem);
        this._metricsContainer.appendChild(this._emailsItem);
        this._metricsContainer.appendChild(this._meetingsItem);
        
        // Assemble the card
        this._cardContainer.appendChild(this._cardHeader);
        this._cardContainer.appendChild(this._metricsContainer);
        
        // Add to main container
        this._container.appendChild(this._cardContainer);
    }

    /**
     * Creates a KPI item element
     * @param type The type of KPI (phone-calls, emails, meetings)
     * @returns HTMLDivElement
     */
    private createKpiItem(type: string): HTMLDivElement {
        const item = document.createElement("div");
        item.className = `kpi-item ${type}`;
        
        const label = document.createElement("span");
        label.className = "kpi-label";
        
        const value = document.createElement("span");
        value.className = "kpi-value";
        value.textContent = "0";
        
        item.appendChild(label);
        item.appendChild(value);
        
        return item;
    }

    /**
     * Formats numbers with appropriate separators
     * @param value The number to format
     * @returns Formatted string
     */
    private formatNumber(value: number | null | undefined): string {
        if (value === null || value === undefined || isNaN(value)) {
            return "0";
        }
        
        return new Intl.NumberFormat('en-US').format(Math.round(value));
    }

    /**
     * Applies styling based on background and accent color preferences
     * @param backgroundStyle The background style preference
     * @param accentColor The accent color preference  
     */
    private applyStyling(backgroundStyle?: string | null, accentColor?: string | null): void {
        // Remove existing style classes
        const backgroundClasses = ["bg-white", "bg-clear"];
        const accentClasses = ["accent-blue", "accent-green", "accent-orange", "accent-purple", "accent-red"];
        
        [...backgroundClasses, ...accentClasses].forEach(cls => 
            this._cardContainer.classList.remove(cls)
        );
        
        // Apply background style
        const normalizedBackground = backgroundStyle?.toLowerCase().trim() || "gradient";
        if (normalizedBackground === "white") {
            this._cardContainer.classList.add("bg-white");
        } else if (normalizedBackground === "clear") {
            this._cardContainer.classList.add("bg-clear");
        }
        
        // Apply accent color (only for gradient backgrounds)
        if (normalizedBackground === "gradient") {
            const normalizedAccent = accentColor?.toLowerCase().trim();
            if (normalizedAccent && accentClasses.includes(`accent-${normalizedAccent}`)) {
                this._cardContainer.classList.add(`accent-${normalizedAccent}`);
            }
        }
    }

    /**
     * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
     */
    public updateView(context: ComponentFramework.Context<IInputs>): void {
        // Get property values
        const phoneCallsValue = context.parameters.phoneCallsValue.raw;
        const emailsValue = context.parameters.emailsValue.raw;
        const meetingsValue = context.parameters.meetingsValue.raw;
        
        const phoneCallsLabel = context.parameters.phoneCallsLabel.raw || "Phone Calls";
        const emailsLabel = context.parameters.emailsLabel.raw || "Emails";
        const meetingsLabel = context.parameters.meetingsLabel.raw || "Meetings";
        
        const cardTitle = context.parameters.cardTitle.raw || "Communication Summary";
        const backgroundStyle = context.parameters.backgroundStyle?.raw || "gradient";
        const accentColor = context.parameters.accentColor?.raw;
        
        // Update card title
        this._cardTitle.textContent = cardTitle;
        
        // Update phone calls
        const phoneCallsLabelEl = this._phoneCallsItem.querySelector('.kpi-label') as HTMLElement;
        const phoneCallsValueEl = this._phoneCallsItem.querySelector('.kpi-value') as HTMLElement;
        phoneCallsLabelEl.textContent = phoneCallsLabel;
        phoneCallsValueEl.textContent = this.formatNumber(phoneCallsValue);
        
        // Update emails  
        const emailsLabelEl = this._emailsItem.querySelector('.kpi-label') as HTMLElement;
        const emailsValueEl = this._emailsItem.querySelector('.kpi-value') as HTMLElement;
        emailsLabelEl.textContent = emailsLabel;
        emailsValueEl.textContent = this.formatNumber(emailsValue);
        
        // Update meetings
        const meetingsLabelEl = this._meetingsItem.querySelector('.kpi-label') as HTMLElement;
        const meetingsValueEl = this._meetingsItem.querySelector('.kpi-value') as HTMLElement;
        meetingsLabelEl.textContent = meetingsLabel;
        meetingsValueEl.textContent = this.formatNumber(meetingsValue);
        
        // Apply styling
        this.applyStyling(backgroundStyle, accentColor);

        // Debug logging
        console.log("Triple KPI Card - Phone Calls:", phoneCallsValue);
        console.log("Triple KPI Card - Emails:", emailsValue);
        console.log("Triple KPI Card - Meetings:", meetingsValue);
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
        if (this._container && this._cardContainer) {
            this._container.removeChild(this._cardContainer);
        }
    }
}