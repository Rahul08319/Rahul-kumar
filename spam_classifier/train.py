import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import sys

def main():
    # Path to the dataset
    data_path = 'spam_classifier/data/SMSSpamCollection'

    print("Loading dataset...")
    try:
        # The dataset is tab-separated, no header
        df = pd.read_csv(data_path, sep='\t', header=None, names=['label', 'message'])
    except FileNotFoundError:
        print(f"Error: File not found at {data_path}")
        sys.exit(1)

    print(f"Dataset loaded. Shape: {df.shape}")
    print(df.head())

    # Text preprocessing and Feature Extraction
    print("\nVectorizing text data...")
    # TfidfVectorizer converts a collection of raw documents to a matrix of TF-IDF features.
    # It also handles tokenization and stop words.
    vectorizer = TfidfVectorizer(stop_words='english')
    X = vectorizer.fit_transform(df['message'])
    y = df['label']

    print(f"Feature matrix shape: {X.shape}")

    # Split the data into training and testing sets
    print("\nSplitting data into training and testing sets...")
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    print(f"Training set size: {X_train.shape[0]}")
    print(f"Testing set size: {X_test.shape[0]}")

    # Initialize and train the Naive Bayes classifier
    print("\nTraining Naive Bayes classifier...")
    # MultinomialNB is suitable for classification with discrete features (e.g., word counts for text classification).
    # although tf-idf is continuous, MultinomialNB works well with it in practice.
    clf = MultinomialNB()
    clf.fit(X_train, y_train)

    # Make predictions
    print("Making predictions...")
    y_pred = clf.predict(X_test)

    # Evaluate the model
    print("\nModel Evaluation:")
    accuracy = accuracy_score(y_test, y_pred)
    print(f"Accuracy: {accuracy:.4f}")

    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))

    print("\nConfusion Matrix:")
    print(confusion_matrix(y_test, y_pred))

    # Test with custom examples
    print("\nTesting with custom examples:")
    examples = [
        "Congratulations! You've won a $1000 Walmart gift card. Go to http://bit.ly/12345 to claim now.",
        "Hey, are we still on for dinner tonight?"
    ]
    examples_transformed = vectorizer.transform(examples)
    predictions = clf.predict(examples_transformed)

    for msg, pred in zip(examples, predictions):
        print(f"Message: {msg}\nPrediction: {pred}\n")

if __name__ == "__main__":
    main()
