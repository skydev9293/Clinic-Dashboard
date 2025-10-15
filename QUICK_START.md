# Quick Start Guide - Clinic Dashboard

This guide will help you get the Clinic Dashboard up and running in minutes.

## Prerequisites

Ensure you have the following installed:
- **Node.js** 18.0 or higher
- **npm** or **yarn**

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- Material-UI (MUI) v5
- D3.js v7
- TypeScript
- Jest and Testing Library

### 2. Run Development Server

```bash
npm run dev
```

The application will start on [http://localhost:3000](http://localhost:3000)

Open your browser and navigate to the URL to see the dashboard.

### 3. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

### 4. Start Production Server

```bash
npm start
```

Runs the production build on [http://localhost:3000](http://localhost:3000)

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm run test:watch
```

### Generate Coverage Report

```bash
npm run test:coverage
```

Coverage reports will be generated in the `coverage/` directory.

## Dashboard Features

Once the application is running, you'll see:

### Key Metrics (Top Section)
- **Total Patients**: Total number of registered patients
- **Active Patients**: Currently admitted patients
- **Critical Cases**: Patients requiring immediate attention
- **Today's Appointments**: Scheduled appointments for today
- **Monthly Revenue**: Total revenue for the current month
- **Bed Occupancy**: Hospital bed capacity utilization
- **Patient Satisfaction**: Average patient rating
- **Average Wait Time**: Mean wait time for patients

### Visualizations
- **Patient Admissions Trend**: 30-day line chart showing patient admission patterns
- **Patient Distribution**: Pie chart showing patient distribution across departments
- **Appointments Trend**: 30-day area chart tracking appointment patterns
- **Revenue by Department**: Bar chart displaying department-wise revenue

### Department Performance Table
Comprehensive table showing:
- Patient count per department
- Number of appointments
- Revenue generated
- Patient satisfaction ratings
- Bed occupancy rates

## Customizing the Dashboard

### Update Mock Data

Edit `src/data/mockData.ts` to modify the sample data or replace it with API calls.

### Change Theme

Edit `src/app/theme.ts` to customize colors, typography, and component styles.

### Add New Components

1. Create component in `src/components/`
2. Add corresponding test in `src/__tests__/`
3. Import and use in `src/app/page.tsx`

### Add New Utility Functions

1. Add function to `src/utils/formatters.ts` or `src/utils/calculations.ts`
2. Create corresponding tests in `src/__tests__/`
3. Export from the utility file
4. Import and use in your components

## Project Structure Overview

```
clinic-dashboard/
├── src/
│   ├── app/              # Next.js app router pages
│   ├── components/       # Reusable React components
│   ├── data/            # Mock data and datasets
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   └── __tests__/       # Test files
├── public/              # Static assets
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
└── jest.config.js       # Jest test configuration
```

## Common Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run all tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate test coverage report |

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, you can specify a different port:

```bash
PORT=3001 npm run dev
```

### Build Errors

If you encounter build errors:

1. Delete `node_modules` and `.next` folders
2. Run `npm install` again
3. Run `npm run build`

### Test Failures

If tests are failing:

1. Ensure all dependencies are installed: `npm install`
2. Clear Jest cache: `npx jest --clearCache`
3. Run tests again: `npm test`

## Performance Tips

- The dashboard uses server-side rendering for optimal performance
- D3.js visualizations are optimized for smooth animations
- All components are tested for reliability
- Production build includes optimizations like code splitting and minification

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Next Steps

1. **Connect Real Data**: Replace mock data with API calls to your backend
2. **Add Authentication**: Implement user authentication and authorization
3. **Extend Features**: Add more visualizations, reports, or administrative features
4. **Deploy**: Deploy to Vercel, AWS, or your preferred hosting platform

## Support

For issues or questions:
- Check the [README.md](README.md) for detailed documentation
- Review component tests in `src/__tests__/` for usage examples
- Open an issue on GitHub

---

**Happy Dashboarding!** 🏥📊
