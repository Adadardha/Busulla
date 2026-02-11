# Career Orientation Chatbot - Development Prompt

## Project Overview
Build a professional career orientation web application **IN ALBANIAN LANGUAGE** that assesses users through a 10-question quiz, uses a custom-trained ML model to predict the best-fit career from 100+ specific roles, and provides interview practice tailored to the matched career.

## ⚠️ CRITICAL REQUIREMENTS
- **LANGUAGE:** Entire application MUST be in Albanian (UI, questions, results, resources)
- **TIMELINE:** Complete in 1.5 weeks maximum (10-11 days)
- **ML ACCURACY:** Target 90%+ precision on career predictions
- **FAST DEPLOYMENT:** Use pre-built components and rapid development tools

---

## 🚀 ULTRA-FAST START GUIDE (Do This First!)

### Immediate Setup (Hour 1)
```bash
# Frontend
npx create-next-app@latest career-chatbot --typescript --tailwind --app
cd career-chatbot
npm install framer-motion @react-three/fiber @react-three/drei three gsap

# Backend (separate terminal)
pip install fastapi uvicorn tensorflow scikit-learn transformers supabase
```

### Get 3D Compass (Hour 1-2)
- Option 1: Download from Sketchfab (search "compass 3D model free")
- Option 2: Use Three.js to create programmatically
- Save as `/public/models/compass.glb`

### Albanian Content (Hour 2-3)
- Use ChatGPT/Claude to translate this template:
  - 10 quiz questions
  - 100 career names
  - UI labels
- Save to `/lib/i18n.ts`

### ML Model Quick Start (Day 1-2)
- Don't train from scratch! Fine-tune pre-trained model
- Use Hugging Face `bert-base-multilingual-cased` for Albanian text
- Ensemble: Random Forest (fast) + Neural Network (accurate) = 90%+

---

## Tech Stack (Recommended for Best Performance)

### Frontend
- **Next.js 14+** (App Router) with TypeScript
- **React 18+** for UI components
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Three.js (React Three Fiber)** for 3D models and spinning compass logo
- **GSAP** for advanced scroll animations

### Backend
- **Python (FastAPI)** for API server
- **scikit-learn** + **TensorFlow/PyTorch** for ML model
- **PostgreSQL** for user data and progress tracking
- **Redis** for session management and caching

### Authentication
- **NextAuth.js** or **Clerk** for user accounts

### Deployment
- **Vercel** for Next.js frontend
- **Railway** or **Render** for Python backend
- **Supabase** or **Neon** for PostgreSQL database

---

## Core Features & Requirements

### 1. Quiz System (10 Questions)
**Assessment Categories:**
- Personality traits (Big Five model)
- Skills & aptitudes (logical, creative, analytical, interpersonal)
- Interests & passions (RIASEC model: Realistic, Investigative, Artistic, Social, Enterprising, Conventional)
- Work environment preferences (remote, team-based, fast-paced, structured)
- Values & motivations (impact, stability, innovation, autonomy)
- Educational background and learning style

**Question Types:**
- Multiple choice (1-5 Likert scale)
- Ranking preferences
- Scenario-based situational questions
- Skills self-assessment
- **CUSTOM TEXT INPUT:** Each question MUST have an option "Tjetër (shkruaj vetë)" (Other - write yourself) where users can type their own answer if the alternatives don't fit them

**User Experience:**
- Clean, distraction-free interface
- Progress indicator (1/10, 2/10, etc.)
- Ability to go back and change answers
- Auto-save progress for logged-in users
- **ALL TEXT IN ALBANIAN**

### 2. Machine Learning Model

**Model Architecture:**
- Custom neural network trained from scratch
- Input: Variable-dimensional feature vector (handles both multiple choice AND free-text responses via NLP embedding)
- Output: Probability distribution across 100+ career categories
- **High accuracy target: 90%+ precision (non-negotiable)**
- Use ensemble methods if needed (Random Forest + Neural Network hybrid)

**Training Data:**
- Use O*NET database for career classifications
- Combine with career assessment datasets (Holland Codes, Myers-Briggs career correlations)
- Synthetic data generation if needed to balance classes
- Minimum 10,000+ training samples
- **Albanian language career data** (translate if necessary using GPT-4)
- **NLP Model for custom text:** Use multilingual BERT or similar to encode Albanian free-text responses into feature vectors

**Model Features:**
- Multi-class classification
- Confidence scores for each prediction
- Top-3 career recommendations with percentages
- Feature importance analysis (which answers influenced the result most)

**Implementation:**
- Train using TensorFlow/Keras or PyTorch
- Export model to TensorFlow.js for client-side inference OR serve via FastAPI endpoint
- Model versioning and A/B testing capability

### 3. Career Results Page

**Display Components:**
- **Primary Career Match** with confidence percentage
- **Top 3 Alternatives** with match percentages
- **Detailed Analysis:**
  - Why this career fits (personality alignment, skills match)
  - Key strengths for this role
  - Areas for development
  - Day-in-the-life description
  - Salary ranges and job outlook
  - Required education/certifications
  
- **Personalized Learning Path:**
  - Recommended courses (Coursera, edX, YouTube)
  - Books and resources
  - Professional certifications
  - Networking communities
  - Timeline to career readiness (6 months, 1 year, 2+ years)

- **Next Steps:**
  - Skills to develop immediately
  - Portfolio projects to build
  - Companies hiring in this field
  - Button to start interview practice

### 4. Interview Practice System

**Career-Specific Interview Types:**

For **Technical Roles** (Software Engineer, Data Scientist, etc.):
- LeetCode-style coding challenges (Easy → Medium → Hard progression)
- System design questions
- Algorithm & data structure problems
- Live code editor with test cases
- Time limits and scoring

For **Creative Roles** (Designer, Writer, Marketing):
- Portfolio review prompts
- Case study challenges
- Creative problem-solving scenarios
- Timed design/writing exercises

For **Business Roles** (Management, Consulting, Sales):
- Behavioral questions (STAR method)
- Case study analysis
- Situational judgment tests
- Role-play scenarios

For **Healthcare/Service Roles**:
- Patient/client interaction scenarios
- Ethical dilemma questions
- Technical knowledge assessments

**Interview Features:**
- Difficulty progression (unlock harder questions after passing easier ones)
- Real-time feedback and scoring
- Sample answers and evaluation rubrics
- Timer and pressure simulation
- Track interview performance over time
- Generate personalized study plan based on weak areas

### 5. Chatbot Feature (Always Available)

**Functionality:**
- Floating chat button accessible from any page
- Ask questions about:
  - Career advice and guidance
  - Understanding quiz results
  - Clarifying career paths
  - Interview preparation tips
  - Learning resources
  
**Implementation:**
- Use GPT-4 API or Claude API
- Context-aware (knows user's quiz results and matched career)
- Conversational and supportive tone
- Can suggest retaking quiz or trying different career paths

### 6. UI/UX Design - Advanced Animations & 3D Elements

**Spinning Compass Logo:**
- **3D animated compass** as main brand logo
- Rendered using React Three Fiber (Three.js)
- Smooth rotation animation (perpetual slow spin)
- Interactive: speeds up on hover, points to user's career direction after quiz completion
- Metallic/gold material with realistic lighting
- Appears on: landing page, loading screens, navbar

**3D Models & Elements:**
- **Career visualization:** 3D objects representing different career fields (laptop for tech, stethoscope for medicine, etc.)
- **Results page:** 3D career icon that rotates into view
- **Background:** Subtle 3D particles or geometric shapes floating
- **Loading states:** 3D spinning objects instead of flat loaders
- **Interview section:** 3D props related to the career field

**Visual Style: Minimalist/Brutalist (Career Dreamer Inspired) + Modern 3D**
- Clean, high-contrast design
- Strategic use of negative space
- Sans-serif typography (Inter, Space Grotesk)
- Monochromatic with accent colors
- **3D elements integrated seamlessly without overwhelming the minimalist aesthetic**

**Advanced Animation Elements:**
- **Page transitions:** Smooth fade + 3D depth effect using GSAP
- **ASCII art integration:** Combine ASCII aesthetics with 3D (ASCII patterns as textures on 3D objects)
- **Quiz questions:** Typewriter effect + gentle parallax scrolling
- **Results reveal:** 
  - Compass spins and points to career
  - 3D career icon materializes
  - Particles explode in celebration
  - Smooth number count-up for percentage
- **Background:** 
  - Animated ASCII grid that morphs
  - 3D geometric shapes that respond to scroll
  - Gradient mesh animations
- **Micro-interactions:**
  - Button hover: 3D depth effect
  - Card hover: Lift and rotate
  - Progress bar: Liquid fill animation
  
**Performance Animations:**
- All animations 60fps minimum
- GPU-accelerated transforms
- Lazy load 3D models
- Progressive enhancement (ASCII fallback for low-end devices)

**Animation Examples to Implement:**
```
[▓▓▓▓▓▓▓▓░░] 80% Complete
→ Analyzing responses...
   ╔════════════╗
   ║ COMPUTING  ║
   ╚════════════╝
```

**Technical Implementation:**
- React Three Fiber for 3D rendering
- GSAP for complex animation sequences  
- Framer Motion for UI transitions
- Canvas API for custom ASCII rendering
- Optimized for 60fps (use `useFrame` efficiently)
- Lazy load heavy assets

**Example: Spinning Compass Component**
```tsx
// components/3D/CompassLogo.tsx
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'

export function CompassLogo({ pointToCareer = false, targetRotation = 0 }) {
  const compassRef = useRef()
  const { scene } = useGLTF('/models/compass.glb')
  
  useFrame((state, delta) => {
    if (pointToCareer) {
      // Smooth rotation to point at career direction
      compassRef.current.rotation.y += (targetRotation - compassRef.current.rotation.y) * 0.05
    } else {
      // Perpetual slow spin
      compassRef.current.rotation.y += delta * 0.3
    }
  })
  
  return (
    <primitive 
      ref={compassRef}
      object={scene} 
      scale={2}
    />
  )
}
```

**NOT "Vibe Coded" Means:**
- Professional, production-ready code
- Proper TypeScript types throughout
- Component architecture and reusability
- Performance optimization (lazy loading, code splitting)
- Accessibility (ARIA labels, keyboard navigation)
- Responsive design (mobile-first approach)
- Error handling and loading states
- Unit tests for critical functions
- **Albanian language validation**
- **90%+ ML accuracy verification**

---

## Database Schema

### Users Table
```sql
- id (UUID, primary key)
- email (unique)
- name
- created_at
- last_login
```

### QuizResponses Table
```sql
- id (UUID, primary key)
- user_id (foreign key)
- question_id
- answer_value (JSON) -- stores selected option OR custom text
- is_custom_text (boolean) -- flag for custom responses
- text_embedding (vector) -- for ML processing of custom text
- completed_at
```

### CareerResults Table
```sql
- id (UUID, primary key)
- user_id (foreign key)
- primary_career (string)
- confidence_score (float)
- top_3_careers (JSON array)
- full_analysis (JSON)
- created_at
```

### InterviewProgress Table
```sql
- id (UUID, primary key)
- user_id (foreign key)
- career_field (string)
- questions_attempted (integer)
- questions_passed (integer)
- average_score (float)
- last_practice_date
```

---

## Project Structure

```
career-chatbot/
├── frontend/                    # Next.js app
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── signup/
│   │   ├── quiz/
│   │   │   └── page.tsx
│   │   ├── results/
│   │   │   └── page.tsx
│   │   ├── interview/
│   │   │   └── page.tsx
│   │   └── dashboard/
│   │       └── page.tsx
│   ├── components/
│   │   ├── 3D/
│   │   │   ├── CompassLogo.tsx      # Main spinning compass
│   │   │   ├── CareerModels.tsx     # 3D career icons
│   │   │   ├── ParticleBackground.tsx
│   │   │   └── Scene.tsx            # Three.js scene wrapper
│   │   ├── ASCII/
│   │   │   ├── Loader.tsx
│   │   │   ├── Transition.tsx
│   │   │   └── Background.tsx
│   │   ├── Quiz/
│   │   │   ├── QuestionCard.tsx
│   │   │   └── CustomInput.tsx      # For "Tjetër" option
│   │   ├── Results/
│   │   ├── Interview/
│   │   └── Chatbot/
│   ├── lib/
│   │   ├── api.ts
│   │   ├── i18n.ts                  # Albanian translations
│   │   └── utils.ts
│   ├── public/
│   │   └── models/                  # 3D model files (.glb, .gltf)
│   │       ├── compass.glb
│   │       └── careers/
│   └── styles/
│
├── backend/                     # FastAPI app
│   ├── app/
│   │   ├── models/
│   │   │   ├── ml_model.py     # TensorFlow model
│   │   │   ├── nlp_processor.py # For custom text inputs
│   │   │   └── database.py
│   │   ├── routes/
│   │   │   ├── quiz.py
│   │   │   ├── results.py
│   │   │   ├── interview.py
│   │   │   └── chat.py
│   │   ├── services/
│   │   │   ├── career_predictor.py
│   │   │   ├── text_embedder.py     # Multilingual BERT
│   │   │   └── interview_generator.py
│   │   └── main.py
│   ├── ml_training/
│   │   ├── train_model.py
│   │   ├── data_preprocessing.py
│   │   ├── albanian_data/           # Translated datasets
│   │   └── datasets/
│   └── requirements.txt
│
└── README.md
```

---

## Implementation Phases (AGGRESSIVE 10-DAY TIMELINE)

### Day 1-2: Foundation Sprint
- Set up Next.js + FastAPI projects (use templates/starters)
- Configure Supabase (faster than manual PostgreSQL setup)
- Implement authentication (use Clerk for speed)
- Build basic quiz UI with first animations
- **Create/translate all Albanian content**
- Design 3D compass logo in Blender (or use pre-made and modify)

### Day 3-4: ML Model Intensive
- Gather and preprocess training data (use existing datasets)
- **Translate career data to Albanian using GPT-4 batch API**
- Train neural network (use pre-trained embeddings for text)
- Set up multilingual BERT for custom text responses
- **Iterate until 90%+ accuracy achieved**
- Deploy model to FastAPI

### Day 5-6: Core Features Rush
- Complete quiz system with custom text inputs
- Integrate ML model predictions
- Build career results page with 3D animations
- Learning path generation (use GPT-4 for Albanian resources)
- Progress tracking dashboard

### Day 7-8: Interview System
- Create interview question bank (focus on top 20 careers first)
- Implement basic interview interface
- **All questions in Albanian**
- Scoring system
- Technical challenges for IT careers (LeetCode-style)

### Day 9-10: Polish & Ship
- Implement all 3D models and animations
- Compass logo integration and interactions
- Chatbot integration (GPT-4 in Albanian)
- Performance optimization
- Mobile responsiveness
- **DEPLOY TO PRODUCTION**

### Day 11: Buffer & Fixes
- Bug fixes
- Final testing
- Performance tweaks
- Launch!

---

## Albanian Language Implementation

### Content Translation Strategy
1. **Use GPT-4/Claude for bulk translation:**
   - Quiz questions
   - Career descriptions
   - Interview questions
   - UI labels and messages

2. **Albanian-specific considerations:**
   - Formal "ju" vs informal "ti" - use formal throughout
   - Career terms may need localization (some English tech terms are used in Albanian)
   - Date/number formats (European standard)
   - Right-to-left is NOT needed (Albanian uses Latin script)

3. **Resources to translate:**
   - All 10 quiz questions + alternatives
   - 100+ career names and descriptions
   - Learning resources (link to Albanian universities, courses)
   - Interview questions
   - Error messages and UI text

### Quick Translation Template
```typescript
// Use i18n library or simple object
const sq = {
  quiz: {
    title: "Pyetësori i Karrierës",
    question: "Pyetja",
    next: "Vazhdo",
    back: "Kthehu",
    customAnswer: "Tjetër (shkruaj vetë)",
    // ... etc
  }
}
```

---

## Key Metrics & Success Criteria

- Quiz completion rate: >80%
- **Model prediction accuracy: 90%+ (MANDATORY)**
- User retention (return visitors): >40%
- Interview practice engagement: >60% of users try it
- Page load time: <2 seconds (even with 3D models)
- Mobile responsiveness: Perfect scores on Lighthouse
- **All 3D animations run at 60fps**
- **Compass logo loads in <1 second**

---

## Speed-Optimized Development Tools

**Use these to save time:**

1. **Next.js Templates:**
   - Use `create-next-app` with TypeScript + Tailwind
   - Vercel's starter templates
   - shadcn/ui for components (massive time saver)

2. **3D Assets:**
   - Sketchfab for pre-made 3D models (free/paid)
   - Poly Pizza for optimized low-poly models
   - Three.js Journey examples for compass
   - Ready Player Me for career character avatars

3. **Animation Libraries:**
   - AutoAnimate for zero-config animations
   - Aceternity UI for pre-built animated components
   - Framer Motion templates

4. **ML Quick Start:**
   - Use TensorFlow.js pre-trained models as base
   - Fine-tune instead of training from scratch
   - Hugging Face for multilingual BERT (Albanian support)
   - Use Scikit-learn ensemble for quick 90% accuracy

5. **Backend Shortcuts:**
   - Supabase (instant PostgreSQL + Auth)
   - FastAPI template projects on GitHub
   - Render for one-click deployment

6. **Albanian Resources:**
   - DeepL for high-quality translation (supports Albanian)
   - Google Translate API for bulk translation
   - Albanian spell-checker libraries

---

## Additional Features (Optional Enhancements)

1. **Career Path Explorer:** Interactive visualization of career progression
2. **Peer Comparison:** Anonymous benchmarking against similar users
3. **Resume Builder:** Generate tailored resume based on matched career
4. **Mentor Matching:** Connect with professionals in matched field
5. **Job Board Integration:** Real job listings for matched careers
6. **Gamification:** Badges, streaks, leaderboards for interview practice
7. **PDF Export:** Download full career report

---

## 📝 Example Albanian Quiz Questions (Use These as Templates)

```typescript
const quizQuestions = [
  {
    id: 1,
    question: "Si preferoni të punoni?",
    options: [
      "Vetëm, në mjedis të qetë",
      "Në ekip, me bashkëpunim të vazhdueshëm",
      "Hibrid - kohë të balancuar vetëm dhe në grup",
      "Në grup të madh, me shumë interaksion",
      "Tjetër (shkruaj vetë)" // Custom input option
    ]
  },
  {
    id: 2,
    question: "Çfarë ju motivon më shumë në punë?",
    options: [
      "Fitimi financiar dhe stabiliteti",
      "Ndikimi pozitiv në shoqëri",
      "Kreativiteti dhe inovacioni",
      "Autonomia dhe pavarësia",
      "Tjetër (shkruaj vetë)"
    ]
  },
  {
    id: 3,
    question: "Cilat aftësi i vlerësoni më shumë tek vetja?",
    options: [
      "Zgjidhja e problemeve logjike",
      "Komunikimi dhe ndërveprimi",
      "Kreativiteti artistik",
      "Organizimi dhe menaxhimi",
      "Tjetër (shkruaj vetë)"
    ]
  },
  // ... 7 more questions
]
```

---

## Important Notes

- **Data Privacy:** Ensure GDPR compliance, allow data deletion
- **Accessibility:** WCAG 2.1 AA compliance minimum
- **SEO:** Proper meta tags, sitemap, structured data
- **Analytics:** Google Analytics + custom event tracking
- **Error Monitoring:** Sentry or similar for production errors
- **API Rate Limiting:** Prevent abuse of ML inference endpoint
- **Content Moderation:** Filter inappropriate chatbot queries

---

## Getting Started Checklist

### Day 1 Must-Dos
- [ ] Set up GitHub repository
- [ ] Initialize Next.js project with TypeScript + Tailwind
- [ ] Initialize FastAPI project
- [ ] Set up Supabase database
- [ ] Configure environment variables
- [ ] **Download/create 3D compass model**
- [ ] **Translate all UI text to Albanian (use GPT-4)**
- [ ] Design database schema
- [ ] Create quiz questions (10 questions in Albanian)
- [ ] Source career data from O*NET and translate to Albanian

### Day 2-3 Must-Dos
- [ ] Implement 3D compass logo with React Three Fiber
- [ ] Build quiz interface with custom text input option
- [ ] Set up multilingual BERT for Albanian text processing
- [ ] Begin ML model training (ensemble approach)
- [ ] **Achieve 90%+ accuracy on validation set**

### Day 4-6 Must-Dos
- [ ] Complete all page animations (GSAP + Framer Motion)
- [ ] Integrate ML model with backend API
- [ ] Build results page with 3D career icons
- [ ] Generate learning paths in Albanian
- [ ] Implement chatbot with Albanian language support

### Day 7-9 Must-Dos
- [ ] Create interview question bank (Albanian)
- [ ] Build interview practice interface
- [ ] Performance optimization (3D models loading, bundle size)
- [ ] Mobile responsiveness testing
- [ ] **Verify all text is in Albanian**

### Day 10-11 Final Push
- [ ] Deploy frontend to Vercel
- [ ] Deploy backend to Render/Railway
- [ ] SSL certificates and domain setup
- [ ] Final testing on mobile/desktop
- [ ] Analytics setup
- [ ] **LAUNCH!**

---

## Albanian Language Quality Checklist

- [ ] All quiz questions in Albanian
- [ ] All UI labels and buttons in Albanian  
- [ ] All career names and descriptions in Albanian
- [ ] Interview questions in Albanian
- [ ] Error messages in Albanian
- [ ] Email notifications in Albanian (if applicable)
- [ ] Learning resources link to Albanian universities/platforms
- [ ] Chatbot responds in Albanian
- [ ] Privacy policy and terms in Albanian
- [ ] Use formal "ju" throughout (not informal "ti")

---

## Resources & References

**ML Model:**
- O*NET Database: https://www.onetcenter.org/database.html
- Holland Codes (RIASEC): https://en.wikipedia.org/wiki/Holland_Codes
- Career dataset on Kaggle

**Design Inspiration:**
- Career Dreamer: https://careerdreamer.com
- Brutalist web design: https://brutalistwebsites.com

**Technical Docs:**
- Next.js: https://nextjs.org/docs
- FastAPI: https://fastapi.tiangolo.com
- React Three Fiber: https://docs.pmnd.rs/react-three-fiber
- Framer Motion: https://www.framer.com/motion
- GSAP: https://greensock.com/gsap/
- Hugging Face Transformers: https://huggingface.co/docs/transformers

---

## ⚠️ CRITICAL TIMELINE WARNINGS

**This is an AGGRESSIVE 10-day timeline. To succeed:**

1. **Use templates and pre-built components** - Don't build from scratch
2. **Leverage AI tools** - Use GitHub Copilot, ChatGPT, Claude for code generation
3. **Prioritize features** - Core quiz + ML + results first, polish later
4. **Parallel development** - Work on frontend and backend simultaneously
5. **Pre-trained models** - Fine-tune, don't train from scratch
6. **Ready-made 3D assets** - Download, don't model yourself
7. **Automated translation** - Batch translate with GPT-4 API
8. **Skip perfectionism** - MVP first, iterate later

**If you fall behind, cut these features:**
- Interview practice (can add post-launch)
- Advanced animations (keep compass, simplify others)
- Chatbot (can integrate after launch)

**Non-negotiables that MUST work:**
- ✅ 10-question quiz in Albanian
- ✅ Custom text input option
- ✅ 90%+ ML accuracy
- ✅ Spinning 3D compass logo
- ✅ Career results with learning paths
- ✅ Mobile responsive
- ✅ User accounts and progress tracking

---

**Build this as a production-ready, professional application. Code should be clean, well-documented, and scalable. Focus on: Albanian language quality, 90%+ ML accuracy, smooth 3D animations, and aggressive timeline execution.**
