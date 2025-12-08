# Pipeline Attainment Control

A PowerApps Component Framework (PCF) control that displays pipeline attainment metrics with goal achievement percentage and detailed breakdowns.

## Features

- **Goal Attainment Percentage**: Large, prominent display of percentage achieved (Revenue / Goal * 100)
- **Goal Amount**: Target amount for the period
- **Revenue Amount**: Actual revenue achieved
- **Remaining Amount**: Calculated remaining amount to reach goal
- **Flexible Period Labels**: Use bound field data OR static text for time period display (e.g., "Q4 2024", "Annual Goal")
- **Theme Colors**: Multiple color schemes (Blue, Green, Red, Orange, Purple, Custom)
- **Custom Height**: Configurable card height for UI consistency
- **Responsive Design**: Adapts to different screen sizes

## Properties

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **Goal Amount** | Number/Currency/Decimal | ❌ | The target goal amount for the period (bind to field, or leave empty to use static value) |
| **Static Goal Amount** | Decimal | ❌ | Enter a static goal amount value (used when Goal Amount field is not bound) |
| **Revenue Amount** | Number/Currency/Decimal | ✅ | The actual revenue amount achieved in the period |
| **Period Label** | Single Line Text | ❌ | Label from a bound field describing the time period (e.g., Q4 2024, Monthly, etc.) |
| **Static Period Label** | Single Line Text | ❌ | Enter static text for the period label (e.g., "Annual Goal", "Q4 Target"). Used when Period Label field is not bound. |
| **Theme Color** | Choice | ❌ | Choose a predefined color theme (Blue/Green/Red/Orange/Purple/Custom) |
| **Custom Color** | Single Line Text | ❌ | Custom hex color code when using Custom theme (e.g., #FF5733) |
| **Card Height (px)** | Whole Number | ❌ | Set custom height for the card in pixels (default: 150px) |

## Usage Example

### Sales Pipeline Dashboard
1. **Goal Amount**: Bind to quarterly revenue target field
2. **Revenue Amount**: Bind to actual revenue achieved field  
3. **Period Label**: Set to "Q4 2024" or bind to dynamic period field
4. **Theme Color**: Choose "Green" for positive performance themes
5. **Card Height**: Set to 150px for ultra-compact dashboard layouts

### Calculated Fields Setup
You might want to create calculated fields in your data source:
- **Attainment %**: `Revenue Amount / Goal Amount * 100`
- **Remaining**: `Goal Amount - Revenue Amount` (if positive, else 0)

## Display Logic

- **Attainment Percentage**: Prominently displayed at the top
- **Metrics Grid**: Shows Goal, Revenue, and Remaining amounts
- **Visual Indicators**: Color-coded based on performance
- **Hover Effects**: Interactive elements with smooth animations

## Styling Notes

- Modern gradient backgrounds with theme-based colors
- Glass-morphism effects on metric cards
- Responsive grid layout that stacks on mobile
- Professional typography with proper hierarchy
- Smooth transitions and hover animations

## Version History

- **v5.3.0**: Added flexible period label support and ultra-compact design
- Choose between bound field OR static text for period labels
- Perfect for fixed labels like "Annual Goal" or "Q4 Target"
- Reduced minimum height from 240px to 150px for maximum dashboard density
- Enhanced user experience with dual input options and space efficiency
- **v5.2.1**: Enhanced with flexible field types and static value support
- Supports Number, Currency, and Decimal field types (not just Currency)
- Option to use static goal amounts instead of bound fields
- Smart number formatting based on value size
- **v5.1**: Initial release of Pipeline Attainment control
- Enhanced metrics display with professional styling
- Configurable themes and custom colors
- Responsive design for all screen sizes