# DJI Drone Road Hazard Detection — Web Monitoring UI

A modern **Next.js 15 + React 19 + TypeScript** web monitoring interface built to visualize live road-hazard detections (potholes and transverse cracks) from DJI drone video feeds powered by YOLOv8/ONNX computer vision models.

> **Portfolio & Live Video Demo:** [edykurniawana.github.io](https://edykurniawana.github.io/) • **Full Unedited Drone Recordings:** [Google Drive Folder](https://drive.google.com/drive/folders/1QxLaQNnus46diHHplJTRjGXw7M42Tf07)

## Overview
Inspecting road infrastructure manually is slow and hazardous. This frontend pairs with the companion YOLO inference engine to present live aerial inspection streams, hazard status indicators, and monitoring telemetry in a clean browser interface.

<!-- Optional: Add a screenshot of your /monitor UI at public/preview-monitor.png and uncomment below -->
<!-- ![DJI Drone Monitoring UI](public/preview-monitor.png) -->

## Key Features
- **Live Monitoring Workspace (`/monitor`):** Dedicated monitoring route for viewing real-time drone road-inspection output and status telemetry.
- **Modern Component Architecture:** Built with accessible Radix UI primitives (`@radix-ui/react-progress`, `@radix-ui/react-label`, `@radix-ui/react-slot`) and Tailwind CSS v4.
- **Fast Development & Production Builds:** Powered by Next.js 15 App Router, React 19, TypeScript, and Turbopack.

## Tech Stack
- **Framework:** Next.js 15.2 (App Router), React 19
- **Language:** TypeScript 5
- **Styling & UI:** Tailwind CSS v4, Radix UI, Lucide Icons
- **Companion CV Pipelines:** [road_damage_computer_vision](https://github.com/EdyKurniawanA/road_damage_computer_vision) (PySide6 + ONNX) & [drone-yolo](https://github.com/EdyKurniawanA/drone-yolo)

## Local Development

```bash
# Install dependencies
npm install

# Run development server (Turbopack)
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) (and `/monitor`) in your browser.

---

### Author
**Edy Kurniawan Aksan** — Electrical Engineering | Computer Vision, Python Automation & Web Monitoring  
Portfolio: [edykurniawana.github.io](https://edykurniawana.github.io/) • LinkedIn: [edy-kurniawan-a-](https://www.linkedin.com/in/edy-kurniawan-a-/)
