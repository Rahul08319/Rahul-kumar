# Spam Message Classifier

This project implements a simple Spam Message Classifier using Python, Scikit-Learn, and the Naive Bayes algorithm. It uses the [SMS Spam Collection Dataset](https://archive.ics.uci.edu/ml/datasets/sms+spam+collection).

## Project Structure

- `train.py`: The main script to train and evaluate the model.
- `SMSSpamCollection`: The dataset file (downloaded automatically or manually).
- `readme`: Dataset readme.

## Setup

1.  **Environment**: Ensure you have Python installed (preferably 3.8+).
2.  **Dependencies**: Install the required Python packages:

    ```bash
    pip install scikit-learn pandas numpy
    ```

## Usage

1.  **Download Dataset**: If not already present, download the `SMSSpamCollection` dataset and place it in this directory.
    - You can download it from [UCI Machine Learning Repository](https://archive.ics.uci.edu/ml/machine-learning-databases/00228/smsspamcollection.zip).
    - Unzip it to get `SMSSpamCollection`.

2.  **Run the Classifier**:

    ```bash
    python train.py
    ```

    This script will:
    - Load the dataset.
    - Preprocess the data.
    - Train a Naive Bayes classifier.
    - Evaluate the model on a test set.
    - Print the accuracy, confusion matrix, and classification report.
    - Test the model with a few custom example messages.

## Model Details

- **Algorithm**: Multinomial Naive Bayes (`MultinomialNB`).
- **Feature Extraction**: Bag of Words using `CountVectorizer`.
- **Performance**: The model typically achieves around 98% accuracy on the test set.
