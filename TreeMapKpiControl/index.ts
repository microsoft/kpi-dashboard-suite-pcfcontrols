import * as d3 from 'd3';
import { D3BaseControl } from '../shared/D3BaseControl';

// Interface for input properties
interface IInputs {
    dataSet: ComponentFramework.PropertyTypes.DataSet;
    cardTitle: ComponentFramework.PropertyTypes.StringProperty;
    colorScheme: ComponentFramework.PropertyTypes.EnumProperty<"microsoft" | "sequential" | "categorical">;
    showLabels: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    showValues: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    animationDuration: ComponentFramework.PropertyTypes.WholeNumberProperty;
    paddingInner: ComponentFramework.PropertyTypes.WholeNumberProperty;
    minTileSize: ComponentFramework.PropertyTypes.WholeNumberProperty;
}

// Interface for output properties
interface IOutputs {
    selectedItem?: string;
}

// Interface for treemap data structure
interface ITreeMapData {
    name: string;
    value?: number;
    children?: ITreeMapData[];
    category?: string;
    color?: string;
    id?: string;
}

// Use HierarchyRectangularNode directly instead of extending it
type ITreeMapNode = d3.HierarchyRectangularNode<ITreeMapData>;

/**
 * TreeMap KPI Control - Hierarchical visualization using D3.js
 * Perfect for showing revenue breakdown, territory performance, product categories, etc.
 */
export class TreeMapKpiControl extends D3BaseControl<IInputs, IOutputs> {
    private treemapData: ITreeMapData | null = null;
    private colorScale: d3.ScaleOrdinal<string, string>;
    private tooltip: d3.Selection<HTMLDivElement, unknown, null, undefined>;
    private selectedItem: string | null = null;
    private titleElement: HTMLDivElement;
    
    // TreeMap specific properties
    private treemap: d3.TreemapLayout<ITreeMapData>;
    private root: d3.HierarchyRectangularNode<ITreeMapData> | null = null;
    
    constructor() {
        super();
        this.margin = { top: 10, right: 10, bottom: 10, left: 10 };
    }

    /**
     * Override init to create card wrapper matching other KPI controls
     */
    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary
    ): void {
        this.context = context;
        this.notifyOutputChanged = notifyOutputChanged;
        
        // Create card wrapper container
        const cardContainer = document.createElement("div");
        cardContainer.className = "treemap-kpi-card";
        
        // Create card title
        this.titleElement = document.createElement("div");
        this.titleElement.className = "card-title";
        
        // Create the D3 container inside the card
        this.container = document.createElement("div");
        this.container.className = "d3-base-control";
        this.container.style.width = "100%";
        this.container.style.height = "100%";
        this.container.style.overflow = "hidden";
        
        // Append elements to card container
        cardContainer.appendChild(this.titleElement);
        cardContainer.appendChild(this.container);
        
        // Replace the main container with the card container
        this.container = cardContainer;
        
        // Setup D3 container
        this.d3Container = d3.select(cardContainer.querySelector('.d3-base-control') as HTMLDivElement);
        
        // Initialize dimensions
        this.updateDimensions();
        
        // Setup responsive container
        this.setupResponsiveContainer();
        
        // Initialize the specific visualization
        this.initializeVisualization();
    }

    /**
     * Initialize the TreeMap visualization
     */
    protected initializeVisualization(): void {
        // Setup SVG
        this.setupSVG();
        
        // Initialize tooltip
        this.tooltip = this.createTooltip();
        
        // Initialize treemap layout
        this.treemap = d3.treemap<ITreeMapData>()
            .size([this.innerWidth, this.innerHeight])
            .padding(2)
            .round(true);
            
        // Setup color scheme
        this.setupColorScheme();
        
        // Initial render if data is available
        if (this.treemapData) {
            this.renderTreeMap();
        }
    }

    /**
     * Update the visualization when data changes
     */
    protected updateVisualization(): void {
        // Update title
        const title = this.context.parameters.cardTitle?.raw || "TreeMap KPI";
        this.titleElement.textContent = title;
        
        if (!this.processData()) {
            this.showErrorState("No valid data available for TreeMap visualization");
            return;
        }
        
        this.updateColorScheme();
        this.updateTreeMapLayout();
        this.renderTreeMap();
    }
    
    /**
     * Process Power Platform dataset into TreeMap format
     */
    private processData(): boolean {
        if (!this.context.parameters.dataSet || 
            !this.context.parameters.dataSet.sortedRecordIds || 
            this.context.parameters.dataSet.sortedRecordIds.length === 0) {
            return false;
        }
        
        const dataset = this.context.parameters.dataSet;
        const records = dataset.sortedRecordIds.map(id => dataset.records[id]);
        
        try {
            // Group data by category if available, otherwise create flat structure
            const categoryField = dataset.columns.find(col => col.alias === "category");
            
            if (categoryField) {
                this.treemapData = this.buildHierarchicalData(records);
            } else {
                this.treemapData = this.buildFlatData(records);
            }
            
            return true;
        } catch (error) {
            console.error("Error processing TreeMap data:", error);
            return false;
        }
    }
    
    /**
     * Build hierarchical data structure when categories are present
     */
    private buildHierarchicalData(records: ComponentFramework.PropertyHelper.DataSetApi.EntityRecord[]): ITreeMapData {
        const groupedData = new Map<string, ITreeMapData[]>();
        
        records.forEach(record => {
            const name = record.getFormattedValue("name") || "Unknown";
            const value = record.getValue("value") as number || 0;
            const category = record.getFormattedValue("category") || "Other";
            const color = record.getFormattedValue("color") || undefined;
            
            if (!groupedData.has(category)) {
                groupedData.set(category, []);
            }
            
            groupedData.get(category)!.push({
                name,
                value,
                category,
                color,
                id: record.getRecordId()
            });
        });
        
        // Convert to hierarchical format
        const children: ITreeMapData[] = [];
        groupedData.forEach((items, categoryName) => {
            children.push({
                name: categoryName,
                children: items,
                category: categoryName
            });
        });
        
        return {
            name: "KPI TreeMap",
            children: children
        };
    }
    
    /**
     * Build flat data structure when no categories
     */
    private buildFlatData(records: ComponentFramework.PropertyHelper.DataSetApi.EntityRecord[]): ITreeMapData {
        const children: ITreeMapData[] = records.map(record => ({
            name: record.getFormattedValue("name") || "Unknown",
            value: record.getValue("value") as number || 0,
            category: "All Items",
            color: record.getFormattedValue("color") || undefined,
            id: record.getRecordId()
        }));
        
        return {
            name: "KPI TreeMap",
            children: children
        };
    }
    
    /**
     * Setup color scheme based on configuration
     */
    private setupColorScheme(): void {
        const scheme = this.context.parameters.colorScheme?.raw || "microsoft";
        
        switch (scheme) {
            case "sequential":
                this.colorScale = d3.scaleOrdinal(d3.schemeBlues[8]);
                break;
            case "categorical":
                this.colorScale = d3.scaleOrdinal(d3.schemeSet3);
                break;
            default: // microsoft
                this.colorScale = this.getColorScale([]);
                break;
        }
    }
    
    /**
     * Update color scheme if configuration changed
     */
    private updateColorScheme(): void {
        this.setupColorScheme();
    }
    
    /**
     * Update treemap layout based on current dimensions
     */
    private updateTreeMapLayout(): void {
        const padding = this.context.parameters.paddingInner?.raw || 2;
        
        this.treemap
            .size([this.innerWidth, this.innerHeight])
            .padding(padding);
    }
    
    /**
     * Render the TreeMap visualization
     */
    private renderTreeMap(): void {
        if (!this.treemapData) return;
        
        // Clear previous visualization
        this.svg.selectAll("*").remove();
        
        // Create main group with margins
        const g = this.svg.append("g")
            .attr("transform", `translate(${this.margin.left},${this.margin.top})`);
        
        // Create hierarchy and apply treemap layout
        const hierarchyRoot = d3.hierarchy(this.treemapData)
            .sum(d => d.value || 0)
            .sort((a, b) => (b.value || 0) - (a.value || 0));
            
        this.root = this.treemap(hierarchyRoot);
        
        // Create tiles
        this.renderTiles(g);
    }
    
    /**
     * Render individual tiles
     */
    private renderTiles(container: d3.Selection<SVGGElement, unknown, null, undefined>): void {
        if (!this.root) return;
        
        const minTileSize = this.context.parameters.minTileSize?.raw || 20;
        const showLabels = this.context.parameters.showLabels?.raw !== false;
        const showValues = this.context.parameters.showValues?.raw !== false;
        const animationDuration = this.context.parameters.animationDuration?.raw || this.animationDuration;
        
        // Filter out tiles that are too small
        const leaves = this.root.leaves().filter(d => 
            (d.x1! - d.x0!) * (d.y1! - d.y0!) >= minTileSize
        );
        
        // Create tile groups
        const tile = container.selectAll(".tile")
            .data(leaves)
            .enter().append("g")
            .attr("class", "tile")
            .attr("transform", d => `translate(${d.x0},${d.y0})`);
        
        // Add rectangles
        tile.append("rect")
            .attr("width", d => Math.max(0, d.x1! - d.x0!))
            .attr("height", d => Math.max(0, d.y1! - d.y0!))
            .attr("fill", d => this.getTileColor(d.data))
            .attr("stroke", "#ffffff")
            .attr("stroke-width", 1)
            .style("cursor", "pointer")
            .style("opacity", 0)
            .on("mouseover", (event, d) => this.handleMouseOver(event, d))
            .on("mousemove", (event, d) => this.handleMouseMove(event, d))
            .on("mouseout", () => this.handleMouseOut())
            .on("click", (event, d) => this.handleClick(event, d))
            .transition()
            .duration(animationDuration)
            .style("opacity", 0.8);
        
        // Add labels if enabled
        if (showLabels) {
            this.addLabels(tile, showValues, animationDuration);
        }
        
        // Add hover effects
        this.addHoverEffects(tile);
    }
    
    /**
     * Get color for a tile
     */
    private getTileColor(data: ITreeMapData): string {
        if (data.color) {
            return data.color;
        }
        
        const category = data.category || data.name;
        return this.colorScale(category);
    }
    
    /**
     * Add labels to tiles
     */
    private addLabels(
        tile: d3.Selection<SVGGElement, ITreeMapNode, SVGGElement, unknown>,
        showValues: boolean,
        animationDuration: number
    ): void {
        // Add name labels
        tile.append("text")
            .attr("x", d => (d.x1! - d.x0!) / 2)
            .attr("y", d => (d.y1! - d.y0!) / 2 - (showValues ? 8 : 0))
            .attr("text-anchor", "middle")
            .attr("dominant-baseline", "middle")
            .style("font-family", "Segoe UI, sans-serif")
            .style("font-size", d => Math.min(14, Math.max(10, (d.x1! - d.x0!) / 8)) + "px")
            .style("font-weight", "600")
            .style("fill", "#ffffff")
            .style("pointer-events", "none")
            .style("opacity", 0)
            .text(d => {
                const width = d.x1! - d.x0!;
                const name = d.data.name;
                return width > name.length * 8 ? name : name.substring(0, Math.floor(width / 8)) + "...";
            })
            .transition()
            .duration(animationDuration)
            .delay(200)
            .style("opacity", 1);
        
        // Add value labels if enabled
        if (showValues) {
            tile.append("text")
                .attr("x", d => (d.x1! - d.x0!) / 2)
                .attr("y", d => (d.y1! - d.y0!) / 2 + 12)
                .attr("text-anchor", "middle")
                .attr("dominant-baseline", "middle")
                .style("font-family", "Segoe UI, sans-serif")
                .style("font-size", d => Math.min(12, Math.max(8, (d.x1! - d.x0!) / 10)) + "px")
                .style("fill", "#ffffff")
                .style("opacity", 0.9)
                .style("pointer-events", "none")
                .text(d => this.formatNumber(d.data.value || 0, ",.0f"))
                .style("opacity", 0)
                .transition()
                .duration(animationDuration)
                .delay(400)
                .style("opacity", 0.9);
        }
    }
    
    /**
     * Add hover effects
     */
    private addHoverEffects(tile: d3.Selection<SVGGElement, ITreeMapNode, SVGGElement, unknown>): void {
        tile.selectAll("rect")
            .on("mouseover", function() {
                d3.select(this)
                    .transition()
                    .duration(200)
                    .style("opacity", 1)
                    .attr("stroke-width", 2);
            })
            .on("mouseout", function() {
                d3.select(this)
                    .transition()
                    .duration(200)
                    .style("opacity", 0.8)
                    .attr("stroke-width", 1);
            });
    }
    
    /**
     * Handle mouse over events
     */
    private handleMouseOver(event: MouseEvent, d: ITreeMapNode): void {
        const total = this.root?.value || 1;
        const percentage = ((d.data.value || 0) / total * 100).toFixed(1);
        
        const content = `
            <strong>${d.data.name}</strong><br/>
            Value: ${this.formatNumber(d.data.value || 0, ",.0f")}<br/>
            Percentage: ${percentage}%<br/>
            ${d.data.category ? `Category: ${d.data.category}` : ''}
        `;
        
        this.showTooltip(this.tooltip, content, event);
    }
    
    /**
     * Handle mouse move events
     */
    private handleMouseMove(event: MouseEvent, d: ITreeMapNode): void {
        this.tooltip
            .style("left", (event.pageX + 10) + "px")
            .style("top", (event.pageY - 28) + "px");
    }
    
    /**
     * Handle mouse out events
     */
    private handleMouseOut(): void {
        this.hideTooltip(this.tooltip);
    }
    
    /**
     * Handle click events
     */
    private handleClick(event: MouseEvent, d: ITreeMapNode): void {
        this.selectedItem = d.data.id || d.data.name;
        this.notifyOutputChanged();
        
        // Highlight selected tile
        this.svg.selectAll(".tile rect")
            .style("stroke", "#ffffff")
            .style("stroke-width", 1);
            
        d3.select(event.currentTarget as SVGRectElement)
            .style("stroke", "#0078D4")
            .style("stroke-width", 3);
    }
    
    /**
     * Get outputs for Power Platform
     */
    public getOutputs(): IOutputs {
        return {
            selectedItem: this.selectedItem || undefined
        };
    }
}