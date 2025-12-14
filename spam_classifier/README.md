# Spam Message Classifier

This project implements a simple Spam Message Classifier using Python, Scikit-Learn, and the Naive Bayes algorithm. It uses the [SMS Spam Collection Dataset](https://archive.ics.uci.edu/ml/datasets/sms+spam+collection).

## Project Structure

```
spam_classifier/
├── data/
│   └── SMSSpamCollection   # The dataset file
├── train.py                # Python script to train and evaluate the model
└── README.md               # This file
```

## Setup

1.  Ensure you have Python installed (tested with Python 3.12).
2.  Install the required dependencies:

    ```bash
    pip install scikit-learn pandas numpy
    ```

## Usage

Run the training script:

```bash
python spam_classifier/train.py
```

## How it Works

1.  **Data Loading**: The script loads the SMS messages from the `SMSSpamCollection` file.
2.  **Preprocessing**: Text messages are converted into numerical feature vectors using `TfidfVectorizer` (Term Frequency-Inverse Document Frequency). Stop words (common words like "the", "is", "at") are removed.
3.  **Model Training**: A Multinomial Naive Bayes classifier (`MultinomialNB`) is trained on 80% of the data.
4.  **Evaluation**: The model is evaluated on the remaining 20% of the data. Accuracy, Precision, Recall, and F1-score are reported.
5.  **Prediction**: The script also demonstrates how to classify new, custom messages.

## Results

Typical results on the test set:
-   **Accuracy**: ~98%
-   **Precision (Spam)**: ~100% (Very few false positives)
-   **Recall (Spam)**: ~85% (Some spam messages might be missed)

## Dataset

The SMS Spam Collection v.1 is a public set of SMS labeled messages that have been collected for mobile phone spam research.
