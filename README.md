# 🚀 Devidas Kulkarni - Futuristic AI Engineer Portfolio

A stunning, interactive portfolio website built with cutting-edge web technologies. This is a dark-mode, cyberpunk-themed portfolio showcasing AI concepts, skills, projects, and daily learning insights.

## ✨ Features

### 1. **Intro Section**
- ⚡ Animated glitch effect on the main title
- 🕐 Real-time clock showing current time
- 💭 Daily motivational quotes that change every day
- 🎯 Call-to-action button with hover effects

### 2. **About Me - Interactive Timeline**
- 📍 Visual timeline with animated milestones
- 🎓 Click to expand each milestone for more details
- 📈 Shows real-life achievements in:
  - High school excellence
  - Hackathon victories
  - Coding competition rankings
  - AI projects and mentoring
  - Capstone project progress

### 3. **Skills Section**
- 🐍 Python - 95%
- ☕ Java - 85%
- 🗄️ SQL - 90%
- 🧠 Machine Learning - 88%
- 📊 Data Analysis - 92%
- 🌐 Web Development - 80%

**Live AI Demo:**
- 🎯 Real-time sentiment analysis
- Type a sentence and get instant sentiment classification
- Supports positive, negative, and neutral emotions
- Shows confidence score with animated progress bar

### 4. **Projects Showcase**
#### 📚 Student Grading System
- Mock dashboard with live statistics
- Average grade, student count, pass rate
- Simulate data button to see changing values
- Real-world data visualization

#### 🤖 AI Chatbot
- Interactive chatbot that responds to questions
- Understands context about projects and skills
- Type and get instant AI responses
- Perfect for engaging visitors

#### 📈 Data Visualization Tools
- Animated bar charts responding to hover
- Smooth transitions and glow effects
- Interactive data representation
- Quarterly performance metrics

### 5. **AI in My Daily Life**
- 🌟 Four interactive cards showcasing AI applications:
  - Smart Study Schedule Predictor
  - Personal Habit Analyzer
  - Goal Achievement Tracker
  - Content Recommendation Engine

**Today I Learned (TIL) Feed:**
- 📚 Daily AI fact that updates every day
- Previous learning history
- Educational and inspiring content
- Updated automatically based on date

### 6. **Contact Section**
- 📧 Email button with glow effect
- 💼 LinkedIn profile link
- 🐙 GitHub repository link
- 📱 QR code for resume download
- Futuristic hover animations

### 7. **Design & Animations**
- 🎨 Dark cyberpunk theme
- 🌟 Red (#ff006e) and Yellow (#ffbe0b) neon accents
- ✨ Text glow effects alternating between colors
- 💫 Particle background with floating neural network nodes
- 🎪 Smooth card flip and expand animations
- 🔥 Neon hover effects and transitions
- 📱 Fully responsive design

## 🛠️ Technical Stack

**Frontend:**
- HTML5 - Semantic structure
- CSS3 - Advanced animations and styling
- JavaScript ES6+ - Interactive features
- QR Code Library - Resume QR generation

**Features Implemented:**
- Responsive design (mobile, tablet, desktop)
- Real-time clock with 24-hour format
- Dynamic quote system based on day
- Sentiment analysis algorithm
- Chatbot with context-aware responses
- Particle animation system
- Smooth scroll navigation
- Intersection Observer for scroll animations

## 📝 How to Use

1. **Open the Portfolio:**
   - Simply open `index.html` in a modern web browser
   - No installation or dependencies required

2. **Navigate Sections:**
   - Click navbar links to jump to sections
   - Scroll smoothly through the entire portfolio

3. **Interactive Elements:**
   - Click timeline items to expand details
   - Type in the sentiment analysis box and click "Analyze"
   - Chat with the AI bot in the chatbot demo
   - Hover over chart bars to see values
   - Hover over project cards for animations

4. **Customization:**

   **Update Personal Information:**
   - Open `index.html` and find your details
   - Replace "Devidas Kulkarni" with your name
   - Update contact links (email, LinkedIn, GitHub)
   - Modify the timeline milestones with your achievements
   - Update skill percentages

   **Change Colors:**
   - Open `styles.css`
   - Modify CSS variables in `:root`:
     ```css
     --accent-red: #ff006e;    /* Primary glow color */
     --accent-yellow: #ffbe0b; /* Secondary glow color */
     ```

   **Update Quotes and Learning Facts:**
   - Open `script.js`
   - Find `aiQuotes` array (line ~45)
   - Find `aiDailyLearnings` array (line ~220)
   - Add your own quotes and learning facts

   **Update Project Details:**
   - Modify project descriptions in `index.html`
   - Add your actual project links
   - Replace demo data with real data

   **Add Resume Link:**
   - In `script.js`, find the QR code initialization
   - Replace the URL with your actual resume link

## 🎯 Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Responsive design

## 🚀 Deployment

### Deploy to GitHub Pages:
1. Create a GitHub repository
2. Push all files to the repository
3. Enable GitHub Pages in Settings
4. Your portfolio will be live at `https://username.github.io/portfolio`

### Deploy to Netlify:
1. Drag and drop the portfolio folder to Netlify
2. Your site will be live in seconds
3. Custom domain setup available

### Deploy to Vercel:
1. Push to GitHub
2. Connect repository to Vercel
3. Auto-deployment on each push

## 📊 File Structure

```
portfolio/
├── index.html       # Main HTML structure
├── styles.css       # All styling and animations
├── script.js        # Interactive features and logic
└── README.md        # This file
```

## ⚙️ Customization Guide

### Add New Projects:
```html
<div class="project-card">
    <div class="project-header">
        <h3>Your Project Name</h3>
    </div>
    <p class="project-desc">Description here</p>
    <div class="project-demo">
        <!-- Your demo content -->
    </div>
    <button class="project-btn">Learn More</button>
</div>
```

### Add New Skills:
```html
<div class="skill-card">
    <div class="skill-icon">🔧</div>
    <h3>Skill Name</h3>
    <div class="progress-bar">
        <div class="progress-fill" style="width: 85%"></div>
    </div>
    <span class="skill-level">85%</span>
</div>
```

### Add Timeline Events:
```html
<div class="timeline-item" data-expanded="false">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <h3>Your Achievement</h3>
        <p class="timeline-year">2026</p>
        <div class="timeline-details">
            <p>Your achievement description here</p>
        </div>
    </div>
</div>
```

## 🎓 Learning Resources

This portfolio demonstrates:
- **CSS Animations:** Keyframes, transitions, transforms
- **JavaScript DOM Manipulation:** Event listeners, dynamic content
- **Responsive Design:** Media queries, flexbox, grid
- **Web Performance:** Lazy loading, optimization
- **UI/UX Design:** Cyberpunk aesthetics, accessibility

## 📞 Contact & Support

For questions or improvements:
- 📧 Email: devidas@email.com
- 💼 LinkedIn: linkedin.com/in/devidas-kulkarni
- 🐙 GitHub: github.com/devidas-kulkarni

## 📄 License

This portfolio is open source and available for personal and educational use.

## 🙏 Credits

- Cyberpunk aesthetic inspiration
- HTML5/CSS3/JavaScript community
- Open source libraries (QR Code JS)

---

**Last Updated:** 2026-06-09
**Portfolio Version:** 1.0
**Status:** ✅ Production Ready

**Made with 🤖 and ❤️ by Devidas Kulkarni**
