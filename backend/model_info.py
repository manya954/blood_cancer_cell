import tensorflow as tf
from tensorflow.keras import layers, models

def create_cnn_model(input_shape=(224, 224, 3)):
    """
    CNN architecture for Blood Cancer cell classification.
    Optimizes hyperparameters and uses dropout to reduce overfitting as per user description.
    """
    model = models.Sequential([
        # Convolutional layers to identify cell patterns
        layers.Conv2D(32, (3, 3), activation='relu', input_shape=input_shape),
        layers.MaxPooling2D((2, 2)),
        layers.Conv2D(64, (3, 3), activation='relu'),
        layers.MaxPooling2D((2, 2)),
        layers.Conv2D(64, (3, 3), activation='relu'),
        
        # Dense layers for final classification
        layers.Flatten(),
        layers.Dense(64, activation='relu'),
        
        # Dropout layer to prevent overfitting (critical requirement)
        layers.Dropout(0.5),
        
        # Binary classification for Healthy vs Malignant
        layers.Dense(1, activation='sigmoid')
    ])
    
    # Optimizer and evaluation metrics (Accuracy & Loss)
    model.compile(optimizer='adam',
                  loss='binary_crossentropy',
                  metrics=['accuracy'])
    
    return model

def load_trained_model(weights_path: str = None):
    """
    Simulates loading a trained model for inference in the showcase.
    """
    model = create_cnn_model()
    # In a real environment: model.load_weights(weights_path)
    return model
