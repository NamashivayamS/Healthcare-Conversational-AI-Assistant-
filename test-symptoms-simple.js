// Simple test for symptom extraction without Firebase dependencies

// Enhanced symptom mapping with expanded synonyms
const symptomSynonyms = {
    'itching': ['itch', 'itchy', 'scratching', 'pruritus', 'skin irritation'],
    'skin_rash': ['rash', 'skin rash', 'red spots', 'skin irritation', 'dermatitis', 'hives'],
    'nodal_skin_eruptions': ['bumps', 'skin bumps', 'eruptions', 'nodules', 'skin lesions'],
    'continuous_sneezing': ['sneezing', 'sneeze', 'runny nose', 'allergic rhinitis', 'hay fever'],
    'shivering': ['shiver', 'chills', 'cold', 'trembling', 'rigors'],
    'chills': ['chill', 'cold feeling', 'shivering', 'fever chills', 'rigors'],
    'joint_pain': ['joint pain', 'arthritis', 'bone pain', 'arthralgia', 'stiff joints'],
    'stomach_pain': ['stomach ache', 'abdominal pain', 'belly pain', 'gastralgia', 'cramps'],
    'acidity': ['acid reflux', 'heartburn', 'indigestion', 'gastric acid', 'burning sensation'],
    'ulcers_on_tongue': ['mouth ulcers', 'tongue sores', 'oral ulcers', 'canker sores'],
    'muscle_wasting': ['muscle loss', 'weakness', 'atrophy', 'muscle deterioration'],
    'vomiting': ['vomit', 'throwing up', 'nausea', 'emesis', 'sick'],
    'burning_micturition': ['painful urination', 'burning pee', 'dysuria', 'urinary pain'],
    'fatigue': ['tired', 'exhausted', 'weak', 'lethargic', 'run down', 'feel tired', 'feeling tired', 'tiredness', 'weariness'],
    'weight_gain': ['gaining weight', 'obesity', 'weight increase', 'putting on weight'],
    'anxiety': ['worried', 'nervous', 'stress', 'panic', 'uneasy'],
    'mood_swings': ['mood changes', 'emotional', 'irritable', 'moody', 'depression'],
    'weight_loss': ['losing weight', 'thin', 'weight decrease', 'slimming'],
    'restlessness': ['restless', 'can\'t sleep', 'insomnia', 'agitation', 'hyperactivity'],
    'lethargy': ['lazy', 'drowsy', 'sleepy', 'sluggish', 'tiredness'],
    'patches_in_throat': ['throat patches', 'sore throat', 'pharyngitis', 'throat irritation'],
    'irregular_sugar_level': ['diabetes', 'blood sugar', 'glucose', 'hyperglycemia'],
    'cough': ['coughing', 'dry cough', 'productive cough', 'chest cough'],
    'high_fever': ['fever', 'temperature', 'hot', 'pyrexia', 'elevated temperature', 'high temperature', 'body temperature is high', 'body temp is high', 'running a fever', 'have a fever', 'got a fever'],
    'sunken_eyes': ['dark circles', 'tired eyes', 'hollow eyes', 'eye bags'],
    'breathlessness': ['shortness of breath', 'difficulty breathing', 'dyspnea', 'wheezing'],
    'sweating': ['sweat', 'perspiration', 'excessive sweating', 'hyperhidrosis'],
    'dehydration': ['dehydrated', 'thirsty', 'dry mouth', 'lack of fluids'],
    'indigestion': ['upset stomach', 'digestive problems', 'dyspepsia', 'stomach upset'],
    'headache': ['head pain', 'migraine', 'cephalalgia', 'head ache', 'tension headache'],
    'yellowish_skin': ['jaundice', 'yellow skin', 'icterus', 'yellowing'],
    'dark_urine': ['dark pee', 'brown urine', 'concentrated urine', 'amber urine'],
    'nausea': ['sick', 'queasy', 'feeling sick', 'upset stomach'],
    'loss_of_appetite': ['not hungry', 'no appetite', 'anorexia', 'decreased hunger'],
    'pain_behind_the_eyes': ['eye pain', 'headache behind eyes', 'retro-orbital pain'],
    'back_pain': ['backache', 'spine pain', 'lumbar pain', 'lower back pain'],
    'constipation': ['can\'t poop', 'hard stool', 'difficulty passing stool', 'infrequent bowel movements'],
    'abdominal_pain': ['belly ache', 'stomach cramps', 'abdominal cramps', 'tummy pain'],
    'diarrhoea': ['diarrhea', 'loose stool', 'watery poop', 'frequent bowel movements'],
    'mild_fever': ['low fever', 'slight temperature', 'subfebrile', 'elevated temperature'],
    'yellow_urine': ['yellow pee', 'concentrated urine', 'dark yellow urine'],
    'yellowing_of_eyes': ['yellow eyes', 'jaundice eyes', 'scleral icterus'],
    'acute_liver_failure': ['liver problems', 'liver failure', 'hepatic failure', 'liver disease'],
    'fluid_overload': ['swelling', 'edema', 'water retention', 'fluid retention'],
    'swelling_of_stomach': ['bloated', 'swollen belly', 'abdominal distension', 'bloating'],
    'swelled_lymph_nodes': ['swollen glands', 'lymph nodes', 'lymphadenopathy', 'swollen lymph'],
    'malaise': ['general weakness', 'feeling unwell', 'generalized weakness', 'fatigue'],
    'blurred_and_distorted_vision': ['blurry vision', 'eye problems', 'visual disturbances', 'poor vision'],
    'phlegm': ['mucus', 'sputum', 'thick mucus', 'respiratory secretions'],
    'throat_irritation': ['sore throat', 'throat pain', 'pharyngitis', 'throat discomfort'],
    'redness_of_eyes': ['red eyes', 'bloodshot eyes', 'conjunctivitis', 'eye redness'],
    'sinus_pressure': ['sinus pain', 'face pressure', 'sinus headache', 'facial pressure'],
    'runny_nose': ['runny nose', 'running nose', 'nasal discharge', 'rhinorrhea', 'watery nose', 'nose running', 'dripping nose'],
    'congestion': ['stuffy nose', 'blocked nose', 'nasal congestion', 'difficulty breathing through nose'],
    'chest_pain': ['chest ache', 'heart pain', 'angina', 'chest discomfort'],
    'weakness_in_limbs': ['weak arms', 'weak legs', 'limb weakness', 'muscle weakness'],
    'fast_heart_rate': ['rapid heartbeat', 'tachycardia', 'palpitations', 'racing heart'],
    'pain_during_bowel_movements': ['painful poop', 'anal pain', 'defecation pain', 'bowel movement pain'],
    'pain_in_anal_region': ['anal pain', 'rectal pain', 'perianal pain', 'anal discomfort'],
    'bloody_stool': ['blood in stool', 'rectal bleeding', 'hematochezia', 'bloody poop'],
    'irritation_in_anus': ['anal irritation', 'rectal irritation', 'perianal irritation'],
    'neck_pain': ['neck ache', 'cervical pain', 'stiff neck', 'neck stiffness'],
    'dizziness': ['dizzy', 'vertigo', 'lightheadedness', 'unsteady feeling'],
    'cramps': ['muscle cramps', 'spasms', 'muscle spasms', 'charley horse'],
    'bruising': ['bruises', 'black and blue', 'ecchymosis', 'contusions'],
    'obesity': ['overweight', 'fat', 'excess weight', 'high BMI'],
    'swollen_legs': ['swollen ankles', 'leg swelling', 'lower extremity edema', 'ankle swelling'],
    'swollen_blood_vessels': ['varicose veins', 'spider veins', 'venous insufficiency', 'vascular problems'],
    'puffy_face_and_eyes': ['swollen face', 'puffy eyes', 'facial edema', 'periorbital edema'],
    'enlarged_thyroid': ['goiter', 'thyroid swelling', 'thyroid enlargement', 'neck swelling'],
    'brittle_nails': ['weak nails', 'nail problems', 'nail brittleness', 'fragile nails'],
    'swollen_extremeties': ['swollen hands', 'swollen feet', 'peripheral edema', 'limb swelling'],
    'excessive_hunger': ['always hungry', 'polyphagia', 'increased appetite', 'constant hunger'],
    'extra_marital_contacts': ['multiple partners', 'risky behavior', 'unprotected sex', 'high-risk behavior'],
    'drying_and_tingling_lips': ['dry lips', 'tingling lips', 'lip numbness', 'lip paresthesia'],
    'slurred_speech': ['slurred words', 'speech problems', 'dysarthria', 'difficulty speaking'],
    'knee_pain': ['knee ache', 'joint pain', 'knee discomfort', 'patellar pain'],
    'hip_joint_pain': ['hip pain', 'pelvic pain', 'hip discomfort', 'coxalgia'],
    'muscle_weakness': ['weak muscles', 'muscle fatigue', 'myasthenia', 'muscle tiredness'],
    'stiff_neck': ['neck stiffness', 'cervical stiffness', 'meningismus', 'neck rigidity'],
    'swelling_joints': ['joint swelling', 'arthritis', 'joint inflammation', 'arthralgia'],
    'movement_stiffness': ['stiff movement', 'rigidity', 'muscle stiffness', 'bradykinesia'],
    'spinning_movements': ['vertigo', 'dizziness', 'rotational vertigo', 'spinning sensation'],
    'loss_of_balance': ['balance problems', 'unsteady', 'ataxia', 'coordination problems'],
    'unsteadiness': ['unsteady gait', 'balance issues', 'gait disturbance', 'walking problems'],
    'weakness_of_one_body_side': ['hemiparesis', 'one-sided weakness', 'hemiplegia', 'unilateral weakness'],
    'loss_of_smell': ['anosmia', 'no smell', 'olfactory loss', 'smell problems'],
    'bladder_discomfort': ['bladder pain', 'urinary discomfort', 'cystitis', 'bladder irritation'],
    'foul_smell_ofurine': ['bad smelling urine', 'urine odor', 'malodorous urine', 'strong urine smell'],
    'continuous_feel_of_urine': ['frequent urination', 'urinary urgency', 'polyuria', 'urinary frequency'],
    'passage_of_gases': ['gas', 'flatulence', 'bloating', 'intestinal gas'],
    'internal_itching': ['internal itch', 'anal itching', 'perianal itching', 'rectal itching'],
    'toxic_look_(typhos)': ['toxic appearance', 'sickly look', 'septic appearance', 'ill appearance'],
    'depression': ['sad', 'depressed', 'low mood', 'melancholy', 'hopelessness'],
    'irritability': ['irritable', 'moody', 'cranky', 'easily annoyed', 'short tempered'],
    'muscle_pain': ['myalgia', 'muscle ache', 'muscle soreness', 'muscle tenderness'],
    'altered_sensorium': ['confusion', 'mental changes', 'delirium', 'cognitive impairment']
};

// Enhanced symptom extraction function
function extractSymptoms(userInput) {
    const symptoms = [];
    const inputLower = userInput.toLowerCase();
    
    // Enhanced symptom extraction with better natural language processing
    const detectedSymptoms = new Set();
    
    // First pass: exact matches
    for (const [symptom, synonyms] of Object.entries(symptomSynonyms)) {
        for (const synonym of synonyms) {
            if (inputLower.includes(synonym)) {
                detectedSymptoms.add(symptom);
                break;
            }
        }
    }
    
    // Second pass: handle common natural language patterns
    const naturalLanguagePatterns = {
        'fatigue': ['feel tired', 'feeling tired', 'am tired', 'i\'m tired', 'very tired', 'so tired'],
        'runny_nose': ['running nose', 'nose running', 'dripping nose', 'watery nose'],
        'high_fever': ['body temperature is high', 'body temp is high', 'temperature is high', 'temp is high', 'running a fever', 'have a fever', 'got a fever', 'high temperature'],
        'headache': ['head hurts', 'head is hurting', 'head pain', 'head ache'],
        'sore_throat': ['throat hurts', 'throat is sore', 'throat pain', 'throat is hurting'],
        'cough': ['coughing', 'keep coughing', 'can\'t stop coughing'],
        'nausea': ['feel sick', 'feeling sick', 'feel nauseous', 'feeling nauseous'],
        'vomiting': ['throwing up', 'vomited', 'threw up', 'been sick'],
        'diarrhoea': ['diarrhea', 'loose stools', 'watery stools', 'running to bathroom'],
        'constipation': ['can\'t go', 'hard to go', 'difficulty going', 'blocked up'],
        'abdominal_pain': ['stomach hurts', 'belly hurts', 'tummy hurts', 'stomach pain', 'belly pain'],
        'chest_pain': ['chest hurts', 'chest is hurting', 'chest discomfort'],
        'back_pain': ['back hurts', 'back is hurting', 'back ache'],
        'joint_pain': ['joints hurt', 'joints are hurting', 'bone pain'],
        'muscle_pain': ['muscles hurt', 'muscle ache', 'body aches', 'body is aching'],
        'dizziness': ['feel dizzy', 'feeling dizzy', 'lightheaded', 'feel lightheaded'],
        'breathlessness': ['can\'t breathe', 'difficulty breathing', 'short of breath', 'breathing problems'],
        'sweating': ['sweating a lot', 'excessive sweating', 'sweating profusely'],
        'chills': ['feel cold', 'feeling cold', 'shivering', 'chills and fever'],
        'loss_of_appetite': ['not hungry', 'no appetite', 'don\'t want to eat', 'can\'t eat'],
        'excessive_hunger': ['always hungry', 'very hungry', 'constantly hungry', 'hungry all the time'],
        'excessive_thirst': ['very thirsty', 'always thirsty', 'constantly thirsty', 'thirsty all the time'],
        'frequent_urination': ['peeing a lot', 'urinating frequently', 'going to bathroom often'],
        'insomnia': ['can\'t sleep', 'trouble sleeping', 'sleep problems', 'difficulty sleeping'],
        'excessive_sleep': ['sleeping too much', 'always sleeping', 'sleeping all the time'],
        'anxiety': ['feel anxious', 'feeling anxious', 'worried', 'nervous'],
        'depression': ['feel depressed', 'feeling depressed', 'sad', 'down'],
        'irritability': ['irritable', 'moody', 'cranky', 'easily annoyed'],
        'confusion': ['confused', 'mental confusion', 'can\'t think clearly', 'brain fog']
    };
    
    // Check for natural language patterns
    for (const [symptom, patterns] of Object.entries(naturalLanguagePatterns)) {
        for (const pattern of patterns) {
            if (inputLower.includes(pattern)) {
                detectedSymptoms.add(symptom);
                break;
            }
        }
    }
    
    // Third pass: handle temperature-related expressions
    if (inputLower.includes('temperature') || inputLower.includes('temp') || inputLower.includes('fever')) {
        if (inputLower.includes('high') || inputLower.includes('elevated') || inputLower.includes('running')) {
            detectedSymptoms.add('high_fever');
        } else if (inputLower.includes('low') || inputLower.includes('mild')) {
            detectedSymptoms.add('mild_fever');
        }
    }
    
    // Fourth pass: handle body part + pain patterns
    const bodyParts = ['head', 'throat', 'chest', 'back', 'stomach', 'belly', 'tummy', 'joints', 'muscles', 'neck', 'ears', 'eyes', 'nose', 'mouth', 'teeth', 'gums'];
    const painWords = ['hurts', 'pain', 'ache', 'sore', 'tender', 'burning', 'sharp', 'dull', 'throbbing'];
    
    for (const bodyPart of bodyParts) {
        for (const painWord of painWords) {
            if (inputLower.includes(bodyPart) && inputLower.includes(painWord)) {
                // Map body parts to specific symptoms
                const bodyPartMap = {
                    'head': 'headache',
                    'throat': 'sore_throat',
                    'chest': 'chest_pain',
                    'back': 'back_pain',
                    'stomach': 'abdominal_pain',
                    'belly': 'abdominal_pain',
                    'tummy': 'abdominal_pain',
                    'joints': 'joint_pain',
                    'muscles': 'muscle_pain',
                    'neck': 'neck_pain',
                    'ears': 'ear_pain',
                    'eyes': 'pain_behind_the_eyes',
                    'nose': 'nasal_congestion',
                    'mouth': 'mouth_sores',
                    'teeth': 'tooth_pain',
                    'gums': 'gum_pain'
                };
                
                if (bodyPartMap[bodyPart]) {
                    detectedSymptoms.add(bodyPartMap[bodyPart]);
                }
            }
        }
    }

    return Array.from(detectedSymptoms);
}

// Test the symptom extraction
const testInputs = [
    "I feel tired, running nose, body temperature is high",
    "I have a headache and fever",
    "My stomach hurts and I feel nauseous",
    "I'm coughing and have a sore throat",
    "I feel dizzy and have chest pain",
    "I have a runny nose and feel exhausted",
    "My body temperature is elevated and I'm feeling weak",
    "I feel tired and my nose is running"
];

console.log("Testing Enhanced Symptom Extraction:\n");

for (const input of testInputs) {
    const symptoms = extractSymptoms(input);
    console.log(`Input: "${input}"`);
    console.log(`Detected symptoms: ${symptoms.join(', ')}`);
    console.log('---');
} 