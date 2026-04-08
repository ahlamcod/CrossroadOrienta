# 🧭 Crossroad Orienta

## 📌 Overview
Crossroad Orienta is an intelligent orientation system designed to guide individuals in making informed academic and career decisions.  
It combines **psychometric testing**, **cognitive assessment**, and **machine learning** to recommend suitable university majors and career paths.

---

## 🧠 Concept
Traditional orientation systems rely on static questionnaires or human counseling.  
Crossroad Orienta introduces a **data-driven approach** by integrating:

- Personality traits (OCEAN model)
- Cognitive ability
- Mental health indicators
- Behavioral traits (grit)

This enables more **personalized and adaptive recommendations**.

---

## ⚙️ Technical Approach

### 📊 Dataset
The dataset was derived from academic research and transformed into a structured CSV format:

- Dataset: `OCEAN_VS_MAJORS`
- Source:
https://cris.maastrichtuniversity.nl/ws/files/1721890/guid-35072c1d-8b34-471e-94d5-07cbac34189f-ASSET1.0.pdf

---

### 🤖 Machine Learning Model
- Model: **K-Nearest Neighbors (KNN)**
- Distance Metric: **Euclidean Distance**

The model classifies users based on similarity with existing profiles.

---

### 🧮 Feature Engineering

#### Neuroticism Calculation
Neuroticism (N) is derived from Emotional Stability (ES):

N = -ES

This transformation is based on established psychological research:
https://personality-project.org/revelle/syllabi/classreadings/john.pdf

---

### 🔄 Pipeline
1. Data preprocessing  
2. Feature transformation (OCEAN traits)  
3. Model training (KNN)  
4. Prediction of suitable majors  

---

## 🧪 Assessment Modules

The system integrates multiple standardized tests:

- 🧠 **OCEAN Personality Test**
- 🧩 **ICAR Cognitive Ability Test**
- 💬 **PHQ-9 & GAD-7** (mental health screening)
- 🎯 **Grit Scale** (Angela Duckworth)

---

## 📈 Screenshots
Check images folder :)
