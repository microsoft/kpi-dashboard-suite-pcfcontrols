import * as d3 from 'd3';

/**
 * Base class for all D3.js-powered PCF controls
 * Provides common functionality for D3 visualizations in Power Platform
 */
export abstract class D3BaseControl<TInputs, TOutputs> implements ComponentFramework.StandardControl<TInputs, TOutputs> {
    // Core properties
    protected container: HTMLDivElement;
    protected d3Container: d3.Selection<HTMLDivElement, unknown, null, undefined>;
    protected svg: d3.Selection<SVGSVGElement, unknown, null, undefined>;
    protected context: ComponentFramework.Context<TInputs>;
    protected notifyOutputChanged: () => void;
    
    // Visualization properties
    protected width: number = 400;
    protected height: number = 300;
    protected margin = { top: 20, right: 20, bottom: 30, left: 40 };
    protected innerWidth: number;
    protected innerHeight: number;
    
    // Theme and styling
    protected colorScheme: string[] = [
        "#0078D4", // Microsoft Blue
        "#107C10", // Success Green  
        "#FF8C00", // Warning Orange
        "#D13438", // Error Red
        "#5C2D91", // Purple
        "#0F7173", // Teal
        "#8764B8", // Light Purple
        "#038387"  // Dark Teal
    ];
    
    // Animation settings
    protected animationDuration: number = 750;
    protected animationEase = d3.easeQuadInOut;
    
    /**
     * Initialize the control
     */
    public init(
        context: ComponentFramework.Context<TInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary
    ): void {
        this.context = context;
        this.notifyOutputChanged = notifyOutputChanged;
        
        // Create main container
        this.container = document.createElement("div");
        this.container.className = "d3-base-control";
        this.container.style.width = "100%";
        this.container.style.height = "100%";
        this.container.style.overflow = "hidden";
        
        // Setup D3 container
        this.d3Container = d3.select(this.container);
        
        // Initialize dimensions
        this.updateDimensions();
        
        // Setup responsive container
        this.setupResponsiveContainer();
        
        // Initialize the specific visualization
        this.initializeVisualization();
    }
    
    /**
     * Update the view when data changes
     */
    public updateView(context: ComponentFramework.Context<TInputs>): void {
        this.context = context;
        
        // Update dimensions if container size changed
        this.updateDimensions();
        
        // Update the visualization with new data
        if (!context.parameters || this.isDatasetLoading()) {
            this.showLoadingState();
            return;
        }
        
        this.updateVisualization();
    }
    
    /**
     * Get outputs for the control
     */
    public getOutputs(): TOutputs {
        return {} as TOutputs;
    }
    
    /**
     * Clean up resources
     */
    public destroy(): void {
        if (this.svg) {
            this.svg.selectAll("*").remove();
        }
        if (this.d3Container) {
            this.d3Container.selectAll("*").remove();
        }
    }
    
    // Protected methods for child classes to implement
    protected abstract initializeVisualization(): void;
    protected abstract updateVisualization(): void;
    
    /**
     * Setup SVG with standard configuration
     */
    protected setupSVG(): d3.Selection<SVGSVGElement, unknown, null, undefined> {
        // Clear existing SVG
        this.d3Container.selectAll("svg").remove();
        
        // Create new SVG
        this.svg = this.d3Container
            .append("svg")
            .attr("width", this.width)
            .attr("height", this.height)
            .attr("viewBox", `0 0 ${this.width} ${this.height}`)
            .attr("preserveAspectRatio", "xMidYMid meet")
            .style("background-color", "transparent");
            
        return this.svg;
    }
    
    /**
     * Update control dimensions based on container size
     */
    protected updateDimensions(): void {
        const containerRect = this.container.getBoundingClientRect();
        this.width = Math.max(containerRect.width || 400, 200);
        this.height = Math.max(containerRect.height || 300, 150);
        
        // Calculate inner dimensions
        this.innerWidth = this.width - this.margin.left - this.margin.right;
        this.innerHeight = this.height - this.margin.top - this.margin.bottom;
        
        // Update SVG dimensions if it exists
        if (this.svg) {
            this.svg
                .attr("width", this.width)
                .attr("height", this.height)
                .attr("viewBox", `0 0 ${this.width} ${this.height}`);
        }
    }
    
    /**
     * Setup responsive behavior
     */
    protected setupResponsiveContainer(): void {
        // Add resize observer for responsive behavior
        if (typeof ResizeObserver !== 'undefined') {
            const resizeObserver = new ResizeObserver(() => {
                this.updateDimensions();
                this.updateVisualization();
            });
            resizeObserver.observe(this.container);
        }
        
        // Apply base styling
        this.applyBaseStyles();
    }
    
    /**
     * Apply Microsoft Fluent Design theming
     */
    protected applyBaseStyles(): void {
        this.container.style.fontFamily = '"Segoe UI", -apple-system, BlinkMacSystemFont, "Roboto", "Helvetica Neue", sans-serif';
        this.container.style.fontSize = "14px";
        this.container.style.color = "#323130";
        this.container.style.backgroundColor = "transparent";
    }
    
    /**
     * Get color scale for visualizations
     */
    protected getColorScale(domain: string[] | number[]): d3.ScaleOrdinal<string, string> {
        return d3.scaleOrdinal<string>()
            .domain(domain.map(String))
            .range(this.colorScheme);
    }
    
    /**
     * Create standardized tooltip
     */
    protected createTooltip(): d3.Selection<HTMLDivElement, unknown, null, undefined> {
        // Remove existing tooltip
        d3.select(document.body).selectAll(".d3-tooltip").remove();
        
        return d3.select(document.body)
            .append("div")
            .attr("class", "d3-tooltip")
            .style("position", "absolute")
            .style("padding", "10px")
            .style("background", "rgba(0, 0, 0, 0.8)")
            .style("color", "white")
            .style("border-radius", "4px")
            .style("font-size", "12px")
            .style("font-family", "Segoe UI, sans-serif")
            .style("pointer-events", "none")
            .style("opacity", 0)
            .style("z-index", "1000")
            .style("box-shadow", "0 2px 8px rgba(0,0,0,0.3)");
    }
    
    /**
     * Show tooltip with content
     */
    protected showTooltip(
        tooltip: d3.Selection<HTMLDivElement, unknown, null, undefined>,
        content: string,
        event: MouseEvent
    ): void {
        tooltip
            .style("opacity", 0.9)
            .html(content)
            .style("left", (event.pageX + 10) + "px")
            .style("top", (event.pageY - 28) + "px");
    }
    
    /**
     * Hide tooltip
     */
    protected hideTooltip(tooltip: d3.Selection<HTMLDivElement, unknown, null, undefined>): void {
        tooltip.style("opacity", 0);
    }
    
    /**
     * Format number for display
     */
    protected formatNumber(value: number, format: string = ",.0f"): string {
        const formatter = d3.format(format);
        return formatter(value);
    }
    
    /**
     * Format currency for display
     */
    protected formatCurrency(value: number): string {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    }
    
    /**
     * Format percentage for display
     */
    protected formatPercentage(value: number): string {
        return d3.format(".1%")(value);
    }
    
    /**
     * Check if dataset is currently loading
     */
    protected isDatasetLoading(): boolean {
        // Check if any dataset properties are loading
        const parameters = this.context.parameters as any;
        for (const param in parameters) {
            if (parameters[param] && parameters[param].type === "DataSet" && parameters[param].loading) {
                return true;
            }
        }
        return false;
    }
    
    /**
     * Show loading state
     */
    protected showLoadingState(): void {
        this.d3Container.selectAll("*").remove();
        
        const loading = this.d3Container
            .append("div")
            .style("display", "flex")
            .style("align-items", "center")
            .style("justify-content", "center")
            .style("width", "100%")
            .style("height", "100%")
            .style("color", "#605E5C")
            .style("font-family", "Segoe UI, sans-serif");
            
        loading.append("div")
            .style("animation", "spin 1s linear infinite")
            .style("border", "2px solid #f3f3f3")
            .style("border-top", "2px solid #0078D4")
            .style("border-radius", "50%")
            .style("width", "20px")
            .style("height", "20px")
            .style("margin-right", "10px");
            
        loading.append("span")
            .text("Loading visualization...");
            
        // Add CSS animation for spinner
        if (!document.querySelector('#d3-spinner-style')) {
            const style = document.createElement('style');
            style.id = 'd3-spinner-style';
            style.textContent = `
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    /**
     * Show error state
     */
    protected showErrorState(message: string): void {
        this.d3Container.selectAll("*").remove();
        
        this.d3Container
            .append("div")
            .style("display", "flex")
            .style("align-items", "center")
            .style("justify-content", "center")
            .style("width", "100%")
            .style("height", "100%")
            .style("color", "#D13438")
            .style("font-family", "Segoe UI, sans-serif")
            .style("text-align", "center")
            .style("padding", "20px")
            .html(`
                <div>
                    <div style="font-size: 18px; margin-bottom: 10px;">⚠️</div>
                    <div style="font-weight: 600; margin-bottom: 5px;">Visualization Error</div>
                    <div style="font-size: 12px; opacity: 0.8;">${message}</div>
                </div>
            `);
    }
    
    /**
     * Animate element entrance
     */
    protected animateEntrance(selection: d3.Selection<any, any, any, any>): d3.Transition<any, any, any, any> {
        return selection
            .style("opacity", 0)
            .transition()
            .duration(this.animationDuration)
            .ease(this.animationEase)
            .style("opacity", 1);
    }
    
    /**
     * Animate element exit
     */
    protected animateExit(selection: d3.Selection<any, any, any, any>): d3.Transition<any, any, any, any> {
        return selection
            .transition()
            .duration(this.animationDuration / 2)
            .ease(this.animationEase)
            .style("opacity", 0)
            .remove();
    }
    
    /**
     * Get the main container element
     */
    public getContainer(): HTMLDivElement {
        return this.container;
    }
}