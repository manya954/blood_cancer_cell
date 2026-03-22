# Blood Cancer Cell Detection (AI-Assisted)

A machine learning-based diagnostic assistant that analyzes microscopic blood smear images to identify potential cancerous patterns. This project demonstrates the application of Convolutional Neural Networks (CNNs) in medical imaging for early leukemia detection.

## 🚀 Key Features

- **Automated Cell Classification**: Identifies Healthy vs. Malignant (Cancerous) cells with high confidence.
- **Advanced Preprocessing**: Utilizes OpenCV for image cleaning, normalization, and data augmentation to handle diverse input formats.
- **Premium UI Dashboard**: A high-end React-based interface for real-time analysis visualization and diagnostic reporting.
- **Optimized CNN Architecture**: Implements dropout layers and hyperparameter optimization to ensure model generalization and reduce overfitting.

## 🛠️ Tech Stack

- **Backend**: Python, FastAPI, TensorFlow/Keras, OpenCV, NumPy.
- **Frontend**: React (Vite), TypeScript, Vanilla CSS (Glassmorphism), Lucide Icons.
- **ML Pipeline**: Convolutional Neural Networks (CNN), Data Augmentation, Image Normalization.

## 📂 Project Structure

- `backend/`: FastAPI server and ML modules.
  - `main.py`: API endpoints and inference logic.
  - `preprocessing.py`: OpenCV-based image preparation.
  - `model_info.py`: CNN architecture definition.
- `frontend/`: React-Vite dashboard.
  - `src/App.tsx`: Main dashboard logic.
  - `src/index.css`: Premium design system.

## 🧠 Real-World Challenges Addressed

1. **Data Diversity**: Applied augmentation techniques to handle inconsistent image formats and lighting conditions.
2. **Model Overfitting**: Integrated Dropout layers and monitored Loss/Accuracy metrics during training.
3. **Medical Utility**: Focused on creating a reliable pipeline that assists doctors rather than replacing them.

---
*Developed as a showcase for ML applications in Healthcare Analysis.*
