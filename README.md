# Lets Burn Gym Website

A premium, modern, and responsive website for **Lets Burn Gym**. This project features a data-driven multi-page architecture with dynamic content loading.

## 🚀 Features

- **Multi-Page Layout**: Includes Home, About, Membership, Trainers, Gallery, and Contact pages.
- **Data-Driven**: Business information (Name, Address, Phone, Hours) is centralized in `info/gym_data.json` for easy updates.
- **Dynamic Gallery**: Automatically loads images from the `photos/` directory.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop screens.
- **Modern Tech Stack**: Built with semantic HTML5, CSS3 (Flexbox/Grid), and Vanilla JavaScript.
- **Premium Aesthetics**: Dark gym theme with bold typography and glassmorphism components.

## 📁 Project Structure

```text
Letsburn/
├── index.html          # Home Page
├── about.html          # About Page (Featuring Founder)
├── membership.html     # Membership Plans
├── trainers.html       # Elite Coaches
├── gallery.html        # Image Gallery
├── contact.html        # Contact & Inquiry Form
├── info/
│   └── gym_data.json   # Centralized Business Data
├── css/
│   └── style.css       # Core Styles
├── js/
│   └── script.js       # Main Application Logic
├── photos/             # Dynamic Gallery Images
└── assets/             # Logos, Hero Image, and Owner Profile
```

## 🛠️ Customization

### Updating Business Info
Simply edit `info/gym_data.json` to update the gym's name, address, phone number, operating hours, or founder details. The changes will reflect across all pages automatically.

### Adding Gallery Photos
Drop any new images into the `photos/` folder and name them according to the pattern in `js/script.js` (e.g., `gym1.png`, `gym2.png`, etc.) or update the script to include your new filenames.

## 📄 License
This project is for demonstration purposes. All rights reserved.
