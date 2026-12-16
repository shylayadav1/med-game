(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ClueClinic = root.ClueClinic || {};
    Object.assign(root.ClueClinic, factory());
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var MEDIUM_CONDITIONS = [
    // ========================
    // RESPIRATORY (8)
    // ========================
    {
      id: 'pneumonia',
      name: 'Pneumonia',
      aliases: ['lung infection', 'community-acquired pneumonia', 'walking pneumonia'],
      difficulty: 'medium',
      bodySystem: 'Respiratory',
      causeType: 'Bacterial',
      contagious: true,
      symptomTags: ['Cough', 'Fever', 'Shortness of Breath', 'Chest Pain', 'Chills'],
      patientContext: 'A college sophomore develops a high fever, shaking chills, and sharp pain on one side of the chest when taking a deep breath.',
      clues: [
        'Presents with a productive cough (bringing up yellow or rust-colored sputum), fever, and localized chest pain that worsens on deep inhalation.',
        'Often follows an upper respiratory infection or weakened airway clearance, progressing acutely over 1 to 3 days.',
        'Auscultation with a stethoscope reveals localized crackles (rales) and dullness to percussion over one lobe of the lung.',
        'A chest X-ray typically confirms a cloudy white patch of fluid consolidation inside a specific lung segment.',
        'Caused by infectious encapsulated bacteria (such as pneumococci) multiplying in the alveoli—the tiny air sacs where oxygen enters the blood—filling them with inflammatory fluid.'
      ],
      explanation: 'Pneumonia is an infection of the lower respiratory tract in which the microscopic air sacs (alveoli) become inflamed and fill with pus and fluid, making gas exchange harder.',
      takeawayFact: 'Because healthy alveoli are filled with air, they appear dark on a chest X-ray—while fluid-filled alveoli stand out as a bright white shadow.',
      careNote: 'Bacterial cases require a full course of prescribed antibiotics and rest; seek urgent care if oxygen levels drop, breathing becomes rapid, or confusion sets in.'
    },
    {
      id: 'acute-bronchitis',
      name: 'Acute Bronchitis',
      aliases: ['chest cold', 'bronchial inflammation', 'bronchitis'],
      difficulty: 'medium',
      bodySystem: 'Respiratory',
      causeType: 'Viral',
      contagious: true,
      symptomTags: ['Cough', 'Chest Tightness', 'Tiredness', 'Sore Throat'],
      patientContext: 'Five days after a mild nasal cold, a high-school track runner develops a deep, persistent cough with mild soreness behind the sternum.',
      clues: [
        'Centers on a persistent, nagging cough—sometimes producing clear or pale mucus—along with soreness behind the breastbone.',
        'Typically follows a mild viral upper respiratory cold and lingers for 1 to 3 weeks while slowly improving.',
        'Lung exam may show coarse wheezes or rhonchi that clear partially after coughing, without high fever or localized lung dullness.',
        'A chest X-ray is usually normal, helping clinicians rule out deeper air-sac infection when a cough persists.',
        'Triggered by respiratory viruses inflaming the mucous membranes of the bronchi (the main branching airways leading into the lungs), causing excess mucus and airway sensitivity.'
      ],
      explanation: 'Acute bronchitis occurs when a virus irritates the lining of the bronchi—the medium-sized air tubes branching off the windpipe. Swollen bronchial walls and extra mucus trigger coughing reflexes for weeks as cilia (hair-like sweepers) heal.',
      takeawayFact: 'Even though the cough can last two to three weeks, most acute cases are viral, meaning antibiotics do not speed recovery.',
      careNote: 'Hydration, honey (for teens and adults), and avoiding smoke help irritated airways recover; see a clinician if a high fever, bloody sputum, or shortness of breath develops.'
    },
    {
      id: 'copd',
      name: 'COPD (Emphysema)',
      aliases: ['copd', 'emphysema', 'chronic obstructive pulmonary disease', 'chronic bronchitis'],
      difficulty: 'medium',
      bodySystem: 'Respiratory',
      causeType: 'Nutrition / Lifestyle',
      contagious: false,
      symptomTags: ['Shortness of Breath', 'Cough', 'Wheezing', 'Chest Tightness'],
      patientContext: 'A 62-year-old former long-term smoker notices progressive breathlessness when climbing a single flight of stairs and a daily morning cough.',
      clues: [
        'Features progressive shortness of breath during mild exertion and a chronic cough localized to the lower airways.',
        'Develops slowly over decades, strongly linked to long-term tobacco smoking or chronic inhalation of smoke and airborne irritants.',
        'Physical exam often reveals a barrel-shaped chest, prolonged exhalation, and faint breath sounds as air becomes trapped in the lungs.',
        'Spirometry (a breathing-volume test) confirms airflow obstruction that does not fully reverse after using a bronchodilator inhaler.',
        'Results from long-term lifestyle smoke exposure destroying elastic alveolar walls and narrowing small airways, permanently reducing gas-exchange surface area.'
      ],
      explanation: 'Chronic obstructive pulmonary disease (COPD), including emphysema, happens when chronic irritants—most commonly cigarette smoke—break down the elastic walls between alveoli and inflame small airways, trapping stale air inside the lungs.',
      takeawayFact: 'Unlike asthma, where airway narrowing reverses cleanly between flare-ups, structural damage to the alveolar sacs in emphysema is permanent—making smoking cessation the most effective step.',
      careNote: 'Quitting smoking, prescribed long-acting bronchodilator inhalers, and pulmonary rehabilitation improve stamina; seek prompt care during sudden flare-ups with increased sputum or breathlessness.'
    },
    {
      id: 'pulmonary-embolism',
      name: 'Pulmonary Embolism',
      aliases: ['pe', 'lung blood clot', 'pulmonary clot'],
      difficulty: 'medium',
      bodySystem: 'Respiratory',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Shortness of Breath', 'Chest Pain', 'Palpitations', 'Dizziness'],
      patientContext: 'Two days after a 12-hour international flight and recent knee surgery, a traveler stands up and experiences sudden breathlessness and sharp chest pain.',
      clues: [
        'Begins abruptly with unexplained shortness of breath, racing heart rate, and sharp chest pain that intensifies on inhalation.',
        'Major risk factors include prolonged immobility (long flights or bed rest), recent leg surgery, casts, or inherited clotting tendencies.',
        'Exam shows rapid breathing, fast pulse, and low blood oxygen saturation, sometimes paired with one swollen, tender calf.',
        'Diagnosis relies on a D-dimer blood screen and a contrast CT pulmonary angiogram (specialized chest scan visualizing lung arteries).',
        'Occurs through an internal clotting process when a deep leg-vein blood clot breaks loose, travels through the heart, and blocks a pulmonary artery in the lungs.'
      ],
      explanation: 'A pulmonary embolism happens when a blood clot—usually formed in a deep vein of the leg (deep vein thrombosis)—breaks free, rides through the right side of the heart, and lodges in a lung artery, blocking blood flow from picking up oxygen.',
      takeawayFact: 'Moving your ankles, staying hydrated, and walking the aisle periodically on long trips keeps leg blood flowing smoothly so clots are far less likely to form.',
      careNote: 'Sudden shortness of breath and pleuritic chest pain—especially with one swollen calf—is a medical emergency requiring immediate hospital evaluation and blood-thinning therapy.'
    },
    {
      id: 'pneumothorax',
      name: 'Pneumothorax',
      aliases: ['collapsed lung', 'air in pleural space', 'lung collapse'],
      difficulty: 'medium',
      bodySystem: 'Respiratory',
      causeType: 'Physical / Environmental',
      contagious: false,
      symptomTags: ['Chest Pain', 'Shortness of Breath', 'Chest Tightness'],
      patientContext: 'A tall, lean college basketball player feels a sudden sharp pain on the right side of the chest and trouble catching a full breath right after practice.',
      clues: [
        'Strikes suddenly with sharp, one-sided chest pain and sudden shortness of breath.',
        'Can follow blunt chest trauma, a rib fracture, or occur spontaneously in tall, thin young adults when a tiny surface air blister ruptures.',
        'Listening to the chest reveals absent or markedly decreased breath sounds and a hollow drum-like sound on percussion on the affected side.',
        'An upright chest X-ray shows a visible lung-edge line with dark air space outside the shrunken lung.',
        'Caused by a physical breach letting air leak into the pleural space (the sealed cavity between the lung and chest wall), breaking the vacuum that keeps the lung inflated.'
      ],
      explanation: 'Normally, negative suction pressure in the thin pleural space keeps your spongy lungs expanded against the chest wall. When air enters that space from a surface tear or chest injury, the lung partially or fully collapses.',
      takeawayFact: 'A small air leak may reabsorb naturally over days, while larger collapses are treated by gently venting the trapped air with a small catheter or chest tube.',
      careNote: 'Any sudden one-sided chest pain paired with shortness of breath should be evaluated urgently in an emergency department.'
    },
    {
      id: 'tuberculosis',
      name: 'Tuberculosis',
      aliases: ['tb', 'mycobacterium tuberculosis', 'consumption'],
      difficulty: 'medium',
      bodySystem: 'Respiratory',
      causeType: 'Bacterial',
      contagious: true,
      symptomTags: ['Cough', 'Night Sweats', 'Weight Loss', 'Fever', 'Tiredness'],
      patientContext: 'Over two months, a volunteer returning from an overcrowded shelter develops a chronic cough, drenching night sweats, and unintentional weight loss.',
      clues: [
        'Presents with a chronic cough lasting more than three weeks—sometimes coughing up blood-streaked sputum—plus fatigue in the chest.',
        'Develops gradually over weeks to months, accompanied by low-grade afternoon fevers, drenching night sweats, and weight loss.',
        'Physical exam may show crackles in the upper lung fields and enlarged lymph nodes.',
        'Clinicians screen with a skin test (PPD) or interferon-gamma blood test and confirm active lung disease using chest X-ray and sputum cultures.',
        'Caused by slow-growing airborne acid-fast rod bacteria that evade macrophages and trigger walled-off granulomas inside lung tissue.'
      ],
      explanation: 'Tuberculosis is caused by slow-growing rod-shaped bacteria spread through microscopic airborne droplets when an infected person coughs. Immune cells surround the bacteria in small nodules (granulomas) in the upper lungs, which can reactivate or damage tissue over time.',
      takeawayFact: 'Because these bacteria divide very slowly and hide inside immune cells, curing an active infection requires taking a combination of antibiotics reliably for several months.',
      careNote: 'A cough lasting longer than three weeks with night sweats or weight loss warrants medical testing and airborne precautions until evaluated.'
    },
    {
      id: 'bronchiolitis',
      name: 'Bronchiolitis',
      aliases: ['rsv', 'infant wheezing', 'small airway infection'],
      difficulty: 'medium',
      bodySystem: 'Respiratory',
      causeType: 'Viral',
      contagious: true,
      symptomTags: ['Wheezing', 'Cough', 'Shortness of Breath', 'Runny Nose', 'Fever'],
      patientContext: 'An 8-month-old infant starts with clear nasal congestion from a daycare sibling, then begins breathing fast with high-pitched wheezing two days later.',
      clues: [
        'Begins with nasal congestion and mild fever, then progresses to rapid breathing, coughing, and audible wheezing in the lower chest.',
        'Peaks between days 3 and 5 of illness during fall and winter outbreaks, almost exclusively affecting children under 2 years old.',
        'Exam shows nasal flaring, ribs pulling inward with each breath (retractions), and widespread high-pitched expiratory wheezes.',
        'Diagnosed clinically based on age and seasonal pattern, often supported by pulse oximetry and a nasal viral swab (frequently identifying the most common seasonal viral trigger).',
        'Caused by a respiratory virus infecting and swelling the tiny terminal airways—plugging them with mucus and cellular debris.'
      ],
      explanation: 'In infants and toddlers, the smallest airway tubes (bronchioles) are only millimeters wide. When a seasonal virus like RSV inflames their lining and fills them with thick mucus, air struggles to squeeze out, causing wheezing and fast breathing.',
      takeawayFact: 'Because tiny airways are blocked by swelling and mucus rather than muscle spasm alone, gentle nasal suctioning and hydration are more helpful than standard asthma inhalers.',
      careNote: 'Watch babies closely for fast breathing, ribs sucking inward, bluish lips, or poor feeding—those signs require prompt pediatric emergency care.'
    },
    {
      id: 'epiglottitis',
      name: 'Epiglottitis',
      aliases: ['swollen epiglottis', 'supraglottic infection', 'airway flap swelling'],
      difficulty: 'medium',
      bodySystem: 'Respiratory',
      causeType: 'Bacterial',
      contagious: true,
      symptomTags: ['Sore Throat', 'Difficulty Swallowing', 'Fever', 'Shortness of Breath'],
      patientContext: 'An unvaccinated child develops a sudden high fever, muffled voice, severe throat pain, and sits leaning forward drooling to keep breathing.',
      clues: [
        'Starts abruptly with severe throat pain, high fever, and intense difficulty swallowing that leads to drooling.',
        'Progresses rapidly over hours, predominantly in unvaccinated individuals, without the gradual barking cough of viral croup.',
        'The patient sits upright leaning forward with chin thrust out (tripod position) and makes a high-pitched sound when inhaling (stridor).',
        'Airway security comes first; lateral neck X-ray classically reveals a swollen, rounded tissue shadow ("thumbprint sign") above the voice box.',
        'Caused by invasive bacteria (classically Haemophilus influenzae type b) infecting the cartilaginous flap that normally covers the windpipe during swallowing.'
      ],
      explanation: 'The epiglottis is a leaf-shaped flap of cartilage at the base of your tongue that folds over your windpipe when you swallow. Bacterial infection makes this flap swell dramatically, threatening to seal off the upper airway.',
      takeawayFact: 'Routine childhood Hib vaccination has made this life-threatening airway emergency dramatically rarer than it was before the 1990s.',
      careNote: 'Sudden severe sore throat with drooling, muffled voice, and leaning forward to breathe is an immediate airway emergency—call 911 and keep the person calm and upright.'
    },

    // ========================
    // DIGESTIVE (9)
    // ========================
    {
      id: 'gallstones',
      name: 'Gallstones (Cholelithiasis)',
      aliases: ['gallstones', 'cholelithiasis', 'biliary colic', 'gallbladder stones'],
      difficulty: 'medium',
      bodySystem: 'Digestive',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Tummy Pain', 'Nausea', 'Vomiting', 'Back Pain'],
      patientContext: 'An hour after eating fried chicken and buttery mashed potatoes, a 42-year-old feels intense cramping under the right ribcage radiating to the right shoulder blade.',
      clues: [
        'Causes sharp or steady squeezing pain in the upper right abdomen that frequently radiates to the back or right shoulder blade.',
        'Episodes classically flare 30 to 90 minutes after heavy, fatty meals when the gallbladder contracts to release bile.',
        'Pressing beneath the right ribcage while the patient inhales deeply can trigger a sudden pause in breathing due to tenderness.',
        'An abdominal ultrasound easily detects solid, bright echoes casting dark shadows inside the small pear-shaped sac under the liver.',
        'Forms through an internal chemical imbalance when cholesterol or bile pigments crystallize out of liquid bile into hard pebbles inside the gallbladder.'
      ],
      explanation: 'Your liver produces bile to help digest fats, and your gallbladder stores and concentrates it. When cholesterol or bilirubin levels in bile become too concentrated, solid crystals form and can temporarily block the bile duct when the sac squeezes.',
      takeawayFact: 'You can live completely normally without a gallbladder if surgery is needed—bile simply flows directly from the liver into the small intestine at a steady trickle.',
      careNote: 'Seek urgent care if upper right abdominal pain lasts more than a few hours, or comes with fever, chills, or yellowing of the eyes.'
    },
    {
      id: 'peptic-ulcer-disease',
      name: 'Peptic Ulcer Disease',
      aliases: ['stomach ulcer', 'duodenal ulcer', 'pud', 'ulcer'],
      difficulty: 'medium',
      bodySystem: 'Digestive',
      causeType: 'Bacterial',
      contagious: false,
      symptomTags: ['Tummy Pain', 'Heartburn', 'Nausea', 'Loss of Appetite'],
      patientContext: 'A graduate student notices a gnawing, burning ache in the upper middle belly that wakes them up at 2:00 AM and briefly eases after eating crackers.',
      clues: [
        'Produces a gnawing or burning ache in the upper central abdomen (epigastrium), often worse on an empty stomach.',
        'Pain may improve temporarily right after eating or taking antacids, then return hours later, and worsens with frequent ibuprofen use.',
        'Physical exam reveals mild tenderness localized to the upper midline belly without rebound rigidity.',
        'Confirmed via upper endoscopy (a flexible camera inspecting the stomach lining) alongside breath or stool tests for spiral bacteria.',
        'Most commonly driven by Helicobacter pylori bacteria weakening the protective mucus layer so stomach acid erodes a raw sore into the lining.'
      ],
      explanation: 'Your stomach and upper small intestine (duodenum) are lined with a thick protective mucus barrier. When hardy spiral bacteria (H. pylori) colonize that lining—or painkillers like NSAIDs block protective prostaglandins—acid digests a shallow crater into the tissue.',
      takeawayFact: 'Until Barry Marshall and Robin Warren proved bacteria caused most ulcers in the 1980s (for which they won the Nobel Prize), doctors blamed stress and spicy food alone.',
      careNote: 'Avoid overusing NSAID pain relievers on an empty stomach, and get medical care right away for black tarry stools or vomiting material resembling coffee grounds.'
    },
    {
      id: 'crohns-disease',
      name: "Crohn's Disease",
      aliases: ['crohns', 'crohn disease', 'inflammatory bowel disease', 'ibd'],
      difficulty: 'medium',
      bodySystem: 'Digestive',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Tummy Pain', 'Diarrhea', 'Weight Loss', 'Tiredness', 'Joint Pain'],
      patientContext: 'A 19-year-old experiences months of cramping in the lower right abdomen, recurring loose stools, mouth sores, and unintentional weight loss.',
      clues: [
        'Presents with chronic cramping abdominal pain (frequently lower right quadrant), persistent diarrhea, and fatigue.',
        'Follows a relapsing-remitting chronic course over months or years, often accompanied by poor nutrient absorption and weight loss.',
        'Exam may show lower right abdominal tenderness, mouth ulcers, or joint soreness outside the digestive tract.',
        'Colonoscopy and MRI enterography reveal patchy "skip lesions" of deep inflammation anywhere from the mouth to the end of the digestive tract.',
        'Driven by an inappropriate autoimmune-like attack where immune cells overreact to normal gut microbes, inflaming the full thickness of the bowel wall.'
      ],
      explanation: 'Crohn’s disease is a chronic inflammatory bowel condition in which the immune system triggers patchy, deep-wall inflammation along the digestive tract—most often where the small intestine meets the large intestine.',
      takeawayFact: 'Because inflammation can skip healthy segments and affect all layers of the intestinal wall, nutrition support and targeted immune medicines help keep the gut calm.',
      careNote: 'Ongoing diarrhea, weight loss, or blood in the stool needs evaluation by a gastroenterologist rather than long-term self-treatment.'
    },
    {
      id: 'ulcerative-colitis',
      name: 'Ulcerative Colitis',
      aliases: ['uc', 'colitis', 'inflammatory colon disease'],
      difficulty: 'medium',
      bodySystem: 'Digestive',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Diarrhea', 'Tummy Pain', 'Weight Loss', 'Tiredness', 'Fever'],
      patientContext: 'A 24-year-old develops urgent, frequent watery stools mixed with streaks of bright red blood and cramping in the lower left abdomen.',
      clues: [
        'Causes frequent urgent bowel movements with bloody diarrhea and cramping in the lower abdomen.',
        'Runs a chronic course of flares and remissions; unlike patchy small-bowel inflammation, it stays strictly confined to the large intestine.',
        'Exam shows lower abdominal tenderness, pale conjunctiva from chronic blood loss anemia, and urgency.',
        'Colonoscopy with tissue biopsy reveals continuous surface inflammation and tiny sores starting at the rectum and extending upward through the colon.',
        'Results from a dysregulated immune response targeting the inner mucosal lining of the colon without any contagious pathogen.'
      ],
      explanation: 'Ulcerative colitis is an immune-mediated inflammatory bowel disease that causes continuous shallow ulcers along the inner lining of the colon (large intestine) and rectum, preventing the colon from absorbing water normally.',
      takeawayFact: 'Unlike Crohn’s disease, which can skip patches anywhere in the GI tract, this condition marches continuously upward from the rectum along the colon lining alone.',
      careNote: 'Bloody diarrhea or nocturnal bowel urgency should always be evaluated promptly by a physician to confirm diagnosis and protect hydration and iron levels.'
    },
    {
      id: 'acute-pancreatitis',
      name: 'Acute Pancreatitis',
      aliases: ['pancreas inflammation', 'pancreatitis', 'inflamed pancreas'],
      difficulty: 'medium',
      bodySystem: 'Digestive',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Tummy Pain', 'Nausea', 'Vomiting', 'Back Pain', 'Fever'],
      patientContext: 'A person with a history of biliary sludge develops severe boring pain in the upper abdomen radiating straight through to the mid-back, relieved slightly by leaning forward.',
      clues: [
        'Causes severe, deep boring pain in the upper abdomen that radiates straight through to the back, paired with persistent nausea and vomiting.',
        'Most frequently triggered by a tiny gallstone blocking a shared digestive duct or heavy alcohol intake.',
        'Patients often sit curled forward for mild relief; exam shows marked upper abdominal tenderness and quiet bowel sounds.',
        'Blood tests show markedly elevated digestive enzymes (lipase and amylase—more than three times normal), often paired with abdominal CT imaging.',
        'Happens when digestive enzymes activate prematurely inside the pancreas itself instead of waiting until they reach the small intestine, causing self-digestion and swelling.'
      ],
      explanation: 'The pancreas normally sends inactive protein- and fat-digesting enzymes down a duct into the small intestine. When a blockage or cellular injury activates those enzymes too early inside the gland, they irritate and inflame the pancreas.',
      takeawayFact: 'Giving the digestive tract temporary rest with IV fluids—instead of eating solid food—stops the pancreas from pumping out more enzymes while it heals.',
      careNote: 'Severe upper abdominal pain radiating to the back with nonstop vomiting requires emergency hospital care.'
    },
    {
      id: 'diverticulitis',
      name: 'Diverticulitis',
      aliases: ['infected colon pouch', 'colon pouch inflammation', 'left-sided appendicitis'],
      difficulty: 'medium',
      bodySystem: 'Digestive',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Tummy Pain', 'Fever', 'Nausea', 'Loss of Appetite'],
      patientContext: 'A 58-year-old who rarely eats high-fiber foods develops steady pain in the lower left abdomen, a mild fever, and loss of appetite over two days.',
      clues: [
        'Produces steady, aching pain localized to the lower left quadrant of the abdomen along with low-grade fever.',
        'More common in older adults and associated with low dietary fiber and high pressure inside the colon.',
        'Physical exam reveals localized tenderness and guarding in the lower left belly.',
        'A CT scan of the abdomen reveals inflamed outpouchings and thickened colon wall in the sigmoid colon.',
        'Occurs when tiny pressure-formed pouches in the muscular wall of the large intestine become obstructed, causing localized wall micro-irritation and bacterial overgrowth.'
      ],
      explanation: 'Over years, straining and pressure in the lower large intestine can push small pockets of lining through weak spots in the muscle wall. If a tiny pocket gets blocked and irritated, it swells into an inflamed pouch on the lower left side.',
      takeawayFact: 'Fiber-rich vegetables, beans, and whole grains keep stool soft so the colon doesn’t have to squeeze as hard, helping prevent new pouches from forming.',
      careNote: 'Persistent lower left belly pain with fever needs a medical check to determine whether bowel rest, antibiotics, or imaging is needed.'
    },
    {
      id: 'hepatitis-a',
      name: 'Hepatitis A',
      aliases: ['hep a', 'infectious jaundice', 'hav'],
      difficulty: 'medium',
      bodySystem: 'Digestive',
      causeType: 'Viral',
      contagious: true,
      symptomTags: ['Jaundice', 'Nausea', 'Tiredness', 'Tummy Pain', 'Loss of Appetite'],
      patientContext: 'Three weeks after eating raw shellfish while traveling abroad, a student develops dark tea-colored urine, nausea, and yellowing of the whites of the eyes.',
      clues: [
        'Begins with fatigue, nausea, loss of appetite, and right upper abdominal discomfort before turning skin and eyes yellow.',
        'Appears 2 to 6 weeks after ingesting contaminated water, ice, or raw shellfish (fecal-oral transmission).',
        'Physical exam reveals yellow sclera (whites of the eyes), pale stools, dark urine, and a mildly tender, enlarged liver.',
        'Blood tests show sharply elevated liver enzymes (ALT/AST) and positive IgM antibodies against a specific single-stranded RNA virus.',
        'Caused by a contagious liver virus that inflames hepatocytes (liver cells), temporarily blocking normal processing of the yellow bile pigment bilirubin.'
      ],
      explanation: 'Hepatitis A is an acute viral infection of the liver spread through contaminated food or water. Inflamed liver cells struggle to clear yellow bilirubin pigment into bile, so bilirubin backs up into the blood, tinting skin and eyes yellow.',
      takeawayFact: 'Unlike Hepatitis B or C, this food- and waterborne virus never causes chronic lifelong liver infection—and a routine vaccine gives long-lasting protection.',
      careNote: 'Good handwashing, avoiding alcohol while liver enzymes recover, and vaccination before travel protect both you and household contacts.'
    },
    {
      id: 'irritable-bowel-syndrome',
      name: 'Irritable Bowel Syndrome',
      aliases: ['ibs', 'spastic colon', 'sensitive gut'],
      difficulty: 'medium',
      bodySystem: 'Digestive',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Tummy Pain', 'Diarrhea', 'Nausea'],
      patientContext: 'Before final exams every semester, a college junior experiences crampy lower belly pain and bloating that temporarily improves right after using the bathroom.',
      clues: [
        'Features recurring abdominal cramping and bloating tied to changes in stool frequency or consistency (diarrhea, constipation, or alternating between both).',
        'Runs a chronic course without weight loss, fever, or blood in the stool, and often flares during psychological stress or certain meals.',
        'Abdominal exam is largely normal apart from mild diffuse tenderness; pain characteristically eases after a bowel movement.',
        'Blood tests, stool inflammation markers, and colonoscopy—when performed—look completely normal structurally.',
        'Reflects an internal gut-brain signaling imbalance causing hypersensitive intestinal nerves and uncoordinated smooth-muscle contractions rather than tissue damage.'
      ],
      explanation: 'Your gut contains its own dense network of nerves communicating constantly with the brain. In this functional bowel disorder, those nerves become extra sensitive and the smooth muscle waves move food too quickly or too slowly without any visible ulcer or infection.',
      takeawayFact: 'Because there is no structural damage to the colon wall, managing stress, sleep, soluble fiber, and trigger carbohydrates (like FODMAPs) often brings big relief.',
      careNote: 'Check with a clinician if belly symptoms ever include unexplained weight loss, nighttime waking with pain, anemia, or blood in the stool.'
    },
    {
      id: 'hiatal-hernia',
      name: 'Hiatal Hernia',
      aliases: ['stomach hernia', 'diaphragm hernia', 'sliding hernia'],
      difficulty: 'medium',
      bodySystem: 'Digestive',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Heartburn', 'Chest Pain', 'Difficulty Swallowing', 'Nausea'],
      patientContext: 'A 55-year-old experiences persistent burning behind the breastbone and food feeling briefly stuck when bending over after dinner.',
      clues: [
        'Causes chronic upper chest burning, sour regurgitation, and occasional discomfort when swallowing or bending forward.',
        'More common after age 50 and linked to increased abdominal pressure from pregnancy, obesity, chronic coughing, or heavy lifting.',
        'Physical exam alone is unremarkable, though symptoms worsen promptly when lying flat after a large meal.',
        'Diagnosed via a barium swallow X-ray series or upper endoscopy showing the stomach’s upper pouch sitting above the diaphragm.',
        'Occurs through a mechanical internal shift when the upper portion of the stomach pushes upward through the muscular opening (hiatus) of the diaphragm into the chest cavity.'
      ],
      explanation: 'The diaphragm is a dome-shaped breathing muscle separating your chest from your abdomen, with a small doorway (the hiatus) for the food pipe. When that doorway stretches, the top of the stomach slides upward, weakening the anti-reflux valve.',
      takeawayFact: 'Raising the head of the bed by a few inches and eating smaller evening meals uses gravity to keep acid below the diaphragm.',
      careNote: 'Persistent chest burning should be evaluated to separate digestive reflux from heart causes, and sudden severe chest pain with inability to swallow needs emergency care.'
    },

    // ========================
    // SKIN & EYES (8)
    // ========================
    {
      id: 'shingles',
      name: 'Shingles (Herpes Zoster)',
      aliases: ['shingles', 'herpes zoster', 'zoster'],
      difficulty: 'medium',
      bodySystem: 'Skin & Eyes',
      causeType: 'Viral',
      contagious: true,
      symptomTags: ['Skin Rash', 'Itchy Skin', 'Fever', 'Headache'],
      patientContext: 'A 60-year-old feels intense burning and tingling along one side of the ribcage for two days before a strip of fluid-filled blisters appears.',
      clues: [
        'Starts with sharp burning, tingling, or heightened sensitivity along a single strip of skin on just one side of the torso or face.',
        'Only happens in people who previously had varicella (chickenpox) earlier in life, often triggered by aging or stress lowering immunity.',
        'Within 48 hours, clusters of fluid-filled vesicles erupt in a neat band that stops abruptly at the body’s midline.',
        'Usually diagnosed visually by its classic single-nerve (dermatome) band pattern, though fluid PCR swabs can confirm the virus.',
        'Caused by dormant chickenpox virus (VZV) reactivating inside a sensory nerve root and traveling down nerve fibers to the skin.'
      ],
      explanation: 'After childhood varicella clears from the skin, the virus goes to sleep inside nerve clusters along your spinal cord. Years later, if immune defenses dip, the virus wakes up and travels down one sensory nerve path to create a painful, blistered stripe.',
      takeawayFact: 'While you cannot "catch" this condition directly from someone, fluid inside open blisters can transmit varicella virus to someone who has never had chickenpox or the vaccine.',
      careNote: 'Starting antiviral medication within 72 hours of rash onset shortens symptoms and lowers nerve-pain risk—especially if blisters appear near the eye or nose tip.'
    },
    {
      id: 'psoriasis',
      name: 'Psoriasis',
      aliases: ['plaque psoriasis', 'silvery scales', 'autoimmune skin plaques'],
      difficulty: 'medium',
      bodySystem: 'Skin & Eyes',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Skin Rash', 'Itchy Skin', 'Joint Pain'],
      patientContext: 'A 28-year-old notices thick, raised pink patches topped with silvery-white scales on both outer elbows and knees, along with tiny pits on fingernails.',
      clues: [
        'Presents as well-defined, raised salmon-pink plaques covered with thick silvery-white scales on the extensor surfaces of elbows, knees, and scalp.',
        'Follows a chronic waxing-and-waning course, sometimes flaring after throat infections, skin scratches, or stress—and never contagious.',
        'Clinicians look for pinpoint bleeding dots when scales are gently lifted, tiny nail pits, and occasional stiff finger joints.',
        'Diagnosis is primarily clinical on skin inspection, occasionally confirmed by skin punch biopsy showing thickened epidermis.',
        'Driven by an autoimmune signal (overactive T-cells and cytokines) speeding up skin-cell turnover from a normal 28 days to just 3 to 4 days.'
      ],
      explanation: 'Normally, new skin cells take about a month to rise from deep layers and shed invisibly. In this autoimmune condition, overactive immune signals force skin cells to multiply roughly ten times too fast, piling up into thick silvery plaques.',
      takeawayFact: 'Because immune pathways drive the rapid cell turnover, modern biologic medicines calm specific immune messengers rather than just moisturizing the surface.',
      careNote: 'Dermatologists tailor topical creams, light therapy, or systemic treatments; mention any morning finger or back stiffness to screen for joint involvement.'
    },
    {
      id: 'cold-sore',
      name: 'Cold Sore (Herpes Simplex)',
      aliases: ['cold sore', 'fever blister', 'hsv-1', 'oral herpes'],
      difficulty: 'medium',
      bodySystem: 'Skin & Eyes',
      causeType: 'Viral',
      contagious: true,
      symptomTags: ['Skin Rash', 'Itchy Skin', 'Swelling'],
      patientContext: 'After a sunny ski trip and a week of poor sleep, a college student feels a familiar tingle on the border of the upper lip before tiny blisters cluster there.',
      clues: [
        'Begins with a localized tingling, itching, or burning sensation right along the outer border of the lip.',
        'Recurs periodically at the same spot when triggered by sunlight (UV rays), fever, stress, or fatigue.',
        'Clusters of tiny fluid-filled blisters erupt on a red base, break open into shallow crusts, and heal within 7 to 10 days.',
        'Typically diagnosed clinically by appearance; viral swab PCR confirms the responsible oral mucosal alpha-virus if needed.',
        'Caused by a common contagious virus that stays dormant in facial nerve ganglia and travels back to the lip border during triggers.'
      ],
      explanation: 'Herpes simplex virus type 1 commonly spreads through casual saliva or skin contact. Once acquired, the virus rests quietly in facial nerve cells and occasionally reactivates along the lip edge, creating clustered blisters that crust and heal.',
      takeawayFact: 'Applying SPF lip balm before sunny outdoor days is a simple, proven way to block UV light from waking up the dormant virus.',
      careNote: 'Avoid kissing, sharing drinks, or touching your eyes while blisters are active; antiviral creams or pills work best if started at the very first tingle.'
    },
    {
      id: 'impetigo',
      name: 'Impetigo',
      aliases: ['honey-crusted sores', 'superficial skin infection', 'school sores'],
      difficulty: 'medium',
      bodySystem: 'Skin & Eyes',
      causeType: 'Bacterial',
      contagious: true,
      symptomTags: ['Skin Rash', 'Itchy Skin', 'Swelling'],
      patientContext: 'A young wrestler develops itchy red sores around the nose and chin that quickly rupture and dry into thick golden-yellow crusts.',
      clues: [
        'Starts as small red spots or fragile blisters around the nose, mouth, or minor scrapes that ooze and itch.',
        'Spreads easily through direct skin-to-skin contact, wrestling mats, or shared towels, especially in warm humid weather.',
        'Hallmark physical finding is a thick, golden "honey-colored" crust resting over shallow eroded skin.',
        'Usually diagnosed on visual exam; a bacterial swab culture identifies Staphylococcus aureus or Streptococcus pyogenes in stubborn cases.',
        'Caused by surface bacteria entering tiny breaks in the outer epidermis and releasing enzymes that separate superficial skin layers.'
      ],
      explanation: 'Impetigo is a superficial bacterial infection of the very top layer of skin (the epidermis). Because it stays shallow, it rarely causes deep scarring, yet the oozing fluid carries bacteria that spread readily across skin or sports gear.',
      takeawayFact: 'Washing sports mats, towels, and fingernails carefully stops the honey-crusted rash from hopping between teammates.',
      careNote: 'Doctors treat small patches with prescription antibiotic ointment (or oral antibiotics if widespread); cover sores and pause contact sports until treated.'
    },
    {
      id: 'cellulitis',
      name: 'Cellulitis',
      aliases: ['deep skin infection', 'dermal infection', 'spreading leg redness'],
      difficulty: 'medium',
      bodySystem: 'Skin & Eyes',
      causeType: 'Bacterial',
      contagious: false,
      symptomTags: ['Skin Rash', 'Swelling', 'Fever', 'Chills'],
      patientContext: 'Two days after scraping a shin on a rusty garden border, a gardener develops an expanding patch of hot, shiny, tender red skin on the lower leg with a fever.',
      clues: [
        'Presents as a poorly bordered area of red, swollen, tender skin—most commonly on one lower leg—that feels noticeably hot to the touch.',
        'Follows a minor skin break such as a scratch, insect bite, or cracked skin between toes, progressing over 1 to 3 days.',
        'Unlike raised surface plaques, the redness has blurry borders, looks taut and shiny, and may come with fever and chills.',
        'Clinicians often trace the redness border with a skin marker to track spread; blood tests and ultrasound rule out deeper abscesses.',
        'Caused by bacteria (usually Streptococcus or Staphylococcus) invading deeper dermis and subcutaneous tissue layers beneath the outer skin barrier.'
      ],
      explanation: 'Unlike superficial skin infections, cellulitis reaches down into the dermis and fatty tissue layer just below the surface. Your immune system floods the area with blood and white blood cells, making the skin hot, swollen, and painful.',
      takeawayFact: 'Drawing a pen outline around the red edge lets both patients and clinicians tell within hours whether antibiotics are stopping the spread.',
      careNote: 'Because deep skin bacteria can enter the bloodstream if untreated, expanding hot redness—especially with fever or red streaks—requires prompt antibiotics.'
    },
    {
      id: 'cataracts',
      name: 'Cataracts',
      aliases: ['cloudy lens', 'lens opacity', 'blurry eye lens'],
      difficulty: 'medium',
      bodySystem: 'Skin & Eyes',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Blurred Vision', 'Light Sensitivity', 'Vision Loss'],
      patientContext: 'A 70-year-old notices that oncoming headlights at night produce starburst halos and colors look faded and slightly yellowish.',
      clues: [
        'Causes painless, gradual clouding of vision—making words look washed out and nighttime headlights scatter into bright glare or halos.',
        'Develops slowly over years with aging, long-term UV sunlight exposure, smoking, or diabetes.',
        'Shining a light into the pupil reveals a cloudy, milky, or brownish-yellow haze behind the iris rather than a crisp black pupil.',
        'An eye specialist confirms the diagnosis using a slit-lamp microscope to examine the focusing lens inside the eye.',
        'Occurs through an internal protein change as normal aging and oxidative stress cause crystalline lens proteins to clump together, scattering incoming light.'
      ],
      explanation: 'Behind your colored iris sits a crystal-clear, flexible focusing lens made of carefully arranged proteins. Over decades, UV light and normal metabolic wear cause those proteins to clump, turning the clear window into frosted glass.',
      takeawayFact: 'Modern outpatient surgery takes around 15 minutes and swaps the cloudy natural lens for a crystal-clear artificial lens.',
      careNote: 'Wearing UV-blocking sunglasses outdoors slows progression; schedule a dilated eye exam whenever night driving glare or blurred vision interferes with daily life.'
    },
    {
      id: 'glaucoma',
      name: 'Glaucoma',
      aliases: ['high eye pressure', 'open-angle glaucoma', 'optic nerve pressure'],
      difficulty: 'medium',
      bodySystem: 'Skin & Eyes',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Vision Loss', 'Blurred Vision', 'Headache'],
      patientContext: 'During a routine eye checkup, a 64-year-old feels completely fine yet learns their peripheral side vision has silently narrowed over years.',
      clues: [
        'Slowly steals peripheral (side) vision first without pain, creating gradual "tunnel vision" if left unchecked.',
        'Risk rises with older age, family history, and elevated fluid pressure inside the eyeball.',
        'Optic nerve exam through dilated pupils shows deep "cupping" (hollowing) of the optic disc at the back of the retina.',
        'Eye doctors detect it early using tonometry (measuring intraocular pressure), peripheral visual-field mapping, and optic nerve scans.',
        'Develops internally when aqueous humor fluid drains too slowly from the front chamber of the eye, raising intraocular pressure and gradually damaging optic nerve fibers.'
      ],
      explanation: 'The front of your eye continuously produces and drains a clear fluid called aqueous humor to keep the eyeball round and nourished. When the microscopic drainage meshwork slows down, rising pressure squeezes delicate optic nerve fibers connecting the eye to the brain.',
      takeawayFact: 'Because central reading vision stays sharp until late stages, regular eye pressure checks catch this "silent thief of sight" years before you notice missing side vision.',
      careNote: 'Daily prescription eye drops lower fluid pressure effectively and protect remaining nerve fibers—never skip routine dilated eye exams.'
    },
    {
      id: 'heat-rash',
      name: 'Heat Rash (Miliaria)',
      aliases: ['prickly heat', 'miliaria', 'sweat rash'],
      difficulty: 'medium',
      bodySystem: 'Skin & Eyes',
      causeType: 'Physical / Environmental',
      contagious: false,
      symptomTags: ['Skin Rash', 'Itchy Skin'],
      patientContext: 'After working an outdoor summer shift in heavy, non-breathable coveralls in 95-degree humidity, a worker develops tiny prickling red bumps along the neck and waistband.',
      clues: [
        'Presents as clusters of tiny, prickly or stinging pinpoint bumps and clear micro-vesicles in areas where sweat collects.',
        'Triggered by hot, humid weather, tight synthetic clothing, or heavy blankets preventing sweat evaporation.',
        'Exam shows uniform tiny pink bumps concentrated in skin folds, neck, chest, and waistband—with no fever or pus.',
        'Diagnosed cleanly by clinical skin exam and environmental history; no laboratory tests are required.',
        'Caused by a physical environmental blockage when dead skin cells and trapped moisture plug sweat gland ducts, forcing sweat to leak into surrounding outer skin layers.'
      ],
      explanation: 'Your eccrine sweat glands release water onto the skin surface through microscopic pores so evaporation can cool you down. In hot, sticky conditions, swollen outer skin blocks those pores, trapping sweat just under the surface and causing tiny prickly bumps.',
      takeawayFact: 'Moving into air conditioning, taking a cool shower, and switching to loose breathable cotton lets plugged sweat ducts open naturally within a couple of days.',
      careNote: 'Keep skin cool and dry without heavy greasy ointments (which trap more sweat); seek care if bumps become filled with pus or accompanied by heat exhaustion.'
    },

    // ========================
    // EARS, NOSE & MOUTH (7)
    // ========================
    {
      id: 'bppv',
      name: 'BPPV (Positional Vertigo)',
      aliases: ['bppv', 'positional vertigo', 'ear crystals', 'vertigo'],
      difficulty: 'medium',
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Dizziness', 'Nausea', 'Vomiting'],
      patientContext: 'When rolling over to the left side in bed or tilting the head back to reach a high shelf, a 48-year-old feels the whole room violently spin for 20 seconds.',
      clues: [
        'Triggers brief, intense spinning dizziness lasting under a minute whenever the head changes position (rolling in bed or looking upward).',
        'Attacks are briefly triggered by specific head-orientation changes and settle down completely once the head stays still—without hearing loss or ear ringing.',
        'During the Dix-Hallpike positioning maneuver, a clinician observes brief rhythmic twitching eye movements (nystagmus).',
        'Diagnosed through specific head-positioning exam maneuvers rather than requiring brain MRI scans in classic cases.',
        'Happens internally when microscopic calcium carbonate crystals (otoconia) break loose in the inner ear and drift into fluid-filled semicircular balance canals.'
      ],
      explanation: 'Deep inside your inner ear, tiny calcium crystals normally sit on a gel pad to sense gravity. If a few crystals flake off and float into your semicircular balance tubes, turning your head sends false spinning signals to your brain.',
      takeawayFact: 'A specific series of guided head turns called the Epley maneuver uses gravity to roll the stray crystals safely back where they belong—often curing spinning in minutes!',
      careNote: 'Stand up slowly to prevent falls, and see a clinician if dizziness lasts continuously, causes double vision, or comes with weakness or slurred speech.'
    },
    {
      id: 'menieres-disease',
      name: "Meniere's Disease",
      aliases: ['meniere disease', 'endolymphatic hydrops', 'inner ear fluid vertigo'],
      difficulty: 'medium',
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Dizziness', 'Hearing Loss', 'Nausea', 'Vomiting'],
      patientContext: 'A 40-year-old experiences recurring two-hour episodes of severe room-spinning vertigo paired with loud ringing, fullness, and muffled low tones in one ear.',
      clues: [
        'Combines episodic spinning dizziness (lasting 20 minutes to hours) with ringing (tinnitus), a plugged feeling, and fluctuating muffled hearing in one ear.',
        'Follows an unpredictable chronic pattern of attacks separated by symptom-free weeks or months; high-salt meals can trigger flares.',
        'Exam during an attack shows unsteadiness and eye nystagmus; between attacks, physical exam can appear normal.',
        'Audiometry (formal hearing tests) characteristically shows fluctuating low-frequency sensorineural hearing loss in the affected ear.',
        'Caused by abnormal internal fluid pressure buildup (excess endolymph) swelling and distorting the delicate balance and hearing chambers of the inner ear.'
      ],
      explanation: 'Your inner ear relies on carefully balanced pressure inside fluid-filled chambers for both hearing and balance. When endolymph fluid builds up too much pressure, the swollen membranes distort sound vibrations and trigger prolonged spinning spells.',
      takeawayFact: 'Reducing dietary sodium (salt) and caffeine helps keep inner-ear fluid volume steady, reducing the frequency of dizzy episodes.',
      careNote: 'Have an ear, nose, and throat specialist evaluate any recurring vertigo combined with ear ringing or hearing changes.'
    },
    {
      id: 'canker-sore',
      name: 'Canker Sore (Aphthous Ulcer)',
      aliases: ['canker sore', 'aphthous ulcer', 'mouth ulcer'],
      difficulty: 'medium',
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Tooth Pain', 'Sore Throat', 'Loss of Appetite'],
      patientContext: 'A few days after accidentally biting the inside of the lower lip during lunch, a student develops a stinging round white spot inside the mouth that hurts with citrus juice.',
      clues: [
        'Appears as a stinging, shallow round sore inside the cheeks, under the tongue, or inside the lips—making acidic or crunchy foods hurt.',
        'Often triggered by minor cheek bites, braces rubbing, stress, or mild immune sensitivity—and never occurs on the outside of the lips.',
        'Exam shows a well-defined oval ulcer with a pale white-yellow center and a thin bright red halo, completely non-contagious.',
        'Diagnosed visually inside the mouth; blood tests for iron, folate, or vitamin B12 are checked only if sores recur constantly.',
        'Driven by a localized immune-mediated T-cell reaction creating a small break in the moist oral mucosa rather than a contagious virus.'
      ],
      explanation: 'Unlike viral lip blisters on the outside edge of the mouth, aphthous ulcers form strictly on the soft moist lining inside the mouth when localized immune signals trigger a tiny, painful breakdown of surface cells.',
      takeawayFact: 'Switching to a toothpaste without sodium lauryl sulfate (a foaming detergent) helps reduce recurring mouth sores in sensitive people.',
      careNote: 'Warm salt-water rinses soothe discomfort while sores heal in 1 to 2 weeks; see a dentist or doctor if a mouth ulcer lasts longer than three weeks.'
    },
    {
      id: 'gingivitis',
      name: 'Gingivitis',
      aliases: ['gum inflammation', 'bleeding gums', 'early gum disease'],
      difficulty: 'medium',
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Bacterial',
      contagious: false,
      symptomTags: ['Swelling', 'Tooth Pain', 'Bruising / Bleeding'],
      patientContext: 'A busy college student who skips flossing for months notices puffy red gums around the lower front teeth that bleed every time they brush.',
      clues: [
        'Causes tender, puffy gums along the tooth line that bleed easily during routine brushing or flossing.',
        'Develops over weeks to months when sticky dental plaque hardens into tartar (calculus) along the gum margin.',
        'Dental inspection reveals bright red, swollen gum papillae instead of firm, pale-pink, stippled tissue.',
        'A dentist measures shallow gum pockets with a periodontal probe and confirms bone around the teeth remains completely intact on X-rays.',
        'Caused by oral bacteria thriving in unremoved plaque biofilms and releasing toxins that trigger localized periodontal tissue inflammation.'
      ],
      explanation: 'Every day, normal mouth bacteria mix with food particles and saliva to form sticky plaque along your gumline. When brushing and flossing miss that film, bacterial byproducts irritate the gums, swelling blood vessels so they bleed easily.',
      takeawayFact: 'Unlike advanced periodontal disease, early gum inflammation is 100% reversible with thorough brushing, daily flossing, and a professional dental cleaning.',
      careNote: 'Don’t stop brushing or flossing when gums bleed gently—gentle daily cleaning clears the plaque causing the inflammation; schedule a dental cleaning soon.'
    },
    {
      id: 'tonsillitis',
      name: 'Tonsillitis',
      aliases: ['swollen tonsils', 'inflamed tonsils', 'viral throat pads'],
      difficulty: 'medium',
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Viral',
      contagious: true,
      symptomTags: ['Sore Throat', 'Fever', 'Swelling', 'Swollen Lymph Nodes', 'Difficulty Swallowing'],
      patientContext: 'A teenager develops a scratchy voice, painful swallowing, a low fever, and visibly enlarged tissue pads at the back of the throat along with a mild cough.',
      clues: [
        'Presents with sore throat, painful swallowing, and swollen tender glands along the upper neck.',
        'Spreads via respiratory droplets; most cases accompany viral upper respiratory symptoms like mild cough or hoarseness.',
        'Examining the pharynx reveals two symmetrically enlarged, red lymphoid tissue pads flanking the uvula, sometimes with whitish patches.',
        'A rapid antigen throat swab helps distinguish common viral cases from bacterial throat infections before prescribing medication.',
        'Caused most frequently by respiratory viruses infecting the paired lymphoid immune tissues guarding the entrance to the throat.'
      ],
      explanation: 'Your palatine tonsils are two oval pads of immune tissue sitting at the back of your throat like gatekeepers sampling germs you breathe or swallow. When a virus infects them, immune cells multiply inside, making the pads swell and ache.',
      takeawayFact: 'Because viruses cause most sore, swollen throats, antibiotics are only needed when a throat swab confirms Streptococcus bacteria.',
      careNote: 'Warm salt-water gargles, cool liquids, and rest ease viral cases; seek prompt care if swallowing saliva becomes impossible or one side bulges asymmetrically.'
    },
    {
      id: 'labyrinthitis',
      name: 'Labyrinthitis',
      aliases: ['inner ear inflammation', 'vestibular neuritis with hearing loss', 'viral inner ear'],
      difficulty: 'medium',
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Viral',
      contagious: false,
      symptomTags: ['Dizziness', 'Hearing Loss', 'Nausea', 'Vomiting'],
      patientContext: 'A week after recovering from an upper respiratory cold, a runner wakes up with continuous room-spinning dizziness, nausea, and muffled hearing in one ear.',
      clues: [
        'Causes sudden, continuous spinning vertigo lasting days—not just seconds—paired with new hearing loss or ringing in one ear.',
        'Frequently follows 1 to 2 weeks after a routine viral cold or upper respiratory infection.',
        'Exam shows spontaneous horizontal eye twitching (nystagmus) and difficulty walking in a straight line without veering to one side.',
        'Audiology testing confirms one-sided inner-ear hearing reduction, while neurologic screening rules out central brain stroke.',
        'Occurs when viral inflammation affects the bony labyrinth—the combined balance and hearing organs of the inner ear (cochlea and vestibule).'
      ],
      explanation: 'Inside your skull behind the eardrum sits the inner-ear labyrinth, housing both the snail-shaped hearing cochlea and the balance canals. Post-viral swelling in this delicate chamber scrambles both sound and balance signals at once.',
      takeawayFact: 'Even though the continuous dizziness feels alarming for the first few days, your brain gradually recalibrates balance signals over a couple of weeks.',
      careNote: 'Sudden vertigo with trouble speaking, double vision, or limb weakness requires immediate emergency evaluation to rule out stroke.'
    },
    {
      id: 'deviated-septum',
      name: 'Deviated Septum',
      aliases: ['crooked nasal wall', 'nasal septum shift', 'blocked one nostril'],
      difficulty: 'medium',
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Physical / Environmental',
      contagious: false,
      symptomTags: ['Stuffy Nose', 'Nosebleed', 'Headache'],
      patientContext: 'Since taking an accidental elbow to the nose in middle-school soccer, a college swimmer notices one nostril always feels narrower and dries out into frequent bleeds.',
      clues: [
        'Causes persistent one-sided nasal airflow blockage, noisy mouth breathing during sleep, and occasional crusting or bleeding on the protruding side.',
        'Can be present from fetal growth or follow a physical impact or sports collision to the nose.',
        'Looking inside the nostrils with a nasal speculum and light reveals the central dividing wall leaning noticeably into one airway passage.',
        'Confirmed by anterior rhinoscopy or nasal endoscopy (a thin lighted scope inspecting nasal passages); allergy sprays do not straighten the cartilage.',
        'Results from physical displacement of the cartilage and bone wall dividing the left and right nasal cavities, narrowing airflow on one side.'
      ],
      explanation: 'The nasal septum is the thin central wall of bone and cartilage separating your left and right nostrils. When trauma or uneven growth bends that wall off-center, one passage narrows, creating turbulence, dryness, and congestion.',
      takeawayFact: 'Mild shifts are extremely common—around 80% of people have a slightly off-center nasal wall without ever needing surgery.',
      careNote: 'Saline sprays keep dry tissue moist; if chronic one-sided blockage disrupts sleep or breathing, an ENT specialist can discuss a corrective procedure (septoplasty).'
    },

    // ========================
    // BRAIN & NERVES (8)
    // ========================
    {
      id: 'meningitis',
      name: 'Meningitis',
      aliases: ['spinal fluid infection', 'meningeal infection', 'brain lining infection'],
      difficulty: 'medium',
      bodySystem: 'Brain & Nerves',
      causeType: 'Bacterial',
      contagious: true,
      symptomTags: ['Fever', 'Headache', 'Stiffness', 'Light Sensitivity', 'Confusion'],
      patientContext: 'A college freshman living in a crowded dorm develops a sudden high fever, severe headache, painful neck stiffness, and dislike of bright room lights.',
      clues: [
        'Presents with the classic triad of high fever, severe headache, and painful neck stiffness making it hard to touch the chin to the chest.',
        'Spreads via respiratory droplets in close quarters like dormitories; progresses rapidly over hours and demands urgent care.',
        'Physical exam shows pain when flexing the neck (nuchal rigidity), light sensitivity, and sometimes pinpoint purple skin spots that do not fade when pressed.',
        'Confirmed by a lumbar puncture (spinal tap) analyzing cerebrospinal fluid (CSF) for elevated white blood cells, high protein, and low glucose.',
        'Caused by contagious bacteria (such as Neisseria meningitidis) crossing into cerebrospinal fluid and inflaming the protective meninges membranes wrapping the brain and spinal cord.'
      ],
      explanation: 'Three protective tissue layers called the meninges cushion your brain and spinal cord inside cerebrospinal fluid. When bacteria invade that fluid space, intense inflammation causes severe headache, neck stiffness, fever, and confusion.',
      takeawayFact: 'Routine meningococcal vaccines given before high school and college protect strongly against the most dangerous dorm-outbreak strains.',
      careNote: 'Sudden high fever with severe headache, stiff neck, confusion, or non-blanching purple rash is a life-threatening emergency—seek 911/emergency care immediately.'
    },
    {
      id: 'epilepsy',
      name: 'Epilepsy',
      aliases: ['seizure disorder', 'recurrent seizures', 'convulsion disorder'],
      difficulty: 'medium',
      bodySystem: 'Brain & Nerves',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Confusion', 'Tiredness', 'Muscle Weakness'],
      patientContext: 'A 16-year-old experiences two separate unprovoked episodes weeks apart involving brief staring spells followed by rhythmic jerking of both arms and deep sleepiness afterward.',
      clues: [
        'Presents with recurrent, unprovoked episodes of sudden altered awareness, brief staring spells, or rhythmic muscle convulsions.',
        'Defined by two or more unprovoked seizures separated by at least 24 hours; triggers like sleep deprivation or flashing lights can lower the threshold.',
        'Immediately after an episode, the patient typically feels confused, sore, and deeply drowsy (post-ictal state) for minutes to hours.',
        'Evaluated using an electroencephalogram (EEG—scalp sensors recording brain electrical wave patterns) alongside brain MRI to inspect cortical structure.',
        'Results from an internal electrical imbalance causing bursts of synchronized, excessive neuron firing across networks of brain cells.'
      ],
      explanation: 'Neurons communicate using carefully timed electrical pulses. In this chronic neurological condition, clusters of brain cells fire suddenly in synchronized bursts—causing temporary disruptions in movement, sensation, or consciousness.',
      takeawayFact: 'Most people with well-controlled seizure disorders play sports, succeed in college, and lead full lives using daily antiepileptic medications.',
      careNote: 'If someone has a convulsive seizure, ease them onto their side on the floor, cushion their head, time the episode, never put anything in their mouth, and call 911 if it lasts over 5 minutes.'
    },
    {
      id: 'bells-palsy',
      name: "Bell's Palsy",
      aliases: ['facial paralysis', 'facial nerve palsy', 'one-sided facial droop'],
      difficulty: 'medium',
      bodySystem: 'Brain & Nerves',
      causeType: 'Viral',
      contagious: false,
      symptomTags: ['Muscle Weakness', 'Ear Pain', 'Blurred Vision'],
      patientContext: 'Over 24 hours after feeling mild soreness behind one ear, a 32-year-old wakes up unable to wrinkle the left forehead, smile symmetrically, or close the left eyelid.',
      clues: [
        'Causes rapid, painless weakness or paralysis of all muscles on one entire side of the face—including both the forehead and the mouth.',
        'Develops over 24 to 48 hours, often preceded by mild aching behind the ear or altered taste on the front of the tongue.',
        'Exam shows inability to raise the eyebrow or close the eyelid on the affected side—distinguishing it from a stroke, which spares the forehead.',
        'Diagnosed clinically after a careful cranial nerve exam rules out ear infections, Lyme rash, or central brain strokes.',
        'Triggered when viral inflammation swells the seventh cranial (facial) nerve inside its narrow bony tunnel behind the ear, temporarily blocking nerve signals.'
      ],
      explanation: 'Cranial nerve VII (the facial nerve) travels through a tight bony canal in the skull to control facial expressions, blinking, and front-tongue taste. Viral-triggered swelling squeezes the nerve in that narrow bone tube, pausing muscle signals on one side.',
      takeawayFact: 'Because the forehead muscles receive nerve input from both brain hemispheres, losing forehead wrinkling points to the peripheral facial nerve rather than the brain cortex.',
      careNote: 'Any sudden facial droop should be evaluated immediately to rule out stroke; if confirmed, early steroid pills and lubricating eye drops protect vision while the nerve heals.'
    },
    {
      id: 'ischemic-stroke',
      name: 'Ischemic Stroke',
      aliases: ['brain attack', 'cerebral ischemia', 'blocked brain artery'],
      difficulty: 'medium',
      bodySystem: 'Brain & Nerves',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Muscle Weakness', 'Confusion', 'Numbness / Tingling', 'Vision Loss'],
      patientContext: 'A 68-year-old with high blood pressure suddenly drops a coffee mug because the right arm goes weak and words come out slurred.',
      clues: [
        'Strikes suddenly with one-sided face drooping, arm or leg weakness, numbness, slurred speech, or sudden trouble understanding words.',
        'Risk rises sharply with chronic high blood pressure, atrial fibrillation (irregular heartbeat), smoking, and cholesterol plaque buildup.',
        'Neurologic exam reveals asymmetric weakness—often sparing the upper forehead—plus speech difficulty (aphasia) or half-field vision loss.',
        'An immediate non-contrast head CT scan rules out brain bleeding first, while MRI diffusion scans pinpoint oxygen-starved brain tissue.',
        'Occurs internally when a blood clot or plaque fragment blocks a cerebral artery, starving neurons of oxygen and glucose within minutes.'
      ],
      explanation: 'Brain cells need constant oxygen and sugar delivered through cerebral arteries. When a clot plugs one of those arteries, downstream brain tissue stops working within minutes, causing sudden weakness or speech loss on the opposite side of the body.',
      takeawayFact: 'Remember F.A.S.T.: Face drooping, Arm weakness, Speech difficulty, Time to call 911—clot-busting medicines only work within a tight early time window.',
      careNote: 'Call emergency services immediately at the very first sign of sudden facial droop, one-sided weakness, or slurred speech; never wait to see if it improves.'
    },
    {
      id: 'carpal-tunnel-syndrome',
      name: 'Carpal Tunnel Syndrome',
      aliases: ['median nerve compression', 'wrist nerve pinch', 'carpal tunnel'],
      difficulty: 'medium',
      bodySystem: 'Brain & Nerves',
      causeType: 'Physical / Environmental',
      contagious: false,
      symptomTags: ['Numbness / Tingling', 'Muscle Weakness', 'Joint Pain'],
      patientContext: 'A software developer who types 10 hours a day wakes up shaking their right hand to relieve tingling in the thumb, index, and middle fingers.',
      clues: [
        'Causes numbness, pins-and-needles tingling, and aching in the palm side of the thumb, index, middle, and half of the ring finger—often worse at night.',
        'Triggered by repetitive wrist flexion, prolonged keyboard use, vibrating power tools, or fluid retention during pregnancy.',
        'Tapping over the inner wrist crease reproduces tingling (Tinel sign), and holding wrists bent together for 60 seconds triggers numbness (Phalen maneuver).',
        'Confirmed by nerve conduction studies and electromyography (EMG) showing slowed electrical signals crossing the wrist.',
        'Occurs from physical mechanical compression squeezing the median nerve inside the narrow bony-and-ligament passageway at the wrist.'
      ],
      explanation: 'Nine finger tendons and the median nerve pass together through a rigid, tight tunnel at the base of your palm. When repetitive wrist strain swells the tendon sheaths inside that tight tunnel, the soft nerve gets pinched.',
      takeawayFact: 'Notice that the pinky finger is supplied by a different nerve (the ulnar nerve) outside the tunnel—so pinky numbness points elsewhere!',
      careNote: 'Wearing a neutral wrist splint at night and adjusting desk ergonomics often relieves mild nerve pinching before muscle weakness at the thumb base develops.'
    },
    {
      id: 'sciatica',
      name: 'Sciatica',
      aliases: ['lumbar radiculopathy', 'pinched back nerve', 'sciatic nerve pain'],
      difficulty: 'medium',
      bodySystem: 'Brain & Nerves',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Back Pain', 'Numbness / Tingling', 'Muscle Weakness'],
      patientContext: 'After lifting a heavy moving box awkwardly, a warehouse worker feels sharp electric pain shooting from the lower back through one buttock down to the foot.',
      clues: [
        'Causes sharp, shooting electric pain starting in the lower back or buttock and radiating down the back of one thigh and calf.',
        'Typically triggered by twisting while lifting heavy objects or age-related wear on spinal discs; coughing or sitting often worsens the pain.',
        'Lifting the straight leg upward while lying flat (straight-leg raise test) sharply reproduces the radiating leg pain.',
        'A lumbar spine MRI visualizes whether a bulging intervertebral disc is pressing directly against a lower spinal nerve root.',
        'Occurs internally when a herniated gel-like spinal disc or bone spur compresses and inflames the large nerve roots forming the longest nerve in the body.'
      ],
      explanation: 'Your spinal cord branches out through small bony openings between lower back vertebrae, merging into the thick sciatic nerve running down each leg. When a soft spinal disc bulges backward, it pinches a nerve root and sends electric pain down that leg.',
      takeawayFact: 'Staying gently active with short walks usually helps recovery faster than strict prolonged bed rest.',
      careNote: 'Seek urgent medical care if radiating back pain is ever paired with sudden leg weakness (foot drop) or numbness in the groin or bowel/bladder control changes.'
    },
    {
      id: 'cluster-headache',
      name: 'Cluster Headache',
      aliases: ['suicide headache', 'trigeminal autonomic headache', 'one-sided eye headache'],
      difficulty: 'medium',
      bodySystem: 'Brain & Nerves',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Headache', 'Red Eyes', 'Runny Nose', 'Swelling'],
      patientContext: 'Every night at 1:30 AM for two weeks straight, a 35-year-old wakes up with excruciating stabbing pain behind one eye, a watery red eye, and one plugged nostril.',
      clues: [
        'Delivers brief (15 to 180 minute) attacks of severe, piercing pain strictly behind or around one eye.',
        'Strikes in predictable daily cycles—often at the exact same clock hour at night—for weeks at a time before vanishing for months.',
        'Unlike migraine patients who lie still in the dark, patients pace restlessly while the affected side shows a tearing red eye, drooping eyelid, and runny nostril.',
        'Diagnosed by its unmistakable rhythmic cycle and autonomic eye/nose signs; brain MRI rules out structural mimics.',
        'Driven by internal misfiring of the hypothalamus (the brain’s biological clock) activating trigeminal pain pathways and facial autonomic nerves.'
      ],
      explanation: 'Cluster headaches involve both the trigeminal pain nerve around one eye and the brain’s internal clock (hypothalamus). That explains why attacks strike like clockwork and trigger tearing and nasal congestion on the painful side only.',
      takeawayFact: 'Breathing high-flow 100% pure oxygen through a mask at the start of an attack often stops the pain within 15 minutes.',
      careNote: 'Severe, clockwork one-sided headaches around the eye need evaluation by a neurologist for fast-acting acute and preventive treatments.'
    },
    {
      id: 'peripheral-neuropathy',
      name: 'Peripheral Neuropathy',
      aliases: ['nerve damage in feet', 'stocking-glove numbness', 'diabetic nerve pain'],
      difficulty: 'medium',
      bodySystem: 'Brain & Nerves',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Numbness / Tingling', 'Muscle Weakness', 'Dizziness'],
      patientContext: 'Over several years, a person with long-standing elevated blood sugar develops symmetrical burning tingling and numbness starting in both toes and creeping up the ankles.',
      clues: [
        'Causes symmetrical burning, tingling, or "walking on cotton" numbness beginning in the toes and fingers before creeping upward.',
        'Develops slowly over months to years, most commonly from chronic elevated blood sugar, vitamin B12 deficiency, or kidney/toxin buildup.',
        'Exam shows reduced vibration sense (tested with a tuning fork), diminished ankle reflexes, and decreased ability to feel a soft nylon filament on the soles.',
        'Blood panels screen glucose, HbA1c, and vitamin B12 levels, while nerve conduction studies confirm slowed peripheral nerve signaling.',
        'Results from internal metabolic injury damaging the protective myelin sheath or long axons of peripheral nerves farthest from the spinal cord.'
      ],
      explanation: 'The longest nerves in your body stretch from your lower spine all the way to your toes. Chronic high blood sugar or missing vitamins (like B12) gradually wear down their myelin insulation and nerve fibers, creating a "stocking-and-glove" numbness pattern.',
      takeawayFact: 'Because longest nerve fibers are affected first, symptoms reliably start symmetrically in the toes before ever reaching the fingertips.',
      careNote: 'Check feet daily for unnoticed blisters or cuts if sensation is reduced, and manage underlying blood sugar or vitamin deficiencies with a doctor.'
    },

    // ========================
    // IMMUNE & BLOOD (8)
    // ========================
    {
      id: 'lupus',
      name: 'Lupus (SLE)',
      aliases: ['lupus', 'sle', 'systemic lupus erythematosus', 'butterfly rash disease'],
      difficulty: 'medium',
      bodySystem: 'Immune & Blood',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Joint Pain', 'Skin Rash', 'Tiredness', 'Fever', 'Light Sensitivity'],
      patientContext: 'A 25-year-old woman develops aching finger joints, deep fatigue, and a flat red rash across both cheeks and the bridge of the nose after a sunny beach weekend.',
      clues: [
        'Combines symmetric small-joint aches, low-grade fevers, and severe fatigue with sun-triggered skin rashes.',
        'Fluctuates in flares over years, predominantly affecting young women and worsened by ultraviolet sunlight exposure.',
        'Classic physical sign is a butterfly-shaped (malar) rash spanning both cheeks and the nasal bridge while sparing the creases beside the nose.',
        'Blood work screens positive for antinuclear antibodies (ANA) and specific anti-double-stranded DNA antibodies alongside low complement proteins.',
        'Caused by a systemic autoimmune malfunction in which B-cells create antibodies against the body’s own cell nuclei, depositing inflammatory complexes in joints, skin, and kidneys.'
      ],
      explanation: 'Systemic lupus erythematosus (SLE) is an autoimmune condition where the immune system loses track of self versus invader and produces autoantibodies targeting its own DNA and cell proteins, causing widespread inflammation.',
      takeawayFact: 'Wearing daily broad-spectrum sunscreen is crucial medical care for this condition because UV light damages skin cells and exposes nuclear proteins that trigger flares.',
      careNote: 'Ongoing joint swelling, unexplained fevers, or foamy urine should be followed closely by a rheumatologist to protect kidneys and organs.'
    },
    {
      id: 'sickle-cell-disease',
      name: 'Sickle Cell Disease',
      aliases: ['sickle cell anemia', 'scd', 'hemoglobin s disease'],
      difficulty: 'medium',
      bodySystem: 'Immune & Blood',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Tiredness', 'Joint Pain', 'Back Pain', 'Jaundice', 'Shortness of Breath'],
      patientContext: 'After becoming dehydrated at a summer track meet, a teenager inherits severe deep aching in the legs and lower back along with yellowing eyes.',
      clues: [
        'Causes sudden episodes of deep throbbing bone and joint pain ("vaso-occlusive crises") alongside chronic anemia fatigue.',
        'Inherited genetically from both parents; pain crises are commonly triggered by dehydration, cold temperatures, infection, or low oxygen at high altitude.',
        'Exam may show pale palms and mild jaundice from rapid red-blood-cell breakdown.',
        'A peripheral blood smear shows rigid crescent-shaped red blood cells, confirmed definitively by hemoglobin electrophoresis.',
        'Caused by an inherited single-amino-acid genetic mutation in hemoglobin causing red blood cells to stiffen into curved crescents under low oxygen and jam inside tiny capillaries.'
      ],
      explanation: 'Normal red blood cells are flexible discs that glide smoothly through microscopic capillaries. A single inherited DNA change alters hemoglobin so cells bend into stiff crescent shapes when oxygen drops, jamming blood vessels and breaking down early.',
      takeawayFact: 'Carrying one copy of this gene (trait) protects strongly against severe malaria—explaining why the gene remained common in regions where malaria existed.',
      careNote: 'Staying well hydrated and avoiding extreme temperature shifts prevents many crises; fever or severe chest/bone pain requires prompt medical evaluation.'
    },
    {
      id: 'hypothyroidism',
      name: 'Hypothyroidism',
      aliases: ['underactive thyroid', 'hashimoto thyroiditis', 'low thyroid'],
      difficulty: 'medium',
      bodySystem: 'Immune & Blood',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Tiredness', 'Muscle Weakness', 'Stiffness', 'Dizziness'],
      patientContext: 'Over six months, a 36-year-old feels sluggish, wears sweaters in warm rooms, gains weight despite eating less, and notices dry skin and thinning hair.',
      clues: [
        'Develops insidiously with persistent fatigue, feeling cold all the time, dry skin, constipation, and sluggish muscles.',
        'Progresses slowly over months to years, most frequently affecting women and often running in families.',
        'Physical exam may show a painless firm swelling at the base of the front neck (goiter), slow pulse, and delayed ankle reflex relaxation.',
        'Confirmed by blood tests showing elevated pituitary TSH (thyroid-stimulating hormone) paired with low free thyroid hormone (T4) and anti-TPO antibodies.',
        'Most commonly caused by an autoimmune attack where immune cells slowly destroy the butterfly-shaped thyroid gland in the neck.'
      ],
      explanation: 'Your thyroid gland acts like the body’s metabolic thermostat, releasing thyroid hormone to set how fast cells burn energy. When autoimmune antibodies gradually damage that gland, metabolism slows down from head to toe.',
      takeawayFact: 'Because the pituitary gland in the brain shouts louder when thyroid hormone runs low, blood TSH levels rise high even before hormone levels bottom out.',
      careNote: 'Taking a daily prescribed thyroid hormone pill (levothyroxine) on an empty stomach restores normal energy and metabolism smoothly.'
    },
    {
      id: 'hyperthyroidism',
      name: 'Hyperthyroidism',
      aliases: ['overactive thyroid', 'graves disease', 'high thyroid'],
      difficulty: 'medium',
      bodySystem: 'Immune & Blood',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Palpitations', 'Weight Loss', 'Tremor', 'Night Sweats', 'Tiredness'],
      patientContext: 'A 29-year-old eats extra meals yet loses 12 pounds in two months, feels a racing heartbeat at rest, sweats easily, and notices shaky outstretched fingers.',
      clues: [
        'Presents with a racing heart (palpitations), fine hand tremor, heat intolerance, anxiety, and weight loss despite an increased appetite.',
        'Develops over weeks to months; autoimmune overstimulation is the leading cause in young adults.',
        'Physical exam reveals warm moist skin, rapid pulse, brisk reflexes, enlarged neck gland, and occasionally prominent wide-staring eyes.',
        'Blood tests show suppressed pituitary TSH alongside elevated thyroid hormones (T3 and free T4), plus TSH-receptor stimulating antibodies.',
        'Occurs when autoimmune antibodies mimic pituitary signals and continuously overstimulate the thyroid gland to flood the bloodstream with excess metabolic thyroid hormone.'
      ],
      explanation: 'In the most common autoimmune form (Graves’ disease), specialized antibodies attach to receptors on the thyroid gland like a stuck gas pedal, forcing it to pump out excess thyroid hormone and put every organ into overdrive.',
      takeawayFact: 'Because excess thyroid hormone multiplies adrenaline receptors on the heart, patients feel a pounding pulse even while sitting quietly.',
      careNote: 'Unexplained weight loss with a racing heartbeat and hand tremor should be evaluated with a simple blood test; untreated thyroid storm is dangerous.'
    },
    {
      id: 'lyme-disease',
      name: 'Lyme Disease',
      aliases: ['tick-borne borreliosis', 'bullseye rash', 'tick infection'],
      difficulty: 'medium',
      bodySystem: 'Immune & Blood',
      causeType: 'Bacterial',
      contagious: false,
      symptomTags: ['Skin Rash', 'Fever', 'Joint Pain', 'Tiredness', 'Headache'],
      patientContext: 'Two weeks after camping in wooded New England, a hiker notices a slowly expanding ring-shaped red rash on the thigh along with flu-like aches and a swollen knee.',
      clues: [
        'Often starts with an expanding flat circular rash and summer flu-like fatigue, headache, and muscle/joint aches—without cough or runny nose.',
        'Follows a bite from an infected blacklegged (deer) tick—typically attached for more than 24 to 36 hours—in wooded or grassy regions.',
        'Hallmark early sign is an expanding red ring with central clearing resembling a target ("bull’s-eye" rash); later untreated stages can cause one swollen knee or facial droop.',
        'Early target rashes are diagnosed clinically; later stages are confirmed using a two-step blood antibody test (ELISA followed by Western blot).',
        'Caused by corkscrew-shaped spirochete bacteria (Borrelia burgdorferi) transmitted into the bloodstream by tick bites rather than person-to-person spread.'
      ],
      explanation: 'Blacklegged ticks carry spiral-shaped bacteria called Borrelia burgdorferi. When an infected tick feeds long enough, bacteria enter the skin, spread outward in a classic expanding ring, and can travel to joints, nerves, or the heart if untreated.',
      takeawayFact: 'Checking skin creases carefully and removing attached ticks straight out with fine tweezers within 24 hours dramatically lowers transmission risk.',
      careNote: 'Early antibiotic treatment clears the bacteria completely; see a doctor promptly if you spot an expanding target rash or summer fever after hiking.'
    },
    {
      id: 'anaphylaxis',
      name: 'Anaphylaxis',
      aliases: ['severe allergic reaction', 'allergic shock', 'epipen emergency'],
      difficulty: 'medium',
      bodySystem: 'Immune & Blood',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Shortness of Breath', 'Swelling', 'Skin Rash', 'Wheezing', 'Dizziness'],
      patientContext: 'Minutes after biting into a dessert containing hidden cashews, a teenager breaks out in itchy welts, feels their throat tightening, and turns dizzy.',
      clues: [
        'Strikes within minutes of exposure with simultaneous hives or flushing, swollen lips/tongue, throat tightness, wheezing, and dizziness.',
        'Triggered by foods (peanuts, tree nuts, shellfish), insect stings, latex, or medications like penicillin.',
        'Exam shows dangerous airway swelling, audible wheezing or stridor, and falling blood pressure from widespread blood vessel dilation.',
        'Diagnosed immediately by rapid multi-system clinical symptoms rather than waiting for laboratory tests; blood tryptase drawn later can confirm mast-cell release.',
        'Driven by an explosive IgE antibody allergic reaction triggering mast cells everywhere to dump histamine and inflammatory mediators, leaking fluid and constricting airways.'
      ],
      explanation: 'Unlike mild localized hives, this whole-body allergic emergency happens when IgE antibodies trigger mast cells across the body to release massive amounts of histamine at once—tightening breathing tubes, swelling the throat, and dropping blood pressure.',
      takeawayFact: 'Epinephrine (adrenaline) is the only first-line emergency medicine because it reverses both airway squeezing and blood-pressure collapse within minutes—antihistamines alone are too slow.',
      careNote: 'Use an epinephrine auto-injector immediately into the outer thigh and call 911 at the first sign of breathing trouble, throat swelling, or dizziness after an allergen exposure.'
    },
    {
      id: 'sepsis',
      name: 'Sepsis',
      aliases: ['sepsis', 'bloodstream infection response', 'systemic infection emergency'],
      difficulty: 'medium',
      bodySystem: 'Immune & Blood',
      causeType: 'Bacterial',
      contagious: false,
      symptomTags: ['Fever', 'Chills', 'Confusion', 'Shortness of Breath', 'Palpitations'],
      patientContext: 'An older adult with an untreated urinary infection suddenly develops shaking chills, rapid breathing, a racing pulse, and new disorientation.',
      clues: [
        'Presents with high fever (or abnormally low body temperature), shaking chills, rapid breathing, fast heart rate, and sudden confusion.',
        'Develops when an initial local infection—in the lungs, urinary tract, abdomen, or skin—escalates into a body-wide emergency.',
        'Physical exam shows low blood pressure, mottled cool extremities, rapid pulse, and altered mental status.',
        'Hospital teams immediately draw blood cultures, measure blood lactate (a marker of tissue oxygen stress), and check white blood cell counts.',
        'Occurs when an overwhelming bacterial infection triggers an out-of-control systemic inflammatory cascade that dilates blood vessels, leaks fluid, and starves organs of blood flow.'
      ],
      explanation: 'Instead of keeping inflammation safely localized to one infected organ, the immune system floods the entire bloodstream with inflammatory signals. Blood vessels relax and leak fluid, dropping blood pressure and threatening kidneys, lungs, and brain.',
      takeawayFact: 'Every hour counts: emergency teams follow a strict rapid protocol of drawing cultures, giving broad-spectrum IV antibiotics, and infusing IV fluids immediately.',
      careNote: 'Sudden confusion, rapid breathing, extreme shivering, or clammy skin alongside any infection is a medical emergency requiring immediate hospital care.'
    },
    {
      id: 'leukemia',
      name: 'Leukemia',
      aliases: ['blood cancer', 'white blood cell cancer', 'bone marrow malignancy'],
      difficulty: 'medium',
      bodySystem: 'Immune & Blood',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Tiredness', 'Bruising / Bleeding', 'Fever', 'Swollen Lymph Nodes', 'Night Sweats'],
      patientContext: 'Over a few weeks, an 18-year-old develops unusual bruising on both shins, bleeding gums, persistent low fevers, and exhaustion despite plenty of sleep.',
      clues: [
        'Presents with fatigue, easy bruising or pinpoint skin spots (petechiae), frequent nose or gum bleeds, and recurring infections.',
        'Can progress quickly over weeks (acute forms common in youth) or gradually over years (chronic forms in older adults).',
        'Exam reveals pale skin, swollen lymph nodes, mild bone tenderness, and an enlarged spleen or liver.',
        'A complete blood count (CBC) shows abnormal white blood cell numbers paired with low red blood cells and platelets, confirmed by bone marrow biopsy.',
        'Arises internally from DNA mutations inside bone marrow stem cells causing immature white blood cells to multiply uncontrollably and crowd out healthy blood cells.'
      ],
      explanation: 'Your bone marrow is the soft factory inside bones that produces oxygen-carrying red cells, clotting platelets, and infection-fighting white cells. When genetic mutations make abnormal white cells divide nonstop, they crowd out the marrow so normal blood cells run low.',
      takeawayFact: 'Childhood acute lymphoblastic forms—once untreatable—now achieve cure rates above 85–90% thanks to modern targeted chemotherapy regimens.',
      careNote: 'Unexplained persistent bruising, pinpoint red skin dots, swollen glands, or lingering fevers should always be checked with a complete blood count.'
    },

    // ========================
    // BONES & MUSCLES (6)
    // ========================
    {
      id: 'osteoarthritis',
      name: 'Osteoarthritis',
      aliases: ['wear and tear joint disease', 'degenerative joint disease', 'oa'],
      difficulty: 'medium',
      bodySystem: 'Bones & Muscles',
      causeType: 'Physical / Environmental',
      contagious: false,
      symptomTags: ['Joint Pain', 'Stiffness', 'Swelling'],
      patientContext: 'A 65-year-old retired carpenter feels achy knee pain that worsens after walking uphill all day, with brief 15-minute stiffness upon waking.',
      clues: [
        'Causes deep aching pain in weight-bearing joints (knees, hips) or finger tips that worsens with activity and eases with rest.',
        'Progresses gradually over years due to aging, previous joint injuries, high-impact mechanical wear, or heavy physical joint load.',
        'Exam shows bony joint enlargement, subtle grinding or crackling on movement (crepitus), and morning stiffness lasting under 30 minutes.',
        'Joint X-rays reveal narrowed space between bones, hardened bone edges, and small smooth bone spurs (osteophytes).',
        'Results from cumulative physical mechanical wear breaking down the smooth articular cartilage cushion covering the ends of bones.'
      ],
      explanation: 'Healthy joints are capped with slippery, shock-absorbing cartilage so bones glide smoothly without friction. Over decades of mechanical stress, that cartilage thins and frays, causing bone ends to rub closer together and stiffen.',
      takeawayFact: 'Low-impact strengthening exercises like swimming and cycling actually protect worn joints by building stronger muscles to absorb shock—rather than resting completely.',
      careNote: 'Notice that joint stiffness lasting under 30 minutes and worsening late in the day helps distinguish mechanical wear from autoimmune joint inflammation.'
    },
    {
      id: 'rheumatoid-arthritis',
      name: 'Rheumatoid Arthritis',
      aliases: ['ra', 'autoimmune joint disease', 'symmetric joint swelling'],
      difficulty: 'medium',
      bodySystem: 'Bones & Muscles',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Joint Pain', 'Swelling', 'Stiffness', 'Tiredness'],
      patientContext: 'A 38-year-old notices warm, puffy knuckles and wrists on both hands equally that feel stiff for nearly two hours every morning before loosening up.',
      clues: [
        'Causes warm, boggy swelling and pain symmetrically in matching small joints of both hands, wrists, and feet.',
        'Follows a chronic inflammatory course where morning stiffness lasts longer than 60 minutes and gradually improves with gentle movement.',
        'Exam reveals symmetric tenderness and swelling across the middle and base finger knuckles while sparing the very fingertips.',
        'Blood tests detect RF (autoantibodies targeting host IgG) and anti-CCP antibodies alongside elevated inflammation markers (ESR/CRP) and joint X-rays.',
        'Driven by an autoimmune attack in which antibodies and immune cells inflame the synovial membrane lining joint capsules, gradually eroding cartilage and bone.'
      ],
      explanation: 'Each movable joint is wrapped in a thin lining called the synovium that produces lubricating fluid. In this autoimmune disease, immune cells attack that synovial lining symmetrically on both sides of the body, turning joints warm, puffy, and stiff every morning.',
      takeawayFact: 'Starting disease-modifying medicines early in the first few months prevents permanent joint deformity by calming immune inflammation before cartilage erodes.',
      careNote: 'Symmetric joint swelling with morning stiffness lasting over an hour should be evaluated promptly by a rheumatologist.'
    },
    {
      id: 'gout',
      name: 'Gout',
      aliases: ['gout', 'uric acid crystals', 'podagra'],
      difficulty: 'medium',
      bodySystem: 'Bones & Muscles',
      causeType: 'Nutrition / Lifestyle',
      contagious: false,
      symptomTags: ['Joint Pain', 'Swelling', 'Stiffness'],
      patientContext: 'After a weekend feast of steak, shellfish, and sugary sodas, a 52-year-old wakes at 3:00 AM with a throbbing, fiery red big toe so tender even a bedsheet hurts.',
      clues: [
        'Strikes abruptly—often overnight—with excruciating, throbbing pain, swelling, and bright redness localized most classically to the base joint of the big toe.',
        'Flares are strongly linked to dietary purines (red meat, organ meats, shellfish), alcohol, high-fructose sugary drinks, and dehydration.',
        'Physical exam shows a hot, taut, shiny swollen joint that is exquisitely sensitive to the lightest touch.',
        'Confirmed cleanly by drawing a drop of synovial fluid from the joint and viewing needle-shaped monosodium urate crystals under a polarized microscope.',
        'Triggered by excess purine metabolism and lifestyle dietary load raising blood uric acid until sharp microscopic crystals precipitate inside cooler peripheral joints.'
      ],
      explanation: 'When your body breaks down substances called purines (found in certain rich foods and normal cells), it forms uric acid. If blood levels climb too high, sharp needle-like crystals settle into a joint—most often the cooler big toe—sparking intense inflammation.',
      takeawayFact: 'Because uric acid dissolves better at warmer temperatures, crystals preferentially form in cooler joints farthest from the body’s core, like the big toe.',
      careNote: 'Drinking plenty of water and limiting sugary drinks, alcohol, and organ meats reduces flares; clinicians also prescribe daily medications to keep uric acid safely low.'
    },
    {
      id: 'osteoporosis',
      name: 'Osteoporosis',
      aliases: ['brittle bones', 'low bone density', 'porous bone disease'],
      difficulty: 'medium',
      bodySystem: 'Bones & Muscles',
      causeType: 'Nutrition / Lifestyle',
      contagious: false,
      symptomTags: ['Back Pain', 'Stiffness'],
      patientContext: 'A 69-year-old woman who avoided dairy, rarely walked outdoors, and smoked for years fractures a wrist simply by catching herself from a standing-height slip on a rug.',
      clues: [
        'Progresses silently for years without pain until a minor low-impact fall causes a wrist, hip, or spinal compression fracture.',
        'Strongly linked to low lifetime calcium and vitamin D nutrition, sedentary lifestyle without weight-bearing exercise, smoking, and post-menopausal hormone shifts.',
        'Over time, silent spinal vertebra compression can cause gradual height loss and a rounded upper back posture.',
        'Measured directly by a painless DEXA bone mineral density scan (comparing bone thickness against healthy young adult standards).',
        'Occurs when bone breakdown outpaces bone rebuilding—often worsened by inadequate calcium/vitamin D intake and lack of mechanical weight-bearing stimulus—leaving bone scaffolding porous and fragile.'
      ],
      explanation: 'Bone is living tissue constantly remodeled by builder cells (osteoblasts) and recycler cells (osteoclasts). Without enough dietary calcium, vitamin D, and weight-bearing exercise to stimulate rebuilding, the internal honeycomb scaffolding thins and fractures easily.',
      takeawayFact: 'Peak bone density is built during your teens and twenties—meaning weight-bearing sports and calcium-rich nutrition early in life act like a retirement savings account for your skeleton!',
      careNote: 'Discuss routine DEXA screening after age 65 (or earlier with risk factors), and combine fall-proofing rugs with safe strength and balance training.'
    },
    {
      id: 'tendinitis',
      name: 'Tendinitis',
      aliases: ['tendon inflammation', 'tennis elbow', 'jumper knee'],
      difficulty: 'medium',
      bodySystem: 'Bones & Muscles',
      causeType: 'Physical / Environmental',
      contagious: false,
      symptomTags: ['Joint Pain', 'Swelling', 'Stiffness'],
      patientContext: 'After doubling daily swimming yardage and painting ceilings all weekend, a student feels sharp localized soreness right at the front of the shoulder when lifting an arm.',
      clues: [
        'Causes localized aching and sharp tenderness right near a joint—such as the outer elbow, kneecap, Achilles heel, or shoulder—that worsens when contracting the attached muscle.',
        'Triggered by repetitive overuse, sudden jumps in athletic training intensity, or awkward overhead physical labor.',
        'Exam shows pinpoint tenderness directly along a fibrous cord attaching muscle to bone, with pain on resisted motion but normal passive joint glide.',
        'Usually diagnosed on targeted musculoskeletal exam; ultrasound can visualize thickened, inflamed tendon fibers if recovery stalls.',
        'Caused by repetitive physical mechanical micro-tears irritating the tough collagen cords (tendons) that anchor muscles onto bones.'
      ],
      explanation: 'While ligaments connect bone to bone, tendons are tough collagen ropes connecting muscles to bones. Sudden spikes in repetitive movement cause tiny microscopic frays in those collagen fibers, sparking localized swelling and soreness.',
      takeawayFact: 'Increasing training distance or weight gradually by no more than about 10% per week gives collagen tendons time to adapt and strengthen.',
      careNote: 'Rest from the aggravating motion, ice, and gradual physical-therapy strengthening clear most cases; seek care if a sudden loud pop occurs with total loss of movement.'
    },
    {
      id: 'scoliosis',
      name: 'Scoliosis',
      aliases: ['curved spine', 'idiopathic spinal curve', 'lateral spine curvature'],
      difficulty: 'medium',
      bodySystem: 'Bones & Muscles',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Back Pain', 'Stiffness'],
      patientContext: 'During a seventh-grade school physical, a nurse asks a fast-growing 12-year-old to bend forward and notices one side of the ribcage sits higher than the other.',
      clues: [
        'Often painless in adolescents, first noticed as uneven shoulders, one slightly higher hip, or a tilted waistline.',
        'Most commonly appears or progresses during rapid adolescent growth spurts; most cases are idiopathic (arising without a single external injury).',
        'On the Adam’s forward-bend screening test, one side of the upper back or ribcage protrudes upward due to spinal rotation.',
        'Confirmed by a standing full-length spine X-ray measuring the sideways curvature angle (Cobb angle) of 10 degrees or greater.',
        'Develops through an internal growth and structural process causing the vertebral column to curve sideways in a C- or S-shape and twist slightly along its axis.'
      ],
      explanation: 'Viewed from behind, a healthy spine runs straight down the middle of the back. In this spinal condition, vertebrae curve sideways into a C- or S-shape and rotate slightly during rapid bone growth, making one shoulder blade or rib hump sit unevenly.',
      takeawayFact: 'Carrying a heavy backpack does NOT cause this condition—most adolescent cases stem from internal genetic and growth-plate factors, and mild curves simply need monitoring.',
      careNote: 'Regular growth-spurt checkups catch curves early while painless custom bracing can gently guide growing bones without surgery.'
    }
  ];

  return {
    MEDIUM_CONDITIONS: MEDIUM_CONDITIONS
  };
});
