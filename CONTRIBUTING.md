# Contributing to KPI Dashboard Suite

Thank you for your interest in contributing to the KPI Dashboard Suite! This document provides guidelines for contributing to this project.

## Code of Conduct

By participating in this project, you are expected to uphold our commitment to providing a welcoming and inclusive environment for all contributors.

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- PowerApps CLI
- .NET Framework 4.7.2 or higher
- Visual Studio Code (recommended)

### Development Setup

1. **Fork the repository first**
   - Navigate to [https://github.com/microsoft/kpi-dashboard-suite-pcfcontrols](https://github.com/microsoft/kpi-dashboard-suite-pcfcontrols)
   - Click the **Fork** button in the top-right corner to create your own copy

2. **Clone your forked repository**
   ```bash
   git clone https://github.com/YOUR-USERNAME/kpi-dashboard-suite-pcfcontrols.git
   cd kpi-dashboard-suite-pcfcontrols
   ```
   > ⚠️ **Important**: Always fork first, then clone your fork. Do not clone the main repository directly.

3. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the controls**
   ```bash
   npm run rebuild
   ```

4. **Start development server**
   ```bash
   npm run start:watch
   ```

## Project Structure

```
├── KpiStatControl/          # Single Value KPI Card
├── TripleKpiCard/          # Comm Summary KPI
├── EngagementScorecard/    # Engagement Scorecard
├── OpportunitySummary/     # Opportunity Summary KPI
├── PipelineAttainment/     # Pipeline Attainment
├── Solution/               # Solution packaging
└── README.md
```

## Development Guidelines

### Code Style

- Use TypeScript for all control logic
- Follow consistent naming conventions
- Include comprehensive comments
- Maintain responsive CSS design
- Use semantic HTML structure

### Control Development

1. **Manifest Configuration**
   - Define clear property descriptions
   - Use appropriate property types
   - Include localization keys
   - Set reasonable default values

2. **TypeScript Implementation**
   - Implement proper error handling
   - Use defensive programming practices
   - Include debug logging for troubleshooting
   - Follow PCF best practices

3. **CSS Styling**
   - Use consistent design patterns
   - Implement responsive breakpoints
   - Include hover states and animations
   - Follow accessibility guidelines

### Testing

- Test controls in different browsers
- Verify responsive behavior on various screen sizes
- Test with different data types and edge cases
- Validate accessibility compliance

## Submitting Changes

### Pull Request Process

1. **Fork the repository** and create your feature branch
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** following the guidelines above

3. **Test thoroughly** in multiple environments

4. **Update documentation** including:
   - README.md updates
   - CHANGELOG.md entry
   - Individual control README files
   - JSDoc comments

5. **Commit with clear messages**
   ```bash
   git commit -m "feat: add new feature description"
   ```

6. **Push to your fork** and create a pull request

### Commit Message Format

Use conventional commits format:
- `feat:` new features
- `fix:` bug fixes
- `docs:` documentation changes
- `style:` formatting changes
- `refactor:` code restructuring
- `test:` adding tests
- `chore:` maintenance tasks

## Adding New Controls

When adding a new control:

1. **Create control directory** following existing pattern
2. **Implement required files:**
   - `ControlManifest.Input.xml`
   - `index.ts`
   - `css/[ControlName].css`
   - `strings/[ControlName].1033.resx`
   - `README.md`

3. **Follow naming conventions:**
   - Use PascalCase for control names
   - Use descriptive property names
   - Include proper localization keys

4. **Update solution files:**
   - Add control to main solution
   - Update package scripts
   - Include in documentation

## Bug Reports

When reporting bugs:

1. **Check existing issues** to avoid duplicates
2. **Provide clear description** of the problem
3. **Include steps to reproduce** the issue
4. **Add screenshots** if applicable
5. **Specify environment** details (browser, Power Platform version)

## Feature Requests

For new features:

1. **Describe the use case** and business value
2. **Provide mockups** or examples if possible
3. **Consider implementation** complexity
4. **Discuss with maintainers** before starting development

## Resources

- [PowerApps Component Framework Documentation](https://docs.microsoft.com/en-us/powerapps/developer/component-framework/)
- [PCF Controls Gallery](https://pcf.gallery/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [CSS Grid and Flexbox Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)

## Support

- Create an issue for bug reports or feature requests
- Join discussions in the repository
- Check existing documentation and README files

Thank you for contributing to the KPI Dashboard Suite! 🚀