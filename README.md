# Rased Frontend

A modern React frontend application built with Vite, Tailwind CSS, and Axios for displaying products.

## Features

- **Products Page**: Displays all products in a responsive card grid layout
- **Product Details Page**: Shows detailed information including images, name, price, and creation date
- **Call Button**: Static phone number button (01735696417) on product details page
- **Responsive Design**: Mobile-friendly UI using Tailwind CSS

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Axios
- React Router DOM

## Installation

1. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

## API Endpoint

The application fetches products from:
```
http://localhost:3000/api/get/products
```

Expected product structure:
```json
{
  "_id": "string",
  "name": "string",
  "price": "number",
  "images": ["string"],
  "createdAt": "string"
}
```

## Build

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

