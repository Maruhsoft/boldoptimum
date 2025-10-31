# Bold Optimum Technology Ltd Website

This is a modern, professional, and fully responsive static website for a fictional tech startup, Bold Optimum Technology Ltd. It showcases the company's services, portfolio, and contact information. The frontend is built with React and Tailwind CSS, featuring a sleek, refined design.

## Features

-   **Fully Responsive Design**: Looks great on all devices, from mobile phones to desktops.
-   **Multi-Page Layout**: Simple hash-based routing for different sections (Home, Services, About, Portfolio, Contact).
-   **Modern UI/UX**: Clean layout, smooth animations, and a professional color scheme.
-   **Dynamic Components**: Interactive elements like a portfolio modal and toast notifications.
-   **SEO Optimized**: Includes meta tags for better search engine visibility.
-   **Content Driven by JSON**: Most of the website's content can be easily updated by modifying `public/data.json`.

## Tech Stack

-   **React**: For building the user interface.
-   **Tailwind CSS**: For styling the application.
-   **TypeScript**: For type safety.
-   **No Build Tools**: The project uses ES modules directly in the browser with an `importmap`, making it very lightweight and easy to set up.

## Setup and Running

Since this project doesn't use a bundler or a complex build setup, running it locally is straightforward.

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Serve the files:**
    You need a local web server to serve the `index.html` and its assets. You can use any simple static server.

    **Using Python:**
    If you have Python 3 installed:
    ```bash
    python -m http.server
    ```

    **Using Node.js (`serve` package):**
    If you have Node.js installed, you can use the `serve` package:
    ```bash
    npx serve .
    ```

3.  **Open in browser:**
    Open your web browser and navigate to the local address provided by the server (e.g., `http://localhost:8000` or `http://localhost:3000`).

## Content Management

All the text content, project details, services, and contact information can be updated by editing the `public/data.json` file. This allows for easy content changes without touching the React components.

### Contact Form Setup

The contact form is configured to send emails using [Formspree](https://formspree.io/), a free service for handling form submissions on static websites.

To make it work, you need to:
1.  Create a new form on Formspree.
2.  Get your form's endpoint URL.
3.  Open `public/data.json` and replace the placeholder value for `formspreeEndpoint` with your actual Formspree URL.

```json
// in public/data.json
"contactInfo": {
  "email": "contact@boldoptimumtechnology.com",
  "phone": "+234 813 788 1985",
  "address": "Lagos, Nigeria",
  "formspreeEndpoint": "https://formspree.io/f/your_form_id" // <-- REPLACE THIS
},
```