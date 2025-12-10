# AuraStyle E-Commerce Platform

A modern, responsive e-commerce platform for premium fashion built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

### Product Page

- **Image Gallery**: Zoom functionality, 360° view indicator, thumbnail navigation
- **Dynamic Pricing**: Real-time discount indicators and flash sale timers
- **Variant Selection**: Color swatches and size selector with stock validation
- **Add to Cart**: Micro-interactions with loading states and success feedback
- **Accordion Sections**: Product details, sizing guide, sustainability info, reviews

### Shopping Cart

- **Card-based Layout**: Clean product cards with thumbnails and details
- **Real-time Updates**: Instant quantity changes and price calculations
- **Order Summary**: Subtotal, shipping calculator, tax preview, and total
- **Promo Codes**: Instant validation (try "WELCOME10" for 10% off)
- **Empty State**: Personalized recommendations when cart is empty

### Design System

- **Mobile-first**: Fully responsive design optimized for all devices
- **Accessibility**: WCAG 2.1 AA compliant with proper ARIA labels
- **Typography**: Inter font family with consistent scale
- **Colors**: Premium color palette with proper contrast ratios
- **Spacing**: 8px baseline grid system

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand with persistence
- **Icons**: Lucide React
- **Images**: Next.js Image optimization

## Getting Started

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Run Development Server**

   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js 14 App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── product/[id]/      # Product pages
│   └── cart/              # Shopping cart
├── components/            # Reusable components
│   ├── Header.tsx         # Navigation header
│   └── product/           # Product-specific components
├── store/                 # Zustand state management
├── types/                 # TypeScript definitions
├── demo_products.json     # Sample product data
└── tailwind.config.js     # Design system configuration
```

## Demo Products

The platform includes 10 sample products with:

- Multiple color variants and high-quality images
- Size availability and stock levels
- Flash sales (15% of products)
- Low stock indicators (10% of products)
- Sustainability information and certifications
- Customer ratings and review counts

## Key Features Implemented

### Product Page

✅ Hero image gallery with zoom and navigation  
✅ Color and size variant selectors  
✅ Dynamic pricing with flash sale indicators  
✅ Add to cart with micro-interactions  
✅ Save for later and share buttons  
✅ Accordion sections for product details  
✅ Breadcrumb navigation

### Shopping Cart

✅ Card-based layout with product thumbnails  
✅ Editable quantities with stock validation  
✅ Real-time subtotal and order calculations  
✅ Promo code input with validation  
✅ Empty cart state with call-to-action  
✅ Persistent cart state across sessions

### Design & UX

✅ Mobile-first responsive design  
✅ Consistent design system  
✅ Loading states and micro-interactions  
✅ Accessibility considerations  
✅ Performance optimizations

## Performance Features

- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic route-based code splitting
- **State Persistence**: Cart state saved to localStorage
- **Responsive Images**: Multiple image sizes for different devices

## Accessibility Features

- **Keyboard Navigation**: Full keyboard support for all interactions
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Color Contrast**: WCAG 2.1 AA compliant color combinations
- **Focus Management**: Visible focus indicators throughout

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for demonstration purposes only.dev
