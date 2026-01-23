# Changelog

All notable changes to the KPI Dashboard Suite will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [6.0.0] - 2024-11-04

### Added
- **NEW: Circular KPI Card Control** - Professional Salesforce-style dashboard widget
- SVG-based circular progress visualization with smooth animations
- Activity breakdown indicators with colored dots (matching Salesforce design)
- Multiple data formats (number, currency, percentage) with smart abbreviation
- Responsive design optimized for desktop, tablet, and mobile devices
- **SELLER HOME GUIDE** - Complete guide for creating Salesforce-competitive D365 dashboard
- Professional typography using system fonts for clean appearance
- Hover effects and CSS animations for modern dashboard feel

### Enhanced
- Updated solution to include 6 total controls (was 5)
- Enhanced project structure to support Salesforce-style dashboard layouts
- Improved documentation with specific Salesforce widget examples
- Added configuration templates for "Close Deals", "Plan Accounts", "Grow Relationships", "Build Pipeline"

### Technical
- Clean ESLint validation across all 6 controls
- Optimized bundle sizes (11.7 KiB for Circular KPI Card)
- Enhanced build process for multiple control compilation
- Professional manifest configuration with comprehensive property definitions

## [5.2.4] - 2024-11-04

### Added
- Ultra-compact design with 150px minimum height across all controls
- Maximum dashboard density for space-efficient layouts
- Professional documentation for public release

### Changed
- Reduced minimum height from 240px to 150px for all controls
- Updated all CSS files with compact dimensions
- Enhanced mobile responsive design for smaller screens

### Fixed
- Consistent height alignment across all card types
- Improved space utilization without sacrificing readability

## [5.2.3] - 2024-11-04

### Added
- Flexible period labels for Pipeline Attainment control
- Static text option for period labels (e.g., "Annual Goal", "Q4 Target")
- Dual input options for both bound fields and static text

### Enhanced
- Pipeline Attainment now supports both bound field OR static text for period labels
- Enhanced user experience with flexible configuration options

## [5.2.2] - 2024-11-04

### Added
- Optimized card heights for better alignment (240px default)
- Enhanced field type support cleanup
- Improved build process and type generation

### Fixed
- Resolved nested directory conflicts in build system
- Clean ManifestTypes.d.ts generation

## [5.2.1] - 2024-11-04

### Added
- Universal Card Height property across all controls
- Enhanced Pipeline Attainment with flexible field types
- Static goal amount support for Pipeline Attainment
- Smart number formatting for large and small values

### Enhanced
- Pipeline Attainment now supports Number, Currency, Decimal, and FP field types
- Option to use static goal amounts instead of bound fields
- Improved control display names for professional environments

### Fixed
- Caching issues with proper control versioning
- Consistent styling across all controls

## [5.1.0] - 2024-11-04

### Added
- Single Value KPI Card (KpiStatControl) with trend indicators
- Comm Summary KPI (TripleKpiCard) for communication metrics
- Engagement Scorecard with weighted scoring algorithms
- Opportunity Summary KPI for pipeline tracking
- Pipeline Attainment control for goal achievement tracking

### Features
- Professional gradient themes and color schemes
- Responsive design for various screen sizes
- Configurable card heights for dashboard consistency
- Rich data formatting (Currency, Number, Percentage)
- Visual trend indicators with percentage changes
- Multiple calculation methods (Weighted Average, Simple Average, Sum)

### Technical
- TypeScript implementation with PCF framework
- Modern CSS with gradient backgrounds and animations
- Comprehensive localization support
- Error handling and validation
- Performance optimized rendering