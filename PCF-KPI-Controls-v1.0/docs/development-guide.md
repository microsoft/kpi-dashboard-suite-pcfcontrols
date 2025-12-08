# Development Guide - PCF KPI Controls

Comprehensive guide for developers who want to modify, extend, or contribute to the PCF KPI Controls project.

## 🛠️ Development Environment Setup

### Prerequisites
```bash
# Required software
- Node.js 18.x or higher
- npm 8.x or higher  
- Power Platform CLI (pac)
- Visual Studio Code
- Git

# Verify installations
node --version     # Should be 18.x+
npm --version      # Should be 8.x+
pac --version      # Should be latest
```

### Initial Setup
```bash
# Clone the repository
git clone https://github.com/your-org/pcf-kpi-controls.git
cd pcf-kpi-controls

# Install dependencies
npm install

# Install Power Platform CLI globally
npm install -g @microsoft/powerapps-cli

# Verify PCF tools
pac pcf init --help
```

### Development Dependencies
```json
{
  "devDependencies": {
    "@types/node": "^18.0.0",
    "@types/powerapps-component-framework": "^1.3.4",
    "@typescript-eslint/eslint-plugin": "^5.0.0",
    "@typescript-eslint/parser": "^5.0.0",
    "eslint": "^8.0.0",
    "typescript": "^4.9.0",
    "webpack": "^5.0.0",
    "webpack-cli": "^4.0.0"
  }
}
```

## 📁 Project Structure

### Repository Layout
```
PCF-KPI-Controls/
├── src/                          # Source code for all controls
│   ├── CircularKpiCard/         # Circular KPI Card control
│   │   ├── index.ts            # Main control logic
│   │   ├── ControlManifest.Input.xml
│   │   ├── css/
│   │   │   └── CircularKpiCard.css
│   │   └── strings/
│   │       └── CircularKpiCard.1033.resx
│   ├── TripleKpiCard/          # Triple KPI Card control
│   └── KpiStatControl/         # KPI Stat control
├── docs/                        # Documentation
├── examples/                    # Usage examples
├── assets/                      # Images, icons, resources
├── release/                     # Build outputs and packages
├── package.json                 # Project configuration
├── tsconfig.json               # TypeScript configuration
├── eslint.config.mjs           # Linting rules
└── pcfconfig.json              # PCF build configuration
```

### Individual Control Structure
```
ControlName/
├── index.ts                    # Main TypeScript implementation
├── ControlManifest.Input.xml   # PCF manifest definition
├── css/                        # Stylesheets
│   └── ControlName.css
├── strings/                    # Localization resources
│   ├── ControlName.1033.resx   # English (US)
│   └── ControlName.1036.resx   # French (example)
├── generated/                  # Auto-generated files (git ignored)
└── README.md                   # Control-specific documentation
```

## 🔧 Control Architecture

### Base Control Interface
```typescript
// Common interface all KPI controls implement
interface IKpiControl {
    // Core PCF lifecycle methods
    init(context: ComponentFramework.Context<IInputs>, 
         notifyOutputChanged: () => void, 
         state: ComponentFramework.Dictionary, 
         container: HTMLDivElement): void;
         
    updateView(context: ComponentFramework.Context<IInputs>): void;
    
    getOutputs(): IOutputs;
    
    destroy(): void;
    
    // Custom KPI methods
    refresh(): void;
    updateColors(colorScheme: IColorScheme): void;
    validateInputs(inputs: IInputs): boolean;
}
```

### Common Utility Functions
```typescript
// src/common/utilities.ts
export class KpiUtilities {
    // Format numbers based on display type
    static formatValue(value: number, format: string, decimals: number): string {
        switch (format) {
            case "currency":
                return new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    minimumFractionDigits: decimals
                }).format(value);
                
            case "percentage":
                return new Intl.NumberFormat('en-US', {
                    style: 'percent',
                    minimumFractionDigits: decimals
                }).format(value / 100);
                
            case "number":
                return new Intl.NumberFormat('en-US', {
                    minimumFractionDigits: decimals,
                    maximumFractionDigits: decimals
                }).format(value);
                
            default:
                return value.toString();
        }
    }
    
    // Validate hex color format
    static isValidHexColor(color: string): boolean {
        return /^#[0-9A-F]{6}$/i.test(color);
    }
    
    // Calculate progress percentage
    static calculateProgress(current: number, target: number): number {
        if (target <= 0) return 0;
        return Math.min((current / target) * 100, 100);
    }
    
    // Generate CSS for dynamic styling
    static generateDynamicCSS(selector: string, styles: Record<string, string>): void {
        const styleId = `dynamic-${selector.replace(/[^a-zA-Z0-9]/g, '')}`;
        let styleElement = document.getElementById(styleId) as HTMLStyleElement;
        
        if (!styleElement) {
            styleElement = document.createElement('style');
            styleElement.id = styleId;
            document.head.appendChild(styleElement);
        }
        
        const cssText = Object.entries(styles)
            .map(([property, value]) => `${property}: ${value}`)
            .join('; ');
            
        styleElement.textContent = `${selector} { ${cssText} }`;
    }
}
```

## 🔵 Circular KPI Card Development

### Core Implementation
```typescript
// src/CircularKpiCard/index.ts
import { IInputs, IOutputs } from "./generated/ManifestTypes";
import { KpiUtilities } from "../common/utilities";

export class CircularKpiCard implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _container: HTMLDivElement;
    private _context: ComponentFramework.Context<IInputs>;
    private _notifyOutputChanged: () => void;
    
    // DOM elements
    private _cardElement: HTMLDivElement;
    private _titleElement: HTMLDivElement;
    private _valueElement: HTMLDivElement;
    private _percentageElement: HTMLDivElement;
    private _progressElement: SVGElement;
    
    // Animation properties
    private _animationId: number | null = null;
    private _currentAnimationValue = 0;
    
    public init(context: ComponentFramework.Context<IInputs>, 
                notifyOutputChanged: () => void, 
                state: ComponentFramework.Dictionary, 
                container: HTMLDivElement): void {
        
        this._context = context;
        this._notifyOutputChanged = notifyOutputChanged;
        this._container = container;
        
        // Create the control structure
        this.createControlElements();
        this.bindEventHandlers();
    }
    
    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._context = context;
        
        // Validate inputs
        if (!this.validateInputs(context.parameters)) {
            this.showError("Invalid input values provided");
            return;
        }
        
        // Update visual elements
        this.updateTitle();
        this.updateValue();
        this.updateProgress();
        this.updateStyling();
    }
    
    private createControlElements(): void {
        // Main card container
        this._cardElement = document.createElement("div");
        this._cardElement.className = "kpi-circular-card";
        
        // Title element
        this._titleElement = document.createElement("div");
        this._titleElement.className = "kpi-title";
        
        // Value element
        this._valueElement = document.createElement("div");
        this._valueElement.className = "kpi-value";
        
        // Percentage element
        this._percentageElement = document.createElement("div");
        this._percentageElement.className = "kpi-percentage";
        
        // Progress ring (SVG)
        this._progressElement = this.createProgressRing();
        
        // Assemble structure
        this._cardElement.appendChild(this._titleElement);
        this._cardElement.appendChild(this._progressElement);
        this._cardElement.appendChild(this._valueElement);
        this._cardElement.appendChild(this._percentageElement);
        
        this._container.appendChild(this._cardElement);
    }
    
    private createProgressRing(): SVGElement {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 200 200");
        svg.classList.add("progress-ring");
        
        // Background circle
        const bgCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        bgCircle.setAttribute("cx", "100");
        bgCircle.setAttribute("cy", "100");
        bgCircle.setAttribute("r", "80");
        bgCircle.classList.add("progress-bg");
        
        // Progress circle
        const progressCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        progressCircle.setAttribute("cx", "100");
        progressCircle.setAttribute("cy", "100");
        progressCircle.setAttribute("r", "80");
        progressCircle.classList.add("progress-bar");
        
        svg.appendChild(bgCircle);
        svg.appendChild(progressCircle);
        
        return svg;
    }
    
    private updateProgress(): void {
        const currentValue = this._context.parameters.currentValue.raw || 0;
        const targetValue = this._context.parameters.targetValue.raw || 1;
        const percentage = KpiUtilities.calculateProgress(currentValue, targetValue);
        
        if (this._context.parameters.animateProgress.raw) {
            this.animateProgress(percentage);
        } else {
            this.setProgress(percentage);
        }
    }
    
    private animateProgress(targetPercentage: number): void {
        if (this._animationId) {
            cancelAnimationFrame(this._animationId);
        }
        
        const startValue = this._currentAnimationValue;
        const endValue = targetPercentage;
        const duration = this._context.parameters.animationDuration.raw || 1000;
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = startValue + (endValue - startValue) * easeOut;
            
            this.setProgress(currentValue);
            this._currentAnimationValue = currentValue;
            
            if (progress < 1) {
                this._animationId = requestAnimationFrame(animate);
            } else {
                this._animationId = null;
            }
        };
        
        this._animationId = requestAnimationFrame(animate);
    }
    
    private setProgress(percentage: number): void {
        const progressCircle = this._progressElement.querySelector('.progress-bar') as SVGCircleElement;
        if (progressCircle) {
            const circumference = 2 * Math.PI * 80; // radius = 80
            const strokeDasharray = circumference;
            const strokeDashoffset = circumference - (percentage / 100) * circumference;
            
            progressCircle.style.strokeDasharray = strokeDasharray.toString();
            progressCircle.style.strokeDashoffset = strokeDashoffset.toString();
        }
    }
    
    // Additional methods...
}
```

### CSS Styling System
```css
/* src/CircularKpiCard/css/CircularKpiCard.css */
.kpi-circular-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    position: relative;
    box-sizing: border-box;
    padding: 16px;
    border-radius: 8px;
    background: var(--card-background, #ffffff);
    box-shadow: var(--card-shadow, 0 2px 8px rgba(0, 0, 0, 0.1));
}

.kpi-title {
    font-size: var(--title-font-size, 14px);
    font-weight: 600;
    color: var(--title-color, #323130);
    margin-bottom: 8px;
    text-align: center;
}

.progress-ring {
    width: 120px;
    height: 120px;
    transform: rotate(-90deg);
    margin: 8px 0;
}

.progress-bg {
    fill: none;
    stroke: var(--secondary-color, #f3f2f1);
    stroke-width: var(--progress-width, 8);
}

.progress-bar {
    fill: none;
    stroke: var(--primary-color, #0078d4);
    stroke-width: var(--progress-width, 8);
    stroke-linecap: round;
    transition: stroke-dashoffset 0.5s ease-in-out;
}

.kpi-value {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: var(--value-font-size, 24px);
    font-weight: 700;
    color: var(--value-color, #323130);
    text-align: center;
}

.kpi-percentage {
    font-size: var(--percentage-font-size, 12px);
    color: var(--percentage-color, #605e5c);
    margin-top: 8px;
}

/* Responsive design */
@media (max-width: 480px) {
    .kpi-circular-card {
        padding: 12px;
    }
    
    .progress-ring {
        width: 100px;
        height: 100px;
    }
    
    .kpi-value {
        font-size: 18px;
    }
}

/* Animation keyframes */
@keyframes progress-grow {
    from {
        stroke-dashoffset: 502.65; /* Full circumference */
    }
    to {
        stroke-dashoffset: var(--target-offset);
    }
}

/* Error states */
.kpi-circular-card.error {
    border: 2px solid #d13438;
    background: #fdf2f2;
}

.error-message {
    color: #d13438;
    font-size: 12px;
    text-align: center;
    padding: 8px;
}
```

## 🔷 Triple KPI Card Development

### Layout Management
```typescript
// src/TripleKpiCard/layout-manager.ts
export class LayoutManager {
    private _container: HTMLElement;
    private _isCompactMode = false;
    
    constructor(container: HTMLElement) {
        this._container = container;
    }
    
    public updateLayout(width: number, height: number): void {
        // Determine if we need compact mode
        this._isCompactMode = width < 400 || height < 150;
        
        if (this._isCompactMode) {
            this.applyCompactLayout();
        } else {
            this.applyStandardLayout();
        }
    }
    
    private applyStandardLayout(): void {
        this._container.classList.remove('compact');
        this._container.classList.add('standard');
        
        // Horizontal layout for metrics
        const metricsContainer = this._container.querySelector('.metrics-container') as HTMLElement;
        if (metricsContainer) {
            metricsContainer.style.flexDirection = 'row';
            metricsContainer.style.justifyContent = 'space-around';
        }
    }
    
    private applyCompactLayout(): void {
        this._container.classList.remove('standard');
        this._container.classList.add('compact');
        
        // Vertical layout for metrics
        const metricsContainer = this._container.querySelector('.metrics-container') as HTMLElement;
        if (metricsContainer) {
            metricsContainer.style.flexDirection = 'column';
            metricsContainer.style.gap = '8px';
        }
    }
}
```

## 📊 Stat Control Development

### Animation System
```typescript
// src/KpiStatControl/animation-engine.ts
export class AnimationEngine {
    private _element: HTMLElement;
    private _animationId: number | null = null;
    
    constructor(element: HTMLElement) {
        this._element = element;
    }
    
    public animateValue(startValue: number, endValue: number, duration: number = 1000): Promise<void> {
        return new Promise((resolve) => {
            if (this._animationId) {
                cancelAnimationFrame(this._animationId);
            }
            
            const startTime = Date.now();
            
            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Easing function
                const easeOutCubic = 1 - Math.pow(1 - progress, 3);
                const currentValue = startValue + (endValue - startValue) * easeOutCubic;
                
                // Update DOM
                this._element.textContent = Math.round(currentValue).toString();
                
                if (progress < 1) {
                    this._animationId = requestAnimationFrame(animate);
                } else {
                    this._animationId = null;
                    resolve();
                }
            };
            
            this._animationId = requestAnimationFrame(animate);
        });
    }
    
    public destroy(): void {
        if (this._animationId) {
            cancelAnimationFrame(this._animationId);
            this._animationId = null;
        }
    }
}
```

## 🏗️ Build Process

### Build Configuration
```javascript
// webpack.config.js
const path = require('path');

module.exports = {
    mode: 'production',
    entry: {
        'CircularKpiCard': './src/CircularKpiCard/index.ts',
        'TripleKpiCard': './src/TripleKpiCard/index.ts',
        'KpiStatControl': './src/KpiStatControl/index.ts'
    },
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: 'ts-loader',
                exclude: /node_modules/,
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader']
            }
        ],
    },
    resolve: {
        extensions: ['.tsx', '.ts', '.js'],
    },
    output: {
        filename: '[name]/bundle.js',
        path: path.resolve(__dirname, 'dist'),
        library: '[name]',
        libraryTarget: 'commonjs2'
    },
    optimization: {
        minimize: true
    }
};
```

### Build Scripts
```json
{
  "scripts": {
    "build": "npm run lint && npm run build:controls && npm run build:solution",
    "build:controls": "webpack --mode=production",
    "build:solution": "pac solution pack --zipfile release/KPI_Dashboard_Suite.zip",
    "lint": "eslint src/**/*.ts --fix",
    "test": "jest",
    "dev": "webpack --mode=development --watch",
    "clean": "rimraf dist/ temp/ release/",
    "rebuild": "npm run clean && npm run build"
  }
}
```

## 🧪 Testing Strategy

### Unit Testing Setup
```typescript
// tests/CircularKpiCard.test.ts
import { CircularKpiCard } from '../src/CircularKpiCard/index';
import { MockContext } from './mocks/MockContext';

describe('CircularKpiCard', () => {
    let control: CircularKpiCard;
    let mockContext: MockContext;
    let container: HTMLDivElement;
    
    beforeEach(() => {
        control = new CircularKpiCard();
        mockContext = new MockContext();
        container = document.createElement('div');
        document.body.appendChild(container);
    });
    
    afterEach(() => {
        document.body.removeChild(container);
    });
    
    test('should initialize without errors', () => {
        expect(() => {
            control.init(mockContext as any, () => {}, {}, container);
        }).not.toThrow();
    });
    
    test('should render progress ring', () => {
        control.init(mockContext as any, () => {}, {}, container);
        control.updateView(mockContext as any);
        
        const progressRing = container.querySelector('.progress-ring');
        expect(progressRing).toBeTruthy();
    });
    
    test('should calculate correct percentage', () => {
        mockContext.parameters.currentValue.raw = 75;
        mockContext.parameters.targetValue.raw = 100;
        
        control.init(mockContext as any, () => {}, {}, container);
        control.updateView(mockContext as any);
        
        // Verify progress calculation
        const progressCircle = container.querySelector('.progress-bar') as SVGCircleElement;
        expect(progressCircle.style.strokeDashoffset).toBeTruthy();
    });
});
```

### Integration Testing
```typescript
// tests/integration/FullDashboard.test.ts
describe('Full Dashboard Integration', () => {
    test('should handle multiple controls on same page', async () => {
        // Create multiple control instances
        const circularKpi = new CircularKpiCard();
        const tripleKpi = new TripleKpiCard();
        const statControl = new KpiStatControl();
        
        // Initialize all controls
        // Test interactions and data flow
        // Verify no conflicts or performance issues
    });
});
```

## 🔍 Debugging and Profiling

### Debug Configuration
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug PCF Controls",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/node_modules/@microsoft/powerapps-cli/dist/cli.js",
      "args": ["pcf", "start", "watch"],
      "console": "integratedTerminal",
      "internalConsoleOptions": "neverOpen"
    }
  ]
}
```

### Performance Monitoring
```typescript
// src/common/performance-monitor.ts
export class PerformanceMonitor {
    private static _instance: PerformanceMonitor;
    private _metrics: Map<string, number> = new Map();
    
    public static getInstance(): PerformanceMonitor {
        if (!PerformanceMonitor._instance) {
            PerformanceMonitor._instance = new PerformanceMonitor();
        }
        return PerformanceMonitor._instance;
    }
    
    public startTimer(name: string): void {
        this._metrics.set(name, performance.now());
    }
    
    public endTimer(name: string): number {
        const startTime = this._metrics.get(name);
        if (startTime) {
            const duration = performance.now() - startTime;
            console.log(`${name}: ${duration.toFixed(2)}ms`);
            return duration;
        }
        return 0;
    }
}
```

## 📦 Release Management

### Version Management
```json
{
  "version": "1.0.0",
  "pcfVersion": "1.0.0",
  "buildNumber": "${BUILD_NUMBER}",
  "releaseDate": "${RELEASE_DATE}"
}
```

### Release Checklist
```markdown
## Pre-Release Checklist
- [ ] All tests passing
- [ ] Documentation updated
- [ ] Version numbers incremented
- [ ] CHANGELOG.md updated
- [ ] Performance benchmarks verified
- [ ] Security scan completed
- [ ] Browser compatibility tested
- [ ] Solution package created
- [ ] Release notes prepared

## Release Process
1. Create release branch
2. Update version numbers
3. Build solution package
4. Test in clean environment
5. Create GitHub release
6. Update PCF Gallery submission
7. Notify community
```

---

**🚀 Getting Started with Development:**
1. Fork the repository
2. Set up development environment
3. Make your changes in a feature branch
4. Write tests for new functionality
5. Submit pull request with detailed description
6. Respond to code review feedback
7. Celebrate your contribution! 🎉