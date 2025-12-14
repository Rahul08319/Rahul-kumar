import unittest
import pandas as pd
import numpy as np
import os
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from train import load_data, preprocess_data, train_model, predict_message

class TestSpamClassifier(unittest.TestCase):

    def setUp(self):
        # Create a dummy dataset for testing
        self.test_data = pd.DataFrame({
            'label': ['ham', 'spam', 'ham', 'spam'],
            'message': [
                'Hello world',
                'Win free money',
                'Good morning',
                'Click here to win'
            ]
        })
        self.filepath = 'test_spam.csv'
        self.test_data.to_csv(self.filepath, sep='\t', index=False, header=False)

    def tearDown(self):
        # Clean up the dummy dataset
        if os.path.exists(self.filepath):
            os.remove(self.filepath)

    def test_load_data(self):
        df = load_data(self.filepath)
        self.assertIsNotNone(df)
        self.assertEqual(len(df), 4)
        self.assertEqual(list(df.columns), ['label', 'message'])

    def test_preprocess_data(self):
        df = load_data(self.filepath)
        df = preprocess_data(df)
        self.assertIn('label_num', df.columns)
        self.assertEqual(df.iloc[0]['label_num'], 0) # ham
        self.assertEqual(df.iloc[1]['label_num'], 1) # spam

    def test_train_and_predict(self):
        df = self.test_data
        df['label_num'] = df.label.map({'ham': 0, 'spam': 1})

        X = df.message
        y = df.label_num

        model, vectorizer = train_model(X, y)

        self.assertIsInstance(model, MultinomialNB)
        self.assertIsInstance(vectorizer, CountVectorizer)

        # Test prediction
        spam_msg = "Win money"
        ham_msg = "Hello there"

        pred_spam = predict_message(model, vectorizer, spam_msg)
        pred_ham = predict_message(model, vectorizer, ham_msg)

        self.assertEqual(pred_spam, 'spam')
        self.assertEqual(pred_ham, 'ham')

if __name__ == '__main__':
    unittest.main()
