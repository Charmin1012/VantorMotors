#!/bin/bash

# Create directories
mkdir -p src/components
mkdir -p src/pages

# Create component files
touch src/components/Header.jsx
touch src/components/Footer.jsx
touch src/components/ModelCard.jsx
touch src/components/HeroBanner.jsx
touch src/components/ComparisonTable.jsx

# Create page files
touch src/pages/Home.jsx
touch src/pages/Experience.jsx
touch src/pages/About.jsx
touch src/pages/Contact.jsx
touch src/pages/Compare.jsx

# Create root files
touch src/App.jsx
touch src/main.jsx

echo "Project structure created successfully 🚀"
