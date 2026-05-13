// sentiment/index.js
const express = require('express');
const cors = require('cors');
const natural = require('natural'); // import the natural npm package

const app = express();
app.use(cors());
app.use(express.json());

const port = 3070;

// Sentiment analysis endpoint
app.post('/sentiment', async (req, res) => {
    const { sentence } = req.body;
    if (!sentence) {
        return res.status(400).json({ error: 'No sentence provided' });
    }

    const Analyzer = natural.SentimentAnalyzer;
    const stemmer = natural.PorterStemmer;
    const analyzer = new Analyzer("English", stemmer, "afinn");

    try {
        const tokenizer = new natural.WordTokenizer();
        const tokenizedSentence = tokenizer.tokenize(sentence);
        const sentimentScore = analyzer.getSentiment(tokenizedSentence);

        let sentiment = "neutral";
        if (sentimentScore < 0) sentiment = "negative";
        else if (sentimentScore > 0.33) sentiment = "positive";

        res.status(200).json({ sentimentScore, sentiment });
    } catch (error) {
        console.error('Error processing sentiment analysis:', error);
        return res.status(500).json({ message: 'Error processing sentiment analysis' });
    }
});

app.listen(port, () => {
    console.log(`Sentiment analysis server running on port ${port}`);
});
