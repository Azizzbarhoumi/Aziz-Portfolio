export type ProjectLinkSet = {
  githubUrl?: string;
  demoUrl?: string;
  caseStudyUrl?: string;
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectLocalized = {
  title?: string;
  subtitle?: string;
  summary?: string;
  problem?: string;
  built?: string[];
  result?: string;
  category?: string;
  myRole?: string;
  interfaceLanguageNote?: string;
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  year: string;
  summary: string;
  problem: string;
  built: string[];
  result: string;
  category: string;
  status: "Case study" | "Summary only";
  /** Shown as an "In progress" badge next to the status. */
  inProgress?: boolean;
  technologies: string[];
  myRole?: string;
  screenshots?: ProjectScreenshot[];
  interfaceLanguageNote?: string;
  links: ProjectLinkSet;
  fr?: ProjectLocalized;
};

export const AGRI_PROJECT_NAME = "AgriConnect";

export const projects: Project[] = [
  {
    slug: "agriconnect",
    number: "01",
    title: AGRI_PROJECT_NAME,
    subtitle: "AI agricultural decision-support platform",
    year: "2026",
    summary: "An AI platform bringing farmer assistance, pest detection, and agricultural regulatory knowledge together in a deployed application.",
    problem: "Farmers need practical support across crop decisions, pest alerts, and regulatory questions.",
    built: [
      "Built the FastAPI backend end to end, including farmer data management.",
      "Integrated LLM-based assistance, VLM pest detection, pest alerts, and AI-driven recommendations.",
      "Connected a regulatory knowledge base covering PAC, TelePAC, FranceAgriMer, and CERFA resources.",
    ],
    result: "Working web application deployed; awarded second place in the Talan internship challenge.",
    category: "AI platform",
    status: "Case study",
    myRole: "Lead Backend & AI Integration Engineer — developed the FastAPI backend end-to-end, integrated multi-agent workflows, VLM pest detection, and RAG knowledge base.",
    technologies: ["FastAPI", "LLM", "VLM", "RAG"],
    screenshots: [
      { src: "/images/projects/agriconnect-landingpage.png", alt: "AgriConnect web app landing page", caption: "Web application · landing page" },
      { src: "/images/projects/agriconnect-features.png", alt: "AgriConnect's four-step agricultural assistance journey", caption: "Product workflow · four AI-assisted steps" },
      { src: "/images/projects/agriconnect-mobile.png", alt: "AgriConnect mobile app pest detection screen", caption: "Mobile application · pest detection" },
      { src: "/images/projects/agriconnect-mobile-result.png", alt: "AgriConnect mobile app result with green stink bug identification and risk assessment", caption: "Mobile application · pest identification result" },
    ],
    interfaceLanguageNote: "Interface shown in French, the product's target-market language.",
    links: {
      githubUrl: "https://github.com/Boug-Mariem/Coccinelle",
      demoUrl: "https://agriconnect.mariemboughizene99.workers.dev/",
    },
    fr: {
      title: "AgriConnect (AgriMent)",
      subtitle: "Plateforme d’IA agricole multi-agents pour exploitants",
      summary: "Plateforme d’aide à la décision en IA générative réunissant conseil cultural, identification visuelle de ravageurs et conformité réglementaire.",
      problem: "Les agriculteurs ont besoin d'un accompagnement unifié pour leurs choix culturaux, le suivi des ravageurs et le respect des réglementations complexes.",
      built: [
        "Développement du backend FastAPI de bout en bout et gestion des données d'exploitation.",
        "Intégration d'agents conseillers LLM spécialisés (agricole, réglementaire, financier).",
        "Composant VLM pour l'identification des nuisibles à partir de photos et envoi d'alertes ciblées.",
        "Connexion d'une base RAG réglementaire exhaustive (PAC, TelePAC, FranceAgriMer, CERFA).",
      ],
      result: "Application web opérationnelle déployée ; 2e place au challenge de stage de 2e année chez Talan.",
      category: "Plateforme IA",
      myRole: "Lead Backend & Intégration IA — pilotage du développement backend FastAPI de bout en bout, intégration des agents conseillers LLM, du composant VLM et de la base RAG réglementaire.",
      interfaceLanguageNote: "Interface présentée en français, langue du marché cible de la solution.",
    },
  },
  {
    slug: "neurolearn-ai",
    number: "02",
    title: "NeuroLearn AI",
    subtitle: "Multi-agent personalised learning platform · IEEE Education Week Challenge 2026",
    year: "2026",
    summary: "A multi-provider learning platform that personalizes STEM content through cognitive profiling, content generation, and speech processing.",
    problem: "STEM learners benefit from learning content adapted to their cognitive profiles.",
    built: [
      "Designed a stateless Flask backend with a JSON-first architecture.",
      "Built a React and TypeScript frontend with more than 50 components.",
      "Integrated Groq, Mistral, and OpenAI Whisper for content and speech workflows.",
    ],
    result: "Reported 85%+ profile detection accuracy and average API latency under 3 seconds.",
    category: "Web app",
    status: "Case study",
    myRole: "Lead Backend & Multi-Agent Architect — designed the stateless Flask JSON-first backend (<3s latency), cognitive profiling engine (85%+ accuracy), and dynamic LLM routing across Groq, Mistral, and Whisper.",
    technologies: ["Flask", "React", "TypeScript", "Groq", "Mistral", "Whisper"],
    screenshots: [
      { src: "/images/projects/neurolearn.png", alt: "NeuroLearn AI adaptive learning dashboard showing learner cognitive profile, progress, personalized plan, and learning tools", caption: "Adaptive learning dashboard" },
    ],
    links: { githubUrl: "https://github.com/Azizzbarhoumi/NEUROLEARN-AI" },
    fr: {
      title: "NeuroLearn AI",
      subtitle: "Plateforme d’apprentissage adaptatif STEM multi-agents",
      summary: "Plateforme d'apprentissage adaptatif en IA générative personnalisant les contenus STEM selon le profil cognitif de l'apprenant, avec agents spécialisés et interaction vocale.",
      problem: "L'apprentissage des matières scientifiques (STEM) nécessite des supports personnalisés et interactifs adaptés aux différents modes cognitifs.",
      built: [
        "Conception d'un backend Flask stateless à architecture JSON-first (latence moyenne < 3 secondes).",
        "Développement d'un frontend React & TypeScript composé de plus de 50 composants modulaires.",
        "Création d'agents d'apprentissage dédiés (Agent Visuel, Game Zone, Agent Narratif).",
        "Intégration et routage multi-fournisseurs : Groq, Mistral et interaction vocale avec OpenAI Whisper.",
      ],
      result: "Précision de détection du profil cognitif supérieure à 85% ; primé à l'IEEE Education Week Challenge 2026.",
      category: "Application web IA",
      myRole: "Lead Backend & Architecte Multi-Agents — conception du backend Flask stateless JSON-first (<3s de latence), moteur de profilage cognitif (>85% de précision) et routage dynamique LLM/vocal (Groq, Mistral, Whisper).",
    },
  },
  {
    slug: "cardioagent-ops",
    number: "03",
    title: "CardioAgent-Ops",
    subtitle: "Heart-sound classification and clinical-report platform · academic project, ENSIT",
    year: "2026",
    summary: "An end-to-end system that classifies phonocardiogram (PCG) heart sounds as normal or abnormal with five independent models, then answers the user's question with a guideline-based report generated by a local LLM with RAG.",
    problem: "Abnormal heart sounds must be flagged reliably, so models have to be compared fairly and the whole pipeline has to be reproducible, containerized and explainable.",
    built: [
      "Built an end-to-end heart-sound (PCG) classifier on PASCAL and PhysioNet data, benchmarking Decision Tree, SVM (linear and RBF), a custom CNN and VGG16 transfer learning under patient-grouped 3-fold cross-validation (VGG16 highest mean sensitivity: 88.5% ± 3.7, statistically tied with SVM (RBF)), with MLflow tracking and ONNX export.",
      "Built a QLoRA fine-tuning pipeline and a 380-example instruction dataset for Qwen2.5-7B-Instruct, served locally with Ollama (Q4_K_M), and a RAG pipeline over the 2025 ESC/EACTS valvular heart disease guidelines and a commentary on the 2022 ESC cardiovascular assessment recommendations: after each prediction, the user asks a question and receives a report with the five model verdicts, cross-validated sensitivity/specificity, a guideline-based explanation, next steps and cited passages.",
      "Containerized as 6 Docker Compose microservices (LLM server, vector DB, audio engine, LangGraph orchestrator, API gateway, MLflow) with pytest, a GitHub Actions CI workflow and a React web app.",
    ],
    result: "Completed and verified on a clean clone: all services healthy and 134 pytest tests passing. Educational project. Not a medical device and not for diagnosis.",
    category: "Agentic MLOps · Healthcare AI",
    status: "Case study",
    myRole: "Team project: I built [TO FILL: my parts]; [TO FILL: teammate name or \"a teammate\"] built the RAG and the LLM fine-tuning.",
    technologies: ["Python", "scikit-learn", "TensorFlow/Keras", "MLflow", "ONNX", "LangGraph", "RAG (ChromaDB)", "Ollama", "FastAPI", "React", "Docker Compose", "pytest", "GitHub Actions"],
    screenshots: [
      { src: "/images/projects/cardioagent-ops-analysis.webp", alt: "CardioAgent-Ops analysis of a PhysioNet recording: PCG waveform, Mel spectrogram and the five model results with scores and thresholds", caption: "Analysis · waveform, spectrogram and five independent model results" },
      { src: "/images/projects/cardioagent-ops-benchmark.webp", alt: "CardioAgent-Ops benchmark page comparing recall, specificity and balanced accuracy of the five models over patient-grouped 3-fold cross-validation", caption: "Benchmark · patient-grouped 3-fold cross-validation" },
      { src: "/images/projects/cardioagent-ops-mlflow.webp", alt: "MLflow audio_benchmark experiment listing training runs for VGG16, CNN, decision tree and SVM models", caption: "MLflow · audio_benchmark experiment runs" },
      { src: "/images/projects/cardioagent-ops-explain-report.webp", alt: "CardioAgent-Ops explain report listing the five model results, a guideline-based summary, suggested next steps and cited ESC guideline passages", caption: "Explain report · local LLM with RAG over ESC guidelines" },
    ],
    links: { githubUrl: "https://github.com/Azizzbarhoumi/CardioAgent-Ops" },
    fr: {
      title: "CardioAgent-Ops",
      subtitle: "Plateforme de classification des bruits cardiaques et de rapports cliniques · projet académique, ENSIT",
      summary: "Système de bout en bout qui classe les bruits cardiaques (phonocardiogrammes, PCG) comme normaux ou anormaux avec cinq modèles indépendants, puis répond à la question de l'utilisateur par un rapport fondé sur les recommandations, généré par un LLM local avec RAG.",
      problem: "Les bruits cardiaques anormaux doivent être détectés de façon fiable : les modèles doivent être comparés équitablement et tout le pipeline doit être reproductible, conteneurisé et explicable.",
      built: [
        "Classifieur de bruits cardiaques (PCG) de bout en bout sur les données PASCAL et PhysioNet, avec un benchmark arbre de décision, SVM (linéaire et RBF), CNN personnalisé et transfert VGG16 en validation croisée à 3 plis groupée par patient (VGG16 : meilleure sensibilité moyenne, 88,5 % ± 3,7, statistiquement à égalité avec le SVM RBF), suivi MLflow et export ONNX.",
        "Pipeline de fine-tuning QLoRA et jeu de 380 instructions pour Qwen2.5-7B-Instruct, servi localement avec Ollama (Q4_K_M), et pipeline RAG sur les recommandations ESC/EACTS 2025 sur les valvulopathies et un commentaire des recommandations ESC 2022 sur l'évaluation cardiovasculaire : après chaque prédiction, l'utilisateur pose une question et reçoit un rapport avec les cinq verdicts des modèles, la sensibilité et la spécificité en validation croisée, une explication fondée sur les recommandations, les prochaines étapes et les passages cités.",
        "Conteneurisé en 6 microservices Docker Compose (serveur LLM, base vectorielle, moteur audio, orchestrateur LangGraph, passerelle API, MLflow), avec pytest, un workflow CI GitHub Actions et une application web React.",
      ],
      result: "Projet terminé et vérifié sur un clone propre : tous les services opérationnels et 134 tests pytest réussis. Projet pédagogique. Ce n'est pas un dispositif médical et il ne sert pas au diagnostic.",
      category: "MLOps agentique · IA santé",
      myRole: "Projet d'équipe : j'ai réalisé [À COMPLÉTER : mes parties] ; [À COMPLÉTER : nom du coéquipier ou « un coéquipier »] a réalisé le RAG et le fine-tuning du LLM.",
    },
  },
  {
    slug: "mcp-nativeagent",
    number: "04",
    title: "MCP-NativeAgent",
    subtitle: "Safety-first Git and GitHub assistant for beginners",
    year: "2026",
    summary: "A safety-first Git and GitHub assistant for beginners. It inspects the real state of a repo, explains the error in plain language, and proposes a fix as steps with risk tiers that run only after the user approves them.",
    problem: "Beginners get stuck on Git errors and can make things worse by running commands they don't understand, so fixes have to be explained, risk-rated and approved before anything runs.",
    built: [
      "Local git tool built on MCP with typed operations (no raw shell), risk tiers (safe / recoverable / dangerous / blocked), HMAC approval tokens bound to the exact command and repo state, and automatic backups before dangerous steps.",
      "Hardened against hostile repos: hooks, fsmonitor, filters, credential helpers and aliases are refused or disabled; paths are locked to an allowed folder.",
      "Reproducible benchmark of 8 script-built broken repos (merge conflict, rejected push, detached HEAD, wrong-branch commit, pushed bad commit, committed .env, missing upstream, HTTPS auth), graded by a state check on the final repo plus a separate judge model.",
      "Hybrid RAG (Qdrant, dense + BM25 with RRF) over the official Git/GitHub docs, with a groundedness checker: 29% baseline → 77%.",
    ],
    result: "Results so far: 75% right diagnosis and 75% right fix with 1/24 unsafe suggestions, versus 71% / 62% / 4/24 without the safety review. The grader catches the beginner mistake in 7/7 scenarios.",
    category: "Agentic AI · Developer tools",
    status: "Case study",
    inProgress: true,
    myRole: "AI Engineer — designed the MCP git tool and its safety layer, the broken-repo benchmark and grading, and the hybrid RAG over the Git/GitHub docs.",
    technologies: ["Python", "MCP", "LangGraph", "Qdrant", "RAG", "Mistral", "Groq", "Langfuse", "Docker", "pytest"],
    screenshots: [
      { src: "/images/projects/mcp-nativeagent-graph.webp", alt: "MCP-NativeAgent GraphRAG knowledge graph of the Git and GitHub documentation", caption: "GraphRAG · knowledge graph of the Git/GitHub docs" },
    ],
    links: { githubUrl: "https://github.com/Azizzbarhoumi/MCP-NativeAgent" },
    fr: {
      title: "MCP-NativeAgent",
      subtitle: "Assistant Git et GitHub axé sécurité pour débutants",
      summary: "Assistant Git et GitHub axé sécurité pour les débutants. Il inspecte l'état réel du dépôt, explique l'erreur en langage simple et propose une correction en étapes classées par niveau de risque, exécutées seulement après validation de l'utilisateur.",
      problem: "Les débutants se retrouvent bloqués sur des erreurs Git et peuvent aggraver la situation avec des commandes qu'ils ne comprennent pas : chaque correction doit être expliquée, évaluée en risque et approuvée avant exécution.",
      built: [
        "Outil git local basé sur MCP avec opérations typées (aucun shell brut), niveaux de risque (sûr / récupérable / dangereux / bloqué), jetons d'approbation HMAC liés à la commande exacte et à l'état du dépôt, et sauvegardes automatiques avant les étapes dangereuses.",
        "Protégé contre les dépôts hostiles : hooks, fsmonitor, filtres, credential helpers et alias sont refusés ou désactivés ; les chemins sont verrouillés sur un dossier autorisé.",
        "Benchmark reproductible de 8 dépôts cassés générés par script (conflit de merge, push rejeté, HEAD détachée, commit sur la mauvaise branche, mauvais commit poussé, .env commité, upstream manquant, authentification HTTPS), évalué par une vérification d'état du dépôt final et un modèle juge séparé.",
        "RAG hybride (Qdrant, dense + BM25 avec RRF) sur la documentation officielle Git/GitHub, avec un vérificateur d'ancrage : de 29 % (baseline) à 77 %.",
      ],
      result: "Résultats à ce jour : 75 % de bons diagnostics et 75 % de bonnes corrections avec 1/24 suggestion dangereuse, contre 71 % / 62 % / 4/24 sans la revue de sécurité. L'évaluateur détecte l'erreur de débutant dans 7/7 scénarios.",
      category: "IA agentique · Outils développeur",
      myRole: "Ingénieur IA — conception de l'outil git MCP et de sa couche de sécurité, du benchmark de dépôts cassés et de son évaluation, et du RAG hybride sur la documentation Git/GitHub.",
    },
  },
  {
    slug: "mindtrace",
    number: "04",
    title: "MindTrace",
    subtitle: "Explainable AI support assistant (LLM, RAG, agents)",
    year: "2026",
    summary: "An explainable support assistant that classifies text, tracks risk trends over time and answers only from curated, cited health sources.",
    problem: "A support assistant has to be transparent about why it flags a message and must never give unreliable or uncited advice.",
    built: [
      "Fine-tuned a DistilBERT/MentalBERT text classifier with LoRA (5 classes) on a Kaggle dataset, with token-level explanations (Integrated Gradients, Captum) and a temporal agent that tracks risk trends over time.",
      "Built a 6-agent LangGraph pipeline (classifier, temporal, retriever, explainer, response, safety critic) with a Chroma RAG over 17 curated WHO/NIMH/NHS sources.",
      "The LLM (Mistral or Claude API) answers only from retrieved passages with [n] citations, and a safety agent enforces citations and blocks unreliable wording; served via FastAPI and a React app.",
    ],
    result: "Working pipeline covered by 30+ pytest tests. Educational project, not a clinical tool.",
    category: "Explainable AI · LLM & RAG",
    status: "Case study",
    technologies: ["Python", "LoRA", "DistilBERT / MentalBERT", "Captum", "LangGraph", "ChromaDB", "Mistral / Claude API", "FastAPI", "React", "pytest"],
    screenshots: [
      { src: "/images/projects/mindtrace-depression.png", alt: "MindTrace entry analysis highlighting the words that pushed the MentalBERT model toward Depression, 88.7%, with scores for the other four classes", caption: "Entry analysis · token-level explanations, closest match Depression" },
      { src: "/images/projects/mindtrace-stress.png", alt: "MindTrace entry analysis highlighting words such as anger and furious that pushed the model toward Stress, 60.3%, with Depression second", caption: "Entry analysis · closest match Stress, Depression second" },
    ],
    links: { githubUrl: "https://github.com/Azizzbarhoumi/MindTrace" },
    fr: {
      title: "MindTrace",
      subtitle: "Assistant de soutien à IA explicable (LLM, RAG, agents)",
      summary: "Assistant de soutien explicable qui classe des textes, suit l’évolution du risque dans le temps et répond uniquement à partir de sources de santé sélectionnées et citées.",
      problem: "Un assistant de soutien doit expliquer pourquoi il signale un message et ne jamais donner de conseil non fiable ou non sourcé.",
      built: [
        "Fine-tuning LoRA d’un classifieur DistilBERT/MentalBERT (5 classes) sur un jeu Kaggle, avec explications au niveau des tokens (Integrated Gradients, Captum) et un agent temporel qui suit l’évolution du risque.",
        "Pipeline LangGraph à 6 agents (classifieur, temporel, retriever, explicateur, réponse, critique de sécurité) avec un RAG Chroma sur 17 sources OMS/NIMH/NHS sélectionnées.",
        "Le LLM (API Mistral ou Claude) répond uniquement à partir des passages retrouvés avec citations [n], et un agent de sécurité impose les citations et bloque les formulations non fiables ; servi via FastAPI et une application React.",
      ],
      result: "Pipeline fonctionnel couvert par plus de 30 tests pytest. Projet pédagogique, pas un outil clinique.",
      category: "IA explicable · LLM & RAG",
    },
  },
  {
    slug: "fakeguard-ai",
    number: "04",
    title: "FakeGuard AI",
    subtitle: "Fake news detection system",
    year: "2026",
    summary: "A fake-news classification pipeline and web app that accepts text, URLs, PDFs, and images.",
    problem: "Readers need a way to assess news content supplied in more than one format.",
    built: [
      "Created a classification pipeline on the WELFake dataset, from tokenization and TF-IDF through transformer encoding.",
      "Compared BERT with CNN-LSTM and classical baselines.",
      "Built a React web app for text, URL, PDF, and image inputs.",
    ],
    result: "BERT outperformed the CNN-LSTM and classical baselines in the reported evaluation.",
    category: "NLP / ML web app",
    status: "Case study",
    myRole: "Full-Stack ML Engineer — built end-to-end classification pipeline comparing BERT against CNN-LSTM & baselines on WELFake, and developed multi-format React web application.",
    technologies: ["NLP", "BERT", "React", "WELFake"],
    screenshots: [
      { src: "/images/projects/fakeguard-landingpage.png", alt: "FakeGuard AI project landing page", caption: "Web application · landing page" },
      { src: "/images/projects/fakeguard-features.png", alt: "FakeGuard AI multi-format analyzer interface", caption: "Product interface · multi-format analyzer" },
    ],
    links: { githubUrl: "https://github.com/Azizzbarhoumi/PFA" },
    fr: {
      title: "FakeGuard AI",
      subtitle: "Système de détection de fausses informations multi-formats",
      summary: "Pipeline de classification de fake news et application web acceptant des entrées textuelles, URLs, documents PDF et images.",
      problem: "Les lecteurs ont besoin d'un outil fiable pour vérifier la véracité des informations diffusées sous des formats multiples et hétérogènes.",
      built: [
        "Pipeline complet de classification sur le jeu de données WELFake (tokenisation, TF-IDF, encodage transformers).",
        "Évaluation comparative rigoureuse de BERT face à des architectures CNN-LSTM et modèles classiques.",
        "Application web React intuitive prenant en charge le texte brut, les liens URL, les PDFs et les images.",
      ],
      result: "BERT a surpassé le CNN-LSTM et les baselines classiques ; projet de fin de 2e année (2026).",
      category: "NLP / Web app ML",
      myRole: "Ingénieur ML Full-Stack — développement du pipeline de classification de bout en bout (BERT vs CNN-LSTM sur WELFake) et création de l'application web React.",
    },
  },
  {
    slug: "emotion-recognition-speech",
    number: "05",
    title: "Emotion Recognition from Speech",
    subtitle: "Audio classification pipeline",
    year: "2025",
    summary: "An audio classification study comparing classical machine-learning models with a hybrid neural architecture.",
    problem: "Explore speech audio features and compare approaches for emotion classification.",
    built: [
      "Extracted MFCC, zero-crossing-rate, and spectral features with Librosa.",
      "Trained and compared SVM, Random Forest, and XGBoost models.",
      "Evaluated a hybrid CNN-LSTM architecture.",
    ],
    result: "Academic project; comparative evaluation across classical and hybrid models.",
    category: "Machine learning (audio)",
    status: "Case study",
    myRole: "Audio ML Researcher & Developer — extracted acoustic features with Librosa (MFCC, ZCR, spectral) and benchmarked SVM, Random Forest, XGBoost against a hybrid CNN-LSTM.",
    technologies: ["Librosa", "MFCC", "SVM", "Random Forest", "XGBoost", "CNN-LSTM"],
    links: { githubUrl: "https://github.com/Azizzbarhoumi" },
    fr: {
      title: "Reconnaissance des Émotions par la Parole",
      subtitle: "Pipeline de classification audio & deep learning",
      summary: "Étude comparative de modèles de machine learning et d'une architecture neuronale hybride CNN-LSTM pour classifier les états émotionnels dans la voix.",
      problem: "Extraire des représentations acoustiques discriminantes et classifier précisément les émotions à partir de signaux audio de parole.",
      built: [
        "Extraction de coefficients MFCC, taux de passage par zéro (ZCR) et caractéristiques spectrales via Librosa.",
        "Entraînement et benchmark de classifieurs classiques : SVM, Random Forest, XGBoost.",
        "Conception et évaluation d'une architecture hybride deep learning CNN-LSTM.",
      ],
      result: "Projet académique de fin de 1re année (2025) ; benchmark complet et analyse comparative des performances.",
      category: "Machine Learning (Audio)",
      myRole: "Développeur & Chercheur ML Audio — extraction de descripteurs audio avec Librosa (MFCC, ZCR, spectre) et évaluation comparative de modèles classiques face à un CNN-LSTM hybride.",
    },
  },
  {
    slug: "proverdy-data-extraction",
    number: "06",
    title: "Data Extraction Tool",
    subtitle: "ProVerdy · automated research workflow",
    year: "2024",
    summary: "An automated tool for collecting financial and sustainability reports from MENA sources and LinkedIn profiles within platform policy limits.",
    problem: "Research across specified sources involved repeated collection of reports and profile information.",
    built: [
      "Automated source collection with Selenium.",
      "Parsed web content with BeautifulSoup.",
      "Focused extraction on MENA financial and sustainability reports and LinkedIn profiles.",
    ],
    result: "Automation tool completed during a two-month first-year internship.",
    category: "Data tool",
    status: "Case study",
    myRole: "Data Extraction Intern — developed automated scraping tool with Selenium and BeautifulSoup for MENA financial/sustainability reports and LinkedIn profiles.",
    technologies: ["Python", "Selenium", "BeautifulSoup"],
    links: { githubUrl: "https://github.com/Azizzbarhoumi" },
    fr: {
      title: "Outil d'Extraction de Données",
      subtitle: "ProVerdy · automatisation de la recherche documentaire",
      summary: "Outil automatisé de collecte et d'analyse de rapports financiers et de durabilité (RSE/ESG) sur des sources de la région MENA et LinkedIn.",
      problem: "La collecte manuelle répétée de rapports d'activité et de profils professionnels représentait une perte de temps considérable pour les analystes.",
      built: [
        "Automatisation complète de la collecte de données web via Selenium.",
        "Parsing et structuration des contenus HTML avec BeautifulSoup.",
        "Extraction ciblée de rapports MENA et profils LinkedIn dans le respect des politiques de plateforme.",
      ],
      result: "Outil d'automatisation déployé et livré au terme d'un stage de 2 mois (2024).",
      category: "Outil Data",
      myRole: "Stagiaire Extraction de Données — développement d'outils de scraping automatisés avec Selenium et BeautifulSoup pour l'extraction de rapports financiers et ESG.",
    },
  },
];

const featuredProjectOrder = [
  "agriconnect",
  "neurolearn-ai",
  "cardioagent-ops",
  "mindtrace",
  "mcp-nativeagent",
  "fakeguard-ai",
  "emotion-recognition-speech",
  "proverdy-data-extraction",
];

projects.sort((a, b) => featuredProjectOrder.indexOf(a.slug) - featuredProjectOrder.indexOf(b.slug));
projects.forEach((project, index) => { project.number = String(index + 1).padStart(2, "0"); });

export function getLocalizedProject(project: Project, lang: "en" | "fr"): Project {
  if (lang !== "fr" || !project.fr) return project;
  return {
    ...project,
    title: project.fr.title ?? project.title,
    subtitle: project.fr.subtitle ?? project.subtitle,
    summary: project.fr.summary ?? project.summary,
    problem: project.fr.problem ?? project.problem,
    built: project.fr.built ?? project.built,
    result: project.fr.result ?? project.result,
    category: project.fr.category ?? project.category,
    myRole: project.fr.myRole ?? project.myRole,
    interfaceLanguageNote: project.fr.interfaceLanguageNote ?? project.interfaceLanguageNote,
  };
}
