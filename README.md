# 🚌 Real-Time Bus Tracker using ESP32 & GPS

> A real-time bus tracking system built with **ESP32**, **GPS**, and a **mobile-hosted backend**, allowing users to monitor the live location of a bus on an interactive map.

<p align="center">
  <img src="./screenshots/home.png" width="220"/>
  <img src="./screenshots/map.png" width="220"/>
  <img src="./screenshots/location.png" width="220"/>
  <img src="./screenshots/device.png" width="220"/>
</p>

---

## 📌 Overview

This project demonstrates an IoT-based real-time vehicle tracking solution designed to provide accurate and continuous bus location updates.

An ESP32 microcontroller receives live GPS coordinates from the GPS module and transmits them over Wi-Fi to a mobile-hosted backend. The mobile application retrieves these coordinates and displays the bus's current position on Google Maps, allowing passengers or administrators to monitor the vehicle in real time.

The system is lightweight, scalable, and can be adapted for school buses, university shuttle services, public transportation, or fleet management applications.

---

## ✨ Features

- 📍 Real-time GPS tracking
- 🌐 Wireless data transmission via Wi-Fi
- 🗺️ Live location visualization on Google Maps
- ⚡ Low-cost IoT hardware solution
- 📱 Mobile-hosted backend integration
- 🔄 Continuous location updates
- 🚍 Suitable for fleet and transportation monitoring
- 📈 Easily scalable for multiple vehicles

---

## 🏗️ System Architecture

```
GPS Module
     │
     ▼
  ESP32 Controller
     │
     │ Wi-Fi
     ▼
Mobile Hosted Server
     │
     ▼
 Mobile Application
     │
     ▼
 Google Maps
```

---

## 🛠️ Technologies Used

### Hardware

- ESP32
- NEO-6M GPS Module
- USB Power Supply

### Software

- Arduino IDE
- C++
- Google Maps API
- Mobile Host Backend
- HTTP Communication

---

## 📸 Screenshots

### Home Screen

![Home](./src/assets/img14.png)

---

### Live Map Tracking Hardware- esp-32   + GPs Tracker

![Hardware](./src/assets/img12.png)

---

### Current Bus Location

![Map](./src/assets/img13.png)

---

### Hardware Prototype

![](./src/assets/img15.png)

---

## 🚀 How It Works

1. The GPS module continuously acquires latitude and longitude.
2. ESP32 reads GPS data through serial communication.
3. Location data is transmitted via Wi-Fi.
4. The mobile-hosted backend receives and stores the latest coordinates.
5. The mobile application fetches updated coordinates.
6. Google Maps displays the bus's live location.

---

## 💡 Future Improvements

- ETA prediction
- Route optimization
- Geofencing
- Push notifications
- Driver authentication
- Multiple bus support
- Cloud database integration
- Admin dashboard
- Journey history
- Speed monitoring

---

## 📂 Project Structure

```
Bus-Tracker/
│
├── ESP32/
│   ├── BusTracker.ino
│
├── Mobile-App/
│
├── Backend/
│
├── screenshots/
│   ├── home.png
│   ├── map.png
│   ├── location.png
│   └── device.png
│
└── README.md
```

---

## 🎯 Applications

- School Bus Tracking
- University Shuttle Monitoring
- Public Transportation
- Fleet Management
- Delivery Vehicle Tracking
- Smart City Solutions

---

## 👨‍💻 Why This Project?

This project demonstrates practical experience in **IoT system development**, **embedded programming**, **GPS-based localization**, **wireless communication**, and **real-time data visualization**. It reflects the ability to integrate hardware and software into a complete end-to-end solution—skills that are highly valuable in IoT, embedded systems, and full-stack development roles.

---

## ⭐ If you found this project interesting, consider giving it a star!