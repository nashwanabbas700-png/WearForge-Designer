

# Project Description: WearForge-Designer

**WearForge-Designer** is a cutting-edge web application that blends interactive 3D web graphics with Artificial Intelligence. It allows users to view, interact with, and dynamically customize a 3D product model in real-time. By integrating a dedicated backend connected to OpenAI's DALL-E, the platform goes beyond traditional customization, empowering users to generate entirely new, AI-driven textures and designs on the fly.

###  Core Features

- **Interactive 3D Canvas:** Built with React Three Fiber, the application features a fully interactive 3D environment that fills the entire background, allowing users to inspect the product from any angle.
- **AI-Powered Customization:** Through an integrated Express backend, users can prompt OpenAI's DALL-E model to generate custom patterns, logos, and textures that are instantly applied to the 3D model.
- **Real-Time Color Picking:** Users can seamlessly change the base color of the 3D model, powered by efficient state management.
- **Fluid User Interface:** The UI acts as a sleek overlay over the 3D canvas, featuring smooth animations and transitions between the "Home" view and the "Customizer" toolkit.

###  Technology Stack

**Frontend (Client)**
- **React 19 & Vite:** Ensures a blazing-fast development experience and highly optimized production builds.
- **Three.js & React Three Fiber:** Powers the core 3D rendering and scene graph management.
- **React Three Drei:** Provides essential helper abstractions for the 3D environment (like the Backdrop and lighting).
- **Tailwind CSS:** Handles the styling of the modern, responsive UI overlay.
- **Framer Motion:** Drives the fluid animations and page transitions.
- **Valtio:** Manages the proxy-based, real-time state of the application (e.g., active colors, current textures).
- **React Color:** Provides an intuitive color picker interface.

**Backend (Server)**
- **Node.js & Express.js:** A lightweight, robust server architecture to handle API requests securely.
- **OpenAI API (DALL-E):** Receives user prompts from the client, generates a `1024x1024` base64 image, and securely returns it to the frontend to be used as a 3D decal or texture.
- **Dotenv & Cors:** Manages environmental variables securely and handles Cross-Origin Resource Sharing for seamless frontend-backend communication.

###  Architecture Overview

The application follows a clean client-server architecture:
1. **The Client (`src/`)** mounts an absolute, full-screen `<SceneCanvas />` in the background. On top of it sit the `<Home />` and `<Customizer />` components. As the user interacts with the Valtio store (e.g., changing a color or generating an AI image), the 3D model automatically re-renders with the new state.
2. **The Server (`server/`)** listens on port 8080. When a user requests an AI-generated texture, the frontend posts a prompt to the `/api/v1/dalle` route. The server securely communicates with OpenAI, retrieves the base64 image data, and passes it back to the client, keeping API keys hidden from the browser.
