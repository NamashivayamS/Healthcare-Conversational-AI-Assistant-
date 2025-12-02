// Test script for symptom extraction
import { MedicalChatbot } from './js/nlp-chatbot.js';

async function testSymptomExtraction() {
    const chatbot = new MedicalChatbot();
    
    // Wait for dataset to load
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const testInputs = [
        "I feel tired, running nose, body temperature is high",
        "I have a headache and fever",
        "My stomach hurts and I feel nauseous",
        "I'm coughing and have a sore throat",
        "I feel dizzy and have chest pain"
    ];
    
    console.log("Testing Symptom Extraction:\n");
    
    for (const input of testInputs) {
        const symptoms = chatbot.extractSymptoms(input);
        console.log(`Input: "${input}"`);
        console.log(`Detected symptoms: ${symptoms.join(', ')}`);
        console.log('---');
    }
}

testSymptomExtraction().catch(console.error); 