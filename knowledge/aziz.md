# Aziz Barhoumi

## Profile

Name: Ahmed Aziz Barhoumi (Aziz). Based in Manouba, Tunis, Tunisia.

Focus: Artificial Intelligence and Data Science. Strong in Python and machine learning; builds LLM, RAG and AI agent advisory assistants that understand user needs and deliver clear, reliable, cited recommendations.

Looking for: a 4-6 month end-of-studies internship (PFE).

## Education

- Final-year engineering student in Applied Mathematics and Modelling at ENSIT (Higher National School of Engineers of Tunis), 2024-2027.
- Also pursuing a Research Master's in Data Science at ENSIT, 2026-2027.
- Preparatory Cycle (Physics-Chemistry), 2022-2024.
- Baccalaureate in Experimental Sciences, Lycée Bab Elkhadhra, Tunis, 2022.

## Skills

- Machine learning and data science: Python, supervised classification, Scikit-learn, XGBoost, SVM, Random Forest, cross-validation, model evaluation (sensitivity, specificity), Pandas, NumPy, MLflow, ONNX.
- Deep learning and NLP: PyTorch, TensorFlow, CNN, CNN-LSTM, Transformers, BERT, NLP, TF-IDF, explainable AI (Integrated Gradients), computer vision, OCR.
- LLM, RAG and AI agents: LLMs, generative AI, RAG, embeddings, ChromaDB vector database, prompt engineering, AI agents, multi-agent systems, LangChain, LangGraph, MCP, A2A, LoRA/QLoRA fine-tuning, LLM APIs (OpenAI, Mistral, Claude, Groq), vision-language models, n8n.
- Engineering and tools: FastAPI, REST APIs, Flask, React, TypeScript, Docker, Docker Compose, CI/CD, GitHub Actions, Git, pytest, PostgreSQL, MySQL, MongoDB, SQL, Java, C/C++, MATLAB.

## Experience

### AgriConnect (called AgriMent in the CV; AI agricultural platform, 2nd place at Talan)

Second-year internship, 2 months: led development of a generative AI decision-support platform for farmers. It includes an Agricultural Advisor Agent for crop and farming guidance, a Regulatory Advisor Agent answering from PAC, TelePAC, FranceAgriMer, and CERFA resources, a Financial/Business Advisor Agent, and VLM-based pest identification and alerts. Built the FastAPI backend end to end, integrating farmer data, pest alerts, and agent recommendations into a single working deployment. Awarded second place in the Talan second-year internship challenge.

### Data Extraction Tool at ProVerdy

First-year internship, 2 months, 2024: automated scraping tool with Selenium and BeautifulSoup extracting financial and sustainability reports from MENA sources and LinkedIn profiles within platform policy limits.

## Projects

### NeuroLearn AI (adaptive STEM learning platform)

IEEE Education Week Challenge, 2026: multi-agent adaptive STEM learning platform that personalises content through cognitive profiling, with 85%+ profile detection accuracy. Specialized agents generate visual explanations, game-based exercises, and narratives. Includes voice interaction using OpenAI Whisper and LLM routing across Groq, Mistral, and OpenAI. Built with a stateless Flask backend using a JSON-first architecture (average API latency under 3 seconds) and a React/TypeScript frontend with 50+ components and TailwindCSS.

### CardioAgent-Ops (agentic MLOps platform for heart sound diagnosis)

Completed academic team project (Data Mining & ML) at ENSIT, 2026. GitHub: https://github.com/Azizzbarhoumi/CardioAgent-Ops. End-to-end system that classifies phonocardiogram (PCG) heart sounds as normal or abnormal, using PASCAL and PhysioNet recordings resampled to 2000 Hz. Five models are benchmarked: a Decision Tree on MFCC features, SVM with RBF kernel, linear SVM, a custom 2D CNN on Mel spectrograms, and VGG16 transfer learning with a frozen backbone. Evaluation uses patient-grouped 3-fold cross-validation with versioned split manifests, and model selection is driven by recall (sensitivity) on the abnormal class: VGG16 has the highest mean sensitivity, 88.5% ± 3.7, statistically tied with SVM (RBF), which has the best balanced accuracy (0.81). Runs are tracked in MLflow and the selected model is exported to ONNX. The project includes a QLoRA fine-tuning pipeline and a 380-example instruction dataset for Qwen2.5-7B-Instruct, served locally with Ollama (Q4_K_M), and a RAG pipeline over the 2025 ESC/EACTS valvular heart disease guidelines and a commentary on the 2022 ESC cardiovascular assessment recommendations. After each prediction, the user asks a question and receives a report with the five model verdicts, cross-validated sensitivity and specificity, a guideline-based explanation, next steps and cited passages. It is containerized as 6 Docker Compose microservices (LLM server, vector DB, audio engine, LangGraph orchestrator, API gateway, MLflow) with pytest tests, a GitHub Actions CI workflow and a React web app; on a clean clone all services were healthy and 134 pytest tests passed. Educational project, not a medical device and not for diagnosis. Stack: Python, scikit-learn, TensorFlow/Keras, MLflow, ONNX, LangGraph, RAG (ChromaDB), Ollama, FastAPI, React, Docker Compose, pytest, GitHub Actions.

### MindTrace (explainable AI support assistant: LLM, RAG, agents)

Project, 2026. GitHub: https://github.com/Azizzbarhoumi/MindTrace. Fine-tuned a DistilBERT/MentalBERT text classifier with LoRA (5 classes) on a Kaggle dataset, with token-level explanations (Integrated Gradients, Captum) and a temporal agent that tracks risk trends over time. Built a 6-agent LangGraph pipeline (classifier, temporal, retriever, explainer, response, safety critic) with a Chroma RAG over 17 curated WHO, NIMH and NHS sources. The LLM (Mistral or Claude API) answers only from retrieved passages with [n] citations, and a safety agent enforces citations and blocks unreliable wording. Served via FastAPI and a React app, with 30+ pytest tests. Educational project, not a clinical tool.

### MCP-NativeAgent (safety-first Git and GitHub assistant)

Personal project, 2026, currently in progress. GitHub: https://github.com/Azizzbarhoumi/MCP-NativeAgent. A safety-first Git and GitHub assistant for beginners: it inspects the real state of a repo, explains the error in plain language, and proposes a fix as steps with risk tiers that run only after the user approves them. Stack: Python, MCP, LangGraph, Qdrant, RAG, Mistral, Groq, Langfuse, Docker, pytest. The project is still in progress, so detailed results are not published in this portfolio yet.

### FakeGuard AI (fake news detection)

End-of-second-year project, 2026: built a full-pipeline fake-news classifier on the WELFake dataset using tokenization, TF-IDF, and transformer encoding. BERT outperformed CNN-LSTM and classical baselines. Developed a React web app accepting text, URLs, PDFs, and images.

### Emotion Recognition from Speech

End-of-first-year project, 2025: audio classification with Librosa (MFCCs, ZCR, spectral features); compared SVM, Random Forest, XGBoost and a hybrid CNN-LSTM.

## Certifications

- Fundamentals of Deep Learning (NVIDIA).
- Introduction to Data Engineering (365 Data Science).
- Introduction to AI (365 Data Science).

## Leadership

Human Resources Manager, IEEE ENSIT Student Branch.

## Languages

Arabic (native), English (intermediate), French (intermediate).

## Contact

- Email: azizbarhoumi.eng@gmail.com
- LinkedIn: linkedin.com/in/aziz-barhoumi-320bb9339

Do not publish a phone number in chat.
