# 🌱 FORKCAST

### AI-Powered Food Waste Prediction, Smart Food Classification & Donation Platform

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" />
  <img src="https://img.shields.io/badge/React-TypeScript-blue?logo=react" />
  <img src="https://img.shields.io/badge/TailwindCSS-38BDF8?logo=tailwindcss" />
  <img src="https://img.shields.io/badge/Machine-Learning-orange" />
  <img src="https://img.shields.io/badge/AI-Chatbot-green" />
  <img src="https://img.shields.io/badge/Razorpay-Payments-blueviolet" />
  <img src="https://img.shields.io/badge/License-MIT-success" />
</p>

---

## 📖 Overview

Every year, millions of tons of edible food are wasted while many people continue to face food insecurity. Efficient food management requires timely prediction, proper classification, and a seamless donation mechanism.

**FORKCAST** is an AI-powered web platform designed to tackle this challenge by combining Machine Learning, Artificial Intelligence, and modern web technologies into a single ecosystem.

The platform enables users to:

* 🍽️ Predict potential food waste
* 🥗 Classify food using AI
* 🤖 Interact with an intelligent chatbot
* ❤️ Donate surplus food
* 💳 Support donations through secure online payments

Instead of simply identifying food waste, FORKCAST focuses on **preventing it before it happens.**

---

# 🎯 Problem Statement

Food waste is one of the world's biggest sustainability challenges.

Common issues include:

* Poor estimation of food demand
* Lack of awareness regarding food preservation
* Difficulty connecting surplus food with people in need
* Limited AI-powered assistance for food management
* Inefficient donation workflows

FORKCAST addresses these problems through predictive analytics and intelligent automation.

---

# 💡 Solution

FORKCAST integrates multiple AI-powered services into one unified platform.

The platform consists of four major modules:

* Food Waste Prediction
* Food Classification
* AI Chatbot
* Food Donation & Payments

These modules work together to help individuals and organizations make informed decisions that reduce food waste.

---

# ✨ Features

## 🥗 AI Food Classification

Upload a food image and let the AI classify it automatically.

### Features

* Image upload
* AI-based food recognition
* Fast prediction
* Supports multiple food categories
* Easy-to-use interface

---

## 📊 Food Waste Prediction

Predicts the likelihood of food being wasted based on available information.

### Benefits

* Better meal planning
* Improved inventory management
* Reduced food wastage
* Data-driven decision making

---

## 🤖 AI Chatbot

An intelligent conversational assistant integrated directly into the platform.

The chatbot can:

* Answer food-related questions
* Guide users through the application
* Help with donation workflows
* Promote sustainable food practices
* Provide instant assistance

---

## ❤️ Food Donation

The donation module enables users to contribute surplus food.

Features include:

* Donation form
* Easy food listing
* Donation management
* Streamlined workflow

---

## 💳 Razorpay Payment Integration

Secure payment gateway integration for donations.

Features:

* Safe online transactions
* Quick payment processing
* Easy integration

---

# 🏗️ System Architecture

```text
                   User
                     │
                     ▼
             Next.js Frontend
                     │
 ┌───────────────────┼────────────────────┐
 │                   │                    │
 ▼                   ▼                    ▼
Food              Waste               AI Chatbot
Classification    Prediction            (LLM)
 │                   │                    │
 └──────────────┬────┴────────────────────┘
                │
                ▼
         Next.js API Routes
                │
                ▼
        Machine Learning Models
                │
                ▼
        Prediction & Responses
                │
                ▼
          Donation System
                │
                ▼
       Razorpay Payment Gateway
```

---

# 🛠️ Tech Stack

## Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS

## Backend

* Next.js API Routes
* Python Services

## Artificial Intelligence

* Machine Learning
* Food Classification Model
* Waste Prediction Model
* Large Language Model (LLM)

## Payments

* Razorpay

## Development Tools

* Git
* GitHub
* npm

---

# 📁 Project Structure

```text
FORKCAST
│
├── app
│   ├── api
│   │   ├── chatbot
│   │   ├── create-payment
│   │   ├── food-classification
│   │   └── waste-prediction
│   │
│   ├── donate
│   ├── page.tsx
│   └── ...
│
├── components
├── lib
├── scripts
├── public
├── styles
├── types
├── package.json
├── README.md
└── ...
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/mandrita16/FORKCAST.git
```

---

## Navigate

```bash
cd FORKCAST
```

---

## Install Dependencies

```bash
npm install
```

---

## Configure Environment Variables

Create:

```text
.env.local
```

Example:

```env
NEXT_PUBLIC_RAZORPAY_KEY_ID=YOUR_KEY
RAZORPAY_KEY_SECRET=YOUR_SECRET

# Add additional API keys if required
```

---

# ▶️ Running the Application

Start development server:

```bash
npm run dev
```

Run AI services if applicable:

```bash
python scripts/start-chatbot-server.py
```

Open:

```text
http://localhost:3000
```

---

# 📡 API Endpoints

| Endpoint                   | Purpose                |
| -------------------------- | ---------------------- |
| `/api/chatbot`             | AI chatbot interaction |
| `/api/food-classification` | Food classification    |
| `/api/waste-prediction`    | Food waste prediction  |
| `/api/create-payment`      | Razorpay payment       |

---

# 🌍 Real-World Applications

* Restaurants
* Hotels
* Food delivery platforms
* NGOs
* Community kitchens
* College cafeterias
* Event management companies
* Household food management

---

# 📈 Future Scope

* User authentication
* Cloud deployment
* NGO matching system
* Live donation tracking
* Food freshness estimation
* Barcode scanning
* Nutrition analysis
* Mobile application
* AI-powered meal recommendations
* Analytics dashboard
* Multilingual chatbot
* Voice assistant integration
* Real-time notifications

---

# 🤝 Contributing

Contributions are always welcome.

1. Fork the repository
2. Create a new feature branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

# 📜 License

This project is licensed under the MIT License.

---

# 👩‍💻 Author

**Mandrita Dasgupta**

Computer Science Engineering Student

Interested in:

* Artificial Intelligence
* Machine Learning
* Full Stack Development
* Computer Vision
* Sustainable Technology

---

# ⭐ Support

If you found this project useful,

⭐ Star the repository

🍴 Fork the project

💡 Contribute new ideas

Together, let's build technology that helps reduce food waste and creates a more sustainable future.
