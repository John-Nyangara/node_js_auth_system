#!/bin/bash

# Create the root directory and navigate into it
mkdir -p dairyman
cd dairyman || exit

# Create all subdirectories
mkdir -p config models views public/css public/js controllers routes

# Create all required files
touch config/db.js \
      models/userModel.js \
      views/auth.ejs \
      views/dashboard.ejs \
      public/css/style.css \
      public/js/main.js \
      controllers/authController.js \
      routes/authRoutes.js \
      .env \
      server.js \
      package.json

echo "Project structure for 'dairyman' created successfully!"