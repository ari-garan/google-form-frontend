# 📑 Google Form Clone (Frontend)

This is a **Google Form Clone Frontend** built using **React + TypeScript + Vite**.  
It allows users to **create forms, submit responses, and fetch existing forms by ID**.

---

## 🚀 Features

- ✏️ **Create Forms** with multiple question types:
  - Input fields  
  - Select dropdowns  
  - Checkbox fields  
- 📋 **Submit Responses** directly from the form  
- 🔗 **Fetch Existing Forms by ID** (from backend API)  
- 📝 Editable **Form Title** and **Description**  
- 🎨 Clean, responsive, and dynamic **UI** (Bootstrap + custom CSS)  
- ⚡ Built with **React, Formik, Yup, and TypeScript**  

---

## 🛠️ Tech Stack

- **React 18 + TypeScript**  
- **Vite** (fast dev + build tool)  
- **Formik** (form management)  
- **Yup** (validation)  
- **React Router** (navigation)  
- **Bootstrap 5** (styling)  
- **Axios / Fetch API** (API calls to backend)  

---

## 📂 Project Structure

```
google-form-frontend/
├── src/
│   ├── components/      # Reusable components (InputField, SelectField, CheckField, EditableField, etc.)
│   ├── pages/           # Main pages (GoogleForm, SubmitForm, etc.)
│   ├── services/        # API services (googleFormService.ts)
│   ├── common/          # Constants & interfaces
│   ├── App.tsx          # Routes setup
│   └── main.tsx         # Entry point
├── public/              # Static assets
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/ari-garan/google-form-frontend
cd google-form-frontend
```

### 2️⃣ Install dependencies
```bash
npm install
# or
yarn install
```

### 3️⃣ Run the development server
```bash
npm run dev
# or
yarn dev
```

### 4️⃣ Build for production
```bash
npm run build
```

### 5️⃣ Preview production build
```bash
npm run preview
```