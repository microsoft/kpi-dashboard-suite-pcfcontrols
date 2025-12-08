# Triple KPI Card

A compact multi-metric display control perfect for single-column layouts and dashboard cards.

## 🎯 Features

- **Three KPIs in One**: Phone calls, emails, and meetings
- **Smart Formatting**: Large numbers with K/M abbreviations
- **Visual Icons**: Emoji icons for each metric type
- **Color Themes**: Blue, Green, Orange, Purple, Red
- **Compact Design**: Optimized for narrow layouts
- **Professional Styling**: Clean card-based appearance

## 🔧 Configuration Properties

| Property | Type | Description | Example |
|----------|------|-------------|---------|
| **Phone Calls Value** | Number | Phone calls count | 45 |
| **Emails Value** | Number | Emails sent count | 125 |
| **Meetings Value** | Number | Meetings/appointments | 12 |
| **Color Theme** | Text | Color scheme | "blue", "green", "#FF5722" |

## 📊 Display Format

### Compact Card Layout
```
📞 Phone Calls        125
📧 Emails             1.2K  
📅 Meetings           45
```

### Number Formatting
- **Small numbers**: Display as-is (1, 25, 450)
- **Thousands**: Show with K suffix (1.2K, 25K)
- **Millions**: Show with M suffix (1.2M, 25M)
- **Smart decimals**: Only show when needed

## 🎨 Color Themes

### Built-in Themes
- **Blue** (`blue`): Professional blue tones
- **Green** (`green`): Success/positive indicators  
- **Orange** (`orange`): Warning/attention colors
- **Purple** (`purple`): Creative/unique branding
- **Red** (`red`): Alert/urgent indicators

### Custom Colors
Use any CSS color value:
- Hex codes: `#FF5722`, `#2196F3`
- Color names: `steelblue`, `forestgreen`
- RGB values: `rgb(255, 87, 34)`

## 📱 Responsive Design

- **Single Column**: Perfect width for 1-column layouts
- **Dashboard Cards**: Ideal for dashboard grid items
- **Mobile Friendly**: Touch-friendly spacing and sizing
- **Auto-scaling**: Adapts to container size

## 🛠️ Implementation Details

### Files
- `index.ts` - Main TypeScript logic
- `css/TripleKpiCard.css` - Card styling
- `strings/TripleKpiCard.1033.resx` - Localization
- `ControlManifest.Input.xml` - PCF manifest

### Key Methods
- `createKpiItem()` - Generates individual KPI rows
- `formatNumber()` - Smart number abbreviation
- `applyStyling()` - Applies color themes

### CSS Classes
- `.triple-kpi-card` - Main container
- `.kpi-item` - Individual metric row
- `.kpi-icon` - Icon styling
- `.kpi-label` - Label text
- `.kpi-value` - Formatted value

## 🎯 Use Cases

### Sales Dashboards
- **Calls**: Outbound sales calls
- **Emails**: Email campaigns sent
- **Meetings**: Sales meetings booked

### Support Metrics  
- **Calls**: Support calls handled
- **Emails**: Support tickets via email
- **Meetings**: Customer success meetings

### Marketing Activities
- **Calls**: Lead qualification calls
- **Emails**: Marketing emails sent  
- **Meetings**: Demo meetings scheduled

### Team Activity Tracking
- **Calls**: Team communication calls
- **Emails**: Internal/external emails
- **Meetings**: Project meetings attended

## 🔍 Troubleshooting

**Card not showing data?**
- Verify all three value fields are bound correctly
- Check that fields contain numeric data
- Ensure control is added to form properly

**Formatting looks wrong?**
- Publish all customizations after changes
- Clear browser cache (Ctrl+F5)
- Check container width (needs minimum space)

**Icons not displaying?**
- Modern browsers support emoji natively
- If issues persist, control falls back to text labels
- Check browser emoji font support

## 📊 Perfect For

- ✅ **Single-column layouts** - Narrow form sections
- ✅ **Dashboard grids** - Card-based dashboards  
- ✅ **Summary views** - Activity overviews
- ✅ **Mobile forms** - Touch-friendly interfaces
- ✅ **Report headers** - Key metrics display

## 📈 Version History

### v1.0.0 (Current)
- ✅ Initial release
- ✅ Three-metric card display
- ✅ Smart number formatting
- ✅ Color theme support
- ✅ Emoji icon integration
- ✅ Responsive card design

## 💡 Tips

- **Container Width**: Works best with 250-400px width
- **Data Binding**: Bind to numeric fields for proper formatting
- **Color Consistency**: Use same theme across related controls
- **Mobile Testing**: Test on mobile devices for optimal UX