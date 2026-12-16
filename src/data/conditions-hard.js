(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ClueClinic = root.ClueClinic || {};
    Object.assign(root.ClueClinic, factory());
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var HARD_CONDITIONS = [
    // ========================
    // RESPIRATORY (10)
    // ========================
    {
      id: 'sarcoidosis',
      name: 'Sarcoidosis',
      difficulty: 'hard',
      aliases: ['Besnier-Boeck disease', 'noncaseating granulomatosis', 'Lofgren syndrome'],
      bodySystem: 'Respiratory',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Shortness of Breath', 'Cough', 'Swollen Lymph Nodes', 'Skin Rash', 'Night Sweats'],
      patientContext: 'A 32-year-old African American woman presents to the pulmonology clinic with progressive exertional dyspnea, dry cough, and tender violaceous nodules on her shins.',
      clues: [
        'A 32-year-old woman presents with three months of progressive dyspnea, nonproductive cough, and malaise.',
        'She reports low-grade fevers, night sweats, and painful red bumps on her anterior shins, with no history of tuberculosis exposure or smoking.',
        'Physical exam reveals bilateral tender pretibial nodules, mild anterior uveitis on slit-lamp exam, and palpable cervical lymphadenopathy.',
        'Chest radiography demonstrates symmetric bilateral hilar lymphadenopathy; serum ACE and 1,25-dihydroxyvitamin D are elevated, and lymph node biopsy shows noncaseating granulomas.',
        'Driven by CD4+ Th1 T-cell activation and macrophage aggregation forming noncaseating granulomas, where macrophage 1-alpha-hydroxylase can trigger hypercalcemia.'
      ],
      explanation: 'This multisystem immune-mediated disorder is characterized by noncaseating epithelioid granulomas most commonly affecting the lungs and intrathoracic lymph nodes. Activated macrophages within granulomas express 1-alpha-hydroxylase, converting vitamin D to its active form and raising serum calcium.',
      takeawayFact: 'Board Pearl: Classic presentation combines bilateral hilar lymphadenopathy, erythema nodosum, elevated ACE levels, and hypercalcemia from extrarenal 1-alpha-hydroxylase activity.',
      careNote: 'Baseline ECG, ophthalmologic exam, and pulmonary function tests assess extrapulmonary involvement; systemic corticosteroids are first-line for symptomatic organ disease.'
    },
    {
      id: 'idiopathic-pulmonary-fibrosis',
      name: 'Idiopathic Pulmonary Fibrosis',
      difficulty: 'hard',
      aliases: ['IPF', 'usual interstitial pneumonia', 'cryptogenic fibrosing alveolitis'],
      bodySystem: 'Respiratory',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Shortness of Breath', 'Cough', 'Tiredness', 'Weight Loss'],
      patientContext: 'A 68-year-old retired accountant with a 20-pack-year remote smoking history develops insidious dyspnea on exertion and a chronic dry cough over two years.',
      clues: [
        'A 68-year-old man presents with an insidious, two-year progression of exertional dyspnea and a dry, hacking cough.',
        'Symptoms have worsened steadily without response to inhaled bronchodilators; he denies occupational dust exposure, bird contact, or connective tissue symptoms.',
        'Auscultation reveals fine, end-inspiratory bibasilar crackles sounding like Velcro separating, along with prominent digital clubbing.',
        'Spirometry shows a restrictive pattern with reduced DLCO, and high-resolution CT reveals subpleural, basilar-predominant reticular opacities with honeycombing.',
        'Triggered by repetitive alveolar epithelial microinjury and aberrant myofibroblast activation depositing excess extracellular collagen, distorting alveolar-capillary gas exchange.'
      ],
      explanation: 'Chronic, progressive fibrosing interstitial lung disease occurs when repetitive injury to type I and II pneumocytes provokes dysregulated TGF-beta-driven fibroblast proliferation and extracellular matrix deposition. Honeycombing and traction bronchiectasis stiffen lung parenchyma and impair oxygen diffusion.',
      takeawayFact: 'Board Pearl: Velcro-like bibasilar crackles, digital clubbing, reduced DLCO, and subpleural basilar honeycombing with temporal heterogeneity define the usual interstitial pneumonia pattern.',
      careNote: 'Antifibrotic agents (pirfenidone or nintedanib) slow forced vital capacity decline, while supplemental oxygen and lung transplant evaluation address progressive hypoxemia.'
    },
    {
      id: 'bronchiectasis',
      name: 'Bronchiectasis',
      difficulty: 'hard',
      aliases: ['chronic airway dilation', 'suppurative airway disease', 'Kartagener complication'],
      bodySystem: 'Respiratory',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Cough', 'Shortness of Breath', 'Weight Loss', 'Tiredness', 'Chest Pain'],
      patientContext: 'A 41-year-old woman with recurrent childhood respiratory infections and chronic sinusitis produces copious foul-smelling sputum every morning.',
      clues: [
        'A 41-year-old woman reports years of chronic productive cough yielding large volumes of thick, mucopurulent sputum.',
        'She has experienced recurrent lower respiratory infections since childhood and occasional streaks of hemoptysis, but no history of heavy tobacco use.',
        'Lung exam reveals coarse, leathery crackles and scattered wheezes at the lung bases, plus mild digital clubbing.',
        'High-resolution chest CT demonstrates dilated, thick-walled airways failing to taper peripherally, creating classic signet-ring and tram-track signs.',
        'Results from a vicious cycle of impaired mucociliary clearance, persistent microbial colonization, and neutrophil elastase-mediated destruction of bronchial wall elastin and smooth muscle.'
      ],
      explanation: 'Irreversible abnormal dilation of medium-sized bronchi arises when impaired mucociliary clearance or prior necrotizing infection traps mucus, fueling chronic neutrophilic inflammation. Neutrophil elastase and matrix metalloproteinases degrade bronchial wall cartilage and elastin.',
      takeawayFact: 'Board Pearl: Tram-track lines and signet-ring signs on HRCT reflect dilated bronchi wider than their adjacent pulmonary artery branches; screen for cystic fibrosis or primary ciliary dyskinesia.',
      careNote: 'Airway clearance physiotherapy, inhaled hypertonic saline, and targeted antipseudomonal antibiotics during exacerbations reduce infective flares and massive hemoptysis risk.'
    },
    {
      id: 'ards',
      name: 'ARDS (Acute Respiratory Distress Syndrome)',
      difficulty: 'hard',
      aliases: ['ARDS', 'noncardiogenic pulmonary edema', 'shock lung'],
      bodySystem: 'Respiratory',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Shortness of Breath', 'Chest Tightness', 'Confusion', 'Fever'],
      patientContext: 'Thirty-six hours after admission for severe gram-negative bacteremia, an ICU patient develops refractory hypoxemia despite high-flow supplemental oxygen.',
      clues: [
        'A 54-year-old man hospitalized for severe pancreatitis develops acute, rapidly worsening dyspnea and tachypnea within 48 hours of admission.',
        'Hypoxemia persists despite escalating FiO2, with no prior history of left ventricular failure or chronic lung disease.',
        'Exam shows severe respiratory distress, diffuse bilateral crackles, tachycardia, and agitated confusion from hypoxemia, with normal jugular venous pressure.',
        'ABG reveals PaO2/FiO2 ratio under 150 mmHg, chest radiograph shows diffuse bilateral alveolar infiltrates, and bedside echo demonstrates normal left atrial pressure.',
        'Caused by diffuse alveolar-capillary endothelial damage, neutrophil-mediated hyaline membrane formation, and surfactant loss yielding protein-rich alveolar flooding.'
      ],
      explanation: 'Acute diffuse inflammatory lung injury increases pulmonary capillary permeability, flooding alveoli with proteinaceous exudate and inactivating surfactant. Because pulmonary capillary wedge pressure remains normal, the resulting pulmonary edema is noncardiogenic and creates severe intrapulmonary shunting.',
      takeawayFact: 'Board Pearl: Berlin criteria require acute onset within 1 week of a clinical insult, bilateral opacities not fully explained by effusions or heart failure, and PaO2/FiO2 <= 300 mmHg on PEEP >= 5 cm H2O.',
      careNote: 'Lung-protective mechanical ventilation with low tidal volumes (6 mL/kg ideal body weight), adequate PEEP, and prone positioning for severe hypoxemia improves survival.'
    },
    {
      id: 'tension-pneumothorax',
      name: 'Tension Pneumothorax',
      difficulty: 'hard',
      aliases: ['hypertensive pneumothorax', 'mediastinal shift collapse', 'ball-valve lung collapse'],
      bodySystem: 'Respiratory',
      causeType: 'Physical / Environmental',
      contagious: false,
      symptomTags: ['Chest Pain', 'Shortness of Breath', 'Palpitations', 'Dizziness'],
      patientContext: 'Minutes after blunt thoracic trauma in a high-speed motor vehicle collision, a 26-year-old develops sudden pleuritic pain, hypotension, and severe respiratory distress.',
      clues: [
        'A 26-year-old man brought to the trauma bay after steering-wheel impact develops acute severe right-sided chest pain and profound dyspnea.',
        'His blood pressure drops rapidly to 78/48 mmHg with worsening cyanosis and presyncope, without any antecedent fever or productive cough.',
        'Exam shows absent breath sounds and hyperresonance over the right hemithorax, distended neck veins, and tracheal deviation to the left.',
        'It is a clinical diagnosis requiring immediate decompression before chest radiography, which would otherwise show complete lung collapse and contralateral mediastinal shift.',
        'Driven by a one-way pleural flap valve trapping air during inspiration, raising intrathoracic pressure until vena caval venous return collapses and obstructive shock ensues.'
      ],
      explanation: 'A one-way valve defect in the visceral pleura or chest wall allows air into the pleural space during inspiration without escape during expiration. Rising ipsilateral intrapleural pressure compresses the superior and inferior vena cava, precipitously decreasing preload and cardiac output.',
      takeawayFact: 'Board Pearl: Unilateral absent breath sounds, hyperresonance, jugular venous distention, hypotension, and contralateral tracheal deviation demand immediate needle thoracostomy without waiting for imaging.',
      careNote: 'Perform emergent needle decompression or finger thoracostomy followed immediately by tube thoracostomy; never delay treatment for a chest X-ray.'
    },
    {
      id: 'hypersensitivity-pneumonitis',
      name: 'Hypersensitivity Pneumonitis',
      difficulty: 'hard',
      aliases: ['extrinsic allergic alveolitis', 'farmer lung', 'bird fancier lung'],
      bodySystem: 'Respiratory',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Shortness of Breath', 'Cough', 'Fever', 'Chills', 'Weight Loss'],
      patientContext: 'A 49-year-old dairy farmer who handles moldy hay experiences recurrent episodes of fever, chills, and cough starting four to six hours after barn work.',
      clues: [
        'A 49-year-old agricultural worker presents with recurrent bouts of dyspnea, dry cough, and malaise occurring 4 to 8 hours after working inside a damp hayloft.',
        'Symptoms characteristically improve during weekends away from the farm and recur promptly upon returning to work.',
        'Physical exam during an acute flare shows tachypnea, low-grade fever, and fine inspiratory bibasilar crackles without wheezing.',
        'HRCT reveals diffuse centrilobular ground-glass nodules and mosaic air-trapping; bronchoalveolar lavage shows marked lymphocytosis (>50%), and biopsy reveals poorly formed granulomas.',
        'Mediated by mixed type III immune-complex and type IV Th1 cell-mediated reaction to inhaled thermophilic actinomycetes or avian proteins.'
      ],
      explanation: 'Repeated inhalation of small organic antigens (<5 micrometers) deposits antigen deep in terminal bronchioles and alveoli, triggering IgG immune complex deposition acutely and Th1 granulomatous inflammation chronically. Unlike asthma, inflammation centers on the interstitium and alveoli rather than large airways.',
      takeawayFact: 'Board Pearl: Symptom resolution away from the offending exposure (moldy hay, pigeons, or hot-tub mist) paired with BAL lymphocytosis and centrilobular nodules distinguishes this from IPF.',
      careNote: 'Strict antigen avoidance is the cornerstone of management; systemic corticosteroids accelerate recovery in severe acute or progressive subacute disease.'
    },
    {
      id: 'legionnaires-disease',
      name: "Legionnaires' Disease",
      difficulty: 'hard',
      aliases: ['Legionella pneumonia', 'waterborne atypical pneumonia', 'intracellular gram-negative pneumonia'],
      bodySystem: 'Respiratory',
      causeType: 'Bacterial',
      contagious: false,
      symptomTags: ['Fever', 'Cough', 'Diarrhea', 'Confusion', 'Shortness of Breath'],
      patientContext: 'Five days after attending a convention at a hotel with an older rooftop cooling tower, a 63-year-old smoker develops high fever, confusion, and watery diarrhea.',
      clues: [
        'A 63-year-old man with COPD presents with high fever, dry cough, dyspnea, and watery diarrhea five days after returning from a hotel conference.',
        'He also reports headache and confusion; sick contacts at home remain unaffected because transmission occurs via contaminated water aerosols rather than person-to-person spread.',
        'Exam shows temperature 39.8 C, bibasilar rales, and relative bradycardia (pulse-temperature dissociation) with a heart rate of 76/min.',
        'Labs reveal hyponatremia (Na 126 mEq/L) and elevated transaminases; urinary antigen testing is positive, and sputum stains poorly on routine Gram stain requiring buffered charcoal yeast extract agar.',
        'Caused by a facultative intracellular gram-negative rod that replicates inside alveolar macrophages by inhibiting phagolysosome fusion.'
      ],
      explanation: 'Aerosolized water droplets from cooling towers, whirlpools, or plumbing systems carry a fastidious intracellular gram-negative bacillus into alveoli. Because the organism resides inside macrophages and resists standard beta-lactams, cell-penetrating antibiotics are required.',
      takeawayFact: 'Board Pearl: Classic triad of atypical pneumonia, GI symptoms (watery diarrhea), and CNS dysfunction (confusion) plus hyponatremia and relative bradycardia (Faget sign) points to BCYE-cultured waterborne rods.',
      careNote: 'Treat promptly with a respiratory fluoroquinolone or macrolide (azithromycin); report cluster cases to public health authorities to remediate contaminated water systems.'
    },
    {
      id: 'mesothelioma',
      name: 'Mesothelioma',
      difficulty: 'hard',
      aliases: ['malignant pleural mesothelioma', 'asbestos pleural neoplasm', 'pleural malignancy'],
      bodySystem: 'Respiratory',
      causeType: 'Physical / Environmental',
      contagious: false,
      symptomTags: ['Shortness of Breath', 'Chest Pain', 'Weight Loss', 'Night Sweats', 'Cough'],
      patientContext: 'A 71-year-old retired naval shipyard pipefitter presents with insidious, dull unilateral chest pain, progressive dyspnea, and unintentional weight loss.',
      clues: [
        'A 71-year-old man presents with four months of worsening right-sided dyspnea, dull nonpleuritic chest wall pain, and 8-kg weight loss.',
        'He worked for 30 years insulating ship boilers and never smoked cigarettes, though he recalls dusty workspaces decades earlier.',
        'Exam reveals dullness to percussion and diminished breath sounds over the entire right hemithorax with chest wall tenderness.',
        'Chest CT shows nodular, circumferential pleural thickening encasing the right lung with a large hemorrhagic pleural effusion and calcified diaphragmatic plaques; biopsy shows calretinin-positive psammoma bodies and long microvilli.',
        'Develops 20 to 40 years after inhaled amphibole mineral fibers lodge in the subpleural space, generating reactive oxygen species and chromosomal deletions (CDKN2A/BAP1) in mesothelial cells.'
      ],
      explanation: 'Long latency malignant transformation of serosal mesothelial cells follows occupational inhalation of mineral silicate fibers, which migrate to the parietal pleura and induce chronic frustrated phagocytosis, DNA strand breaks, and tumor suppressor loss.',
      takeawayFact: 'Board Pearl: Smoking does NOT synergistically increase the risk of this pleural neoplasm (unlike bronchogenic carcinoma); look for circumferential pleural rind, calretinin/WT1 positivity, and abundant long slender microvilli on EM.',
      careNote: 'Thoracentesis with pleural biopsy confirms diagnosis; management involves multidisciplinary oncology care including pemetrexed-platinum chemotherapy or immunotherapy and palliative pleurodesis.'
    },
    {
      id: 'pulmonary-hypertension',
      name: 'Pulmonary Hypertension',
      difficulty: 'hard',
      aliases: ['PAH', 'pulmonary arterial hypertension', 'elevated pulmonary pressure'],
      bodySystem: 'Respiratory',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Shortness of Breath', 'Dizziness', 'Chest Pain', 'Tiredness', 'Swelling'],
      patientContext: 'A 34-year-old woman reports progressive exertional dyspnea and exertional syncope while climbing stairs, despite completely clear lung fields.',
      clues: [
        'A 34-year-old woman presents with six months of worsening exertional dyspnea, fatigue, and two episodes of exertional presyncope.',
        'She denies orthopnea, paroxysmal nocturnal dyspnea, cough, or wheezing, and has no history of venous thromboembolism.',
        'Cardiac exam reveals a loud pulmonic second heart sound (loud P2), a parasternal heave, elevated JVP with prominent a-waves, and mild pedal edema.',
        'Echocardiography estimates elevated RV systolic pressure; right heart catheterization confirms mean pulmonary artery pressure > 20 mmHg with normal PCWP, and histology shows plexiform lesions.',
        'Driven by endothelial dysfunction with excess endothelin-1 and deficient nitric oxide/prostacyclin, causing medial hypertrophy and intimal fibrosis of small pulmonary arterioles.'
      ],
      explanation: 'Progressive vasoconstriction and vascular remodeling of small pulmonary muscular arteries increase pulmonary vascular resistance, forcing the right ventricle to pump against high afterload until right ventricular hypertrophy and cor pulmonale develop. BMPR2 loss-of-function mutations underlie many heritable cases.',
      takeawayFact: 'Board Pearl: Loud P2, right ventricular heave, normal lung parenchyma, and plexiform arteriolar lesions define WHO Group 1 disease; vasoreactivity testing guides calcium channel blocker versus prostacyclin/endothelin-antagonist therapy.',
      careNote: 'Confirm via right heart catheterization and treat aggressively with targeted vasodilators (epoprostenol, bosentan, sildenafil); counsel strongly against pregnancy due to high maternal mortality.'
    },
    {
      id: 'alpha-1-antitrypsin-deficiency',
      name: 'Alpha-1 Antitrypsin Deficiency',
      difficulty: 'hard',
      aliases: ['AATD', 'alpha-1 deficiency', 'panacinar emphysema'],
      bodySystem: 'Respiratory',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Shortness of Breath', 'Wheezing', 'Cough', 'Jaundice'],
      patientContext: 'A 36-year-old lifetime nonsmoker presents with premature dyspnea on exertion and unexplained mildly elevated liver transaminases.',
      clues: [
        'A 36-year-old man who has never smoked presents with progressive shortness of breath and wheezing previously misdiagnosed as adult-onset asthma.',
        'His older brother developed liver cirrhosis in his late 30s, and he notes minimal response to inhaled corticosteroids.',
        'Physical exam reveals prolonged expiration, barrel-shaped chest, diminished breath sounds predominantly at both lung bases, and mild hepatomegaly.',
        'Chest CT shows basilar-predominant panlobular alveolar destruction; serum protease inhibitor levels are markedly low, and liver biopsy shows PAS-positive, diastase-resistant globules in periportal hepatocytes.',
        'Caused by an autosomal codominant SERPINA1 misfolding mutation (PiZZ) trapping polymerized protein in hepatocyte ER while leaving lung alveoli unprotected from neutrophil elastase.'
      ],
      explanation: 'A single amino acid substitution (Glu342Lys in the Z allele) causes misfolded glycoprotein polymerization inside hepatocyte endoplasmic reticulum, leading to liver injury, while severe serum deficiency permits unopposed neutrophil elastase to digest alveolar elastin predominantly in the well-perfused lung bases.',
      takeawayFact: 'Board Pearl: Young nonsmoker with basilar panacinar emphysema plus liver cirrhosis and PAS-positive, diastase-resistant hepatic inclusions is classic for PiZZ codominant inheritance.',
      careNote: 'Absolute smoking cessation is vital; weekly intravenous augmentation with purified human protease inhibitor and liver/lung monitoring slow organ deterioration.'
    },

    // ========================
    // DIGESTIVE (11)
    // ========================
    {
      id: 'acute-cholangitis',
      name: 'Acute Cholangitis',
      difficulty: 'hard',
      aliases: ['ascending cholangitis', 'Charcot triad', 'suppurative biliary infection'],
      bodySystem: 'Digestive',
      causeType: 'Bacterial',
      contagious: false,
      symptomTags: ['Fever', 'Jaundice', 'Tummy Pain', 'Chills', 'Confusion'],
      patientContext: 'A 67-year-old woman with known symptomatic gallstones develops sudden rigors, right upper quadrant pain, yellowing sclerae, and acute delirium.',
      clues: [
        'A 67-year-old woman presents to the emergency department with high fever, shaking chills, and severe right upper quadrant abdominal pain.',
        'Her family notes she became progressively confused and hypotensive over the past six hours after days of dark urine and pale stools.',
        'Exam reveals temperature 39.6 C, BP 84/52 mmHg, scleral icterus, right upper quadrant tenderness, and altered mental status (Reynolds pentad).',
        'Labs show leukocytosis, conjugated hyperbilirubinemia, and markedly elevated alkaline phosphatase; ultrasound demonstrates common bile duct dilation and choledocholithiasis.',
        'Results from biliary tract obstruction raising intraductal pressure, causing cholangiovenous reflux of enteric gram-negative bacteria (E. coli, Klebsiella) into the systemic circulation.'
      ],
      explanation: 'Stasis behind an impacted common bile duct stone or stricture allows enteric flora to ascend from the duodenum and proliferate under pressure. Elevated biliary pressure forces bacteria and endotoxin across hepatic sinusoids into the bloodstream, precipitating septic shock.',
      takeawayFact: 'Board Pearl: Charcot triad (fever, RUQ pain, jaundice) plus hypotension and altered mental status equals Reynolds pentad—a surgical/endoscopic biliary emergency.',
      careNote: 'Initiate immediate IV fluid resuscitation and broad-spectrum empiric antibiotics followed by urgent biliary decompression via ERCP.'
    },
    {
      id: 'primary-sclerosing-cholangitis',
      name: 'Primary Sclerosing Cholangitis',
      difficulty: 'hard',
      aliases: ['PSC', 'beaded bile ducts', 'fibrosing cholangiopathy'],
      bodySystem: 'Digestive',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Jaundice', 'Itchy Skin', 'Tiredness', 'Tummy Pain', 'Weight Loss'],
      patientContext: 'A 33-year-old man with longstanding ulcerative colitis develops progressive generalized pruritus, fatigue, and painless jaundice.',
      clues: [
        'A 33-year-old man presents with four months of worsening pruritus, fatigue, and fluctuating yellowing of the eyes.',
        'He has a 10-year history of ulcerative colitis well-controlled on mesalamine and denies heavy alcohol use or intravenous drug use.',
        'Exam shows mild jaundice, excoriation marks from scratching, and mild hepatosplenomegaly without stigmata of viral hepatitis.',
        'Labs show markedly elevated alkaline phosphatase and positive p-ANCA; MRCP reveals alternating multifocal strictures and dilations ("beads-on-a-string"), and liver biopsy shows concentric "onion-skin" periductal fibrosis.',
        'Immune-mediated fibro-obliterative inflammation destroys both intrahepatic and extrahepatic bile ducts, predisposing patients to secondary biliary cirrhosis and cholangiocarcinoma.'
      ],
      explanation: 'Chronic T-cell-mediated periductal inflammation induces concentric fibrosis around intrahepatic and extrahepatic biliary tree branches, causing cholestasis, pruritus from retained bile acids, and fat-soluble vitamin malabsorption.',
      takeawayFact: 'Board Pearl: Strongly associated with ulcerative colitis (>70% of cases) and p-ANCA positivity; onion-skin fibrosis and beaded bile ducts on MRCP carry high lifetime risk of cholangiocarcinoma.',
      careNote: 'Screen periodically for cholangiocarcinoma and colon dysplasia; manage pruritus with cholestyramine and evaluate advanced disease for liver transplantation.'
    },
    {
      id: 'achalasia',
      name: 'Achalasia',
      difficulty: 'hard',
      aliases: ['esophageal aperistalsis', 'cardiospasm', 'bird-beak esophagus'],
      bodySystem: 'Digestive',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Difficulty Swallowing', 'Weight Loss', 'Chest Pain', 'Vomiting'],
      patientContext: 'A 44-year-old man notices that both solid foods and cold liquids seem to stick behind his lower sternum, often leading to regurgitation of undigested meals.',
      clues: [
        'A 44-year-old man presents with an 18-month history of progressive dysphagia to BOTH solids and liquids from symptom onset.',
        'He frequently regurgitates undigested, non-acidic food hours after meals and has lost 6 kg without odynophagia or constitutional fevers.',
        'Physical exam is largely unremarkable aside from mild temporal wasting and halitosis from retained esophageal contents.',
        'Barium swallow reveals a dilated proximal esophagus tapering smoothly to a "bird-beak" narrowing at the gastroesophageal junction; manometry confirms aperistalsis and incomplete LES relaxation.',
        'Caused by idiopathic degeneration of nitric oxide- and VIP-secreting inhibitory ganglion cells within Auerbach (myenteric) plexus of the distal esophagus.'
      ],
      explanation: 'Loss of inhibitory nitrinergic neurons in the myenteric plexus leaves excitatory cholinergic tone unopposed. Consequently, the lower esophageal sphincter fails to relax during swallowing and esophageal body peristalsis disappears.',
      takeawayFact: 'Board Pearl: Dysphagia to both solids AND liquids from onset differentiates motility disorders from mechanical strictures; rule out pseudoachalasia from gastric cardia malignancy or Chagas disease.',
      careNote: 'Endoscopic pneumatic dilation, Heller myotomy with fundoplication, or POEM relieves lower esophageal sphincter obstruction and prevents aspiration pneumonia.'
    },
    {
      id: 'barretts-esophagus',
      name: "Barrett's Esophagus",
      difficulty: 'hard',
      aliases: ['esophageal intestinal metaplasia', 'columnar-lined esophagus', 'goblet cell metaplasia'],
      bodySystem: 'Digestive',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Heartburn', 'Difficulty Swallowing', 'Chest Pain', 'Nausea'],
      patientContext: 'A 56-year-old man with a 20-year history of nocturnal acid reflux undergoes screening upper endoscopy after noticing his heartburn recently improved.',
      clues: [
        'A 56-year-old obese man with two decades of chronic postprandial substernal burning presents for routine upper gastrointestinal evaluation.',
        'Interestingly, his longstanding reflux burning has diminished slightly over the past year, with no melena, hematemesis, or dysphagia.',
        'Physical exam reveals central obesity and normal cardiopulmonary findings without supraclavicular lymphadenopathy.',
        'Upper endoscopy demonstrates salmon-colored velvety mucosa extending upward from the gastroesophageal junction; biopsy shows specialized intestinal metaplasia with mucin-containing goblet cells.',
        'Chronic acid and bile injury induces stem cell reprogramming from stratified squamous epithelium to intestinal-type columnar epithelium, raising risk for esophageal adenocarcinoma.'
      ],
      explanation: 'Persistent gastroesophageal reflux damages native stratified squamous mucosa, triggering adaptive metaplasia into acid-resistant columnar epithelium containing goblet cells. Although metaplastic mucosa reduces acid discomfort, accumulated p53 and CDKN2A mutations can drive progression through dysplasia to adenocarcinoma.',
      takeawayFact: 'Board Pearl: Proximal migration of the Z-line with salmon-pink tongues and histologic goblet cells marks a premalignant precursor specifically to distal esophageal adenocarcinoma.',
      careNote: 'Long-term proton pump inhibitor therapy and scheduled endoscopic biopsy surveillance are essential; endoscopic radiofrequency ablation treats high-grade dysplasia.'
    },
    {
      id: 'zollinger-ellison-syndrome',
      name: 'Zollinger-Ellison Syndrome',
      difficulty: 'hard',
      aliases: ['gastrinoma', 'ZES', 'refractory peptic ulcer syndrome'],
      bodySystem: 'Digestive',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Tummy Pain', 'Diarrhea', 'Heartburn', 'Weight Loss', 'Nausea'],
      patientContext: 'A 46-year-old man presents with multiple severe duodenal ulcers refractory to standard proton pump inhibitors, accompanied by chronic watery diarrhea.',
      clues: [
        'A 46-year-old man presents with persistent epigastric burning pain, steatorrhea, and chronic secretory diarrhea despite triple therapy for H. pylori.',
        'His symptoms improve transiently with high-dose acid suppression, and his family history includes parathyroid adenomas and pituitary tumors (MEN1).',
        'Exam reveals mild epigastric tenderness without peritoneal rebound and evidence of mild dehydration.',
        'Endoscopy reveals multiple postbulbar and jejunal ulcers with hypertrophic gastric rugae; fasting serum gastrin exceeds 1000 pg/mL and rises paradoxically after secretin stimulation.',
        'Caused by a neuroendocrine tumor of the duodenum or pancreas secreting autonomous gastrin, driving massive parietal cell hyperplasia and acid-induced inactivation of pancreatic lipase.'
      ],
      explanation: 'Autonomous gastrin hypersecretion from a duodenal or pancreatic neuroendocrine tumor stimulates enterochromaffin-like histamine release and parietal cell hypertrophy. Gastric hyperacidity overwhelms duodenal bicarbonate, causing distal ulcers and denaturing pancreatic enzymes to produce malabsorptive diarrhea.',
      takeawayFact: 'Board Pearl: Suspect this MEN1-associated neuroendocrine syndrome when ulcers appear in the distal duodenum/jejunum with diarrhea; secretin stimulation characteristically increases gastrin rather than suppressing it.',
      careNote: 'Control gastric acid hypersecretion with high-dose PPIs, screen for MEN1 hypercalcemia, and localize the tumor via somatostatin receptor PET/CT for surgical resection.'
    },
    {
      id: 'intussusception',
      name: 'Intussusception',
      difficulty: 'hard',
      aliases: ['bowel telescoping', 'currant jelly stool', 'ileocolic invagination'],
      bodySystem: 'Digestive',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Tummy Pain', 'Vomiting', 'Loss of Appetite', 'Tiredness'],
      patientContext: 'Ten days after a mild viral gastroenteritis, a 9-month-old infant develops intermittent episodes of inconsolable crying while drawing both knees up to the chest.',
      clues: [
        'A 9-month-old boy presents with sudden, 15-minute paroxysms of severe colicky abdominal pain during which he draws his legs upward, separated by calm, lethargic intervals.',
        'Parents report bilious vomiting and a single dark red, mucoid "currant jelly" diaper after a recent upper respiratory viral illness.',
        'Abdominal palpation reveals a sausage-shaped mass in the right upper quadrant and relative emptiness in the right lower quadrant (Dance sign).',
        'Abdominal ultrasonography demonstrates a classic "target" or "doughnut" sign of concentric bowel layers at the ileocecal junction.',
        'Occurs when hypertrophied ileal Peyer patches act as a peristaltic lead point, telescoping proximal ileum into the colon and compromising mesenteric venous outflow.'
      ],
      explanation: 'Hyperplastic Peyer patches following viral infection (or a Meckel diverticulum in older children) are pulled forward by peristalsis, invaginating the distal ileum into the cecum. Mesenteric compression causes mucosal ischemia, sloughing, and bloody mucoid stool.',
      takeawayFact: 'Board Pearl: Intermittent colicky pain, sausage-shaped RUQ mass, currant jelly stool, and a target sign on ultrasound are classic; in stable children without perforation, air or contrast enema is both diagnostic and therapeutic.',
      careNote: 'Obtain urgent pediatric surgery evaluation and perform pneumatic or hydrostatic enema reduction once peritonitis and free air are excluded.'
    },
    {
      id: 'pyloric-stenosis',
      name: 'Pyloric Stenosis',
      difficulty: 'hard',
      aliases: ['hypertrophic pyloric stenosis', 'infantile projectile vomiting', 'gastric outlet olive'],
      bodySystem: 'Digestive',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Vomiting', 'Weight Loss', 'Thirst', 'Tummy Pain'],
      patientContext: 'A 4-week-old firstborn male infant develops forceful, nonbilious vomiting immediately after every feed, yet remains eagerly hungry afterward.',
      clues: [
        'A 4-week-old boy presents with escalating, forceful projectile vomiting occurring minutes after every formula feed.',
        'The emesis contains curdled milk without green bile, and the infant cries hungrily and wants to feed again right after vomiting.',
        'Exam reveals dry mucous membranes, visible peristaltic waves moving left-to-right across the epigastrium, and a firm, mobile, olive-shaped mass in the right upper quadrant.',
        'Chemistry panel demonstrates hypochloremic, hypokalemic metabolic alkalosis with paradoxical aciduria; ultrasound shows gastric outlet muscle wall thickness > 3 mm and channel length > 15 mm.',
        'Driven by idiopathic hypertrophy and hyperplasia of the circular smooth muscle of the gastric outlet (often linked to neonatal macrolide exposure), causing mechanical gastric outlet obstruction.'
      ],
      explanation: 'Progressive muscular hypertrophy narrows the pyloric lumen until gastric emptying is blocked proximal to the ampulla of Vater, making emesis strictly nonbilious. Persistent loss of gastric HCl leads to volume contraction, secondary hyperaldosteronism, hypokalemia, and hypochloremic metabolic alkalosis.',
      takeawayFact: 'Board Pearl: Firstborn male, 2 to 6 weeks old, hungry vomiter, nonbilious projectile emesis, RUQ olive mass, and hypochloremic hypokalemic metabolic alkalosis.',
      careNote: 'Correct dehydration and electrolyte/alkalosis derangements with IV normal saline and potassium BEFORE performing definitive Ramstedt pyloromyotomy.'
    },
    {
      id: 'toxic-megacolon',
      name: 'Toxic Megacolon',
      difficulty: 'hard',
      aliases: ['fulminant colitis dilation', 'acute nonobstructive colonic dilation', 'toxic colitis'],
      bodySystem: 'Digestive',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Tummy Pain', 'Fever', 'Diarrhea', 'Palpitations', 'Confusion'],
      patientContext: 'A 29-year-old man with severe ulcerative colitis flares suddenly stops having frequent bowel movements and develops high fever, tachycardia, and marked abdominal distention.',
      clues: [
        'A 29-year-old man admitted for severe bloody diarrhea from inflammatory bowel disease develops acute abdominal distention and worsening pain after receiving loperamide.',
        'Paradoxically, his stool frequency decreased sharply over the past 12 hours as systemic toxicity worsened.',
        'Exam shows temperature 39.2 C, heart rate 128/min, BP 90/56 mmHg, tympanitic abdominal distention, and absent bowel sounds with rebound tenderness.',
        'Plain supine abdominal radiograph reveals transverse colon diameter > 6 cm with loss of haustral markings and mucosal thumbprinting.',
        'Transmural colonic inflammation releases inducible nitric oxide synthase, paralyzing colonic smooth muscle and risking catastrophic perforation and fecal peritonitis.'
      ],
      explanation: 'Fulminant mucosal and submucosal inflammation (from IBD or severe Clostridioides difficile colitis) extends into the muscularis propria, where excess nitric oxide relaxes smooth muscle tone. Resulting severe nonobstructive dilation thins the bowel wall toward imminent perforation.',
      takeawayFact: 'Board Pearl: Transverse colon > 6 cm plus >= 3 systemic toxicity criteria (fever > 38 C, HR > 120, leukocytosis, anemia); NEVER perform colonoscopy or give antimotility agents/opioids.',
      careNote: 'Initiate bowel rest, nasogastric decompression, IV fluids, broad-spectrum antibiotics, and IV hydrocortisone (if IBD), with emergency colectomy if no improvement within 24-72 hours.'
    },
    {
      id: 'budd-chiari-syndrome',
      name: 'Budd-Chiari Syndrome',
      difficulty: 'hard',
      aliases: ['hepatic vein thrombosis', 'post-hepatic portal hypertension', 'caudate hypertrophy disorder'],
      bodySystem: 'Digestive',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Tummy Pain', 'Swelling', 'Jaundice', 'Nausea'],
      patientContext: 'A 31-year-old woman taking oral contraceptives who also has an undiagnosed myeloproliferative disorder develops painful hepatomegaly and rapid-onset ascites.',
      clues: [
        'A 31-year-old woman presents with three weeks of worsening right upper quadrant abdominal pain, rapidly expanding abdominal girth, and nausea.',
        'She has a history of polycythemia vera and uses combined oral contraceptive pills, with no history of viral hepatitis or alcohol abuse.',
        'Physical exam reveals tense ascites, tender hepatomegaly, mild scleral icterus, and prominent abdominal wall venous collaterals, with negative hepatojugular reflux.',
        'Paracentesis yields a high SAAG (>1.1 g/dL) and high ascitic total protein (>2.5 g/dL); Doppler ultrasound shows absent hepatic venous flow and marked hypertrophy of the caudate lobe.',
        'Thrombotic occlusion of the hepatic veins raises postsinusoidal venous pressure, causing centrilobular congestion and necrosis while sparing the caudate lobe, which drains directly into the IVC.'
      ],
      explanation: 'Obstruction of hepatic venous outflow produces severe sinusoidal congestion, hepatocyte ischemia in zone 3, and exudation of protein-rich hepatic lymph into the peritoneal cavity. Because the caudate lobe drains via separate emissary veins directly into the inferior vena cava, it undergoes compensatory hypertrophy.',
      takeawayFact: 'Board Pearl: Painful hepatomegaly, ascites, high SAAG WITH high ascitic protein (>2.5 g/dL), and compensatory caudate lobe hypertrophy strongly point to hypercoagulable hepatic vein thrombosis.',
      careNote: 'Investigate underlying thrombophilias (JAK2 V617F, paroxysmal nocturnal hemoglobinuria), start therapeutic anticoagulation, and consider TIPS or angioplasty.'
    },
    {
      id: 'hemochromatosis',
      name: 'Hemochromatosis',
      difficulty: 'hard',
      aliases: ['hereditary iron overload', 'bronze diabetes', 'HFE C282Y disorder'],
      bodySystem: 'Digestive',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Tiredness', 'Joint Pain', 'Tummy Pain', 'Thirst'],
      patientContext: 'A 52-year-old man of Northern European descent presents with second and third MCP joint arthritis, diffuse hyperpigmentation, and newly diagnosed diabetes.',
      clues: [
        'A 52-year-old man presents with chronic fatigue, aching in the knuckles of both hands, polyuria, polydipsia, and progressive skin darkening despite minimal sun exposure.',
        'He reports reduced libido and mild dull right upper quadrant discomfort, with no history of chronic blood transfusions.',
        'Exam reveals slate-gray to bronze skin pigmentation, hepatomegaly, testicular atrophy, and bony enlargement of the second and third metacarpophalangeal joints.',
        'Iron studies show elevated serum iron, transferrin saturation > 60%, and serum ferritin > 1000 ng/mL; liver biopsy with Prussian blue stain shows golden-brown hemosiderin granules, and genetic testing confirms homozygous C282Y.',
        'Autosomal recessive HFE mutation lowers hepcidin production, allowing unrestrained ferroportin-mediated intestinal iron absorption and Fenton-reaction free radical damage across liver, pancreas, heart, and joints.'
      ],
      explanation: 'Defective HFE protein impairs hepatic hepcidin synthesis, preventing ferroportin degradation on enterocytes and macrophages. Excess iron accumulates as hemosiderin in parenchymal organs, driving cirrhosis, pancreatic beta-cell destruction, dilated/restrictive cardiomyopathy, and hook-like osteophytes in MCP joints.',
      takeawayFact: 'Board Pearl: Classic triad of micronodular cirrhosis, diabetes mellitus, and bronze skin ("bronze diabetes") plus 2nd/3rd MCP arthropathy and elevated hepatocellular carcinoma risk.',
      careNote: 'Scheduled therapeutic phlebotomy (or deferoxamine chelation if anemic) removes excess body iron; screen first-degree relatives and monitor alpha-fetoprotein/ultrasound for HCC.'
    },
    {
      id: 'wilsons-disease',
      name: "Wilson's Disease",
      difficulty: 'hard',
      aliases: ['hepatolenticular degeneration', 'ATP7B copper overload', 'Kayser-Fleischer ring disorder'],
      bodySystem: 'Digestive',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Jaundice', 'Tremor', 'Confusion', 'Difficulty Swallowing', 'Tummy Pain'],
      patientContext: 'A 19-year-old college student with unexplained transaminitis develops progressive dysarthria, asymmetric resting tremor, and erratic mood swings.',
      clues: [
        'A 19-year-old man presents with six months of declining academic performance, behavioral changes, slurred speech, and clumsiness.',
        'Two years ago he had an unexplained episode of acute Coombs-negative hemolytic anemia and mild jaundice that resolved spontaneously.',
        'Neurologic exam reveals wing-beating tremor, dystonia, and dysarthria; slit-lamp exam demonstrates golden-brown greenish rings encircling Descemet membrane at the corneal limbus.',
        'Labs show markedly decreased serum ceruloplasmin, elevated 24-hour urinary copper excretion, and elevated hepatic copper content on biopsy.',
        'Autosomal recessive ATP7B mutation impairs hepatocyte copper incorporation into apoceruloplasmin and biliary copper excretion, causing toxic accumulation in liver, basal ganglia (putamen), and cornea.'
      ],
      explanation: 'Defective ATP7B P-type ATPase traps copper inside hepatocytes until cell necrosis spills free copper into the bloodstream, triggering Coombs-negative hemolysis and deposition in the lenticular nuclei and Descemet membrane.',
      takeawayFact: 'Board Pearl: Young patient (<40) with simultaneous unexplained liver disease, neuropsychiatric symptoms/parkinsonism, and slit-lamp Kayser-Fleischer rings; confirm low ceruloplasmin and high 24-hour urine copper.',
      careNote: 'Initiate lifelong copper chelation (trientine or penicillamine) and oral zinc to block intestinal copper absorption; avoid copper-rich foods such as shellfish, nuts, and organ meats.'
    },

    // ========================
    // SKIN & EYES (10)
    // ========================
    {
      id: 'stevens-johnson-syndrome',
      name: 'Stevens-Johnson Syndrome',
      difficulty: 'hard',
      aliases: ['SJS', 'severe mucocutaneous drug reaction', 'epidermal necrolysis spectrum'],
      bodySystem: 'Skin & Eyes',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Skin Rash', 'Fever', 'Red Eyes', 'Sore Throat', 'Swelling'],
      patientContext: 'Ten days after starting lamotrigine for bipolar disorder, a 28-year-old woman develops high fever, painful oral ulcers, conjunctivitis, and dusky targetoid blisters.',
      clues: [
        'A 28-year-old woman presents with acute fever, malaise, painful sore throat, and burning eyes 10 days after initiating a new antiepileptic medication.',
        'She also started trimethoprim-sulfamethoxazole last week and denies any prior similar skin eruptions or herpes labialis.',
        'Exam shows dusky erythematous macules and atypical target lesions covering 7% of body surface area, severe hemorrhagic crusting of the lips, bilateral purulent conjunctivitis, and positive Nikolsky sign.',
        'Skin biopsy demonstrates full-thickness epidermal necrosis with apoptotic keratinocytes and minimal dermal inflammatory infiltrate.',
        'Triggered by CD8+ cytotoxic T-cell and NK-cell release of granulysin and Fas-ligand inducing widespread keratinocyte apoptosis along the dermoepidermal junction (<10% BSA).'
      ],
      explanation: 'A severe drug-induced type IV hypersensitivity reaction recruits drug-specific CD8+ T cells that secrete granulysin and perforin, causing rapid full-thickness keratinocyte apoptosis and sloughing at skin and >=2 mucosal surfaces.',
      takeawayFact: 'Board Pearl: Involvement of <10% BSA defines this entity, 10-30% is overlap, and >30% is toxic epidermal necrolysis; common culprits include sulfonamides, lamotrigine, carbamazepine, phenytoin, and allopurinol.',
      careNote: 'Immediately discontinue the offending medication and transfer to a burn ICU for fluid resuscitation, sterile wound care, ophthalmologic lubrication, and infection surveillance.'
    },
    {
      id: 'pemphigus-vulgaris',
      name: 'Pemphigus Vulgaris',
      difficulty: 'hard',
      aliases: ['intraepidermal acantholysis', 'desmoglein autoimmunity', 'flaccid bullae disease'],
      bodySystem: 'Skin & Eyes',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Skin Rash', 'Difficulty Swallowing', 'Weight Loss', 'Sore Throat'],
      patientContext: 'A 48-year-old man develops painful, nonhealing oral mucosal erosions months before fragile, easily ruptured blisters appear across his chest and scalp.',
      clues: [
        'A 48-year-old man presents with three months of painful mouth ulcers causing odynophagia and weight loss, followed by fragile blisters on his upper trunk.',
        'He reports that blisters pop almost immediately upon minor friction, leaving raw, weeping erosions that crust slowly.',
        'Exam shows flaccid bullae, widespread denuded oral mucosa, and skin sloughing when lateral pressure is applied to perilesional skin (positive Nikolsky sign).',
        'Biopsy reveals suprabasal loss of keratinocyte cohesion with a "row of tombstones" basal layer; direct immunofluorescence demonstrates a reticular ("fishnet") IgG pattern around keratinocytes.',
        'Caused by IgG autoantibodies targeting desmoglein-3 and desmoglein-1 desmosomal cadherins, disrupting keratinocyte cell-to-cell adhesion.'
      ],
      explanation: 'Autoantibodies against desmosomal desmogleins dissolve intercellular bridges (acantholysis) just above the stratum basale, leaving basal cells attached to the basement membrane like a row of tombstones while fragile suprabasal roof blisters shear easily.',
      takeawayFact: 'Board Pearl: Oral lesions almost always precede skin involvement; positive Nikolsky sign + intraepidermal acantholysis + net-like intercellular IgG on DIF.',
      careNote: 'High-dose systemic corticosteroids combined with steroid-sparing immunosuppressants (rituximab, azathioprine, or mycophenolate) prevent fatal secondary sepsis and fluid loss.'
    },
    {
      id: 'bullous-pemphigoid',
      name: 'Bullous Pemphigoid',
      difficulty: 'hard',
      aliases: ['subepidermal tense bullae', 'hemidesmosome autoimmunity', 'BP180 disorder'],
      bodySystem: 'Skin & Eyes',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Skin Rash', 'Itchy Skin', 'Swelling'],
      patientContext: 'A 77-year-old nursing home resident develops intensely pruritic urticarial plaques on his flexor forearms followed by large, firm, fluid-filled blisters that resist popping.',
      clues: [
        'A 77-year-old man presents with six weeks of severe generalized pruritus followed by large, dome-shaped blisters over his lower abdomen, groin, and flexor thighs.',
        'Unlike intraepidermal blistering diseases, his oral mucosa is completely spared and the blisters remain intact for days.',
        'Physical exam demonstrates large, tense, serous or hemorrhagic bullae on erythematous skin with a negative Nikolsky sign.',
        'Biopsy shows subepidermal clefting with numerous eosinophils and intact epidermis; direct immunofluorescence reveals a crisp linear band of IgG and C3 along the dermoepidermal basement membrane.',
        'Mediated by IgG autoantibodies directed against BP180 and BP230 hemidesmosomal proteins anchoring basal keratinocytes to the basement membrane zone.'
      ],
      explanation: 'Autoantibodies bind hemidesmosome antigens along the lamina lucida, activating complement and recruiting eosinophils whose proteases cleave the dermoepidermal junction cleanly beneath the full epidermis, producing durable tense bullae.',
      takeawayFact: 'Board Pearl: Elderly patient, tense bullae, oral sparing, negative Nikolsky sign, and LINEAR IgG/C3 along the basement membrane zone.',
      careNote: 'High-potency topical clobetasol or systemic corticosteroids (plus doxycycline/niacinamide or immunosuppressants) control blistering while minimizing infection risk.'
    },
    {
      id: 'erythema-nodosum',
      name: 'Erythema Nodosum',
      difficulty: 'hard',
      aliases: ['septal panniculitis', 'pretibial tender nodules', 'reactive nodular panniculitis'],
      bodySystem: 'Skin & Eyes',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Skin Rash', 'Joint Pain', 'Fever', 'Swelling'],
      patientContext: 'Three weeks after a streptococcal pharyngitis episode, a 27-year-old woman develops warm, exquisitely tender red-purple nodules symmetrically over both shins.',
      clues: [
        'A 27-year-old woman presents with painful, hot bumps across both lower legs that make even light bedsheets uncomfortable.',
        'She recalls a sore throat three weeks ago and started oral contraceptives two months ago; she denies ulceration or drainage from the lesions.',
        'Exam reveals bilateral, symmetric, poorly demarcated, tender erythematous nodules on the anterior shins that gradually evolve into bruise-like plaques, plus mild ankle arthralgias.',
        'Deep incisional biopsy shows lymphohistiocytic inflammation confined to the fibrous septa between subcutaneous fat lobules without vasculitis.',
        'Represents a delayed-type hypersensitivity reaction in subcutaneous fat septa triggered by streptococcal infection, sarcoidosis, inflammatory bowel disease, tuberculosis, coccidioidomycosis, or medications.'
      ],
      explanation: 'Circulating immune complexes and delayed cell-mediated hypersensitivity target the connective tissue septa dividing subcutaneous fat lobules, generating painful inflammatory nodules that heal without scarring or ulceration.',
      takeawayFact: 'Board Pearl: Tender pretibial nodules + septal panniculitis without vasculitis always warrants a workup for underlying triggers (strep, sarcoidosis, IBD, TB, sulfonamides/OCPs).',
      careNote: 'Treat the underlying trigger alongside leg elevation, compression stockings, and NSAIDs; potassium iodide or systemic steroids are reserved for refractory cases.'
    },
    {
      id: 'anterior-uveitis',
      name: 'Anterior Uveitis',
      difficulty: 'hard',
      aliases: ['iridocyclitis', 'iritis', 'HLA-B27 ocular inflammation'],
      bodySystem: 'Skin & Eyes',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Red Eyes', 'Light Sensitivity', 'Blurred Vision', 'Headache'],
      patientContext: 'A 30-year-old man with chronic morning low back stiffness wakes up with a painful, watery red left eye and intense pain when shining light into either eye.',
      clues: [
        'A 30-year-old man presents with two days of deep aching left eye pain, photophobia, and mildly blurred vision.',
        'He reports chronic inflammatory low back stiffness lasting over an hour each morning, and denies mucopurulent discharge or contact lens wear.',
        'Exam reveals perilimbal ciliary flush, a constricted sluggish left pupil, and consensual photophobia (pain in the affected eye when light is shone into the unaffected eye).',
        'Slit-lamp biomicroscopy reveals leukocytes and protein flare suspended in the anterior chamber ("cell and flare"), keratic precipitates, and possible hypopyon; HLA-B27 testing is positive.',
        'Immune-mediated breakdown of the blood-aqueous barrier allows leukocytes and fibrin into the anterior chamber, risking posterior synechiae and secondary glaucoma.'
      ],
      explanation: 'Autoimmune inflammation of the iris and ciliary body (frequently linked to HLA-B27 spondyloarthropathies, sarcoidosis, or Behcet disease) induces ciliary body spasm and protein/leukocyte extravasation into the aqueous humor.',
      takeawayFact: 'Board Pearl: Perilimbal ciliary flush, miosis, consensual photophobia, and slit-lamp "cell and flare" distinguish this emergency from benign conjunctivitis.',
      careNote: 'Urgent ophthalmology referral for topical corticosteroid drops and cycloplegic agents (cyclopentolate/atropine) to relieve ciliary spasm and prevent posterior synechiae.'
    },
    {
      id: 'retinal-detachment',
      name: 'Retinal Detachment',
      difficulty: 'hard',
      aliases: ['rhegmatogenous separation', 'curtain vision loss', 'neurosensory eye tear'],
      bodySystem: 'Skin & Eyes',
      causeType: 'Physical / Environmental',
      contagious: false,
      symptomTags: ['Vision Loss', 'Blurred Vision', 'Light Sensitivity'],
      patientContext: 'A 58-year-old highly myopic man experiences a sudden shower of black floaters and flashing lights in his right eye after mild head trauma, followed by a dark shadow descending across his visual field.',
      clues: [
        'A 58-year-old nearsighted man reports sudden bright flashes of light (photopsia) and dozens of new dark floaters in his right eye starting yesterday.',
        'Today he notices a painless dark "curtain" or veil creeping across his peripheral vision without eye redness, discharge, or headache.',
        'Visual acuity is reduced if the macula is threatened, and pupillary testing reveals a relative afferent pupillary defect (Marcus Gunn pupil) on the affected side.',
        'Dilated fundoscopy reveals an elevated, billowing gray neurosensory membrane folded over the choroid with a horseshoe tear; ocular ultrasound confirms separation from the underlying pigment epithelium.',
        'Vitreous traction or blunt ocular trauma creates a full-thickness tear permitting liquefied vitreous fluid to dissect the neurosensory photoreceptors away from the nourishing retinal pigment epithelium.'
      ],
      explanation: 'Separation of the neurosensory photoreceptor layer from the underlying pigment epithelium cuts off outer photoreceptor metabolic support and oxygenation from the choriocapillaris, causing rapid irreversible vision loss if the macula detaches.',
      takeawayFact: 'Board Pearl: Acute photopsias + floaters + painless descending curtain + gray elevated folded fundus + Marcus Gunn pupil represent a sight-threatening surgical emergency.',
      careNote: 'Keep the patient supine and obtain emergent vitreoretinal surgical repair (laser photocoagulation, pneumatic retinopexy, scleral buckle, or vitrectomy) before macular detachment.'
    },
    {
      id: 'acute-angle-closure-glaucoma',
      name: 'Acute Angle-Closure Glaucoma',
      difficulty: 'hard',
      aliases: ['closed-angle glaucoma', 'pupillary block crisis', 'acute intraocular hypertension'],
      bodySystem: 'Skin & Eyes',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Blurred Vision', 'Vision Loss', 'Headache', 'Nausea', 'Vomiting'],
      patientContext: 'After sitting in a darkened movie theater and taking an over-the-counter decongestant, a 64-year-old hyperopic woman develops severe unilateral eye pain, rainbow halos, and vomiting.',
      clues: [
        'A 64-year-old farsighted woman presents to the ER with sudden agonizing right-sided eye pain, frontal headache, nausea, and vomiting.',
        'Symptoms began shortly after entering a dark theater and using an anticholinergic/sympathomimetic cold remedy; she sees rainbow-colored halos around lights.',
        'Exam shows conjunctival injection, a hazy steamy cornea, a mid-dilated fixed nonreactive pupil, and a rock-hard globe on gentle palpation.',
        'Tonometry measures intraocular pressure at 58 mmHg (normal 10-21 mmHg), and gonioscopy demonstrates a completely occluded iridocorneal drainage angle.',
        'Mid-dilation in a shallow anterior chamber causes pupillary block—pinning the iris against the lens so aqueous humor bows the peripheral iris forward over the trabecular meshwork.'
      ],
      explanation: 'In anatomically shallow anterior chambers (classic in hyperopia), mydriasis increases contact between the posterior iris and anterior lens surface, trapping aqueous humor behind the iris (iris bombe) and sealing the trabecular outflow tract.',
      takeawayFact: 'Board Pearl: Severe unilateral headache + vomiting + rainbow halos + mid-dilated fixed pupil + rock-hard globe = emergent IOP crisis; NEVER give atropine or anticholinergics.',
      careNote: 'Administer IV acetazolamide, osmotic mannitol, topical beta-blockers/alpha-agonists, and pilocarpine (once pressure lowers) followed by definitive laser peripheral iridotomy.'
    },
    {
      id: 'melanoma',
      name: 'Melanoma',
      difficulty: 'hard',
      aliases: ['cutaneous malignancy', 'ABCDE pigmented lesion', 'Breslow depth tumor'],
      bodySystem: 'Skin & Eyes',
      causeType: 'Physical / Environmental',
      contagious: false,
      symptomTags: ['Skin Rash', 'Swollen Lymph Nodes', 'Weight Loss'],
      patientContext: 'A 45-year-old fair-skinned lifeguard with multiple blistering childhood sunburns notices a changing, multicolored pigmented lesion on his upper back that recently began bleeding.',
      clues: [
        'A 45-year-old man presents for evaluation of a dark lesion on his back that has doubled in width and darkened unevenly over the past six months.',
        'He has red hair, freckling, and a history of intense intermittent UV sunburns, with a maternal uncle who died of metastatic skin cancer.',
        'Dermoscopy shows an asymmetric 11-mm maculonodular lesion with notched borders, variegated brown-black-blue-pink pigmentation, and focal ulceration.',
        'Excisional biopsy shows nests of atypical pleomorphic melanocytes invading the reticular dermis (Breslow depth 2.4 mm), staining positive for S-100, HMB-45, and Melan-A, with BRAF V600E mutation.',
        'UVB-induced pyrimidine dimers and MAPK pathway (BRAF/NRAS) activation drive malignant transformation of neural crest-derived melanocytes; Breslow invasion depth is the strongest prognostic predictor.'
      ],
      explanation: 'Intermittent intense ultraviolet radiation induces oncogenic BRAF V600E mutations and p16/CDKN2A loss in epidermal melanocytes. Vertical growth phase invasion into the dermis grants access to dermal lymphatics and blood vessels.',
      takeawayFact: 'Board Pearl: ABCDE criteria guide detection, S-100/HMB-45 confirm lineage, and Breslow tumor thickness (in millimeters) dictates surgical margin width and sentinel lymph node biopsy.',
      careNote: 'Perform full-thickness excisional biopsy (never shave biopsy); wide local excision, sentinel node mapping, and BRAF/MEK inhibitors or anti-PD-1 checkpoint immunotherapy treat advanced disease.'
    },
    {
      id: 'rosacea',
      name: 'Rosacea',
      difficulty: 'hard',
      aliases: ['acne rosacea', 'centrofacial telangiectasia', 'rhinophyma disorder'],
      bodySystem: 'Skin & Eyes',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Skin Rash', 'Red Eyes', 'Itchy Eyes', 'Swelling'],
      patientContext: 'A 42-year-old fair-skinned woman notices persistent central facial flushing, visible tiny cheek vessels, and gritty eyes triggered by hot coffee, spicy meals, and red wine.',
      clues: [
        'A 42-year-old woman presents with chronic central facial redness, stinging, and small bumps over her cheeks and nose worsening over three years.',
        'She notices intense flushing episodes after drinking hot beverages, eating spicy food, or stepping out into wind, with notable absence of blackheads or whiteheads.',
        'Exam reveals persistent centrofacial erythema sparing the nasolabial folds, fine telangiectasias, scattered inflammatory papules/pustules without comedones, and bilateral blepharoconjunctivitis.',
        'Skin biopsy is rarely needed but shows perivascular lymphohistiocytic infiltrate, dilated dermal capillaries, and sebaceous gland hyperplasia (phymatous change in advanced male cases).',
        'Driven by neurovascular dysregulation, elevated cathelicidin antimicrobial peptides (LL-37), and heightened Toll-like receptor 2 responsiveness to skin commensals like Demodex folliculorum.'
      ],
      explanation: 'Abnormal innate immune activation via TLR-2 and kallikrein-5 generates pro-inflammatory cathelicidin fragments that stimulate angiogenesis and vasodilation across the central face, alongside potential sebaceous hypertrophy of the nose (rhinophyma).',
      takeawayFact: 'Board Pearl: Centrofacial erythema + telangiectasias + papules/pustules WITHOUT comedones (distinguishing it from acne vulgaris); avoid topical steroids, which trigger rebound flares.',
      careNote: 'Trigger avoidance and daily broad-spectrum sunscreen paired with topical metronidazole, azelaic acid, ivermectin, or oral doxycycline; ocular involvement requires lid hygiene and ophthalmology care.'
    },
    {
      id: 'vitiligo',
      name: 'Vitiligo',
      difficulty: 'hard',
      aliases: ['acquired depigmentation', 'autoimmune leukoderma', 'melanocyte loss disorder'],
      bodySystem: 'Skin & Eyes',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Skin Rash', 'Light Sensitivity'],
      patientContext: 'A 24-year-old woman with autoimmune thyroiditis develops sharply demarcated, chalk-white patches symmetrically around her wrists, eyelids, and knuckles.',
      clues: [
        'A 24-year-old woman presents with slowly expanding, completely depigmented patches on the dorsal hands, periorbital skin, and ankles over two years.',
        'She has a history of Hashimoto thyroiditis and notices that sites of minor skin scratches occasionally lose pigment (Koebner phenomenon).',
        'Exam reveals well-demarcated, ivory-white macules and patches with uniform pigment loss, zero scale, and preserved sensation, accentuating vividly under a Wood lamp.',
        'Histology of lesional skin demonstrates complete absence of epidermal melanocytes on Fontana-Masson and Melan-A staining, with CD8+ T-cell infiltration at active margins.',
        'Caused by autoimmune CD8+ cytotoxic T-lymphocyte destruction of functional epidermal melanocytes, often clustering with polyglandular autoimmune disorders.'
      ],
      explanation: 'Autoreactive CD8+ T cells driven by interferon-gamma and CXCL9/CXCL10 chemokines selectively destroy melanocytes within the basal epidermis and hair follicles, leaving normal dermal architecture completely devoid of melanin.',
      takeawayFact: 'Board Pearl: Chalk-white symmetric macules fluorescing brightly under a Wood lamp with complete melanocyte absence (unlike tinea versicolor or albinism where melanocytes are present); screen for thyroid disease and pernicious anemia.',
      careNote: 'High-potency topical corticosteroids, calcineurin inhibitors, topical JAK inhibitors (ruxolitinib), and narrowband UVB phototherapy encourage repigmentation alongside strict sun protection.'
    },

    // ========================
    // EARS, NOSE & MOUTH (first 5 of 9)
    // ========================
    {
      id: 'mastoiditis',
      name: 'Mastoiditis',
      difficulty: 'hard',
      aliases: ['acute coalescent mastoiditis', 'postauricular bone infection', 'temporal mastoid abscess'],
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Bacterial',
      contagious: false,
      symptomTags: ['Ear Pain', 'Fever', 'Swelling', 'Hearing Loss', 'Headache'],
      patientContext: 'Ten days after an inadequately treated acute otitis media, a 6-year-old develops recurrent high fever, severe postauricular throbbing, and a protruding auricle.',
      clues: [
        'A 6-year-old boy returns to the clinic with worsening high fever, deep ear pain, and irritability 10 days after stopping an antibiotic early for an ear infection.',
        'His parents noticed swelling behind his right ear pushing the pinna downward and outward since last night.',
        'Exam shows temperature 39.4 C, erythema, edema, and fluctuant tenderness over the right postauricular bone, obliteration of the postauricular crease, and a sagging posterior external ear canal wall.',
        'Labs show marked leukocytosis and elevated CRP; contrast temporal bone CT reveals opacification of the mastoid air cells with breakdown of bony trabecular septations.',
        'Direct bacterial extension (typically S. pneumoniae or S. pyogenes) from the middle ear via the aditus ad antrum causes osteitis and coalescence of temporal bone air cells.'
      ],
      explanation: 'Because the middle ear cavity communicates directly with the mastoid antrum, persistent suppurative infection spreads into pneumatic mastoid air cells, eroding thin bony septa and risking subperiosteal abscess, sigmoid sinus thrombosis, or meningitis.',
      takeawayFact: 'Board Pearl: Postauricular erythema/tenderness + forward-and-downward displacement of the auricle + loss of the postauricular crease following otitis media.',
      careNote: 'Admit immediately for IV broad-spectrum antibiotics (vancomycin plus ceftriaxone/cefepime) and urgent ENT surgical myringotomy or mastoidectomy.'
    },
    {
      id: 'cholesteatoma',
      name: 'Cholesteatoma',
      difficulty: 'hard',
      aliases: ['epidermal middle ear cyst', 'keratinizing squamous ear mass', 'retraction pocket mass'],
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Hearing Loss', 'Ear Pain', 'Dizziness', 'Headache'],
      patientContext: 'A 28-year-old man with chronic Eustachian tube dysfunction develops progressive unilateral conductive hearing loss and painless, foul-smelling otorrhea.',
      clues: [
        'A 28-year-old man presents with eight months of worsening left-sided hearing loss and persistent, foul-smelling discharge from the left ear.',
        'Multiple courses of topical antibiotic ear drops provided only temporary relief; he recently noticed mild vertigo when pressing on his tragus.',
        'Otoscopy reveals a pearly white keratinous mass behind a perforation or deep retraction pocket in the superior pars flaccida of the tympanic membrane.',
        'Audiometry confirms a left conductive hearing loss, and high-resolution temporal bone CT shows a soft-tissue mass in the epitympanum eroding the auditory ossicles and scutum.',
        'Consists of an expanding cyst of stratified squamous epithelium shedding keratin debris that secretes collagenases and osteoclast-activating cytokines, eroding surrounding temporal bone.'
      ],
      explanation: 'Despite its name, this lesion contains no cholesterol crystals or true neoplasia; rather, negative middle ear pressure pulls the pars flaccida inward into a retraction pocket that traps desquamated keratin, fueling enzymatic resorption of the ossicular chain and bony labyrinth.',
      takeawayFact: 'Board Pearl: Chronic painless malodorous otorrhea + pearly white epitympanic mass + conductive hearing loss + ossicular erosion; positive fistula test signals labyrinthine erosion.',
      careNote: 'Refer to otolaryngology for definitive surgical excision (tympanomastoidectomy) to restore hearing and prevent intracranial abscess or facial nerve palsy.'
    },
    {
      id: 'acoustic-neuroma',
      name: 'Acoustic Neuroma (Vestibular Schwannoma)',
      difficulty: 'hard',
      aliases: ['vestibular schwannoma', 'acoustic neuroma', 'cerebellopontine angle tumor'],
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Hearing Loss', 'Dizziness', 'Numbness / Tingling', 'Headache'],
      patientContext: 'A 49-year-old attorney notices he can no longer understand phone conversations held to his left ear, accompanied by high-pitched unilateral tinnitus and mild imbalance.',
      clues: [
        'A 49-year-old man presents with an 18-month history of progressive unilateral left-sided hearing loss, constant ringing, and unsteadiness when turning quickly.',
        'He has no history of ear infections or noise-induced inner-ear trauma; bilateral occurrences in younger patients are associated with neurofibromatosis type 2 (NF2 chromosome 22).',
        'Exam shows Weber test lateralizing to the right ear, bilateral Rinne air > bone conduction, diminished left corneal reflex, and mild ipsilateral facial paresthesia.',
        'Audiometry demonstrates asymmetric sensorineural hearing loss; gadolinium-enhanced brain MRI shows a well-circumscribed enhancing mass in the cerebellopontine angle extending into the internal auditory canal, with S-100+ Antoni A/B histologic areas.',
        'Arises as a benign Schwann cell neoplasm of the balance division of cranial nerve VIII, progressively compressing CN VIII, CN VII, and the adjacent trigeminal nerve.'
      ],
      explanation: 'Slow benign proliferation of merlin-deficient Schwann cells on the vestibular branch of cranial nerve VIII expands within the narrow internal auditory canal and cerebellopontine angle, compressing cochlear fibers first and later affecting facial sensation (CN V) and motor function (CN VII).',
      takeawayFact: 'Board Pearl: Unilateral sensorineural hearing loss + tinnitus + disequilibrium + decreased corneal reflex (CN V compression) in the cerebellopontine angle; bilateral lesions are pathognomonic for NF2.',
      careNote: 'Obtain brain MRI with contrast for any asymmetric sensorineural hearing loss; options include active MRI surveillance, stereotactic radiosurgery, or microsurgical resection.'
    },
    {
      id: 'peritonsillar-abscess',
      name: 'Peritonsillar Abscess',
      difficulty: 'hard',
      aliases: ['quinsy', 'hot potato voice abscess', 'PTA'],
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Bacterial',
      contagious: false,
      symptomTags: ['Sore Throat', 'Fever', 'Difficulty Swallowing', 'Swelling', 'Swollen Lymph Nodes'],
      patientContext: 'Five days after untreated pharyngitis, a 22-year-old college student develops severe unilateral throat pain, drooling, trismus, and a muffled voice.',
      clues: [
        'A 22-year-old man presents with worsening severe right-sided throat pain, fever, inability to swallow saliva, and difficulty opening his mouth.',
        'He speaks with a muffled "hot potato" voice and avoids turning his neck; he had a sore throat earlier in the week that worsened sharply yesterday.',
        'Oral exam limited by trismus reveals an asymmetric, tense, bulging right anterior tonsillar pillar pushing the right tonsil inferiorly and deviating the uvula to the contralateral left side.',
        'Intraoral ultrasound confirms a hypoechoic fluid collection in the parapharyngeal tonsil-bed space between the tonsillar capsule and superior pharyngeal constrictor muscle.',
        'Polymicrobial suppuration (Group A Streptococcus, Staphylococcus aureus, and oral anaerobes) tracks beyond the tonsillar capsule into the loose connective tissue lateral to the palatine tonsil, risking airway compromise.'
      ],
      explanation: 'Infection penetrates the tonsillar capsule into the potential space bounded by the superior pharyngeal constrictor muscle, causing pterygoid muscle irritation (trismus), asymmetric palate swelling, and contralateral uvular deviation.',
      takeawayFact: 'Board Pearl: Unilateral severe odynophagia + trismus + muffled "hot potato" voice + contralateral uvular deviation; unlike epiglottitis, intraoral asymmetry is readily visible.',
      careNote: 'Ensure airway patency, perform needle aspiration or incision and drainage of the purulent pocket, and administer IV/oral antibiotics (ampicillin-sulbactam or clindamycin) plus corticosteroids.'
    },
    {
      id: 'ludwigs-angina',
      name: "Ludwig's Angina",
      difficulty: 'hard',
      aliases: ['submandibular space cellulitis', 'floor-of-mouth phlegmon', 'odontogenic airway cellulitis'],
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Bacterial',
      contagious: false,
      symptomTags: ['Swelling', 'Difficulty Swallowing', 'Fever', 'Tooth Pain', 'Shortness of Breath'],
      patientContext: 'Three days after a neglected lower second molar infection, a 38-year-old man develops high fever, drooling, a woody-hard swelling under his chin, and upward tongue displacement.',
      clues: [
        'A 38-year-old man presents to the ER with rapidly progressive painful neck swelling, dysphagia, drooling, and mild stridor.',
        'He had a throbbing lower back molar cavity extracted poorly four days ago and now struggles to lie flat without feeling breathless.',
        'Exam reveals bilateral, brawny, "woody" induration of the submental and submandibular spaces without fluctuance, elevating and displacing the tongue posteriorly against the palate.',
        'Leukocytosis is prominent and contrast neck CT demonstrates diffuse bilateral submandibular and sublingual cellulitis/edema narrowing the oropharyngeal airway without a localized drainable abscess.',
        'Rapidly spreading polymicrobial streptococcal and anaerobic cellulitis tracks below the mylohyoid line from infected mandibular molar roots, threatening fatal asphyxiation from posterior tongue elevation.'
      ],
      explanation: 'Because the roots of the second and third mandibular molars extend below the attachment of the mylohyoid muscle, odontogenic bacteria invade the submandibular space directly and spread bilaterally across the sublingual and submental compartments, pushing the tongue upward and backward.',
      takeawayFact: 'Board Pearl: Recent lower molar infection + bilateral woody submandibular induration + elevated tongue + stridor; death occurs from sudden airway obstruction rather than sepsis.',
      careNote: 'Securing the airway via awake fiberoptic intubation (or emergent surgical airway) takes absolute priority over CT imaging, alongside immediate IV ampicillin-sulbactam or piperacillin-tazobactam.'
    },
    {
      id: 'herpangina',
      name: 'Herpangina',
      difficulty: 'hard',
      aliases: ['Coxsackievirus pharyngitis', 'posterior palatal vesicles', 'enteroviral oropharyngeal ulcers'],
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Viral',
      contagious: true,
      symptomTags: ['Sore Throat', 'Fever', 'Difficulty Swallowing', 'Loss of Appetite'],
      patientContext: 'During a late-summer daycare outbreak, a 5-year-old develops abrupt high fever, drooling, and painful tiny vesicles restricted to the soft palate and tonsillar pillars.',
      clues: [
        'A 5-year-old boy presents in August with abrupt fever to 39.5 C, odynophagia, anorexia, and refusal to drink fluids.',
        'Several toddlers in his preschool have similar fevers; unlike hand-foot-and-mouth disease or HSV gingivostomatitis, his palms, soles, anterior gums, and lips are completely spared.',
        'Oral exam reveals discrete 1-to-2 mm gray-white papulovesicles and shallow punched-out ulcers with erythematous halos confined to the posterior soft palate, uvula, and anterior tonsillar pillars.',
        'Diagnosis is clinical, though throat swab RT-PCR identifies Coxsackievirus A (an enterovirus), with mild leukocytosis or normal WBC count.',
        'Caused by fecal-oral and respiratory droplet transmission of non-polio enteroviruses replicating in submucosal lymphoid tissue of the posterior oropharynx.'
      ],
      explanation: 'Coxsackievirus A (and occasionally Coxsackie B or echoviruses) infects epithelial cells selectively along the posterior oropharynx, producing self-limited vesicles that rupture into shallow painful ulcers while sparing the anterior gingiva and buccal mucosa.',
      takeawayFact: 'Board Pearl: Posterior soft palate/tonsillar pillar vesicles in summer = Coxsackievirus A; anterior gingiva/lip vesicles = primary HSV-1 gingivostomatitis.',
      careNote: 'Provide supportive analgesia (acetaminophen/ibuprofen), cool non-acidic fluids to prevent dehydration, and strict hand hygiene; antibiotics are unnecessary.'
    },
    {
      id: 'sjogrens-syndrome',
      name: "Sjögren's Syndrome",
      difficulty: 'hard',
      aliases: ['sicca syndrome', 'autoimmune exocrinopathy', 'anti-SSA sicca disorder'],
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Itchy Eyes', 'Tooth Pain', 'Difficulty Swallowing', 'Joint Pain', 'Tiredness'],
      patientContext: 'A 51-year-old woman with rheumatoid arthritis complains of a chronic gritty sensation in both eyes, rampant dental caries, and inability to swallow dry crackers without water.',
      clues: [
        'A 51-year-old woman presents with two years of dry, burning eyes, dry mouth requiring frequent sips of water to swallow solid foods, and multiple new cervical dental cavities.',
        'She also notes symmetric morning arthralgias, fatigue, and intermittent painless swelling near her jawline.',
        'Exam reveals dry fissured tongue, absence of sublingual salivary pooling, bilateral nontender parotid enlargement, and an abnormal Schirmer tear-strip test (<5 mm wetting in 5 minutes).',
        'Labs show positive ANA, anti-Ro (SSA), and anti-La (SSB) antibodies; minor salivary gland biopsy demonstrates focal lymphocytic sialadenitis surrounding ducts.',
        'CD4+ T-cell and B-cell lymphocytic infiltration destroys lacrimal and salivary acinar epithelium, conferring a markedly elevated lifetime risk of extranodal marginal zone (MALT) B-cell lymphoma.'
      ],
      explanation: 'Autoimmune lymphocytic infiltration of exocrine glands—predominantly lacrimal and salivary—induces acinar cell apoptosis and exocrine hypofunction (keratoconjunctivitis sicca and xerostomia). Chronic B-cell stimulation within parotid lymphoid tissue predisposes to non-Hodgkin MALT lymphoma.',
      takeawayFact: 'Board Pearl: Keratoconjunctivitis sicca + xerostomia + bilateral parotid enlargement + anti-Ro (SSA)/anti-La (SSB); new unilateral persistent parotid firmness warrants biopsy to rule out MALT lymphoma.',
      careNote: 'Prescribe preservative-free artificial tears, muscarinic agonists (pilocarpine or cevimeline), aggressive dental fluoride care, and monitor for persistent glandular swelling.'
    },
    {
      id: 'granulomatosis-with-polyangiitis',
      name: 'Granulomatosis with Polyangiitis',
      difficulty: 'hard',
      aliases: ['GPA', 'Wegener granulomatosis', 'c-ANCA vasculitis'],
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Nosebleed', 'Stuffy Nose', 'Shortness of Breath', 'Cough', 'Joint Pain'],
      patientContext: 'A 47-year-old man develops chronic purulent bloody rhinorrhea, septal perforation, hemoptysis, and rapidly rising serum creatinine.',
      clues: [
        'A 47-year-old man presents with four months of refractory bloody nasal discharge, sinus pain, otitis media, and new-onset hemoptysis.',
        'Multiple antibiotic courses failed to resolve his sinusitis, and he now reports arthralgias, malaise, and foamy dark urine.',
        'Exam reveals crusted nasal mucosal ulcerations, a collapsed nasal bridge ("saddle-nose" deformity), bilateral pulmonary crackles, and palpable purpura on the lower extremities.',
        'Labs show elevated creatinine with RBC casts, strongly positive c-ANCA (anti-proteinase 3); chest CT shows multiple cavitating pulmonary nodules, and kidney biopsy shows pauci-immune crescentic glomerulonephritis.',
        'Antineutrophil cytoplasmic antibodies against PR3 activate primed neutrophils, triggering necrotizing granulomatous inflammation of upper/lower airways and small-vessel vasculitis.'
      ],
      explanation: 'Classic triad involves necrotizing granulomas of the upper and lower respiratory tracts together with necrotizing small-vessel vasculitis causing pauci-immune crescentic glomerulonephritis. Anti-PR3 (c-ANCA) directly degranulates cytokine-primed neutrophils against vascular endothelium.',
      takeawayFact: 'Board Pearl: Upper airway (saddle-nose/chronic bloody sinusitis) + lower airway (cavitary lung nodules/hemoptysis) + kidney (pauci-immune crescentic GN) + c-ANCA (anti-PR3).',
      careNote: 'Urgently induce remission with high-dose IV pulse corticosteroids combined with rituximab or cyclophosphamide to preserve renal and pulmonary function.'
    },
    {
      id: 'ramsay-hunt-syndrome',
      name: 'Ramsay Hunt Syndrome',
      difficulty: 'hard',
      aliases: ['herpes zoster oticus', 'geniculate ganglion zoster', 'otic VZV reactivation'],
      bodySystem: 'Ears, Nose & Mouth',
      causeType: 'Viral',
      contagious: true,
      symptomTags: ['Ear Pain', 'Hearing Loss', 'Dizziness', 'Skin Rash'],
      patientContext: 'An immunocompromised 62-year-old man develops excruciating deep right ear pain followed by ipsilateral complete facial paralysis and painful fluid-filled vesicles inside his conchal bowl.',
      clues: [
        'A 62-year-old man on methotrexate presents with three days of severe burning right ear pain, vertigo, and sudden inability to close his right eye or smile symmetrically.',
        'Unlike simple idiopathic facial palsy, his ear pain is intense and accompanied by ipsilateral tinnitus and taste loss on the anterior two-thirds of the tongue.',
        'Physical exam demonstrates an ipsilateral lower motor neuron CN VII palsy (involving the forehead) plus erythematous grouped vesicles in the right external auditory canal and pinna.',
        'Clinical diagnosis is supported by Tzanck smear showing multinucleated giant cells or vesicular fluid PCR positive for varicella-zoster virus.',
        'Caused by reactivation of latent varicella-zoster virus within the geniculate ganglion of cranial nerve VII, with direct inflammatory spillover to adjacent vestibulocochlear nerve VIII.'
      ],
      explanation: 'Latent varicella-zoster virus dormant in the sensory geniculate ganglion reactivates during cell-mediated immune decline, producing painful zoster vesicles in the CN VII sensory distribution of the external ear alongside facial nerve edema and nearby CN VIII vestibulocochlear dysfunction.',
      takeawayFact: 'Board Pearl: Ipsilateral LMN facial nerve paralysis + painful vesicles in the external auditory canal/pinna + vertigo/sensorineural hearing loss points to geniculate ganglion reactivation; vesicle fluid can transmit VZV to non-immune contacts.',
      careNote: 'Start oral acyclovir or valacyclovir plus a tapering course of oral prednisone within 72 hours, and protect the exposed cornea with lubricating drops and nighttime taping.'
    },

    // ========================
    // BRAIN & NERVES (11)
    // ========================
    {
      id: 'guillain-barre-syndrome',
      name: 'Guillain-Barré Syndrome',
      difficulty: 'hard',
      aliases: ['GBS', 'acute inflammatory demyelinating polyneuropathy', 'AIDP'],
      bodySystem: 'Brain & Nerves',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Muscle Weakness', 'Numbness / Tingling', 'Difficulty Swallowing', 'Shortness of Breath'],
      patientContext: 'Two weeks after recovering from bloody Campylobacter jejuni diarrhea, a 34-year-old man develops symmetric tingling in both feet and rapidly ascending leg weakness.',
      clues: [
        'A 34-year-old man presents with four days of progressive bilateral foot paresthesias and symmetric leg weakness that now makes climbing stairs impossible.',
        'He recovered from an acute diarrheal illness 14 days ago and has no fever, spinal sensory level, or bowel/bladder incontinence.',
        'Neurologic exam reveals symmetric flaccid quadriparesis, absent deep tendon reflexes (areflexia) in the lower and upper extremities, and mild bilateral facial diplegia.',
        'Lumbar puncture demonstrates albuminocytologic dissociation (markedly elevated CSF protein with normal WBC count < 5 cells/uL); nerve conduction studies show slowed conduction velocity and prolonged F-waves.',
        'Triggered by molecular mimicry in which antibodies against Campylobacter jejuni lipooligosaccharides cross-react with peripheral nerve GM1 gangliosides, causing acute immune demyelination.'
      ],
      explanation: 'Post-infectious humoral and cell-mediated autoimmunity strips Schwann cell myelin (and sometimes axons) from peripheral motor and sensory nerve roots. Autonomic instability and diaphragmatic weakness represent the major life-threatening complications.',
      takeawayFact: 'Board Pearl: Preceding Campylobacter jejuni infection + symmetric ascending weakness + areflexia + CSF albuminocytologic dissociation; monitor bedside forced vital capacity (FVC) closely.',
      careNote: 'Admit for continuous telemetry and serial FVC/negative inspiratory force monitoring; treat promptly with IVIG or plasmapheresis (corticosteroids are ineffective).'
    },
    {
      id: 'myasthenia-gravis',
      name: 'Myasthenia Gravis',
      difficulty: 'hard',
      aliases: ['MG', 'anti-AChR neuromuscular disorder', 'fatigable ocular-bulbar weakness'],
      bodySystem: 'Brain & Nerves',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Muscle Weakness', 'Blurred Vision', 'Difficulty Swallowing', 'Tiredness'],
      patientContext: 'A 29-year-old woman notices bilateral eyelid drooping and double vision every evening after work that consistently improve after a good night of sleep.',
      clues: [
        'A 29-year-old woman presents with three months of fluctuating diplopia, asymmetric ptosis, and jaw fatigue while chewing tough meats.',
        'Her weakness worsens markedly toward evening and after sustained activity, while sparing sensation, cognition, and pupillary light reflexes.',
        'Exam shows fatigable ptosis on sustained upward gaze, nasal dysarthria after counting aloud to 50, normal deep tendon reflexes, and improvement after placing an ice pack over the eyelids.',
        'Serology detects anti-acetylcholine receptor (AChR) or anti-MuSK antibodies; repetitive nerve stimulation shows a decremental response, and chest CT reveals an anterior mediastinal thymoma.',
        'Type II hypersensitivity IgG autoantibodies block and cross-link postsynaptic nicotinic acetylcholine receptors at the neuromuscular junction, reducing endplate potential amplitude.'
      ],
      explanation: 'Autoantibodies targeting postsynaptic nicotinic acetylcholine receptors accelerate receptor internalization and trigger complement-mediated destruction of motor endplate folds, depleting the neuromuscular safety factor during repeated firing.',
      takeawayFact: 'Board Pearl: Fatigable ocular/bulbar weakness worsening late in the day with preserved reflexes/pupils + thymoma association (versus Lambert-Eaton, which improves with use and associates with small cell lung cancer).',
      careNote: 'Treat symptomatically with pyridostigmine and chronically with immunosuppression/thymectomy; avoid aminoglycosides, beta-blockers, and fluoroquinolones that precipitate myasthenic crisis.'
    },
    {
      id: 'multiple-sclerosis',
      name: 'Multiple Sclerosis',
      difficulty: 'hard',
      aliases: ['MS', 'CNS demyelinating plaques', 'relapsing-remitting demyelination'],
      bodySystem: 'Brain & Nerves',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Vision Loss', 'Blurred Vision', 'Numbness / Tingling', 'Muscle Weakness', 'Dizziness'],
      patientContext: 'A 27-year-old woman develops painful monocular central vision loss six months after a transient episode of lower-extremity numbness and electric-shock neck pain.',
      clues: [
        'A 27-year-old woman presents with three days of painful left-eye vision loss exacerbated by eye movement, following an episode of leg paresthesias last winter.',
        'She notices her visual blurriness and fatigue worsen significantly after taking a hot shower (Uhthoff phenomenon) and reports electric shock sensations down her spine upon neck flexion (Lhermitte sign).',
        'Exam demonstrates a left relative afferent pupillary defect, internuclear ophthalmoplegia (impaired left eye adduction with nystagmus of the abducting right eye), and hyperreflexia.',
        'Brain and spine MRI reveals ovoid periventricular white matter plaques perpendicular to the ventricles ("Dawson fingers") disseminated in space and time; CSF shows IgG oligoclonal bands.',
        'Autoimmune Th1/Th17 T-cell and macrophage attack destroys CNS oligodendrocyte myelin sheaths and axons, slowing saltatory conduction across the optic nerve, MLF, and spinal tracts.'
      ],
      explanation: 'Disseminated CNS plaques of inflammatory demyelination impair saltatory conduction across central axons—classically targeting the optic nerve (optic neuritis), medial longitudinal fasciculus (INO), periventricular white matter, and dorsal columns.',
      takeawayFact: 'Board Pearl: Young woman with neurologic deficits separated in space and time (optic neuritis + INO + Uhthoff/Lhermitte signs) + Dawson fingers on MRI + CSF oligoclonal IgG bands.',
      careNote: 'Treat acute relapses with high-dose IV methylprednisolone and initiate long-term disease-modifying therapy (ocrelizumab, natalizumab, fingolimod, or interferons) to reduce relapse rate.'
    },
    {
      id: 'als',
      name: 'Amyotrophic Lateral Sclerosis (ALS)',
      difficulty: 'hard',
      aliases: ['ALS', 'Lou Gehrig disease', 'mixed motor neuron disease'],
      bodySystem: 'Brain & Nerves',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Muscle Weakness', 'Difficulty Swallowing', 'Shortness of Breath', 'Stiffness'],
      patientContext: 'A 58-year-old man presents with progressive asymmetric hand clumsiness, frequent tripping, slurred speech, and visible muscle twitching in his tongue and forearms.',
      clues: [
        'A 58-year-old man presents with nine months of progressive grip weakness in his right hand, foot drop, dysarthria, and dysphagia.',
        'He has zero sensory loss, zero ocular motility impairment, and completely intact bowel, bladder, and cognitive sphincter control.',
        'Neurologic exam demonstrates simultaneous upper and lower motor neuron findings: tongue fasciculations and hand interosseous atrophy alongside spasticity, brisk 4+ patellar reflexes, and bilateral Babinski signs.',
        'Brain and cervical spine MRI exclude compressive myelopathy; electromyography demonstrates widespread active denervation (fibrillations/fasciculations) and chronic reinnervation across multiple myotomes.',
        'Progressive degeneration of both corticospinal tract upper motor neurons and anterior horn/brainstem lower motor neurons—linked in familial cases to SOD1 or C9orf72 TDP-43 pathology.'
      ],
      explanation: 'Simultaneous degeneration of upper motor neurons in the motor cortex/lateral corticospinal tracts and lower motor neurons in the spinal anterior horns and brainstem nuclei produces a hallmark combination of spastic hyperreflexia and atrophic fasciculating weakness while sparing sensory and oculomotor pathways.',
      takeawayFact: 'Board Pearl: Combined UMN (hyperreflexia, Babinski, spasticity) + LMN (atrophy, fasciculations, weakness) signs WITHOUT sensory or bowel/bladder deficits.',
      careNote: 'Initiate riluzole or edaravone to modestly prolong survival alongside multidisciplinary respiratory support (noninvasive ventilation), nutritional gastrostomy planning, and speech therapy.'
    },
    {
      id: 'parkinsons-disease',
      name: "Parkinson's Disease",
      difficulty: 'hard',
      aliases: ['idiopathic parkinsonism', 'nigrostriatal degeneration', 'Lewy body movement disorder'],
      bodySystem: 'Brain & Nerves',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Tremor', 'Stiffness', 'Dizziness', 'Confusion'],
      patientContext: 'A 66-year-old retired teacher develops an asymmetric pill-rolling resting tremor in his right hand, shrinking handwriting, and difficulty initiating steps through doorways.',
      clues: [
        'A 66-year-old man presents with an insidious, 18-month history of right-hand tremor at rest, slower daily dressing, and progressively smaller handwriting (micrographia).',
        'His spouse notes years of acting out vivid dreams (REM sleep behavior disorder) and hyposmia; he has taken no dopamine-blocking antipsychotics or antiemetics.',
        'Exam shows masked facies, a 4-to-6 Hz asymmetric pill-rolling resting tremor that improves with purposeful reaching, cogwheel rigidity, bradykinesia, and a shuffling festinating gait with postural instability.',
        'Brain MRI is unremarkable (excluding vascular parkinsonism); postmortem neuropathology classically shows depigmentation of the substantia nigra pars compacta and eosinophilic alpha-synuclein Lewy bodies.',
        'Loss of dopaminergic neurons projecting from the substantia nigra pars compacta to the striatum disrupts basal ganglia direct-pathway facilitation and leaves striatal cholinergic tone unopposed.'
      ],
      explanation: 'Progressive degeneration of pigmented dopaminergic neurons in the substantia nigra pars compacta—marked histologically by intraneuronal alpha-synuclein Lewy bodies—reduces D1-direct pathway excitation and D2-indirect pathway inhibition, producing the classic TRAP motor tetrad.',
      takeawayFact: 'Board Pearl: TRAP (Tremor at rest, cogwheel Rigidity, Akinesia/bradykinesia, Postural instability) + micrographia + Lewy bodies; resting tremor diminishes with voluntary movement.',
      careNote: 'Carbidopa-levodopa remains the most effective symptomatic therapy (peripheral decarboxylase inhibition prevents nausea/orthostasis), supplemented by dopamine agonists, MAO-B inhibitors, or deep brain stimulation.'
    },
    {
      id: 'huntingtons-disease',
      name: "Huntington's Disease",
      difficulty: 'hard',
      aliases: ['HD', 'CAG trinucleotide chorea', 'caudate atrophy chorea'],
      bodySystem: 'Brain & Nerves',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Tremor', 'Confusion', 'Difficulty Swallowing', 'Weight Loss'],
      patientContext: 'A 39-year-old man whose father died in his 40s with severe dementia and involuntary movements develops progressive personality changes and brief, jerky, dance-like limb movements.',
      clues: [
        'A 39-year-old man presents with progressive irritability, depression, executive cognitive decline, and involuntary irregular writhing movements of his fingers and face.',
        'His father developed similar symptoms at age 46 and his paternal grandfather had late-life movement problems, illustrating earlier onset in successive generations (anticipation).',
        'Exam shows choreoathetosis, impersistent tongue protrusion ("milkmaid grip"), saccadic eye movement abnormalities, and generalized hyperreflexia.',
        'Brain MRI demonstrates bilateral atrophy of the caudate nuclei with characteristic "boxcar" dilation of the frontal horns of the lateral ventricles; PCR shows >= 40 CAG repeats on chromosome 4p (HTT).',
        'Autosomal dominant CAG trinucleotide repeat expansion produces mutant huntingtin protein aggregates that selectively degenerate GABAergic medium spiny neurons in the striatum.'
      ],
      explanation: 'Expansion of unstable CAG repeats within the HTT gene on chromosome 4 leads to polyglutamine toxic gain-of-function aggregates, preferentially destroying striatal indirect-pathway GABAergic neurons and causing caudate atrophy, chorea, and progressive subcortical dementia.',
      takeawayFact: 'Board Pearl: Autosomal dominant chromosome 4p CAG expansion showing anticipation (especially paternal transmission) + caudate atrophy ("boxcar ventricles") + chorea + decreased ACh/GABA with relative dopamine excess.',
      careNote: 'Provide genetic counseling, psychiatric support, and VMAT2 inhibitors (tetrabenazine or deutetrabenazine) or atypical antipsychotics to suppress disabling chorea.'
    },
    {
      id: 'trigeminal-neuralgia',
      name: 'Trigeminal Neuralgia',
      difficulty: 'hard',
      aliases: ['tic douloureux', 'CN V neuropathic pain', 'lancinating facial pain'],
      bodySystem: 'Brain & Nerves',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Headache', 'Tooth Pain', 'Numbness / Tingling'],
      patientContext: 'A 56-year-old woman experiences agonizing, 10-second electric-shock jabs across her right cheek and jawline whenever she brushes her teeth or feels a cool breeze.',
      clues: [
        'A 56-year-old woman presents with paroxysmal, excruciating, electric-shock facial pain lasting seconds to two minutes along her right cheek and mandible.',
        'Attacks are reliably triggered by light touch, chewing, shaving, or cold wind; she previously had two healthy molars extracted without relief.',
        'Neurologic exam between attacks reveals intact corneal reflexes, normal facial sensation, normal muscles of mastication, and no vesicular rash or temporal artery tenderness.',
        'High-resolution brain MRI with MRA frequently demonstrates an ectatic superior cerebellar artery loop compressing the cranial nerve V root entry zone (or demyelinating plaque in young MS patients).',
        'Focal demyelination at the CN V root entry zone permits ephaptic cross-talk between touch-sensitive A-beta mechanoreceptors and pain-conducting nociceptive fibers.'
      ],
      explanation: 'Pulsatile vascular compression (usually by the superior cerebellar artery) or focal demyelination at the transitional CNS-PNS zone of cranial nerve V strips myelin, causing innocuous tactile stimuli to short-circuit into excruciating V2/V3 lancinating pain.',
      takeawayFact: 'Board Pearl: Brief electric-shock pain in V2/V3 triggered by light touch/chewing with completely normal neuro exam; screen young or bilateral patients for multiple sclerosis.',
      careNote: 'Carbamazepine (or oxcarbazepine) is first-line pharmacotherapy; refractory cases respond to microvascular decompression of the trigeminal nerve root.'
    },
    {
      id: 'subarachnoid-hemorrhage',
      name: 'Subarachnoid Hemorrhage',
      difficulty: 'hard',
      aliases: ['SAH', 'ruptured berry aneurysm', 'thunderclap intracranial bleed'],
      bodySystem: 'Brain & Nerves',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Headache', 'Light Sensitivity', 'Stiffness', 'Nausea', 'Vomiting'],
      patientContext: 'While straining during weightlifting, a 46-year-old man with autosomal dominant polycystic kidney disease experiences an instantaneous "worst headache of my life" and collapses briefly.',
      clues: [
        'A 46-year-old man presents to the ER with an explosive, maximal-at-onset occipital headache, photophobia, nausea, and brief syncope occurring during exertion.',
        'He has hypertension, smokes a pack daily, and has a family history of polycystic kidney disease; he denies fever or preceding viral prodrome.',
        'Exam reveals marked nuchal rigidity, positive Kernig/Brudzinski signs, retinal subhyaloid hemorrhages on fundoscopy, and a unilateral third nerve palsy if compressing the posterior communicating artery.',
        'Noncontrast head CT obtained within 6 hours reveals hyperdense blood filling the basal cisterns and Sylvian fissures; if CT is negative, LP shows >1000 RBCs in tubes 1 and 4 plus yellow xanthochromia.',
        'Rupture of a thin-walled saccular (berry) aneurysm—most commonly at the anterior communicating artery junction—floods the CSF space, risking rebleeding and delayed cerebral vasospasm.'
      ],
      explanation: 'Deficient tunica media at Circle of Willis arterial bifurcations predisposes to saccular aneurysm formation and rupture into the subarachnoid space. Blood breakdown products later trigger delayed arterial vasospasm (peaking days 4-10) and communicating hydrocephalus.',
      takeawayFact: 'Board Pearl: "Thunderclap" worst headache of life + nuchal rigidity + ADPKD/Ehlers-Danlos/smoking risk + xanthochromia on LP; give nimodipine to prevent delayed vasospasm ischemia.',
      careNote: 'Obtain immediate noncontrast head CT (then LP if negative and suspicion persists), control blood pressure carefully, administer oral nimodipine, and secure the aneurysm via endovascular coiling or surgical clipping.'
    },
    {
      id: 'wernicke-encephalopathy',
      name: 'Wernicke Encephalopathy',
      difficulty: 'hard',
      aliases: ['thiamine deficiency encephalopathy', 'vitamin B1 deficiency', 'mamillary body syndrome'],
      bodySystem: 'Brain & Nerves',
      causeType: 'Nutrition / Lifestyle',
      contagious: false,
      symptomTags: ['Confusion', 'Dizziness', 'Blurred Vision', 'Numbness / Tingling'],
      patientContext: 'Shortly after receiving IV dextrose fluids in the emergency department for severe malnutrition and chronic alcohol use disorder, a 50-year-old man develops acute confusion, double vision, and wide-based gait instability.',
      clues: [
        'A 50-year-old man with chronic alcohol use disorder and poor oral intake develops acute disorientation, horizontal diplopia, and severe unsteadiness shortly after glucose infusion.',
        'He has no head trauma, fever, or meningeal signs, and similar nutritional depletion occurs in hyperemesis gravidarum or post-bariatric surgery.',
        'Neurologic exam reveals the classic triad: global confusion, ophthalmoplegia (bilateral lateral rectus palsy and horizontal nystagmus), and wide-based truncal ataxia.',
        'Brain MRI demonstrates symmetric T2/FLAIR hyperintensities and petechial hemorrhages in the mamillary bodies, periaqueductal gray, and medial thalami; blood shows reduced erythrocyte transketolase activity.',
        'Severe dietary deficiency of thiamine (vitamin B1) impairs pyruvate dehydrogenase, alpha-ketoglutarate dehydrogenase, and transketolase—starving metabolically active periventricular neurons when glucose is administered first.'
      ],
      explanation: 'Thiamine pyrophosphate is an essential cofactor for key mitochondrial carbohydrate-metabolism enzymes. Administering IV glucose before replenishing thiamine rapidly exhausts residual stores, precipitating focal lactic acidosis and hemorrhagic necrosis in mamillary bodies and dorsomedial thalami.',
      takeawayFact: 'Board Pearl: Triad of Encephalopathy + Oculomotor dysfunction + Ataxia; ALWAYS administer IV thiamine BEFORE dextrose in malnourished or alcohol-dependent patients to prevent irreversible Korsakoff psychosis.',
      careNote: 'Administer high-dose IV thiamine immediately prior to glucose infusions, correct magnesium deficiency (cofactor for thiamine utilization), and monitor for Korsakoff amnestic confabulation.'
    },
    {
      id: 'normal-pressure-hydrocephalus',
      name: 'Normal Pressure Hydrocephalus',
      difficulty: 'hard',
      aliases: ['NPH', 'communicating ventricular triad', 'wet wobbly wacky syndrome'],
      bodySystem: 'Brain & Nerves',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Confusion', 'Dizziness', 'Muscle Weakness'],
      patientContext: 'A 74-year-old man is brought by his daughter for six months of progressive "magnetic" shuffling gait, urinary urgency with incontinence, and slowed thinking.',
      clues: [
        'A 74-year-old man presents with a gradual six-month decline marked first by difficulty lifting his feet off the floor, followed by urinary incontinence and mild forgetfulness.',
        'Unlike Alzheimer dementia, his gait disturbance appeared earliest and he remains oriented to family members, with no resting tremor or focal sensory loss.',
        'Exam shows a broad-based, slow, "magnetic" shuffling gait (feet appear glued to the floor) that improves temporarily after a diagnostic large-volume CSF tap test.',
        'Brain MRI reveals ventriculomegaly out of proportion to sulcal cortical atrophy (Evans index > 0.3); lumbar puncture demonstrates normal CSF opening pressure (100-180 mm H2O).',
        'Impaired CSF reabsorption across arachnoid granulations causes chronic communicating ventricular expansion that stretches periventricular corticospinal leg fibers and frontal micturition pathways.'
      ],
      explanation: 'Reduced intracranial compliance and impaired arachnoid granulation CSF clearance cause lateral ventricular enlargement despite normal mean CSF pressure. Stretching of corona radiata fibers descending to the legs and prefrontal bladder control tracts yields the reversible "wet, wobbly, and wacky" triad.',
      takeawayFact: 'Board Pearl: Classic triad ("wobbly, wet, wacky" = gait apraxia, urinary incontinence, dementia) + ventriculomegaly without sulcal enlargement + normal LP opening pressure = potentially reversible dementia.',
      careNote: 'Perform a diagnostic high-volume lumbar puncture (Miller Fisher tap test) with pre/post gait assessment; responders benefit significantly from ventriculoperitoneal (VP) shunting.'
    },
    {
      id: 'hsv-encephalitis',
      name: 'HSV Encephalitis',
      difficulty: 'hard',
      aliases: ['herpes simplex encephalitis', 'temporal lobe viral encephalitis', 'HSV-1 CNS infection'],
      bodySystem: 'Brain & Nerves',
      causeType: 'Viral',
      contagious: false,
      symptomTags: ['Fever', 'Headache', 'Confusion', 'Nausea'],
      patientContext: 'A 37-year-old woman develops three days of fever, severe headache, bizarre behavioral changes, olfactory hallucinations, and a new-onset focal seizure.',
      clues: [
        'A 37-year-old woman is brought to the ER with acute fever, headache, aphasia, visual/olfactory hallucinations, and a focal-to-bilateral tonic-clonic seizure.',
        'Unlike bacterial meningitis, profound alteration of consciousness and personality change dominate early in the course.',
        'Exam shows temperature 39.1 C, lethargy, receptive aphasia, and mild left hemiparesis without focal purpuric rash.',
        'CSF analysis reveals lymphocytic pleocytosis, mildly elevated protein, normal glucose, and elevated RBCs; brain MRI shows asymmetric T2 hyperintensity and hemorrhagic necrosis in the medial temporal and inferior frontal lobes.',
        'Reactivation of latent herpes simplex virus type 1 traveling via olfactory or trigeminal nerves causes necrotizing hemorrhagic inflammation selectively within the limbic temporal lobes.'
      ],
      explanation: 'HSV-1 is the most common cause of sporadic fatal viral encephalitis. Retrograde axonal spread along trigeminal or olfactory pathways produces hemorrhagic necrosis in the temporal and inferior frontal lobes, explaining seizures, aphasia, and personality disruption.',
      takeawayFact: 'Board Pearl: Fever + altered mental status/behavior + focal temporal lobe seizures + CSF RBCs with lymphocytic pleocytosis + asymmetric temporal lobe MRI signal; start IV acyclovir immediately before PCR returns.',
      careNote: 'Initiate empiric IV acyclovir immediately upon suspicion (do not delay for CSF HSV PCR confirmation) while supporting airway, seizure control, and hydration to monitor renal crystallization.'
    },

    // ========================
    // IMMUNE & BLOOD (11)
    // ========================
    {
      id: 'cushings-syndrome',
      name: "Cushing's Syndrome",
      difficulty: 'hard',
      aliases: ['hypercortisolism', 'glucocorticoid excess', 'ACTH-dependent cortisol excess'],
      bodySystem: 'Immune & Blood',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Muscle Weakness', 'Bruising / Bleeding', 'Tiredness', 'Back Pain'],
      patientContext: 'A 38-year-old woman develops central weight gain, new hypertension, easy bruising, wide purple abdominal striae, and difficulty rising from a low chair.',
      clues: [
        'A 38-year-old woman presents with 10 months of progressive facial rounding, central weight gain with thin limbs, hirsutism, and proximal thigh weakness.',
        'She takes no exogenous oral, inhaled, or topical glucocorticoids and also reports oligomenorrhea and new-onset hyperglycemia.',
        'Exam reveals BP 162/98 mmHg, moon facies, supraclavicular dorsocervical fat pad, thin fragile skin with ecchymoses, violaceous striae > 1 cm wide, and osteopenic thoracic spine tenderness.',
        'Initial screening shows elevated 24-hour urine free cortisol and failure to suppress morning cortisol on low-dose dexamethasone; elevated ACTH suppressed by high-dose dexamethasone localizes a pituitary corticotroph adenoma.',
        'Chronic excess glucocorticoid exposure stimulates hepatic gluconeogenesis, catabolizes skeletal muscle and dermal collagen, and saturates renal 11-beta-HSD2 to cause mineralocorticoid-like hypertension.'
      ],
      explanation: 'Sustained supraphysiologic cortisol—whether from exogenous steroids, an ACTH-secreting pituitary microadenoma, ectopic ACTH (small cell lung cancer), or an adrenal adenoma—drives proteolysis (striae, bruising, proximal myopathy), central adiposity, insulin resistance, and trabecular bone loss.',
      takeawayFact: 'Board Pearl: Confirm hypercortisolism first (late-night salivary cortisol, 24h urine free cortisol, or low-dose overnight dexamethasone), then measure ACTH to distinguish ACTH-independent adrenal tumors from pituitary/ectopic sources.',
      careNote: 'Localize the source hormonally and radiographically (pituitary MRI or adrenal CT); transsphenoidal resection or adrenalectomy cures endogenous tumors while preventing postoperative adrenal crisis.'
    },
    {
      id: 'addisons-disease',
      name: "Addison's Disease",
      difficulty: 'hard',
      aliases: ['primary adrenal insufficiency', 'autoimmune adrenalitis', 'chronic hypocortisolism'],
      bodySystem: 'Immune & Blood',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Tiredness', 'Weight Loss', 'Dizziness', 'Nausea', 'Tummy Pain'],
      patientContext: 'A 31-year-old woman with vitiligo presents with months of severe fatigue, salt craving, orthostatic lightheadedness, and generalized skin darkening.',
      clues: [
        'A 31-year-old woman presents with six months of worsening fatigue, 7-kg weight loss, anorexia, nausea, and intense craving for salty foods.',
        'She feels dizzy every time she stands up and has noticed tanning across sun-protected skin creases despite staying indoors.',
        'Exam reveals BP 86/54 mmHg sitting (dropping further standing) and hyperpigmentation of palmar creases, buccal mucosa, knuckles, and recent surgical scars.',
        'Labs show hyponatremia, hyperkalemia, mild eosinophilia, low morning cortisol, and markedly elevated plasma ACTH with blunted cortisol response to cosyntropin stimulation; 21-hydroxylase antibodies are positive.',
        'Autoimmune destruction of all three adrenal cortical zones depletes cortisol and aldosterone while compensatory POMC cleavage elevates MSH alongside ACTH.'
      ],
      explanation: 'Loss of >90% of adrenal cortex tissue causes combined glucocorticoid and mineralocorticoid deficiency, leading to renal sodium wasting, volume depletion, hyperkalemia, and hypoglycemia. Lack of cortisol negative feedback upregulates pituitary POMC, generating excess ACTH and alpha-MSH.',
      takeawayFact: 'Board Pearl: Hyponatremia + hyperkalemia + non-anion-gap metabolic acidosis + palmar/buccal hyperpigmentation distinguish primary adrenal failure from secondary pituitary ACTH deficiency.',
      careNote: 'Provide lifelong hydrocortisone and fludrocortisone replacement, educate on stress-dose steroid doubling during illness, and treat acute adrenal crisis immediately with IV hydrocortisone and normal saline.'
    },
    {
      id: 'pheochromocytoma',
      name: 'Pheochromocytoma',
      difficulty: 'hard',
      aliases: ['adrenal medullary tumor', 'catecholamine-secreting tumor', 'paroxysmal sympathetic crisis'],
      bodySystem: 'Immune & Blood',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Headache', 'Palpitations', 'Dizziness', 'Weight Loss'],
      patientContext: 'A 41-year-old man experiences unpredictable 20-minute spells of pounding headache, drenching sweats, and racing heartbeats accompanied by severe blood pressure spikes.',
      clues: [
        'A 41-year-old man presents with episodic attacks of severe throbbing headache, palpitations, diaphoresis, and impending doom occurring several times weekly.',
        'Spells can be provoked by abdominal palpation, anesthesia, or beta-blockers; he has a family history of medullary thyroid carcinoma or retinal hemangioblastomas (MEN2/VHL).',
        'During an observed spell, blood pressure surges to 216/124 mmHg with HR 132/min and pallor, returning to baseline normal pressure afterward.',
        'Labs show markedly elevated plasma free metanephrines and 24-hour urinary fractionated metanephrines and VMA; abdominal CT demonstrates a well-circumscribed, hypervascular right adrenal mass.',
        'Catecholamine-secreting chromaffin tumor of the adrenal medulla autonomously releases surges of epinephrine and norepinephrine, driving severe alpha-1 vasoconstriction and beta-1 tachycardia.'
      ],
      explanation: 'Derived from neural crest chromaffin cells of the adrenal medulla, this tumor follows the "rule of 10s" (10% bilateral, 10% extra-adrenal, 10% malignant, ~25-35% hereditary via MEN2, VHL, or NF1) and floods alpha- and beta-adrenergic receptors unpredictably.',
      takeawayFact: 'Board Pearl: Classic triad of episodic Headache + Sweating + Palpitations; ALWAYS start alpha-blockade (phenoxybenzamine) BEFORE beta-blockade to prevent unopposed alpha-mediated hypertensive crisis.',
      careNote: 'Confirm biochemically with plasma/urine metanephrines prior to imaging; initiate alpha-adrenergic blockade (phenoxybenzamine) 10-14 days preoperatively, add beta-blocker only after alpha blockade, then perform laparoscopic adrenalectomy.'
    },
    {
      id: 'polycythemia-vera',
      name: 'Polycythemia Vera',
      difficulty: 'hard',
      aliases: ['PV', 'JAK2 myeloproliferative neoplasm', 'aquagenic pruritus erythrocytosis'],
      bodySystem: 'Immune & Blood',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Itchy Skin', 'Headache', 'Dizziness', 'Blurred Vision', 'Bruising / Bleeding'],
      patientContext: 'A 61-year-old man develops intense itching immediately after stepping out of a warm shower, facial redness, headaches, and burning pain in his fingertips.',
      clues: [
        'A 61-year-old man presents with generalized itching triggered specifically by warm baths or showers, accompanied by dull headaches, blurred vision, and episodic burning redness in his toes (erythromelalgia).',
        'He lives at sea level, is a lifetime nonsmoker with normal nocturnal oximetry, and denies sleep apnea.',
        'Exam shows ruddy facial plethora, engorged retinal veins, and palpable splenomegaly.',
        'CBC reveals hemoglobin 19.8 g/dL, hematocrit 60%, leukocytosis, and thrombocytosis; serum erythropoietin is markedly suppressed, and PCR confirms a JAK2 V617F mutation.',
        'Constitutive tyrosine kinase activation from a JAK2 V617F gain-of-function mutation drives EPO-independent trilineage myeloid proliferation, causing hyperviscosity and basophil-mediated histamine release.'
      ],
      explanation: 'Acquired JAK2 V617F mutation locks cytokine-receptor signaling permanently active in hematopoietic stem cells, expanding red cell mass, platelets, and granulocytes independent of erythropoietin. Hyperviscosity predisposes to Budd-Chiari and arterial/venous thromboses.',
      takeawayFact: 'Board Pearl: Aquagenic pruritus + erythromelalgia + facial plethora + splenomegaly + LOW serum EPO + JAK2 V617F mutation distinguishes primary erythrocytosis from secondary hypoxic causes.',
      careNote: 'Maintain hematocrit < 45% via periodic therapeutic phlebotomy and low-dose aspirin to prevent thrombosis; add hydroxyurea or ruxolitinib for high-risk patients.'
    },
    {
      id: 'multiple-myeloma',
      name: 'Multiple Myeloma',
      difficulty: 'hard',
      aliases: ['plasma cell myeloma', 'CRAB monoclonal gammopathy', 'M-protein myeloma'],
      bodySystem: 'Immune & Blood',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Back Pain', 'Tiredness', 'Weight Loss', 'Thirst', 'Confusion'],
      patientContext: 'A 69-year-old man presents with worsening lumbar bone pain, normocytic anemia, hypercalcemia, and worsening kidney function.',
      clues: [
        'A 69-year-old man presents with three months of progressive mid-back pain worse with movement, fatigue, constipation, polydipsia, and recurrent pneumococcal pneumonia.',
        'Routine urinalysis dipstick is negative for albumin despite elevated total urine protein on quantitative sulfosalicylic acid testing.',
        'Exam shows pallor, point tenderness over the L2 vertebra, and mild confusion from hypercalcemia.',
        'Labs show CRAB features (hyperCalcemia, Renal insufficiency, Anemia, punched-out lytic Bone lesions on skeletal survey), rouleaux formation on smear, an IgG monoclonal M-spike on SPEP, Bence Jones light chains in urine, and >10% clonal plasma cells in bone marrow.',
        'Malignant plasma cells secrete RANKL/IL-6 to stimulate osteoclast bone resorption and flood renal tubules with toxic monoclonal free light chains forming obstructive casts.'
      ],
      explanation: 'Clonal proliferation of terminally differentiated plasma cells secretes uniform monoclonal immunoglobulin (usually IgG or IgA) and free kappa/lambda light chains. Osteoclast activation via RANKL produces punched-out lytic lesions without osteoblastic healing (normal alkaline phosphatase, cold bone scan).',
      takeawayFact: 'Board Pearl: CRAB criteria + rouleaux stacks + IgG M-spike + urine Bence Jones light chains + >10% marrow plasma cells; bone scan is characteristically COLD because osteoblastic activity is suppressed.',
      careNote: 'Initiate induction triplet/quadruplet therapy (bortezomib, lenalidomide, dexamethasone, daratumumab), aggressive hydration for hypercalcemia/cast nephropathy, and bisphosphonates alongside autologous stem cell transplant evaluation.'
    },
    {
      id: 'hemophilia-a',
      name: 'Hemophilia A',
      difficulty: 'hard',
      aliases: ['factor VIII deficiency', 'classic X-linked coagulopathy', 'hemarthrosis bleeding disorder'],
      bodySystem: 'Immune & Blood',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Bruising / Bleeding', 'Joint Pain', 'Swelling'],
      patientContext: 'When a 14-month-old boy begins walking, he develops recurrent spontaneous painful swelling of his right knee and prolonged oozing after minor dental trauma.',
      clues: [
        'A 14-month-old boy presents with an acutely swollen, warm, painful right knee after minor toddler falls, following an earlier history of prolonged bleeding after circumcision.',
        'His maternal uncle required frequent joint surgeries in childhood, while his mother and sisters have never experienced abnormal bleeding.',
        'Exam shows a tense right knee hemarthrosis held in flexion and large deep intramuscular hematomas, without mucosal petechiae or telangiectasias.',
        'Coagulation labs reveal normal platelet count, normal bleeding time, normal PT, and markedly prolonged aPTT that corrects cleanly on a 1:1 mixing study; factor VIII activity is < 1%.',
        'X-linked recessive F8 gene mutation (commonly intron 22 inversion) impairs intrinsic tenase complex assembly, preventing stable fibrin clot formation inside joints and deep tissues.'
      ],
      explanation: 'Deficiency of coagulation factor VIII disrupts intrinsic pathway amplification (Factor IXa-VIIIa tenase activation of Factor X), causing delayed deep tissue hematomas and recurrent hemarthroses rather than immediate mucocutaneous petechiae.',
      takeawayFact: 'Board Pearl: X-linked recessive boy + deep muscle hematomas/hemarthroses + normal platelets/PT + isolated prolonged aPTT correcting on 1:1 mixing study; DDAVP works only in mild deficiency.',
      careNote: 'Administer prophylactic or on-demand recombinant factor VIII concentrates (or emicizumab), avoid aspirin/NSAIDs and intramuscular injections, and evaluate promptly for head trauma.'
    },
    {
      id: 'ttp',
      name: 'Thrombotic Thrombocytopenic Purpura (TTP)',
      difficulty: 'hard',
      aliases: ['TTP', 'ADAMTS13 deficiency', 'microangiopathic hemolytic pentad'],
      bodySystem: 'Immune & Blood',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Bruising / Bleeding', 'Fever', 'Confusion', 'Tiredness', 'Jaundice'],
      patientContext: 'A 33-year-old woman presents with acute fluctuating confusion, fever, petechiae, dark urine, and severe thrombocytopenia with fragmented red blood cells on smear.',
      clues: [
        'A 33-year-old woman presents with three days of headache, fluctuating disorientation, mild fever, bruising, and yellowing of her eyes.',
        'Unlike hemolytic uremic syndrome, she has no antecedent bloody E. coli diarrhea, and unlike DIC, her clotting times are normal.',
        'Exam reveals temperature 38.4 C, diffuse mucocutaneous petechiae, scleral icterus, and transient focal neurologic deficits.',
        'Labs show severe thrombocytopenia (platelets 14,000/uL), microangiopathic hemolytic anemia with numerous schistocytes on peripheral smear, elevated LDH, indirect bilirubin, normal PT/aPTT, and ADAMTS13 activity < 10%.',
        'Acquired IgG autoantibodies inhibit ADAMTS13 metalloprotease, leaving ultra-large von Willebrand factor multimers uncleaved to trap platelets into widespread arteriolar microthrombi.'
      ],
      explanation: 'Without functional ADAMTS13 to cleave ultra-large vWF multimers secreted by endothelium, platelets spontaneously aggregate in high-shear microvessels—consuming platelets, shearing passing RBCs into schistocytes, and causing ischemic brain and kidney injury.',
      takeawayFact: 'Board Pearl: Classic pentad (MAHA schistocytes, Thrombocytopenia, Fever, Neurologic signs, Renal dysfunction) with NORMAL PT/aPTT; NEVER transfuse platelets routinely as it fuels microthrombosis.',
      careNote: 'Initiate emergent daily therapeutic plasma exchange (plasmapheresis) plus corticosteroids (and rituximab/caplacizumab) without delaying for ADAMTS13 test results.'
    },
    {
      id: 'kawasaki-disease',
      name: 'Kawasaki Disease',
      difficulty: 'hard',
      aliases: ['mucocutaneous lymph node syndrome', 'pediatric coronary vasculitis', 'CRASH and burn vasculitis'],
      bodySystem: 'Immune & Blood',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Fever', 'Skin Rash', 'Red Eyes', 'Swollen Lymph Nodes', 'Swelling'],
      patientContext: 'A 3-year-old child has had a high spiking fever unresponsive to antibiotics for six consecutive days, accompanied by red eyes, cracked red lips, and swollen hands.',
      clues: [
        'A 3-year-old boy presents with six days of unremitting fever > 39 C, extreme irritability, and a polymorphous maculopapular rash across his trunk and groin.',
        'His fever failed to improve on amoxicillin given for presumed pharyngitis; he also shows desquamation beginning around his fingertips later in the course.',
        'Exam shows bilateral nonexudative bulbar conjunctival injection (limbic sparing), erythematous cracked lips with a bright "strawberry tongue," dorsal hand/foot edema, and a single unilateral >1.5 cm anterior cervical lymph node.',
        'Labs reveal leukocytosis, elevated ESR/CRP, sterile pyuria, and reactive thrombocytosis in week 2; baseline and serial transthoracic echocardiography screen for coronary artery ectasia or aneurysms.',
        'Immune-mediated necrotizing vasculitis targets medium-sized muscular arteries—most critically the coronary arteries—leading to internal elastic lamina destruction and aneurysm thrombosis.'
      ],
      explanation: 'An aberrant immune response in genetically susceptible young children triggers IgA plasma cell, macrophage, and T-cell infiltration of medium-sized muscular arteries, putting the coronary arteries at acute risk of aneurysm formation and childhood myocardial infarction.',
      takeawayFact: 'Board Pearl: Fever >= 5 days + >= 4 CRASH features (Conjunctivitis, Rash, Adenopathy, Strawberry tongue/lips, Hand/foot swelling); uniquely treated with HIGH-DOSE ASPIRIN + IVIG despite pediatric Reye risk.',
      careNote: 'Administer single-dose IVIG within 10 days of fever onset plus high-dose aspirin (transitioning to low-dose antiplatelet aspirin), with serial echocardiograms.'
    },
    {
      id: 'iga-vasculitis',
      name: 'IgA Vasculitis (Henoch-Schönlein Purpura)',
      difficulty: 'hard',
      aliases: ['HSP', 'Henoch-Schonlein purpura', 'IgA leukocytoclastic vasculitis'],
      bodySystem: 'Immune & Blood',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Skin Rash', 'Joint Pain', 'Tummy Pain', 'Swelling'],
      patientContext: 'Two weeks after a viral upper respiratory infection, a 7-year-old boy develops symmetric raised purple spots on his buttocks and legs, crampy belly pain, and swollen knees.',
      clues: [
        'A 7-year-old boy presents with symmetric nonblanching bumps across his lower legs and buttocks, colicky periumbilical pain, and refusal to walk due to bilateral ankle swelling.',
        'He recovered from a mild viral pharyngitis 10 days ago and takes no new medications.',
        'Exam reveals palpable non-blanching violaceous macules and papules distributed symmetrically over the extensor legs and buttocks (sparing the trunk), symmetric knee/ankle arthralgias, and mild diffuse abdominal tenderness.',
        'Platelet count and coagulation studies are completely normal; urinalysis shows microscopic hematuria and proteinuria, and skin biopsy shows leukocytoclastic small-vessel inflammation with dominant immunoglobulin A and C3 immune complex deposition.',
        'Type III hypersensitivity deposition of galactose-deficient immunoglobulin A1 immune complexes in small dermal, mesenteric, synovial, and glomerular capillaries triggers complement activation and neutrophil fibrinoid necrosis.'
      ],
      explanation: 'Most common systemic small-vessel vasculitis of childhood, characterized by IgA-dominant immune complex deposition in postcapillary venules and mesangium—producing palpable purpura with normal platelets, arthralgias, colicky bowel edema (risking ileoileal intussusception), and IgA nephritis.',
      takeawayFact: 'Board Pearl: Classic tetrad of palpable purpura (buttocks/legs with normal platelets) + arthralgias + colicky abdominal pain + IgA hematuria; monitor abdominal pain for intussusception.',
      careNote: 'Most cases are self-limited and managed with hydration and acetaminophen (avoid NSAIDs if renal/GI involvement); systemic corticosteroids relieve severe abdominal pain, and urinalysis is monitored for 6 months.'
    },
    {
      id: 'temporal-arteritis',
      name: 'Temporal Arteritis (Giant Cell Arteritis)',
      difficulty: 'hard',
      aliases: ['giant cell arteritis', 'GCA', 'cranial granulomatous arteritis'],
      bodySystem: 'Immune & Blood',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Headache', 'Vision Loss', 'Fever', 'Weight Loss', 'Muscle Ache'],
      patientContext: 'A 72-year-old woman with morning shoulder stiffness develops a new throbbing right-sided headache, scalp tenderness while brushing her hair, and jaw pain when chewing.',
      clues: [
        'A 72-year-old woman presents with three weeks of new unilateral lateral temple headache, scalp pain when resting her head on a pillow, and jaw fatigue halfway through meals.',
        'She also reports low-grade fever, 5-kg weight loss, proximal shoulder girdle aching, and one brief 5-minute episode of painless monocular visual darkening.',
        'Exam reveals a thickened, tender, nodular right superficial artery at the lateral temple with diminished pulsation and painful proximal shoulder/hip motion without true muscle weakness.',
        'Labs show markedly elevated ESR (>80 mm/h) and CRP; arterial biopsy demonstrates transmural granulomatous inflammation with multinucleated fused macrophages and fragmentation of the internal elastic lamina.',
        'CD4+ Th1 and Th17 T-cell activation within medium-to-large carotid branches recruits macrophages and multinucleated fused macrophages, driving intimal hyperplasia and luminal occlusion of the ophthalmic and posterior ciliary arteries.'
      ],
      explanation: 'Granulomatous vasculitis of large- and medium-sized elastic arteries (especially external carotid branches and the ophthalmic artery) causes ischemic jaw claudication and threatens sudden, irreversible anterior ischemic optic neuropathy.',
      takeawayFact: 'Board Pearl: Age > 50 + new headache + jaw claudication + ESR > 50 + PMR symptoms; NEVER delay starting high-dose corticosteroids while waiting for biopsy—biopsy remains positive for up to 2 weeks.',
      careNote: 'Start high-dose oral prednisone (or IV methylprednisolone immediately if visual symptoms are present) right away, arrange temporal artery biopsy within 1-2 weeks, and consider tocilizumab as steroid-sparing therapy.'
    },
    {
      id: 'pernicious-anemia',
      name: 'Pernicious Anemia',
      difficulty: 'hard',
      aliases: ['autoimmune B12 deficiency', 'anti-intrinsic factor anemia', 'megaloblastic gastritis'],
      bodySystem: 'Immune & Blood',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Tiredness', 'Numbness / Tingling', 'Dizziness', 'Shortness of Breath', 'Muscle Weakness'],
      patientContext: 'A 59-year-old woman with autoimmune hypothyroidism develops progressive fatigue, a smooth sore beefy-red tongue, and symmetric loss of vibration sense in both feet.',
      clues: [
        'A 59-year-old woman presents with six months of worsening fatigue, exertional dyspnea, smooth painful tongue, and symmetric paresthesias with unsteady walking in the dark.',
        'She eats an unrestricted omnivorous diet including meat and dairy and has a history of Hashimoto thyroiditis.',
        'Exam reveals pale conjunctivae, glossy atrophic glossitis, positive Romberg sign, and loss of vibration and proprioception bilaterally with mild spastic hyperreflexia.',
        'Labs show macrocytic anemia (MCV 118 fL), hypersegmented neutrophils (>5 lobes) on smear, elevated homocysteine AND elevated methylmalonic acid, plus positive anti-intrinsic factor and anti-parietal cell antibodies.',
        'Autoimmune destruction of gastric body/fundus parietal cells abolishes intrinsic factor secretion, preventing terminal ileal cobalamin absorption and impairing methionine synthase and methylmalonyl-CoA mutase.'
      ],
      explanation: 'T-cell and autoantibody-mediated chronic atrophic gastritis destroys parietal cells in the gastric fundus, eliminating intrinsic factor needed for vitamin B12 uptake. Accumulation of odd-chain methylmalonyl-CoA destabilizes myelin in dorsal columns and lateral corticospinal tracts (subacute combined degeneration).',
      takeawayFact: 'Board Pearl: Elevated methylmalonic acid + elevated homocysteine + hypersegmented neutrophils + dorsal/lateral column neuropathy distinguishes cobalamin deficiency from folate deficiency (normal MMA).',
      careNote: 'Lifelong parenteral (IM) or high-dose sublingual vitamin B12 replacement corrects anemia and halts neurologic progression; screen periodically due to increased gastric adenocarcinoma/carcinoid risk.'
    },

    // ========================
    // BONES & MUSCLES (10)
    // ========================
    {
      id: 'ankylosing-spondylitis',
      name: 'Ankylosing Spondylitis',
      difficulty: 'hard',
      aliases: ['AS', 'bamboo spine spondyloarthropathy', 'HLA-B27 axial arthritis'],
      bodySystem: 'Bones & Muscles',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Back Pain', 'Stiffness', 'Joint Pain', 'Red Eyes'],
      patientContext: 'A 26-year-old man reports three years of insidious low back pain and stiffness that wakes him in the early morning, improves with exercise, and accompanies recurrent painful red eyes.',
      clues: [
        'A 26-year-old man presents with chronic dull low back pain and stiffness lasting over an hour each morning, noticeably improving after a hot shower and jogging.',
        'Unlike mechanical disc pain, rest worsens his stiffness; he also had two episodes of acute unilateral anterior uveitis.',
        'Exam demonstrates limited lumbar flexion (positive Schober test < 5 cm expansion), reduced chest wall expansion, and tenderness over the sacroiliac joints and Achilles tendon insertions (enthesitis).',
        'Pelvic radiograph reveals bilateral symmetric sacroiliitis and paraspinal syndesmophyte ossification creating a classic "bamboo spine"; HLA-B27 is strongly positive and rheumatoid factor is negative.',
        'HLA-B27 misfolding and IL-23/IL-17-driven enthesitis provoke chronic sacroiliac and spinal ligament inflammation followed by reactive bony ankylosis.'
      ],
      explanation: 'A seronegative spondyloarthropathy centered at fibrocartilaginous entheses—predominantly the sacroiliac joints and spinal annulus fibrosus—causing inflammatory erosion followed by bridging syndesmophytes that fuse the axial skeleton.',
      takeawayFact: 'Board Pearl: Young man < 40 with inflammatory back pain (better with activity, worse with rest) + morning stiffness > 30 min + positive Schober test + anterior uveitis + bilateral sacroiliitis/"bamboo spine" + HLA-B27.',
      careNote: 'Daily physical therapy/postural stretching and continuous NSAIDs are first-line; escalate to TNF-alpha or IL-17 inhibitors for persistent axial disease.'
    },
    {
      id: 'polymyalgia-rheumatica',
      name: 'Polymyalgia Rheumatica',
      difficulty: 'hard',
      aliases: ['PMR', 'proximal girdle inflammatory stiffness', 'ESR-elevated girdle myalgia'],
      bodySystem: 'Bones & Muscles',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Muscle Ache', 'Stiffness', 'Tiredness', 'Fever', 'Weight Loss'],
      patientContext: 'A 68-year-old woman develops abrupt, severe symmetric aching and morning stiffness in her neck, shoulders, and hips, making it hard to comb her hair or roll out of bed.',
      clues: [
        'A 68-year-old woman presents with three weeks of symmetric aching and stiffness in both shoulders and pelvic girdle lasting over an hour every morning.',
        'She struggles to lift her arms above her head or rise from bed, accompanied by low-grade fever and malaise, yet denies headache, jaw claudication, or visual changes.',
        'Exam shows pain-limited active shoulder and hip range of motion, with completely preserved true manual muscle strength (5/5) and no muscle atrophy.',
        'Labs show markedly elevated ESR (78 mm/h) and CRP, mild normocytic anemia, and COMPLETELY NORMAL serum creatine kinase (CK) and aldolase.',
        'Immune-mediated synovitis and bursitis of the proximal shoulder and hip joints shares pathogenic overlap with giant cell arteritis, responding dramatically within days to low-dose glucocorticoids.'
      ],
      explanation: 'Proximal periarticular synovitis and subacromial/trochanteric bursitis produce severe morning stiffness and pain without true myocyte destruction—explaining normal CK levels and full muscle strength when pain is overcome.',
      takeawayFact: 'Board Pearl: Age > 50 + symmetric shoulder/hip stiffness + ESR > 40 + NORMAL CK (unlike polymyositis) + dramatic response to low-dose prednisone (15-20 mg/day); always screen for coexisting temporal arteritis.',
      careNote: 'Initiate low-dose oral prednisone with slow taper over 12-18 months alongside calcium/vitamin D bone protection, and educate patients to report new headaches or visual changes immediately.'
    },
    {
      id: 'dermatomyositis',
      name: 'Dermatomyositis',
      difficulty: 'hard',
      aliases: ['inflammatory myopathy with heliotrope rash', 'Gottron papule myositis', 'anti-Mi-2 myopathy'],
      bodySystem: 'Bones & Muscles',
      causeType: 'Allergy / Immune',
      contagious: false,
      symptomTags: ['Muscle Weakness', 'Skin Rash', 'Difficulty Swallowing', 'Joint Pain'],
      patientContext: 'A 49-year-old woman develops symmetric difficulty climbing stairs and brushing her hair alongside a violaceous discoloration over her upper eyelids and scaly papules on her knuckles.',
      clues: [
        'A 49-year-old woman presents with two months of painless, progressive symmetric proximal muscle weakness (difficulty rising from chairs and washing her hair) and new dysphagia.',
        'She also noticed a photosensitive erythematous rash across her upper chest ("shawl sign") and neck ("V-sign") plus purple-red eyelid swelling.',
        'Exam demonstrates symmetric 3/5 proximal shoulder and hip flexor weakness with normal distal grip strength, violaceous periorbital heliotrope rash, and flat-topped violaceous papules over the MCP/PIP knuckles (Gottron papules).',
        'Labs show markedly elevated serum CK, aldolase, and positive ANA/anti-Mi-2 or anti-Jo-1 antibodies; muscle biopsy reveals CD4+ T-cell and B-cell perimysial inflammation with perifascicular atrophy.',
        'Humoral and complement (MAC) attack against endomysial capillaries causes ischemic microinfarction at muscle fascicle peripheries and triggers age-appropriate screening for occult visceral malignancy.'
      ],
      explanation: 'Complement-mediated microangiopathy of skeletal muscle capillaries produces hallmark perifascicular atrophy and proximal symmetric weakness, accompanied by characteristic photosensitive cutaneous lesions; adult-onset disease carries strong paraneoplastic association (ovarian, lung, GI adenocarcinoma).',
      takeawayFact: 'Board Pearl: Symmetric proximal weakness + elevated CK + heliotrope eyelids + Gottron papules + perifascicular atrophy; ALWAYS perform age-appropriate cancer screening in adult patients.',
      careNote: 'High-dose systemic corticosteroids plus steroid-sparing agents (methotrexate or azathioprine) control inflammation while pursuing targeted malignancy screening and interstitial lung disease evaluation.'
    },
    {
      id: 'pagets-disease-of-bone',
      name: "Paget's Disease of Bone",
      difficulty: 'hard',
      aliases: ['osteitis deformans', 'mosaic woven bone disorder', 'isolated alkaline phosphatase elevation'],
      bodySystem: 'Bones & Muscles',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Back Pain', 'Joint Pain', 'Hearing Loss', 'Headache'],
      patientContext: 'A 70-year-old man notices his hat size has steadily increased over the past few years, accompanied by progressive bilateral hearing loss and dull bowing pain in his right shin.',
      clues: [
        'A 70-year-old man presents with gradual enlargement of his skull requiring larger hats, progressive hearing impairment, and dull aching in his pelvis and right tibia.',
        'Routine chemistry incidentally flagged a fivefold elevation of one bone enzyme, while serum calcium, phosphate, and PTH remain completely normal.',
        'Exam shows frontal bossing, warmth over a bowed anterior tibia, and sensorineural/conductive hearing loss from temporal bone encroachment on CN VIII.',
        'Labs show markedly elevated serum alkaline phosphatase with normal calcium/phosphate and elevated urinary hydroxyproline/N-telopeptide; radiographs reveal mixed osteolytic-osteosclerotic thickening ("cotton-wool" skull), and biopsy shows "mosaic" lamellar bone.',
        'Hyperactive, oversized multinucleated osteoclasts drive chaotic osteolytic resorption followed by disorganized osteoblastic deposition of structurally weak, hypervascular woven bone.'
      ],
      explanation: 'Three sequential phases—osteolytic, mixed lytic-blastic, and osteosclerotic—produce thickened yet mechanically brittle bone with chaotic cement lines ("mosaic pattern"), predisposing to pathologic fractures, cranial nerve compression, high-output heart failure from bone AV shunting, and osteosarcoma.',
      takeawayFact: 'Board Pearl: Increasing hat size + hearing loss + bowed warm tibia + ISOLATED marked alkaline phosphatase elevation (normal Ca/PO4/PTH) + cotton-wool skull + mosaic bone.',
      careNote: 'Treat symptomatic bone pain, cranial nerve compression, or high-output risk with potent IV/oral bisphosphonates (zoledronic acid) to suppress osteoclastic turnover.'
    },
    {
      id: 'osteomyelitis',
      name: 'Osteomyelitis',
      difficulty: 'hard',
      aliases: ['bacterial bone infection', 'sequestrum involucrum osteitis', 'hematogenous bone infection'],
      bodySystem: 'Bones & Muscles',
      causeType: 'Bacterial',
      contagious: false,
      symptomTags: ['Fever', 'Back Pain', 'Swelling', 'Chills'],
      patientContext: 'A 45-year-old man with a history of IV drug use develops three weeks of progressively severe focal thoracic spine pain, low-grade fevers, and chills.',
      clues: [
        'A 45-year-old man presents with subacute, worsening localized mid-back pain that persists even at rest and wakes him at night, accompanied by fevers and chills.',
        'He reports recent intravenous drug use and previously had a skin abscess; in children, this condition classically targets long-bone metaphyses, whereas sickle cell patients face Salmonella.',
        'Exam reveals temperature 38.6 C and exquisite point tenderness to percussion directly over the T8-T9 spinous processes with paraspinal spasm and intact lower-limb strength.',
        'Labs show elevated ESR, CRP, and leukocytosis; plain X-rays are initially normal until 10-14 days, while MRI shows early marrow edema, cortical erosion, and adjacent discitis (sequestrum and involucrum in chronic cases).',
        'Hematogenous or contiguous bacterial seeding (most commonly Staphylococcus aureus) proliferates within bone trabeculae, causing ischemic necrosis (sequestrum) encased by reactive periosteal new bone (involucrum).'
      ],
      explanation: 'Bacteria adhere to bone matrix proteins and evade host defenses inside avascular necrotic bone fragments (sequestrum), stimulating surrounding periosteum to lay down reactive bone (involucrum). Hematogenous seeding favors vascularized metaphyses in children and lumbar/thoracic vertebral bodies in adults.',
      takeawayFact: 'Board Pearl: S. aureus is the #1 overall cause (Salmonella in sickle cell disease, Pseudomonas in puncture wounds through sneakers); MRI is the gold-standard imaging test before starting antibiotics unless unstable.',
      careNote: 'Obtain blood cultures and image-guided bone biopsy before starting prolonged (4-6 week) pathogen-directed IV antibiotics, plus surgical debridement if abscess, sequestrum, or spinal instability occurs.'
    },
    {
      id: 'rhabdomyolysis',
      name: 'Rhabdomyolysis',
      difficulty: 'hard',
      aliases: ['myoglobinuric muscle breakdown', 'crush myonecrosis', 'exertional muscle lysis'],
      bodySystem: 'Bones & Muscles',
      causeType: 'Physical / Environmental',
      contagious: false,
      symptomTags: ['Muscle Ache', 'Muscle Weakness', 'Swelling', 'Nausea'],
      patientContext: 'After an intense unaccustomed marathon in high heat—or lying immobilized after a fall—a 29-year-old man develops severe thigh pain, weakness, and dark tea-colored urine.',
      clues: [
        'A 29-year-old man presents with severe generalized thigh and calf myalgias, weakness, nausea, and dark reddish-brown urine 24 hours after an extreme heat-stress workout.',
        'He has taken no nephrotoxic antibiotics and had no preceding flank stone pain or strep pharyngitis.',
        'Exam reveals tense, tender, swollen quadriceps muscles and mild oliguria.',
        'Urinalysis dipstick is strongly positive for "blood" despite ZERO red blood cells on urine microscopy (myoglobinuria); serum creatine kinase exceeds 45,000 U/L, with hyperkalemia, hyperphosphatemia, hyperuricemia, and hypocalcemia.',
        'ATP depletion and sarcolemmal disruption flood extracellular fluid with intracellular potassium, phosphate, and myoglobin—causing direct proximal tubular toxicity and pigmented cast obstruction.'
      ],
      explanation: 'Extreme physical exertion, crush injury, prolonged immobilization, or statin/fibrate toxicity ruptures skeletal muscle sarcolemma, releasing massive quantities of myoglobin, CK, potassium, and phosphate. Myoglobin precipitates with Tamm-Horsfall protein in acidic urine, causing acute tubular necrosis.',
      takeawayFact: 'Board Pearl: Tea-colored urine + dipstick POSITIVE for blood + ZERO RBCs on microscopy + CK > 5x upper limit + hyperkalemia/hyperphosphatemia/hypocalcemia.',
      careNote: 'Initiate aggressive IV isotonic normal saline resuscitation immediately to maintain urine output > 200 mL/hr, monitor ECG closely for hyperkalemia, and correct electrolyte emergencies.'
    },
    {
      id: 'compartment-syndrome',
      name: 'Compartment Syndrome',
      difficulty: 'hard',
      aliases: ['acute fascial ischemia', '6 Ps orthopedic emergency', 'intrafascial pressure crisis'],
      bodySystem: 'Bones & Muscles',
      causeType: 'Physical / Environmental',
      contagious: false,
      symptomTags: ['Muscle Ache', 'Numbness / Tingling', 'Swelling', 'Muscle Weakness'],
      patientContext: 'Eight hours after closed reduction and casting of a tibial shaft fracture, a 23-year-old soccer player develops excruciating leg pain completely unresponsive to IV morphine.',
      clues: [
        'A 23-year-old man develops escalating, agonizing lower-leg pain disproportionate to his injury 8 hours after tibial fracture casting.',
        'Pain escalates sharply despite repeated doses of parenteral opioids and worsens dramatically whenever his toes are passively dorsiflexed or plantarflexed.',
        'Exam reveals a tense, wooden-feeling anterior calf fascial space, paresthesias in the first dorsal webspace, and intact distal dorsalis pedis pulses (pulselessness is a late sign).',
        'It is primarily a clinical diagnosis; needle manometry confirms intrafascial pressure > 30 mmHg (or delta pressure [diastolic BP minus fascial space pressure] <= 30 mmHg).',
        'Hemorrhage and edema inside an unyielding osteofascial envelope elevate tissue pressure above capillary perfusion pressure, collapsing venules and causing irreversible myonecrosis and nerve ischemia within 6 hours.'
      ],
      explanation: 'Because deep fascia cannot expand, post-traumatic bleeding or reperfusion swelling raises intracompartmental pressure until venous outflow and arteriolar capillary perfusion cease—producing pain out of proportion and pain with passive stretch long before arterial pulses disappear.',
      takeawayFact: 'Board Pearl: Pain out of proportion + pain with passive stretch are the EARLIEST signs; NEVER wait for pallor, paralysis, or pulselessness before intervening.',
      careNote: 'Immediately remove all constricting casts/dressings, place the limb at heart level (do NOT elevate above the heart), and perform emergent surgical fasciotomy.'
    },
    {
      id: 'duchenne-muscular-dystrophy',
      name: 'Duchenne Muscular Dystrophy',
      difficulty: 'hard',
      aliases: ['DMD', 'X-linked dystrophinopathy', 'Gowers sign dystrophy'],
      bodySystem: 'Bones & Muscles',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Muscle Weakness', 'Tiredness', 'Shortness of Breath'],
      patientContext: 'A 4-year-old boy who walked late now waddles when running, falls frequently, has strikingly bulky calves, and must push up on his own thighs with his hands to stand up.',
      clues: [
        'A 4-year-old boy is evaluated for frequent falls, difficulty climbing stairs, and delayed motor milestones compared with peers.',
        'His mother notes his calves look unusually bulky despite his progressive proximal skeletal muscle weakness; a maternal uncle died in his early 20s from dilated cardiomyopathy.',
        'Exam reveals proximal pelvic girdle weakness, lumbar lordosis, waddling Trendelenburg gait, firm calf pseudohypertrophy, and classic Gowers maneuver (climbing up his own legs with his hands to stand).',
        'Labs show serum creatine kinase elevated 20-to-100-fold (>10,000 U/L); genetic deletion/duplication testing confirms an out-of-frame X-linked dystrophin gene deletion, and muscle biopsy shows absent dystrophin with fibrofatty replacement.',
        'Frameshift mutations abolish dystrophin, breaking the sarcolemmal link between intracellular F-actin and the extracellular matrix dystroglycan complex so normal muscle contraction tears myocyte membranes.'
      ],
      explanation: 'Absence of functional dystrophin (due to X-linked recessive out-of-frame mutations, unlike partially functional in-frame Becker dystrophy) exposes skeletal and cardiac myocytes to contraction-induced membrane tearing, progressive necrosis, and fibrofatty replacement producing calf pseudohypertrophy.',
      takeawayFact: 'Board Pearl: Boy < 5 years + Gowers sign + calf pseudohypertrophy + sky-high CK + frameshift DMD mutation; dilated cardiomyopathy and respiratory failure are the leading causes of mortality.',
      careNote: 'Daily glucocorticoids (prednisone or deflazacort) prolong ambulation alongside physical therapy, scoliosis monitoring, and proactive cardiac/pulmonary surveillance (ACE inhibitors, nocturnal ventilation).'
    },
    {
      id: 'septic-arthritis',
      name: 'Septic Arthritis',
      difficulty: 'hard',
      aliases: ['infectious monoarthritis', 'suppurative joint infection', 'bacterial joint effusion'],
      bodySystem: 'Bones & Muscles',
      causeType: 'Bacterial',
      contagious: false,
      symptomTags: ['Joint Pain', 'Fever', 'Swelling', 'Chills'],
      patientContext: 'A 24-year-old sexually active man—or an older patient with rheumatoid arthritis—develops acute onset of a single hot, swollen, agonizingly painful knee with high fever.',
      clues: [
        'A 55-year-old man with preexisting rheumatoid arthritis presents with 24 hours of sudden severe pain and swelling of his right knee accompanied by fever and rigors.',
        'Unlike polyarticular osteoarthritis, the flare is confined to a single joint and accompanied by systemic toxicity.',
        'Exam shows temperature 39.0 C, an erythematous, warm, tense knee effusion held in slight flexion, and extreme pain with even 5 degrees of passive joint motion.',
        'Arthrocentesis yields turbid purulent synovial fluid with WBC > 50,000-100,000/mm3 (>90% PMNs), low synovial glucose, Gram-positive cocci in clusters (S. aureus) or intracellular gram-negative diplococci (N. gonorrhoeae in young adults), and zero birefringent crystals.',
        'Hematogenous or direct bacterial invasion into the synovial cavity triggers massive neutrophil elastase and metalloproteinase release that rapidly digests articular cartilage within 24-48 hours.'
      ],
      explanation: 'Because synovium lacks a limiting basement membrane, bacteremia readily seeds the joint space. Bacterial proliferation and intense neutrophilic enzymatic degradation destroy hyaline articular cartilage irreversibly unless drained urgently.',
      takeawayFact: 'Board Pearl: Acute hot monoarthritis + synovial WBC > 50,000/mm3 (>90% neutrophils); S. aureus is #1 overall while N. gonorrhoeae must be covered in sexually active young adults (especially with tenosynovitis/pustules).',
      careNote: 'Perform emergent diagnostic arthrocentesis (never inject steroids into a potentially infected joint), initiate IV antibiotics (vancomycin plus ceftriaxone), and arrange urgent surgical/needle joint drainage.'
    },
    {
      id: 'pseudogout',
      name: 'Pseudogout (CPPD)',
      difficulty: 'hard',
      aliases: ['CPPD', 'calcium pyrophosphate deposition disease', 'chondrocalcinosis arthritis'],
      bodySystem: 'Bones & Muscles',
      causeType: 'Internal / Body Process',
      contagious: false,
      symptomTags: ['Joint Pain', 'Swelling', 'Stiffness', 'Fever'],
      patientContext: 'Two days after parathyroidectomy—or in a 68-year-old patient with hereditary hemochromatosis—acute warm swelling and pain erupt in the right knee.',
      clues: [
        'A 68-year-old man with a history of hemochromatosis and osteoarthritis develops acute pain, warmth, and swelling in his right knee 48 hours after inpatient hip surgery.',
        'The first metatarsophalangeal joint is spared, and serum uric acid is normal.',
        'Exam shows a warm, tender right knee effusion with restricted range of motion and mild low-grade fever.',
        'Knee radiograph shows linear calcifications within the meniscal fibrocartilage and hyaline articular cartilage (chondrocalcinosis); polarized synovial fluid microscopy reveals weakly POSITIVE birefringent, rhomboid-shaped crystals (blue when parallel to the compensator).',
        'Excess extracellular inorganic pyrophosphate complexes with calcium in cartilage matrix, shedding rhomboid crystals into the joint space that activate the NLRP3 inflammasome.'
      ],
      explanation: 'Deposition of calcium pyrophosphate dihydrate crystals in articular fibrocartilage and hyaline cartilage (chondrocalcinosis) triggers acute neutrophilic monoarthritis—most classically in the knee—and warrants screening for underlying hyperparathyroidism, hemochromatosis, or hypomagnesemia in younger patients.',
      takeawayFact: 'Board Pearl: Knee monoarthritis + chondrocalcinosis on X-ray + rhomboid crystals that are weakly POSITIVELY birefringent (blue parallel, yellow perpendicular—opposite of needle-shaped monosodium urate).',
      careNote: 'Rule out septic arthritis via Gram stain/culture first; treat acute flares with intra-articular corticosteroids, NSAIDs, or colchicine, and screen younger patients (<60) for hyperparathyroidism and hemochromatosis.'
    }
  ];

  return {
    HARD_CONDITIONS: HARD_CONDITIONS
  };
});
