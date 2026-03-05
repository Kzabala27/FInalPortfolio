# Kenneth Zabala Portfolio

Personal portfolio website showcasing my work as a 3rd year BSIT student at Camarines Norte State College.

## Overview

This is my personal portfolio website where I present my skills, projects, and experience in web development, mobile development, and database management. The site is fully responsive and works across all devices.

## Features

The portfolio includes several key sections:

- Home page with introduction and typing animation
- About section with personal information, education timeline, and experience
- Skills section with circular progress indicators
- Portfolio gallery showcasing my projects
- Analytics dashboard tracking visitor statistics
- Contact form for direct communication
- Interactive theme customization options

## Technical Implementation

### Frontend Technologies

The website is built using standard web technologies:
- HTML5 for structure and semantic markup
- CSS3 for styling and responsive design
- JavaScript for interactivity and dynamic content

### Third-Party Libraries

- Typed.js version 2.1.0 for the typing animation effect
- Font Awesome version 5.15.4 for icons throughout the site
- Google Fonts for custom typography

### API Integrations

EmailJS Service
- Service ID: service_1leho87
- Template ID: template_3t49xp8
- Public Key: wA5Ru7PTsdE3_VGmY
- Purpose: Handles contact form submissions and sends emails directly to zabalakenneth30@gmail.com

CountAPI Service
- Namespace: portfolio-kenneth-2025
- Endpoints: unique-visitors, total-visits, messages
- Purpose: Tracks visitor analytics across all devices in real-time
- Fallback: Uses localStorage when offline or if API is unavailable

Google Maps Embed API
- Displays location map for Daet, Camarines Norte

## Project Structure

```
portfolio/
├── index.html
├── reset-analytics.html
├── README.md
├── css/
│   ├── style.css
│   ├── style-switcher.css
│   └── skin/
│       ├── color-1.css
│       ├── color-2.css
│       ├── color-3.css
│       ├── color-4.css
│       └── color-5.css
├── js/
│   ├── script.js
│   ├── analytics-simple.js
│   └── style-switcher.js
└── images/
    ├── kc (2).jpg
    └── portfolio/
        ├── kc1.png
        ├── kc2.png
        ├── kc3.png
        ├── kc4.png
        └── kc5.png
```

## Setup Instructions

To run this project locally:

1. Clone or download the repository to your local machine
2. Open the project folder
3. Launch index.html in a web browser
4. For development, use a local server like Live Server or Python's http.server

No build process or dependencies installation required.

## Analytics System

The analytics dashboard tracks three metrics:

Total Visitors (Monthly Percentage)
- Calculated as: (Total Visits / 10) × 0.01%
- Example: 100 visits = 0.10%

Total Visits
- Counts each browser session once
- Does not increment on page refresh within the same session
- Synced across all devices via CountAPI

Messages
- Increments when someone submits the contact form
- Tracked globally across all devices

The system uses CountAPI as the primary data source to sync counts across devices. If CountAPI is unavailable, it falls back to localStorage to maintain functionality.

## Resetting Analytics

Before deploying to production, you may want to reset the analytics counters:

1. Open reset-analytics.html in your browser
2. Review the current counts displayed
3. Click the "Reset All Data" button
4. Confirm the action
5. All counters will be set to zero

This resets both CountAPI and localStorage data.

## Customization Options

Theme Colors
- Five color schemes available via the color palette icon
- Themes persist across sessions using localStorage

Dark Mode
- Toggle between light and dark themes
- Preference saved in localStorage

Cursor Effects
- Three cursor styles: fire, freeze, and ghost
- Automatically disabled on touch devices

## Responsive Design

The website adapts to different screen sizes:

- Desktop: 1200px and above - Full sidebar navigation
- Tablet: 768px to 1199px - Collapsible sidebar with hamburger menu
- Mobile: 767px and below - Stacked layout with hamburger menu
- Small Mobile: 400px and below - Optimized for smaller screens

## Deployment

The site can be deployed to any static hosting service:

Netlify
1. Push the code to a GitHub repository
2. Connect the repository to Netlify
3. Deploy with default settings
4. Add your Netlify domain to EmailJS allowed domains

GitHub Pages
1. Push the code to a GitHub repository
2. Enable GitHub Pages in repository settings
3. Select the main branch and root folder
4. The site will be available at username.github.io/repository-name

## Contact Information

Email: zabalakenneth30@gmail.com
Phone: +639651436788
Location: Daet, Camarines Norte, Philippines

## License

Copyright 2026 Kenneth Zabala. All rights reserved.

## Acknowledgments

This project uses several open-source libraries and free services. Thanks to the developers and maintainers of Font Awesome, Typed.js, EmailJS, and CountAPI for making these tools available.
