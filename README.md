# 🤖 AI Health Assistant - NLP-Powered Medical Chatbot

## 📋 Project Overview

This is an **NLP-powered medical chatbot** that understands natural language descriptions of symptoms and provides intelligent medical insights. Built for an NLP (Natural Language Processing) course project, it demonstrates advanced text processing, symptom extraction, and disease prediction capabilities.

## 🎯 Key Features

### **🧠 NLP Capabilities**
- **Natural Language Understanding**: Processes human-like symptom descriptions
- **Symptom Extraction**: Identifies medical symptoms from conversational text
- **Synonym Mapping**: Recognizes multiple ways to describe the same symptom
- **Context Awareness**: Understands complex symptom combinations

### **🏥 Medical Intelligence**
- **Disease Prediction**: Matches symptoms to 41 different medical conditions
- **Confidence Scoring**: Provides probability-based disease matching
- **Medical Descriptions**: Detailed explanations of conditions
- **Precaution Recommendations**: Actionable health advice

### **💬 Advanced Chat Interface**
- **Voice Input**: Speech-to-text functionality
- **Quick Actions**: Pre-defined symptom buttons
- **Real-time Analysis**: Live symptom detection and analysis
- **Visual Feedback**: Typing indicators and progress bars

## 🏗️ Technical Architecture

### **Frontend Technologies**
- **HTML5** + **Tailwind CSS** for responsive design
- **Vanilla JavaScript** (ES6 modules) for logic
- **Font Awesome** for icons
- **Chart.js** for data visualization

### **Backend & Data**
- **Firebase Authentication** (Email/Password + Google OAuth)
- **Firestore** for real-time data storage
- **CSV Dataset Processing** (4,922 medical records)

### **NLP Implementation**
```javascript
// Symptom extraction with synonyms
const symptomSynonyms = {
    'itching': ['itch', 'itchy', 'scratching'],
    'headache': ['head pain', 'migraine'],
    'fever': ['temperature', 'hot'],
    // ... 100+ symptom mappings
};
```

## 📊 Dataset Analysis

### **Medical Dataset Structure**
- **4,922 records** covering **41 diseases**
- **17 symptoms per disease** (maximum)
- **Severity weights** (1-7 scale)
- **Medical descriptions** and **precautions**

### **Sample Data**
```csv
Disease,Symptom_1,Symptom_2,Symptom_3,Symptom_4
Diabetes,fatigue,weight_loss,restlessness,lethargy
GERD,stomach_pain,acidity,ulcers_on_tongue,vomiting
```

## 🚀 How to Use

### **1. Basic Symptom Description**
```
User: "I have a headache and fever"
Bot: Analyzes symptoms → Provides disease matches with confidence scores
```

### **2. Complex Symptom Combinations**
```
User: "My stomach hurts, I feel nauseous, and I have acid reflux"
Bot: Extracts multiple symptoms → Calculates disease probabilities
```

### **3. Natural Language Processing**
```
User: "I'm feeling tired and my joints are stiff"
Bot: Recognizes "fatigue" and "joint_pain" → Suggests arthritis
```

## 🔧 Implementation Details

### **NLP Pipeline**

1. **Text Preprocessing**
   - Convert to lowercase
   - Remove punctuation
   - Tokenize input

2. **Symptom Extraction**
   - Map synonyms to medical terms
   - Extract relevant symptoms
   - Handle multiple symptom descriptions

3. **Disease Matching**
   - Calculate symptom overlap
   - Score disease probabilities
   - Rank top matches

4. **Response Generation**
   - Format medical information
   - Include confidence scores
   - Provide precautionary advice

### **Key Functions**

```javascript
// Extract symptoms from natural language
extractSymptoms(userInput) {
    // Maps 100+ synonyms to medical symptoms
    // Returns array of detected symptoms
}

// Calculate disease probability
calculateDiseaseProbability(symptoms) {
    // Matches symptoms to diseases
    // Returns ranked list with confidence scores
}

// Generate intelligent response
generateResponse(userInput, symptoms, diseaseMatches) {
    // Creates contextual medical advice
    // Includes descriptions and precautions
}
```

## 🎨 User Interface Features

### **Dashboard Integration**
- Embedded chatbot in main dashboard
- Real-time health tracking
- Conversation history storage

### **Dedicated Chat Interface**
- Full-screen chat experience
- Voice input capability
- Quick action buttons
- Detailed analysis panels

### **Visual Elements**
- Typing indicators
- Progress bars for confidence
- Color-coded responses
- Animated transitions

## 📈 NLP Performance Metrics

### **Symptom Recognition**
- **100+ symptom synonyms** mapped
- **Multi-language support** (English)
- **Context-aware extraction**

### **Disease Prediction**
- **41 diseases** in database
- **Confidence scoring** (0-100%)
- **Top 3 matches** provided

### **Response Quality**
- **Medical accuracy** based on dataset
- **Clear explanations** for users
- **Professional disclaimers**

## 🔒 Security & Privacy

### **Data Protection**
- User authentication required
- Health records encrypted
- No personal data shared

### **Medical Disclaimer**
- Not a replacement for professional care
- Educational purposes only
- Always consult healthcare providers

## 🛠️ Setup Instructions

### **1. Firebase Configuration**
```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  // ... other config
};
```

### **2. Dataset Loading**
- Place CSV files in `Healmate_dataset/` folder
- Ensure proper file permissions
- Verify data format

### **3. Voice Recognition**
- Requires HTTPS for production
- Browser compatibility check
- Fallback to text input

## 🎓 Educational Value

### **NLP Concepts Demonstrated**
- **Text Processing**: Natural language understanding
- **Pattern Recognition**: Symptom extraction
- **Machine Learning**: Probability-based matching
- **Semantic Analysis**: Synonym mapping

### **Medical AI Applications**
- **Symptom Analysis**: Automated health screening
- **Disease Prediction**: AI-assisted diagnosis
- **Health Education**: Patient information systems

## 🔮 Future Enhancements

### **Advanced NLP Features**
- **Multi-language support** (Spanish, French, etc.)
- **Context memory** across conversations
- **Sentiment analysis** for emotional support

### **Machine Learning Integration**
- **Neural networks** for better prediction
- **Deep learning** models for symptom analysis
- **Continuous learning** from user interactions

### **Medical Enhancements**
- **Drug interaction checking**
- **Lab result interpretation**
- **Treatment recommendation**

## 📝 Usage Examples

### **Example 1: Simple Symptoms**
```
User: "I have a headache"
Bot: "I detected: headache
     Possible conditions: Migraine, Hypertension
     Confidence: 75%
     Recommendation: Rest, stay hydrated, consult doctor if severe"
```

### **Example 2: Complex Symptoms**
```
User: "My stomach hurts, I'm vomiting, and I have a fever"
Bot: "I detected: stomach_pain, vomiting, high_fever
     Possible conditions: Gastroenteritis (85%), Food poisoning (70%)
     Precautions: Stay hydrated, rest, avoid solid foods"
```

## 🤝 Contributing

This project demonstrates advanced NLP techniques for medical applications. Key areas for contribution:

- **Enhanced symptom recognition**
- **Improved disease matching algorithms**
- **Better user interface design**
- **Additional medical datasets**

## 📄 License

Educational project for NLP course. Medical advice should always be verified by healthcare professionals.

---

**Built with ❤️ for NLP Education** 