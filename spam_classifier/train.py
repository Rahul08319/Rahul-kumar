import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

def load_data(filepath):
    """
    Load data from the specified filepath.
    Assumes the file is tab-separated with no header.
    """
    try:
        df = pd.read_csv(filepath, sep='\t', header=None, names=['label', 'message'])
        print(f"Data loaded successfully. Shape: {df.shape}")
        return df
    except FileNotFoundError:
        print(f"Error: File not found at {filepath}")
        return None

def preprocess_data(df):
    """
    Preprocess the data:
    - Convert labels to binary (spam=1, ham=0)
    """
    df['label_num'] = df.label.map({'ham': 0, 'spam': 1})
    return df

def train_model(X_train, y_train):
    """
    Train the Naive Bayes model.
    """
    # Vectorize the text
    vectorizer = CountVectorizer()
    X_train_dtm = vectorizer.fit_transform(X_train)

    # Train the model
    nb = MultinomialNB()
    nb.fit(X_train_dtm, y_train)

    return nb, vectorizer

def evaluate_model(model, vectorizer, X_test, y_test):
    """
    Evaluate the model on the test set.
    """
    X_test_dtm = vectorizer.transform(X_test)
    y_pred = model.predict(X_test_dtm)

    print("\nModel Evaluation:")
    print("----------------")
    print(f"Accuracy: {accuracy_score(y_test, y_pred):.4f}")
    print("\nConfusion Matrix:")
    print(confusion_matrix(y_test, y_pred))
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))

def predict_message(model, vectorizer, message):
    """
    Predict if a message is spam or not.
    """
    message_dtm = vectorizer.transform([message])
    prediction = model.predict(message_dtm)
    label = 'spam' if prediction[0] == 1 else 'ham'
    return label

def main():
    filepath = 'SMSSpamCollection'

    # Load Data
    df = load_data(filepath)
    if df is None:
        return

    # Preprocess
    df = preprocess_data(df)

    # Split Data
    X = df.message
    y = df.label_num
    X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=42)

    print(f"Training set size: {X_train.shape[0]}")
    print(f"Test set size: {X_test.shape[0]}")

    # Train Model
    model, vectorizer = train_model(X_train, y_train)

    # Evaluate Model
    evaluate_model(model, vectorizer, X_test, y_test)

    # Test with some examples
    print("\nTesting with custom examples:")
    examples = [
        "Win a free iPhone now! Reply WIN to 12345",
        "Hey, are we still meeting for lunch today?",
        "URGENT! You have won a 1 week FREE membership in our prize jackpot! Txt the word: CLAIM to No: 81010 T&C www.dbuk.net LCCLTD POBOX 4403LDNW1A7RW18"
    ]

    for ex in examples:
        print(f"Message: '{ex}' -> Prediction: {predict_message(model, vectorizer, ex)}")

if __name__ == "__main__":
    main()
