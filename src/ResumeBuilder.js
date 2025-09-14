import React, { useState, useRef } from 'react';
import './ResumeBuilder.css';

const ResumeBuilder = () => {
  const [resumeData, setResumeData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '(123) 456-7890',
    address: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/johndoe',
    portfolio: 'johndoe-portfolio.com',
    summary: 'Experienced software developer with 5+ years of expertise in building web applications using React, Node.js, and other modern technologies.',
    experiences: [
      {
        id: 1,
        position: 'Senior Developer',
        company: 'Tech Solutions Inc.',
        duration: '2020 - Present',
        description: 'Lead a team of developers in building enterprise applications. Implemented CI/CD pipelines reducing deployment time by 40%.'
      }
    ],
    education: [
      {
        id: 1,
        degree: 'B.S. in Computer Science',
        institution: 'University of Technology',
        year: '2014 - 2018',
        achievements: 'Graduated with honors, GPA: 3.8/4.0'
      }
    ],
    skills: [
      { name: 'React', level: 90 },
      { name: 'JavaScript', level: 95 },
      { name: 'Node.js', level: 85 }
    ],
    projects: [
      {
        id: 1,
        name: 'E-commerce Platform',
        technologies: 'React, Node.js, MongoDB',
        description: 'Full-stack e-commerce solution with payment integration and admin dashboard.'
      }
    ],
    languages: [
      { name: 'English', proficiency: 'Native' },
      { name: 'Spanish', proficiency: 'Intermediate' }
    ],
    certifications: [
      {
        name: 'AWS Certified Developer',
        issuer: 'Amazon Web Services',
        year: '2021'
      }
    ]
  });

  const [activeTab, setActiveTab] = useState('personal');
  const [aiSuggestions, setAiSuggestions] = useState({});
  const [selectedTemplate, setSelectedTemplate] = useState('professional');
  const [savedResumes, setSavedResumes] = useState([]);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importData, setImportData] = useState('');
  const [isCoverLetterModalOpen, setIsCoverLetterModalOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [resumeScore, setResumeScore] = useState(null);
  const [isResumeAnalyzed, setIsResumeAnalyzed] = useState(false);
  const [isAtsOptimized, setIsAtsOptimized] = useState(false);
  const [atsScore, setAtsScore] = useState(0);
  const [atsFeedback, setAtsFeedback] = useState([]);
  const [isAtsScanComplete, setIsAtsScanComplete] = useState(false);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [isAIGeneratorOpen, setIsAIGeneratorOpen] = useState(false);
  const [aiGenerationType, setAiGenerationType] = useState('summary');
  const [aiGeneratedContent, setAiGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [skillGapData, setSkillGapData] = useState(null);
  const [jobDescriptionText, setJobDescriptionText] = useState('');
  const [actionVerbSuggestions, setActionVerbSuggestions] = useState([]);
  const [selectedExperienceId, setSelectedExperienceId] = useState(null);
  const [isAchievementModalOpen, setIsAchievementModalOpen] = useState(false);
  const [selectedExperienceForAchievement, setSelectedExperienceForAchievement] = useState(null);
  const [achievementMetrics, setAchievementMetrics] = useState({
    amount: '',
    metric: '%',
    action: 'increased',
    subject: 'performance',
    timePeriod: ''
  });
  const [isGrammarCheckOpen, setIsGrammarCheckOpen] = useState(false);
  const [grammarIssues, setGrammarIssues] = useState([]);
  const [currentCheckedSection, setCurrentCheckedSection] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [isConsistencyCheckOpen, setIsConsistencyCheckOpen] = useState(false);
  const [consistencyIssues, setConsistencyIssues] = useState([]);
  const [isCheckingConsistency, setIsCheckingConsistency] = useState(false);
  const [isReadabilityOpen, setIsReadabilityOpen] = useState(false);
  const [readabilityScores, setReadabilityScores] = useState({});
  const [isCalculatingReadability, setIsCalculatingReadability] = useState(false);
  const [activeReadabilitySection, setActiveReadabilitySection] = useState('overall');
  const [isAccessibilityOpen, setIsAccessibilityOpen] = useState(false);
  const [accessibilityIssues, setAccessibilityIssues] = useState([]);
  const [isCheckingAccessibility, setIsCheckingAccessibility] = useState(false);
  const [accessibilityScore, setAccessibilityScore] = useState(0);
  const resumeRef = useRef();

  // Skill Gap Analyzer
  const analyzeSkillGaps = () => {
    if (!jobDescriptionText.trim()) {
      alert('Please enter a job description to analyze skill gaps');
      return;
    }

    // Extract skills from job description (simulated)
    const jobDescriptionSkills = extractSkillsFromJobDescription(jobDescriptionText);
    
    // Get user's current skills
    const userSkills = resumeData.skills.map(skill => ({
      name: skill.name.toLowerCase(),
      level: skill.level
    }));
    
    // Find matching skills, missing skills, and skills needing improvement
    const matchingSkills = [];
    const missingSkills = [];
    const skillsNeedingImprovement = [];
    
    jobDescriptionSkills.forEach(jobSkill => {
      const userSkill = userSkills.find(s => s.name === jobSkill.name.toLowerCase());
      
      if (userSkill) {
        if (userSkill.level >= jobSkill.requiredLevel) {
          matchingSkills.push({
            name: jobSkill.name,
            userLevel: userSkill.level,
            requiredLevel: jobSkill.requiredLevel,
            status: 'met'
          });
        } else {
          skillsNeedingImprovement.push({
            name: jobSkill.name,
            userLevel: userSkill.level,
            requiredLevel: jobSkill.requiredLevel,
            gap: jobSkill.requiredLevel - userSkill.level,
            status: 'improve'
          });
        }
      } else {
        missingSkills.push({
          name: jobSkill.name,
          requiredLevel: jobSkill.requiredLevel,
          status: 'missing'
        });
      }
    });
    
    // Calculate skill match percentage
    const totalSkills = jobDescriptionSkills.length;
    const matchedSkills = matchingSkills.length;
    const matchPercentage = Math.round((matchedSkills / totalSkills) * 100);
    
    // Generate learning resources for missing skills
    const learningResources = generateLearningResources(missingSkills, skillsNeedingImprovement);
    
    setSkillGapData({
      matchPercentage,
      matchingSkills,
      missingSkills,
      skillsNeedingImprovement,
      learningResources,
      totalSkills,
      matchedSkills
    });
  };

  // Simulate extracting skills from job description
  const extractSkillsFromJobDescription = (text) => {
    // This is a simplified simulation - in a real app, you'd use NLP or a more sophisticated approach
    const commonSkills = [
      { name: 'React', requiredLevel: 80 },
      { name: 'JavaScript', requiredLevel: 85 },
      { name: 'HTML/CSS', requiredLevel: 75 },
      { name: 'Node.js', requiredLevel: 70 },
      { name: 'TypeScript', requiredLevel: 65 },
      { name: 'Git', requiredLevel: 70 },
      { name: 'REST APIs', requiredLevel: 75 },
      { name: 'AWS', requiredLevel: 60 },
      { name: 'Docker', requiredLevel: 55 },
      { name: 'CI/CD', requiredLevel: 65 },
      { name: 'Agile', requiredLevel: 70 },
      { name: 'Problem Solving', requiredLevel: 85 },
      { name: 'Communication', requiredLevel: 80 },
      { name: 'Teamwork', requiredLevel: 75 }
    ];
    
    const extractedSkills = [];
    const textLower = text.toLowerCase();
    
    commonSkills.forEach(skill => {
      if (textLower.includes(skill.name.toLowerCase())) {
        extractedSkills.push(skill);
      }
    });
    
    // If no skills found, return some common ones as fallback
    if (extractedSkills.length === 0) {
      return commonSkills.slice(0, 5);
    }
    
    return extractedSkills;
  };

  // Generate learning resources based on skill gaps
  const generateLearningResources = (missingSkills, skillsNeedingImprovement) => {
    const resources = [];
    
    // Resources for missing skills
    missingSkills.forEach(skill => {
      resources.push({
        skill: skill.name,
        type: 'missing',
        resources: [
          { name: `${skill.name} Documentation`, url: '#', type: 'documentation' },
          { name: `Learn ${skill.name} - Beginner Course`, url: '#', type: 'course' },
          { name: `${skill.name} Tutorial for Beginners`, url: '#', type: 'tutorial' }
        ]
      });
    });
    
    // Resources for skills needing improvement
    skillsNeedingImprovement.forEach(skill => {
      resources.push({
        skill: skill.name,
        type: 'improve',
        resources: [
          { name: `Advanced ${skill.name} Course`, url: '#', type: 'course' },
          { name: `${skill.name} Best Practices`, url: '#', type: 'article' },
          { name: `Mastering ${skill.name}`, url: '#', type: 'book' }
        ]
      });
    });
    
    return resources;
  };

  // AI Content Generator
  const generateAIContent = (type, context = '') => {
    setIsGenerating(true);
    
    // Simulate AI processing delay
    setTimeout(() => {
      let content = '';
      
      switch(type) {
        case 'summary':
          content = `Results-driven ${resumeData.experiences[0]?.position || 'software professional'} with ${resumeData.experiences.length}+ years of experience specializing in ${resumeData.skills.slice(0, 3).map(s => s.name).join(', ')}. Proven track record of delivering high-impact solutions that improve efficiency by up to 40%. Strong problem-solving abilities with expertise in full-stack development and agile methodologies.`;
          break;
          
        case 'experience':
          const position = context || 'Software Engineer';
          content = `• Developed and maintained scalable web applications using React and Node.js, improving performance by 35%
• Collaborated with cross-functional teams to deliver projects 15% ahead of schedule
• Implemented CI/CD pipelines that reduced deployment time by 40%
• Mentored junior developers and conducted code reviews, improving team productivity by 25%`;
          break;
          
        case 'skills':
          const role = context || 'Full Stack Developer';
          content = 'JavaScript, React, Node.js, TypeScript, Python, SQL, MongoDB, AWS, Docker, Git, REST APIs, Agile methodologies, CI/CD, Problem-solving, Team leadership';
          break;
          
        case 'bulletpoints':
          const achievement = context || 'project delivery';
          content = `• ${achievement.charAt(0).toUpperCase() + achievement.slice(1)} ahead of schedule while maintaining 99.9% code quality standards
• Optimized application performance, resulting in 40% faster load times and 25% improved user engagement
• Reduced operational costs by 30% through implementation of cloud-native solutions and automation
• Led a team of 5 developers to successfully deliver $2M project under budget`;
          break;
          
        default:
          content = 'AI content generation completed. Please review and customize the suggestions for your specific experience.';
      }
      
      setAiGeneratedContent(content);
      setIsGenerating(false);
    }, 1500);
  };

  const applyAIContent = () => {
    if (!aiGeneratedContent) return;
    
    switch(aiGenerationType) {
      case 'summary':
        setResumeData(prev => ({ ...prev, summary: aiGeneratedContent }));
        break;
        
      case 'skills':
        const newSkills = aiGeneratedContent.split(', ').map(skill => ({
          name: skill,
          level: Math.floor(Math.random() * 30) + 70 // Random level between 70-100
        }));
        setResumeData(prev => ({ ...prev, skills: [...prev.skills, ...newSkills] }));
        break;
        
      // For other types, we would need more context to apply properly
      default:
        // For experience and bullet points, we'll just alert the user
        alert('Copy the generated content and paste it into the appropriate field.');
    }
    
    setIsAIGeneratorOpen(false);
    setAiGeneratedContent('');
  };

  // Resume Analytics Dashboard
  const generateAnalytics = () => {
    // Calculate various metrics
    const wordCount = resumeData.summary.split(' ').length + 
                     resumeData.experiences.reduce((acc, exp) => 
                       acc + exp.description.split(' ').length, 0);
    
    const skillsCount = resumeData.skills.length;
    const expCount = resumeData.experiences.length;
    const educationCount = resumeData.education.length;
    const projectCount = resumeData.projects.length;
    
    // Check for quantifiable achievements
    const quantifiableAchievements = resumeData.experiences.filter(exp => 
      /\d+%|\d+\+|\$?\d+[\d,]*/.test(exp.description)
    ).length;
    
    // Check for action verbs
    const actionVerbs = ['led', 'managed', 'developed', 'created', 'implemented', 'optimized', 
                         'increased', 'reduced', 'improved', 'achieved', 'delivered', 'built'];
    const actionVerbCount = resumeData.experiences.reduce((acc, exp) => 
      acc + actionVerbs.filter(verb => 
        exp.description.toLowerCase().includes(verb)
      ).length, 0);
    
    // Calculate overall score (0-100)
    const sectionScore = Math.min(30, (skillsCount/15 * 10) + (expCount/5 * 10) + (educationCount/3 * 5) + (projectCount/5 * 5));
    const contentScore = Math.min(40, (wordCount/500 * 20) + (quantifiableAchievements/expCount * 10) + (actionVerbCount/expCount * 10));
    const skillsScore = Math.min(30, (resumeData.skills.reduce((acc, skill) => acc + skill.level, 0) / skillsCount) * 0.3);
    
    const totalScore = Math.round(sectionScore + contentScore + skillsScore);
    
    // Generate strengths and improvements
    const strengths = [];
    const improvements = [];
    
    if (skillsCount >= 5) strengths.push("Good number of skills listed");
    else improvements.push("Add more skills (aim for 5+)");
    
    if (expCount >= 2) strengths.push("Adequate work experience");
    else improvements.push("Add more work experiences");
    
    if (quantifiableAchievements > 0) strengths.push("Includes quantifiable achievements");
    else improvements.push("Add quantifiable achievements with numbers");
    
    if (actionVerbCount >= expCount) strengths.push("Good use of action verbs");
    else improvements.push("Use more action verbs in experience descriptions");
    
    if (resumeData.summary.length >= 50) strengths.push("Strong professional summary");
    else improvements.push("Expand your professional summary");
    
    // Set analytics data
    setAnalyticsData({
      score: totalScore,
      strengths,
      improvements,
      metrics: {
        wordCount,
        skillsCount,
        expCount,
        educationCount,
        projectCount,
        quantifiableAchievements,
        actionVerbCount
      }
    });
  };

  // ATS Optimization Scanner
  const scanAtsCompatibility = () => {
    // Industry-specific keywords for different roles
    const techKeywords = ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Agile', 'CI/CD', 'Git', 'REST API', 'SQL', 'NoSQL', 'TypeScript'];
    const softSkills = ['Leadership', 'Communication', 'Teamwork', 'Problem-solving', 'Time management', 'Adaptability'];
    
    // Extract all text from resume for analysis
    const resumeText = JSON.stringify(resumeData).toLowerCase();
    
    // Check for important sections
    const hasSummary = resumeData.summary.length > 0;
    const hasExperience = resumeData.experiences.length > 0;
    const hasEducation = resumeData.education.length > 0;
    const hasSkills = resumeData.skills.length > 0;
    
    // Count keywords
    const keywordMatches = techKeywords.filter(keyword => 
      resumeText.includes(keyword.toLowerCase())
    ).length;
    
    const softSkillMatches = softSkills.filter(skill => 
      resumeText.includes(skill.toLowerCase())
    ).length;
    
    // Calculate scores for different aspects
    const sectionScore = (hasSummary ? 10 : 0) + (hasExperience ? 20 : 0) + 
                         (hasEducation ? 10 : 0) + (hasSkills ? 10 : 0);
    
    const keywordScore = Math.min(30, (keywordMatches / techKeywords.length) * 30);
    const softSkillScore = Math.min(10, (softSkillMatches / softSkills.length) * 10);
    
    // Check for quantifiable achievements
    const hasQuantifiable = resumeData.experiences.some(exp => 
      /\d+%|\d+\+|\$?\d+[\d,]*/.test(exp.description)
    );
    const quantifiableScore = hasQuantifiable ? 10 : 0;
    
    // Check for action verbs
    const actionVerbs = ['developed', 'implemented', 'managed', 'led', 'created', 'optimized', 'increased', 'reduced'];
    const hasActionVerbs = actionVerbs.some(verb => 
      resumeData.experiences.some(exp => 
        exp.description.toLowerCase().includes(verb)
      )
    );
    const actionVerbScore = hasActionVerbs ? 10 : 0;
    
    // Formatting check (simplified)
    const formattingScore = 10; // Assuming good formatting since we're using a builder
    
    // Total score
    const totalScore = sectionScore + keywordScore + softSkillScore + 
                       quantifiableScore + actionVerbScore + formattingScore;
    
    setAtsScore(totalScore);
    
    // Generate feedback
    const feedback = [];
    
    if (!hasSummary) feedback.push("Add a professional summary section");
    if (!hasExperience) feedback.push("Include work experience section");
    if (!hasEducation) feedback.push("Add education details");
    if (!hasSkills) feedback.push("Include skills section");
    
    if (keywordMatches < techKeywords.length * 0.5) {
      feedback.push("Add more industry-specific keywords");
    }
    
    if (softSkillMatches < softSkills.length * 0.3) {
      feedback.push("Include more soft skills");
    }
    
    if (!hasQuantifiable) {
      feedback.push("Add quantifiable achievements (e.g., 'increased performance by 40%')");
    }
    
    if (!hasActionVerbs) {
      feedback.push("Use more action verbs (e.g., 'developed', 'managed', 'led')");
    }
    
    setAtsFeedback(feedback);
    setIsAtsScanComplete(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setResumeData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleExperienceChange = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      experiences: prev.experiences.map(exp => 
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const handleSkillChange = (index, field, value) => {
    const updatedSkills = [...resumeData.skills];
    if (field === 'name') {
      updatedSkills[index].name = value;
    } else if (field === 'level') {
      updatedSkills[index].level = parseInt(value);
    }
    setResumeData(prev => ({
      ...prev,
      skills: updatedSkills
    }));
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experiences: [
        ...prev.experiences,
        {
          id: Date.now(),
          position: '',
          company: '',
          duration: '',
          description: ''
        }
      ]
    }));
  };

  const removeExperience = (id) => {
    setResumeData(prev => ({
      ...prev,
      experiences: prev.experiences.filter(exp => exp.id !== id)
    }));
  };

  const addSkill = () => {
    setResumeData(prev => ({
      ...prev,
      skills: [
        ...prev.skills,
        { name: '', level: 50 }
      ]
    }));
  };

  const removeSkill = (index) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const generateAISuggestions = () => {
    // Simulate AI-generated suggestions
    const suggestions = {
      summary: "Seasoned software developer with 5+ years of progressive experience in full-stack web development. Expertise in modern JavaScript frameworks with a proven track record of delivering scalable solutions that improve performance by 30%.",
      skills: [
        { name: 'TypeScript', level: 80 },
        { name: 'GraphQL', level: 70 }
      ]
    };
    setAiSuggestions(suggestions);
  };

  const applySuggestion = (field, value) => {
    if (field === 'summary') {
      setResumeData(prev => ({ ...prev, summary: value }));
    } else if (field === 'skills') {
      setResumeData(prev => ({ 
        ...prev, 
        skills: [...prev.skills, ...value] 
      }));
    }
    // Remove the applied suggestion
    setAiSuggestions(prev => {
      const updated = { ...prev };
      delete updated[field];
      return updated;
    });
  };

  const exportToPDF = () => {
    window.print();
  };

  const resetForm = () => {
    setResumeData({
      name: '',
      email: '',
      phone: '',
      address: '',
      linkedin: '',
      portfolio: '',
      summary: '',
      experiences: [],
      education: [],
      skills: [],
      projects: [],
      languages: [],
      certifications: []
    });
  };

  const saveResume = () => {
    const resumeName = prompt('Enter a name for your resume:');
    if (resumeName) {
      const newSavedResume = {
        id: Date.now(),
        name: resumeName,
        data: {...resumeData},
        date: new Date().toLocaleDateString()
      };
      setSavedResumes(prev => [...prev, newSavedResume]);
      alert('Resume saved successfully!');
    }
  };

  const loadResume = (id) => {
    const resumeToLoad = savedResumes.find(resume => resume.id === id);
    if (resumeToLoad) {
      setResumeData(resumeToLoad.data);
    }
  };

  const deleteResume = (id) => {
    setSavedResumes(prev => prev.filter(resume => resume.id !== id));
  };

  const loadSampleData = () => {
    setResumeData({
      name: 'Emily Chen',
      email: 'emily.chen@example.com',
      phone: '(555) 123-4567',
      address: 'New York, NY',
      linkedin: 'linkedin.com/in/emilychen',
      portfolio: 'emilychen.dev',
      summary: 'Product-focused software engineer with 4 years of experience building scalable web applications. Specialized in React and Node.js with a strong background in UI/UX design principles.',
      experiences: [
        {
          id: 1,
          position: 'Frontend Developer',
          company: 'Tech Innovations Inc.',
          duration: '2020 - Present',
          description: 'Developed and maintained responsive web applications using React. Reduced load times by 35% through code optimization and lazy loading techniques.'
        },
        {
          id: 2,
          position: 'Web Developer',
          company: 'Digital Solutions LLC',
          duration: '2018 - 2020',
          description: 'Built client websites using modern JavaScript frameworks. Implemented responsive designs that improved mobile conversion rates by 22%.'
        }
      ],
      education: [
        {
          id: 1,
          degree: 'B.S. in Computer Science',
          institution: 'New York University',
          year: '2014 - 2018',
          achievements: 'Summa Cum Laude, Dean\'s List'
        }
      ],
      skills: [
        { name: 'React', level: 95 },
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'Node.js', level: 80 },
        { name: 'HTML/CSS', level: 95 }
      ],
      projects: [
        {
          id: 1,
          name: 'Task Management App',
          technologies: 'React, Firebase, Material UI',
          description: 'A collaborative task management application with real-time updates and drag-and-drop functionality.'
        }
      ],
      languages: [
        { name: 'English', proficiency: 'Native' },
        { name: 'Mandarin', proficiency: 'Fluent' }
      ],
      certifications: [
        {
          name: 'React Certified Developer',
          issuer: 'Meta',
          year: '2022'
        }
      ]
    });
  };

  const exportResumeData = () => {
    const dataStr = JSON.stringify(resumeData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'resume-data.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const importResumeData = () => {
    try {
      const parsedData = JSON.parse(importData);
      setResumeData(parsedData);
      setIsImportModalOpen(false);
      setImportData('');
      alert('Resume data imported successfully!');
    } catch (error) {
      alert('Error importing resume data. Please check the format.');
    }
  };

  const generateCoverLetter = () => {
    // Simulate AI-generated cover letter
    const letter = `Dear Hiring Manager,

I am writing to express my interest in the position at your company. With my background in ${resumeData.experiences[0]?.position || 'software development'} and expertise in ${resumeData.skills.map(s => s.name).join(', ')}, I believe I would be a valuable asset to your team.

In my previous role at ${resumeData.experiences[0]?.company || 'my previous company'}, I successfully ${resumeData.experiences[0]?.description || 'delivered impactful projects'}. I am excited about the opportunity to bring my skills and experience to your organization.

Thank you for considering my application. I look forward to discussing how my qualifications can benefit your company.

Sincerely,
${resumeData.name}`;

    setCoverLetter(letter);
    setIsCoverLetterModalOpen(true);
  };

  const analyzeResume = () => {
    generateAnalytics();
    setIsResumeAnalyzed(true);
  };

  const optimizeForATS = () => {
    // Simulate ATS optimization
    alert('Your resume has been optimized for Applicant Tracking Systems! Keywords have been enhanced and formatting improved.');
    setIsAtsOptimized(true);
  };

  const shareResume = () => {
    if (navigator.share) {
      navigator.share({
        title: `${resumeData.name}'s Resume`,
        text: `Check out ${resumeData.name}'s resume`,
        url: window.location.href
      })
      .catch(error => {
        alert('Sharing failed: ' + error.message);
      });
    } else {
      alert('Web Share API not supported in your browser. You can copy the URL manually.');
    }
  };

  const templates = [
    { id: 'professional', name: 'Professional', color: '#4f46e5' },
    { id: 'modern', name: 'Modern', color: '#10b981' },
    { id: 'creative', name: 'Creative', color: '#f59e0b' },
    { id: 'minimalist', name: 'Minimalist', color: '#6b7280' }
  ];

  // Action Verbs Database
  const actionVerbs = {
    technical: [
      'Developed', 'Engineered', 'Programmed', 'Designed', 'Architected', 
      'Implemented', 'Optimized', 'Debugged', 'Deployed', 'Integrated',
      'Automated', 'Configured', 'Tested', 'Refactored', 'Scaled'
    ],
    leadership: [
      'Led', 'Managed', 'Directed', 'Supervised', 'Mentored',
      'Coordinated', 'Facilitated', 'Chaired', 'Guided', 'Orchestrated'
    ],
    analytical: [
      'Analyzed', 'Researched', 'Evaluated', 'Assessed', 'Diagnosed',
      'Investigated', 'Interpreted', 'Modeled', 'Quantified', 'Validated'
    ],
    creative: [
      'Created', 'Designed', 'Established', 'Founded', 'Initiated',
      'Innovated', 'Pioneered', 'Revolutionized', 'Transformed', 'Visualized'
    ],
    results: [
      'Achieved', 'Accelerated', 'Amplified', 'Boosted', 'Capitalized',
      'Delivered', 'Drove', 'Exceeded', 'Expanded', 'Generated',
      'Increased', 'Maximized', 'Produced', 'Reduced', 'Streamlined'
    ]
  };

  // Function to suggest action verbs
  const suggestActionVerbs = (experienceId) => {
    setSelectedExperienceId(experienceId);
    
    // Get the current experience text
    const experience = resumeData.experiences.find(exp => exp.id === experienceId);
    if (!experience) return;
    
    const text = experience.description.toLowerCase();
    
    // Analyze the text to determine which categories of verbs to suggest
    const suggestions = [];
    
    // Check for technical content
    if (text.includes('develop') || text.includes('code') || text.includes('program') || 
        text.includes('software') || text.includes('application') || text.includes('system')) {
      suggestions.push(...actionVerbs.technical);
    }
    
    // Check for leadership content
    if (text.includes('team') || text.includes('manage') || text.includes('lead') || 
        text.includes('mentor') || text.includes('supervise')) {
      suggestions.push(...actionVerbs.leadership);
    }
    
    // Check for analytical content
    if (text.includes('analyze') || text.includes('research') || text.includes('data') || 
        text.includes('evaluate') || text.includes('assess')) {
      suggestions.push(...actionVerbs.analytical);
    }
    
    // Check for creative content
    if (text.includes('create') || text.includes('design') || text.includes('establish') || 
        text.includes('initiate') || text.includes('innovate')) {
      suggestions.push(...actionVerbs.creative);
    }
    
    // Always include results-oriented verbs
    suggestions.push(...actionVerbs.results);
    
    // Remove duplicates and limit to 10 suggestions
    const uniqueSuggestions = [...new Set(suggestions)].slice(0, 10);
    
    setActionVerbSuggestions(uniqueSuggestions);
  };

  // Function to apply a suggested verb
  const applyActionVerb = (verb) => {
    if (!selectedExperienceId) return;
    
    setResumeData(prev => ({
      ...prev,
      experiences: prev.experiences.map(exp => {
        if (exp.id === selectedExperienceId) {
          // Add the verb to the beginning of the description or replace the first word
          let newDescription = exp.description;
          
          if (newDescription) {
            // Check if the description already starts with a verb (ending with 'ed' or similar)
            const words = newDescription.split(' ');
            if (words.length > 0) {
              // Replace the first word if it looks like a verb
              const firstWord = words[0];
              if (firstWord.endsWith('ed') || firstWord.endsWith('ing')) {
                words[0] = verb;
                newDescription = words.join(' ');
              } else {
                // Otherwise, just prepend the verb
                newDescription = verb + ' ' + newDescription;
              }
            } else {
              newDescription = verb;
            }
          } else {
            newDescription = verb;
          }
          
          return { ...exp, description: newDescription };
        }
        return exp;
      })
    }));
    
    // Clear suggestions after applying
    setActionVerbSuggestions([]);
  };

  // Achievement quantifier templates
  const achievementTemplates = [
    {
      action: 'Increased',
      subject: 'performance',
      metric: '%',
      example: 'Increased performance by 25%'
    },
    {
      action: 'Reduced',
      subject: 'costs',
      metric: '%',
      example: 'Reduced costs by 30%'
    },
    {
      action: 'Improved',
      subject: 'efficiency',
      metric: '%',
      example: 'Improved efficiency by 40%'
    },
    {
      action: 'Saved',
      subject: 'time',
      metric: 'hours',
      example: 'Saved 20 hours per week'
    },
    {
      action: 'Generated',
      subject: 'revenue',
      metric: '$',
      example: 'Generated $500K in revenue'
    },
    {
      action: 'Grew',
      subject: 'user base',
      metric: '%',
      example: 'Grew user base by 50%'
    },
    {
      action: 'Decreased',
      subject: 'load time',
      metric: '%',
      example: 'Decreased load time by 60%'
    },
    {
      action: 'Managed',
      subject: 'budget',
      metric: '$',
      example: 'Managed $2M budget'
    }
  ];

  // Open achievement quantifier for a specific experience
  const openAchievementQuantifier = (experienceId) => {
    setSelectedExperienceForAchievement(experienceId);
    setIsAchievementModalOpen(true);
  };

  // Apply the quantified achievement to the experience
  const applyAchievement = () => {
    if (!selectedExperienceForAchievement || !achievementMetrics.amount) return;
    
    const { action, subject, amount, metric, timePeriod } = achievementMetrics;
    let achievementText = `${action} ${subject} by ${amount}${metric}`;
    if (timePeriod) {
      achievementText += ` ${timePeriod}`;
    }
    
    setResumeData(prev => ({
      ...prev,
      experiences: prev.experiences.map(exp => {
        if (exp.id === selectedExperienceForAchievement) {
          const newDescription = exp.description 
            ? `${exp.description}\n• ${achievementText}`
            : `• ${achievementText}`;
          
          return { ...exp, description: newDescription };
        }
        return exp;
      })
    }));
    
    // Reset and close
    setAchievementMetrics({
      amount: '',
      metric: '%',
      action: 'increased',
      subject: 'performance',
      timePeriod: ''
    });
    setIsAchievementModalOpen(false);
  };

  // Apply a template directly
  const applyAchievementTemplate = (template) => {
    setAchievementMetrics({
      ...achievementMetrics,
      action: template.action,
      subject: template.subject,
      metric: template.metric,
      amount: template.example.match(/\d+/)?.[0] || ''
    });
  };

  // Common grammar and spelling mistakes to check for
  const commonMistakes = {
    // Common misspellings
    'seperate': 'separate',
    'definately': 'definitely',
    'recieve': 'receive',
    'acheive': 'achieve',
    'occured': 'occurred',
    'comming': 'coming',
    'alot': 'a lot',
    'untill': 'until',
    'wich': 'which',
    
    // Common grammatical errors
    'there are': 'there\'re',
    'there is': 'there\'s',
    'it is': 'it\'s',
    'that is': 'that\'s',
    'could have': 'could\'ve',
    'should have': 'should\'ve',
    'would have': 'would\'ve',
    
    // Weak phrases to strengthen
    'responsible for': 'spearheaded|managed|led|oversaw|directed',
    'helped with': 'supported|assisted|contributed to|facilitated',
    'tried to': 'aimed to|sought to|worked to',
    'a lot of': 'numerous|multiple|several|many|extensive',
    'good': 'excellent|strong|superior|exceptional|high-quality',
    'very': '', // Often better to remove or use stronger adjective
  };

  // Grammar rules to check
  const grammarRules = [
    {
      pattern: /\b(i)\b/g,
      suggestion: 'Use "I" (capitalize the pronoun)',
      severity: 'medium'
    },
    {
      pattern: /[.!?]\s+[a-z]/g,
      suggestion: 'Capitalize the first letter after end punctuation',
      severity: 'high'
    },
    {
      pattern: /\b(their|they're|there)\b/g,
      suggestion: 'Check correct usage of their/they\'re/there',
      severity: 'high'
    },
    {
      pattern: /\b(your|you're)\b/g,
      suggestion: 'Check correct usage of your/you\'re',
      severity: 'high'
    },
    {
      pattern: /\b(it's|its)\b/g,
      suggestion: 'Check correct usage of it\'s/its',
      severity: 'high'
    },
    {
      pattern: /[a-zA-Z][.!?]\s*[a-z]/g,
      suggestion: 'Capitalize the first letter after end punctuation',
      severity: 'medium'
    },
    {
      pattern: /\b(more|very|really)\b\s+\b\w+\b/gi,
      suggestion: 'Consider using a stronger word instead of "more/very/really + adjective"',
      severity: 'low'
    },
    {
      pattern: /\b(and|but|so)\b[,.]/gi,
      suggestion: 'Avoid starting sentences with conjunctions in formal writing',
      severity: 'medium'
    },
    {
      pattern: /[0-9]+(st|nd|rd|th)\b/g,
      suggestion: 'Write numbers under 10 as words (e.g., "five" instead of "5th")',
      severity: 'low'
    }
  ];

  // Passive voice detection
  const passiveVoicePatterns = [
    /\b(is|are|was|were|be|being|been)\s+\w+ed\b/gi,
    /\b(get|got|gets|gotten)\s+\w+ed\b/gi,
    /\b(has|have|had)\s+been\s+\w+ed\b/gi
  ];

  // Function to check grammar and spelling
  const checkGrammar = () => {
    setIsChecking(true);
    const issues = [];
    
    // Check summary
    checkText(resumeData.summary, 'Professional Summary', issues);
    
    // Check experiences
    resumeData.experiences.forEach((exp, index) => {
      checkText(exp.description, `Experience #${index + 1} at ${exp.company}`, issues);
    });
    
    // Check education achievements
    resumeData.education.forEach((edu, index) => {
      if (edu.achievements) {
        checkText(edu.achievements, `Education Achievements #${index + 1}`, issues);
      }
    });
    
    // Check projects
    resumeData.projects.forEach((project, index) => {
      checkText(project.description, `Project #${index + 1}: ${project.name}`, issues);
    });
    
    setTimeout(() => {
      setGrammarIssues(issues);
      setIsGrammarCheckOpen(true);
      setIsChecking(false);
    }, 1000);
  };

  // Check a specific text for issues
  const checkText = (text, section, issues) => {
    if (!text) return;
    
    // Check for common mistakes
    Object.keys(commonMistakes).forEach(mistake => {
      const regex = new RegExp(`\\b${mistake}\\b`, 'gi');
      const matches = text.match(regex);
      
      if (matches) {
        matches.forEach(match => {
          issues.push({
            section,
            text: match,
            suggestion: `Consider using "${commonMistakes[mistake]}" instead`,
            severity: 'high',
            context: getContext(text, match),
            replacement: commonMistakes[mistake]
          });
        });
      }
    });
    
    // Check grammar rules
    grammarRules.forEach(rule => {
      const matches = text.match(rule.pattern);
      
      if (matches) {
        matches.forEach(match => {
          issues.push({
            section,
            text: match,
            suggestion: rule.suggestion,
            severity: rule.severity,
            context: getContext(text, match)
          });
        });
      }
    });
    
    // Check passive voice
    passiveVoicePatterns.forEach(pattern => {
      const matches = text.match(pattern);
      
      if (matches) {
        matches.forEach(match => {
          issues.push({
            section,
            text: match,
            suggestion: 'Consider using active voice instead of passive voice',
            severity: 'medium',
            context: getContext(text, match)
          });
        });
      }
    });
    
    // Check long sentences (more than 25 words)
    const sentences = text.split(/[.!?]+/);
    sentences.forEach(sentence => {
      const words = sentence.trim().split(/\s+/);
      if (words.length > 25) {
        issues.push({
          section,
          text: sentence.substring(0, 50) + '...',
          suggestion: 'Sentence is quite long. Consider breaking it into shorter sentences for better readability.',
          severity: 'low',
          context: sentence
        });
      }
    });
  };

  // Get context around a matched text
  const getContext = (text, match, contextLength = 20) => {
    const index = text.indexOf(match);
    if (index === -1) return match;
    
    const start = Math.max(0, index - contextLength);
    const end = Math.min(text.length, index + match.length + contextLength);
    
    let context = text.substring(start, end);
    if (start > 0) context = '...' + context;
    if (end < text.length) context = context + '...';
    
    return context;
  };

  // Apply a grammar suggestion
  const applyGrammarSuggestion = (issueIndex) => {
    const issue = grammarIssues[issueIndex];
    
    // Determine which section to update based on the issue's section field
    if (issue.section === 'Professional Summary') {
      const newSummary = resumeData.summary.replace(
        new RegExp(`\\b${issue.text}\\b`, 'gi'), 
        issue.replacement || issue.text // Use replacement if available, otherwise keep original
      );
      setResumeData(prev => ({ ...prev, summary: newSummary }));
    } 
    else if (issue.section.startsWith('Experience')) {
      const expIndex = parseInt(issue.section.match(/#(\d+)/)[1]) - 1;
      if (resumeData.experiences[expIndex]) {
        const newDescription = resumeData.experiences[expIndex].description.replace(
          new RegExp(`\\b${issue.text}\\b`, 'gi'), 
          issue.replacement || issue.text
        );
        
        setResumeData(prev => ({
          ...prev,
          experiences: prev.experiences.map((exp, i) => 
            i === expIndex ? { ...exp, description: newDescription } : exp
          )
        }));
      }
    }
    else if (issue.section.startsWith('Education Achievements')) {
      const eduIndex = parseInt(issue.section.match(/#(\d+)/)[1]) - 1;
      if (resumeData.education[eduIndex]) {
        const newAchievements = resumeData.education[eduIndex].achievements.replace(
          new RegExp(`\\b${issue.text}\\b`, 'gi'), 
          issue.replacement || issue.text
        );
        
        setResumeData(prev => ({
          ...prev,
          education: prev.education.map((edu, i) => 
            i === eduIndex ? { ...edu, achievements: newAchievements } : edu
          )
        }));
      }
    }
    else if (issue.section.startsWith('Project')) {
      const projIndex = parseInt(issue.section.match(/#(\d+)/)[1]) - 1;
      if (resumeData.projects[projIndex]) {
        const newDescription = resumeData.projects[projIndex].description.replace(
          new RegExp(`\\b${issue.text}\\b`, 'gi'), 
          issue.replacement || issue.text
        );
        
        setResumeData(prev => ({
          ...prev,
          projects: prev.projects.map((proj, i) => 
            i === projIndex ? { ...proj, description: newDescription } : proj
          )
        }));
      }
    }
    
    // Remove the fixed issue
    setGrammarIssues(prev => prev.filter((_, i) => i !== issueIndex));
  };

  // Ignore a grammar suggestion
  const ignoreGrammarSuggestion = (issueIndex) => {
    setGrammarIssues(prev => prev.filter((_, i) => i !== issueIndex));
  };

  // Function to check consistency across the resume
  const checkConsistency = () => {
    setIsCheckingConsistency(true);
    const issues = [];
    
    // Check date format consistency
    checkDateFormatConsistency(issues);
    
    // Check bullet point consistency
    checkBulletPointConsistency(issues);
    
    // Check tense consistency
    checkTenseConsistency(issues);
    
    // Check capitalization consistency
    checkCapitalizationConsistency(issues);
    
    // Check contact information consistency
    checkContactInfoConsistency(issues);
    
    // Check skills proficiency scale consistency
    checkSkillsConsistency(issues);
    
    // Check section ordering consistency
    checkSectionOrderConsistency(issues);
    
    setTimeout(() => {
      setConsistencyIssues(issues);
      setIsConsistencyCheckOpen(true);
      setIsCheckingConsistency(false);
    }, 1000);
  };

  // Check for consistent date formats
  const checkDateFormatConsistency = (issues) => {
    const dateFormats = [];
    
    // Check experience dates
    resumeData.experiences.forEach(exp => {
      if (exp.duration) {
        dateFormats.push(exp.duration);
      }
    });
    
    // Check education dates
    resumeData.education.forEach(edu => {
      if (edu.year) {
        dateFormats.push(edu.year);
      }
    });
    
    // Analyze date formats
    const formatTypes = dateFormats.map(date => {
      if (date.includes('Present')) return 'present';
      if (date.includes('-')) return 'range';
      if (date.includes('to')) return 'to';
      if (/^\d{4}$/.test(date)) return 'year-only';
      return 'other';
    });
    
    const uniqueFormats = [...new Set(formatTypes)];
    if (uniqueFormats.length > 1) {
      issues.push({
        type: 'date-format',
        severity: 'medium',
        message: 'Inconsistent date formats detected',
        description: 'Your dates use different formats (e.g., "2020 - Present", "2018-2020", "2015 to 2018"). Consider using a consistent format throughout your resume.',
        section: 'All Date Fields',
        fix: 'Standardize all dates to use the same format (e.g., "Jan 2020 - Present" or "2020-2022")'
      });
    }
  };

  // Check for consistent use of bullet points
  const checkBulletPointConsistency = (issues) => {
    let hasBulletPoints = false;
    let hasNoBulletPoints = false;
    
    // Check experiences
    resumeData.experiences.forEach(exp => {
      if (exp.description && exp.description.includes('•')) {
        hasBulletPoints = true;
      } else if (exp.description && exp.description.trim().length > 0) {
        hasNoBulletPoints = true;
      }
    });
    
    if (hasBulletPoints && hasNoBulletPoints) {
      issues.push({
        type: 'bullet-consistency',
        severity: 'low',
        message: 'Inconsistent use of bullet points',
        description: 'Some experience descriptions use bullet points while others do not.',
        section: 'Experience Descriptions',
        fix: 'Use bullet points consistently across all experience descriptions or use none at all'
      });
    }
  };

  // Check for consistent verb tense
  const checkTenseConsistency = (issues) => {
    const currentJobs = resumeData.experiences.filter(exp => 
      exp.duration && exp.duration.includes('Present')
    );
    
    const pastJobs = resumeData.experiences.filter(exp => 
      exp.duration && !exp.duration.includes('Present')
    );
    
    // Check current jobs for present tense
    currentJobs.forEach(job => {
      if (job.description) {
        const pastTenseWords = job.description.match(/\b(developed|managed|created|built|designed|implemented)\b/gi);
        if (pastTenseWords && pastTenseWords.length > 0) {
          issues.push({
            type: 'tense-consistency',
            severity: 'medium',
            message: 'Possible tense inconsistency in current position',
            description: `Current position description uses past tense verbs: ${pastTenseWords.join(', ')}`,
            section: `Experience: ${job.position} at ${job.company}`,
            fix: 'Use present tense for current positions (e.g., "develop", "manage", "create")'
          });
        }
      }
    });
    
    // Check past jobs for present tense
    pastJobs.forEach(job => {
      if (job.description) {
        const presentTenseWords = job.description.match(/\b(develop|manage|create|build|design|implement)\b/gi);
        if (presentTenseWords && presentTenseWords.length > 0) {
          issues.push({
            type: 'tense-consistency',
            severity: 'medium',
            message: 'Possible tense inconsistency in past position',
            description: `Past position description uses present tense verbs: ${presentTenseWords.join(', ')}`,
            section: `Experience: ${job.position} at ${job.company}`,
            fix: 'Use past tense for previous positions (e.g., "developed", "managed", "created")'
          });
        }
      }
    });
  };

  // Check for consistent capitalization
  const checkCapitalizationConsistency = (issues) => {
    const jobTitles = resumeData.experiences.map(exp => exp.position);
    const uniqueCapitalizations = new Set();
    
    jobTitles.forEach(title => {
      if (title) {
        // Check if title is all caps, title case, or sentence case
        if (title === title.toUpperCase()) {
          uniqueCapitalizations.add('all-caps');
        } else if (title === title.charAt(0).toUpperCase() + title.slice(1).toLowerCase()) {
          uniqueCapitalizations.add('sentence-case');
        } else {
          // Check for title case (most words capitalized)
          const words = title.split(' ');
          const capitalizedWords = words.filter(word => 
            word.charAt(0) === word.charAt(0).toUpperCase()
          );
          if (capitalizedWords.length > words.length / 2) {
            uniqueCapitalizations.add('title-case');
          } else {
            uniqueCapitalizations.add('mixed-case');
          }
        }
      }
    });
    
    if (uniqueCapitalizations.size > 1) {
      issues.push({
        type: 'capitalization-consistency',
        severity: 'low',
        message: 'Inconsistent job title capitalization',
        description: 'Job titles use different capitalization styles throughout your resume.',
        section: 'Job Titles',
        fix: 'Use consistent capitalization for all job titles (e.g., all Title Case or all Sentence case)'
      });
    }
  };

  // Check for consistent contact information format
  const checkContactInfoConsistency = (issues) => {
    const { phone, email, linkedin, portfolio } = resumeData;
    const issuesFound = [];
    
    // Check phone format
    if (phone && !/^[+]?[\d\s\-().]+$/.test(phone)) {
      issuesFound.push('phone number format');
    }
    
    // Check email format
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      issuesFound.push('email format');
    }
    
    // Check LinkedIn format
    if (linkedin && !linkedin.includes('linkedin.com')) {
      issuesFound.push('LinkedIn URL format');
    }
    
    // Check portfolio format
    if (portfolio && !portfolio.includes('.') && !portfolio.startsWith('http')) {
      issuesFound.push('portfolio URL format');
    }
    
    if (issuesFound.length > 0) {
      issues.push({
        type: 'contact-consistency',
        severity: 'high',
        message: 'Contact information format issues',
        description: `The following contact information formats may be inconsistent: ${issuesFound.join(', ')}`,
        section: 'Contact Information',
        fix: 'Use standard formats for contact information (e.g., (123) 456-7890, email@example.com, linkedin.com/in/name)'
      });
    }
  };

  // Check for consistent skills proficiency representation
  const checkSkillsConsistency = (issues) => {
    const proficiencyLevels = resumeData.skills.map(skill => skill.level);
    const hasDescriptive = resumeData.skills.some(skill => 
      typeof skill.level === 'string' || 
      (skill.level !== undefined && (skill.level < 0 || skill.level > 100))
    );
    
    const hasNumerical = resumeData.skills.some(skill => 
      typeof skill.level === 'number' && skill.level >= 0 && skill.level <= 100
    );
    
    if (hasDescriptive && hasNumerical) {
      issues.push({
        type: 'skills-consistency',
        severity: 'medium',
        message: 'Inconsistent skills proficiency representation',
        description: 'Skills use both numerical proficiency levels (0-100) and descriptive levels.',
        section: 'Skills Section',
        fix: 'Use consistent proficiency representation (either all numerical or all descriptive)'
      });
    }
  };

  // Check for consistent section ordering
  const checkSectionOrderConsistency = (issues) => {
    // This would typically check if similar sections are ordered consistently
    // For example, if experiences are in reverse chronological order, all should be
    
    const experiencesWithDates = resumeData.experiences
      .filter(exp => exp.duration)
      .map(exp => {
        const dates = exp.duration.match(/\d{4}/g) || [];
        return {
          experience: exp,
          startYear: dates[0] ? parseInt(dates[0]) : null,
          endYear: dates[1] ? parseInt(dates[1]) : (exp.duration.includes('Present') ? new Date().getFullYear() : null)
        };
      });
    
    // Check if experiences are in reverse chronological order
    for (let i = 0; i < experiencesWithDates.length - 1; i++) {
      const current = experiencesWithDates[i];
      const next = experiencesWithDates[i + 1];
      
      if (current.startYear && next.startYear && current.startYear < next.startYear) {
        issues.push({
          type: 'section-order',
          severity: 'medium',
          message: 'Experiences not in reverse chronological order',
          description: `"${next.experience.position}" (${next.experience.duration}) appears before "${current.experience.position}" (${current.experience.duration})`,
          section: 'Experience Section',
          fix: 'Order experiences in reverse chronological order (most recent first)'
        });
        break;
      }
    }
  };

  // Apply a consistency fix
  const applyConsistencyFix = (issueIndex) => {
    const issue = consistencyIssues[issueIndex];
    
    switch(issue.type) {
      case 'date-format':
        // Standardize all dates to "YYYY - YYYY" or "YYYY - Present" format
        const updatedExperiences = resumeData.experiences.map(exp => {
          if (exp.duration) {
            const dates = exp.duration.match(/\d{4}/g) || [];
            let newDuration = exp.duration;
            
            if (dates.length === 2) {
              newDuration = `${dates[0]} - ${dates[1]}`;
            } else if (dates.length === 1 && exp.duration.includes('Present')) {
              newDuration = `${dates[0]} - Present`;
            }
            
            return { ...exp, duration: newDuration };
          }
          return exp;
        });
        
        const updatedEducation = resumeData.education.map(edu => {
          if (edu.year) {
            const dates = edu.year.match(/\d{4}/g) || [];
            if (dates.length === 2) {
              return { ...edu, year: `${dates[0]} - ${dates[1]}` };
            }
          }
          return edu;
        });
        
        setResumeData(prev => ({
          ...prev,
          experiences: updatedExperiences,
          education: updatedEducation
        }));
        break;
        
      case 'bullet-consistency':
        // Add bullet points to all experience descriptions
        const experiencesWithBullets = resumeData.experiences.map(exp => {
          if (exp.description && !exp.description.includes('•') && exp.description.trim().length > 0) {
            // Split by new lines and add bullets
            const lines = exp.description.split('\n').filter(line => line.trim().length > 0);
            const bulletedLines = lines.map(line => line.startsWith('•') ? line : `• ${line}`);
            return { ...exp, description: bulletedLines.join('\n') };
          }
          return exp;
        });
        
        setResumeData(prev => ({
          ...prev,
          experiences: experiencesWithBullets
        }));
        break;
        
      case 'skills-consistency':
        // Convert all skills to numerical proficiency (0-100)
        const numericalSkills = resumeData.skills.map(skill => {
          if (typeof skill.level === 'string') {
            // Convert descriptive levels to numerical
            const descriptiveLevels = {
              'beginner': 30,
              'basic': 40,
              'intermediate': 60,
              'advanced': 80,
              'expert': 95,
              'master': 100
            };
            
            const level = descriptiveLevels[skill.level.toLowerCase()] || 50;
            return { ...skill, level };
          }
          return skill;
        });
        
        setResumeData(prev => ({
          ...prev,
          skills: numericalSkills
        }));
        break;
        
      default:
        // For other issue types, we can't automatically fix
        alert(`Please manually address: ${issue.fix}`);
        break;
    }
    
    // Remove the fixed issue
    setConsistencyIssues(prev => prev.filter((_, i) => i !== issueIndex));
  };

  // Ignore a consistency issue
  const ignoreConsistencyIssue = (issueIndex) => {
    setConsistencyIssues(prev => prev.filter((_, i) => i !== issueIndex));
  };

  // Text statistics and readability formulas
  const calculateReadability = (text) => {
    if (!text || text.trim().length === 0) return null;
    
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const words = text.split(/\s+/).filter(w => w.length > 0);
    const characters = text.replace(/\s/g, '').length;
    
    if (words.length === 0 || sentences.length === 0) return null;
    
    // Average words per sentence
    const wordsPerSentence = words.length / sentences.length;
    
    // Average characters per word
    const charactersPerWord = characters / words.length;
    
    // Syllable count estimation
    const syllableCount = estimateSyllables(text);
    const syllablesPerWord = syllableCount / words.length;
    
    // Calculate various readability scores
    const fleschKincaidGrade = calculateFleschKincaidGradeLevel(wordsPerSentence, syllablesPerWord);
    const fleschReadingEase = calculateFleschReadingEase(wordsPerSentence, syllablesPerWord);
    const gunningFog = calculateGunningFogIndex(wordsPerSentence, syllablesPerWord);
    const smog = calculateSMOGIndex(sentences.length, syllableCount);
    const colemanLiau = calculateColemanLiauIndex(characters, words.length, sentences.length);
    
    return {
      words: words.length,
      sentences: sentences.length,
      characters,
      wordsPerSentence: wordsPerSentence.toFixed(1),
      charactersPerWord: charactersPerWord.toFixed(1),
      syllablesPerWord: syllablesPerWord.toFixed(1),
      fleschKincaidGrade: fleschKincaidGrade.toFixed(1),
      fleschReadingEase: fleschReadingEase.toFixed(0),
      gunningFog: gunningFog.toFixed(1),
      smog: smog.toFixed(1),
      colemanLiau: colemanLiau.toFixed(1),
      overallScore: calculateOverallScore(fleschKincaidGrade, fleschReadingEase)
    };
  };

  // Estimate syllables in text
  const estimateSyllables = (text) => {
    let syllableCount = 0;
    const words = text.toLowerCase().split(/\s+/);
    
    words.forEach(word => {
      // Basic syllable estimation rules
      word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
      word = word.replace(/^y/, '');
      
      const syllableMatches = word.match(/[aeiouy]{1,2}/g);
      syllableCount += syllableMatches ? syllableMatches.length : 1;
    });
    
    return syllableCount;
  };

  // Calculate Flesch-Kincaid Grade Level
  const calculateFleschKincaidGradeLevel = (wordsPerSentence, syllablesPerWord) => {
    return 0.39 * wordsPerSentence + 11.8 * syllablesPerWord - 15.59;
  };

  // Calculate Flesch Reading Ease
  const calculateFleschReadingEase = (wordsPerSentence, syllablesPerWord) => {
    return 206.835 - (1.015 * wordsPerSentence) - (84.6 * syllablesPerWord);
  };

  // Calculate Gunning Fog Index
  const calculateGunningFogIndex = (wordsPerSentence, syllablesPerWord) => {
    return 0.4 * (wordsPerSentence + 100 * (syllablesPerWord / wordsPerSentence));
  };

  // Calculate SMOG Index
  const calculateSMOGIndex = (sentences, syllables) => {
    return 1.043 * Math.sqrt(syllables * (30 / sentences)) + 3.1291;
  };

  // Calculate Coleman-Liau Index
  const calculateColemanLiauIndex = (characters, words, sentences) => {
    const L = (characters / words) * 100;
    const S = (sentences / words) * 100;
    return 0.0588 * L - 0.296 * S - 15.8;
  };

  // Calculate overall readability score (0-100)
  const calculateOverallScore = (fleschKincaid, fleschReadingEase) => {
    // Normalize scores to a 0-100 scale
    const normalizedKincaid = Math.max(0, Math.min(100, 100 - (fleschKincaid * 5)));
    const normalizedReadingEase = Math.max(0, Math.min(100, fleschReadingEase));
    
    // Weighted average favoring reading ease
    return Math.round((normalizedKincaid * 0.4) + (normalizedReadingEase * 0.6));
  };

  // Get readability interpretation
  const getReadabilityInterpretation = (score) => {
    if (score >= 90) return { level: 'Excellent', description: 'Very easy to read. Appropriate for all audiences.' };
    if (score >= 80) return { level: 'Very Good', description: 'Easy to read. Conversational tone.' };
    if (score >= 70) return { level: 'Good', description: 'Fairly easy to read. Appropriate for general audience.' };
    if (score >= 60) return { level: 'Fair', description: 'Plain English. Easily understood by 13-15 year olds.' };
    if (score >= 50) return { level: 'Average', description: 'Moderately difficult. Appropriate for high school graduates.' };
    if (score >= 30) return { level: 'Difficult', description: 'Hard to read. Appropriate for college level.' };
    return { level: 'Very Difficult', description: 'Very hard to read. Best for experts in the field.' };
  };

  // Get grade level interpretation
  const getGradeLevelInterpretation = (gradeLevel) => {
    if (gradeLevel <= 6) return '6th grade or lower';
    if (gradeLevel <= 8) return '7th-8th grade (Middle School)';
    if (gradeLevel <= 12) return '9th-12th grade (High School)';
    if (gradeLevel <= 16) return 'College level';
    return 'Graduate level or higher';
  };

  // Calculate readability for the entire resume
  const calculateResumeReadability = () => {
    setIsCalculatingReadability(true);
    
    const scores = {
      overall: { text: 'Full Resume', content: getAllResumeText() },
      summary: { text: 'Professional Summary', content: resumeData.summary },
      experiences: resumeData.experiences.map((exp, i) => ({
        text: `Experience: ${exp.position} at ${exp.company}`,
        content: exp.description
      })),
      education: resumeData.education.map((edu, i) => ({
        text: `Education: ${edu.degree}`,
        content: edu.achievements || ''
      })),
      projects: resumeData.projects.map((proj, i) => ({
        text: `Project: ${proj.name}`,
        content: proj.description
      }))
    };
    
    // Calculate scores for each section
    const calculatedScores = {};
    
    // Overall score
    calculatedScores.overall = {
      ...scores.overall,
      metrics: calculateReadability(scores.overall.content)
    };
    
    // Summary score
    calculatedScores.summary = {
      ...scores.summary,
      metrics: calculateReadability(scores.summary.content)
    };
    
    // Experience scores
    calculatedScores.experiences = scores.experiences.map(exp => ({
      ...exp,
      metrics: calculateReadability(exp.content)
    }));
    
    // Education scores
    calculatedScores.education = scores.education.map(edu => ({
      ...edu,
      metrics: calculateReadability(edu.content)
    }));
    
    // Project scores
    calculatedScores.projects = scores.projects.map(proj => ({
      ...proj,
      metrics: calculateReadability(proj.content)
    }));
    
    setTimeout(() => {
      setReadabilityScores(calculatedScores);
      setIsReadabilityOpen(true);
      setIsCalculatingReadability(false);
    }, 1000);
  };

  // Get all resume text for overall readability calculation
  const getAllResumeText = () => {
    let text = '';
    
    // Add summary
    if (resumeData.summary) text += resumeData.summary + '. ';
    
    // Add experiences
    resumeData.experiences.forEach(exp => {
      if (exp.description) text += exp.description + '. ';
    });
    
    // Add education achievements
    resumeData.education.forEach(edu => {
      if (edu.achievements) text += edu.achievements + '. ';
    });
    
    // Add project descriptions
    resumeData.projects.forEach(proj => {
      if (proj.description) text += proj.description + '. ';
    });
    
    return text;
  };

  // Get suggestions for improving readability
  const getReadabilitySuggestions = (metrics) => {
    const suggestions = [];
    
    if (!metrics) return suggestions;
    
    if (metrics.wordsPerSentence > 20) {
      suggestions.push('Break long sentences into shorter ones (aim for 15-20 words per sentence).');
    }
    
    if (metrics.fleschKincaidGrade > 12) {
      suggestions.push('Simplify complex language. Use shorter words and clearer phrasing.');
    }
    
    if (metrics.fleschReadingEase < 60) {
      suggestions.push('Increase reading ease by using more common words and shorter sentences.');
    }
    
    if (metrics.charactersPerWord > 6) {
      suggestions.push('Use shorter words where possible without losing meaning.');
    }
    
    if (suggestions.length === 0) {
      suggestions.push('Your text has good readability. Maintain this clear communication style.');
    }
    
    return suggestions;
  };

  // Function to check accessibility
  const checkAccessibility = () => {
    setIsCheckingAccessibility(true);
    const issues = [];
    let score = 100; // Start with perfect score, deduct for issues
    
    // Check color contrast
    const contrastIssues = checkColorContrast();
    issues.push(...contrastIssues);
    score -= contrastIssues.length * 5;
    
    // Check heading structure
    const headingIssues = checkHeadingStructure();
    issues.push(...headingIssues);
    score -= headingIssues.length * 3;
    
    // Check link accessibility
    const linkIssues = checkLinkAccessibility();
    issues.push(...linkIssues);
    score -= linkIssues.length * 2;
    
    // Check language attribute
    const languageIssues = checkLanguageAttribute();
    issues.push(...languageIssues);
    score -= languageIssues.length * 10;
    
    // Check text accessibility
    const textIssues = checkTextAccessibility();
    issues.push(...textIssues);
    score -= textIssues.length * 2;
    
    // Ensure score doesn't go below 0
    score = Math.max(0, score);
    
    setTimeout(() => {
      setAccessibilityIssues(issues);
      setAccessibilityScore(score);
      setIsAccessibilityOpen(true);
      setIsCheckingAccessibility(false);
    }, 1000);
  };

  // Check color contrast ratios
  const checkColorContrast = () => {
    const issues = [];
    // Simulate checking contrast for resume template colors
    // In a real implementation, this would analyze the actual rendered colors
    
    // Check primary text contrast
    issues.push({
      type: 'color-contrast',
      severity: 'medium',
      message: 'Check text color contrast',
      description: 'Ensure text has sufficient contrast with background colors (minimum 4.5:1 for normal text)',
      section: 'All Text Elements',
      fix: 'Use high contrast color combinations (e.g., black text on white background)',
      wcag: '1.4.3 Contrast (Minimum)'
    });
    
    return issues;
  };

  // Check heading structure
  const checkHeadingStructure = () => {
    const issues = [];
    
    // Check if resume has proper heading structure
    // In a real implementation, this would analyze the actual DOM structure
    
    issues.push({
      type: 'heading-structure',
      severity: 'high',
      message: 'Use proper heading structure',
      description: 'Resume should use proper heading hierarchy (h1, h2, h3, etc.) for document structure',
      section: 'Resume Structure',
      fix: 'Use <h1> for main title, <h2> for section headings, <h3> for subsections',
      wcag: '1.3.1 Info and Relationships'
    });
    
    return issues;
  };

  // Check link accessibility
  const checkLinkAccessibility = () => {
    const issues = [];
    const { linkedin, portfolio } = resumeData;
    
    // Check if links have descriptive text
    if (linkedin && !linkedin.includes('linkedin.com')) {
      issues.push({
        type: 'link-accessibility',
        severity: 'medium',
        message: 'Make LinkedIn URL more accessible',
        description: 'Use the full LinkedIn profile URL for better accessibility',
        section: 'Contact Information',
        fix: 'Use format: https://linkedin.com/in/username',
        wcag: '2.4.4 Link Purpose (In Context)'
      });
    }
    
    if (portfolio && !portfolio.startsWith('http')) {
      issues.push({
        type: 'link-accessibility',
        severity: 'medium',
        message: 'Make portfolio URL more accessible',
        description: 'Use the full website URL for better accessibility',
        section: 'Contact Information',
        fix: 'Use format: https://yourportfolio.com',
        wcag: '2.4.4 Link Purpose (In Context)'
      });
    }
    
    return issues;
  };

  // Check language attribute
  const checkLanguageAttribute = () => {
    const issues = [];
    
    // In a real implementation, this would check the lang attribute on the HTML element
    issues.push({
      type: 'language-attribute',
      severity: 'high',
      message: 'Specify document language',
      description: 'Screen readers need to know the language of your document to pronounce content correctly',
      section: 'Document Structure',
      fix: 'Add lang="en" attribute to the HTML element (will be added in PDF export)',
      wcag: '3.1.1 Language of Page'
    });
    
    return issues;
  };

  // Check text accessibility
  const checkTextAccessibility = () => {
    const issues = [];
    
    // Check for accessibility issues in text content
    if (resumeData.summary && resumeData.summary.length > 150) {
      issues.push({
        type: 'text-accessibility',
        severity: 'low',
        message: 'Consider breaking up long paragraphs',
        description: 'Long paragraphs can be difficult to read for people with cognitive disabilities',
        section: 'Professional Summary',
        fix: 'Break long paragraphs into shorter ones (2-3 sentences each)',
        wcag: '1.3.1 Info and Relationships'
      });
    }
    
    // Check for complex language
    const complexWords = ['utilize', 'facilitate', 'leverage', 'optimize', 'implement', 'strategize'];
    let hasComplexLanguage = false;
    
    // Check summary for complex language
    if (resumeData.summary) {
      hasComplexLanguage = complexWords.some(word => 
        resumeData.summary.toLowerCase().includes(word)
      );
    }
    
    // Check experiences for complex language
    if (!hasComplexLanguage) {
      hasComplexLanguage = resumeData.experiences.some(exp => 
        exp.description && complexWords.some(word => 
          exp.description.toLowerCase().includes(word)
        )
      );
    }
    
    if (hasComplexLanguage) {
      issues.push({
        type: 'text-accessibility',
        severity: 'low',
        message: 'Consider simplifying complex language',
        description: 'Some words may be difficult to understand for people with cognitive disabilities',
        section: 'Multiple Sections',
        fix: 'Use simpler alternatives (e.g., "use" instead of "utilize")',
        wcag: '3.1.5 Reading Level'
      });
    }
    
    return issues;
  };

  // Get accessibility score interpretation
  const getAccessibilityInterpretation = (score) => {
    if (score >= 90) return { level: 'Excellent', description: 'Highly accessible. Meets most WCAG guidelines.' };
    if (score >= 80) return { level: 'Very Good', description: 'Good accessibility. Minor improvements needed.' };
    if (score >= 70) return { level: 'Good', description: 'Moderately accessible. Some improvements needed.' };
    if (score >= 50) return { level: 'Fair', description: 'Basic accessibility. Several improvements needed.' };
    return { level: 'Poor', description: 'Low accessibility. Significant improvements needed.' };
  };

  // Get WCAG guideline information
  const getWCAGInfo = (guideline) => {
    const wcagGuidelines = {
      '1.4.3': {
        title: 'Contrast (Minimum)',
        level: 'AA',
        description: 'Text and images of text must have a contrast ratio of at least 4.5:1.'
      },
      '1.3.1': {
        title: 'Info and Relationships',
        level: 'A',
        description: 'Information, structure, and relationships conveyed through presentation can be programmatically determined.'
      },
      '2.4.4': {
        title: 'Link Purpose (In Context)',
        level: 'A',
        description: 'The purpose of each link can be determined from the link text alone or from the link text together with its programmatically determined link context.'
      },
      '3.1.1': {
        title: 'Language of Page',
        level: 'A',
        description: 'The default human language of each Web page can be programmatically determined.'
      },
      '3.1.5': {
        title: 'Reading Level',
        level: 'AAA',
        description: 'When text requires reading ability more advanced than the lower secondary education level, supplemental content or a version that does not require reading ability more advanced than the lower secondary education level is available.'
      }
    };
    
    return wcagGuidelines[guideline] || { title: 'Unknown Guideline', level: '', description: '' };
  };

  // Apply an accessibility fix
  const applyAccessibilityFix = (issueIndex) => {
    const issue = accessibilityIssues[issueIndex];
    
    switch(issue.type) {
      case 'link-accessibility':
        // Fix LinkedIn URL
        if (issue.section === 'Contact Information' && issue.message.includes('LinkedIn')) {
          setResumeData(prev => ({
            ...prev,
            linkedin: 'https://linkedin.com/in/username'
          }));
        }
        // Fix portfolio URL
        else if (issue.section === 'Contact Information' && issue.message.includes('portfolio')) {
          setResumeData(prev => ({
            ...prev,
            portfolio: 'https://yourportfolio.com'
          }));
        }
        break;
        
      case 'text-accessibility':
        // Simplify complex language in summary
        if (issue.section === 'Professional Summary') {
          const simplifiedSummary = resumeData.summary
            .replace(/\butilize\b/gi, 'use')
            .replace(/\bfacilitate\b/gi, 'help')
            .replace(/\bleverage\b/gi, 'use')
            .replace(/\boptimize\b/gi, 'improve')
            .replace(/\bimplement\b/gi, 'set up')
            .replace(/\bstrategize\b/gi, 'plan');
          
          setResumeData(prev => ({
            ...prev,
            summary: simplifiedSummary
          }));
        }
        break;
        
      default:
        // For other issue types, we can't automatically fix
        alert(`Please manually address: ${issue.fix}`);
        break;
    }
    
    // Remove the fixed issue
    setAccessibilityIssues(prev => prev.filter((_, i) => i !== issueIndex));
  };

  // Ignore an accessibility issue
  const ignoreAccessibilityIssue = (issueIndex) => {
    setAccessibilityIssues(prev => prev.filter((_, i) => i !== issueIndex));
  };

  const ReadabilitySection = ({ data, isOverall = false }) => {
  if (!data.metrics) {
    return (
      <div className="readability-section">
        <h4>{data.text}</h4>
        <p className="no-data">Not enough text to calculate readability.</p>
      </div>
    );
  }
  
  const interpretation = getReadabilityInterpretation(data.metrics.overallScore);
  const gradeInterpretation = getGradeLevelInterpretation(data.metrics.fleschKincaidGrade);
  const suggestions = getReadabilitySuggestions(data.metrics);
  
  return (
    <div className="readability-section">
      <h4>{data.text}</h4>
      
      <div className="readability-score-display">
        <div className="score-circle">
          <div className="circle-progress" style={{ 
            background: `conic-gradient(#4f46e5 ${data.metrics.overallScore * 3.6}deg, #e5e7eb 0deg)` 
          }}>
            <span>{data.metrics.overallScore}</span>
          </div>
          <div className="score-label">Readability Score</div>
        </div>
        
        <div className="score-interpretation">
          <h5 className={`score-level-${interpretation.level.replace(' ', '-').toLowerCase()}`}>
            {interpretation.level}
          </h5>
          <p>{interpretation.description}</p>
          <p>Approximate grade level: {gradeInterpretation}</p>
        </div>
      </div>
      
      <div className="readability-metrics">
        <h5>Detailed Metrics</h5>
        <div className="metrics-grid">
          <div className="metric-item">
            <span className="metric-label">Words</span>
            <span className="metric-value">{data.metrics.words}</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Sentences</span>
            <span className="metric-value">{data.metrics.sentences}</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Words/Sentence</span>
            <span className="metric-value">{data.metrics.wordsPerSentence}</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Chars/Word</span>
            <span className="metric-value">{data.metrics.charactersPerWord}</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Flesch-Kincaid Grade</span>
            <span className="metric-value">{data.metrics.fleschKincaidGrade}</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Flesch Reading Ease</span>
            <span className="metric-value">{data.metrics.fleschReadingEase}</span>
          </div>
          {isOverall && (
            <>
              <div className="metric-item">
                <span className="metric-label">Gunning Fog Index</span>
                <span className="metric-value">{data.metrics.gunningFog}</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">SMOG Index</span>
                <span className="metric-value">{data.metrics.smog}</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Coleman-Liau Index</span>
                <span className="metric-value">{data.metrics.colemanLiau}</span>
              </div>
            </>
          )}
        </div>
      </div>
      
      <div className="readability-suggestions">
        <h5>Suggestions for Improvement</h5>
        <ul>
          {suggestions.map((suggestion, index) => (
            <li key={index}>{suggestion}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

  return (
    <div className="resume-builder">
      <header className="resume-header">
        <h1>AI Resume Builder</h1>
        <p>Create a professional resume in minutes with our AI-powered tool</p>
        <div className="template-selector">
          <span>Choose a template: </span>
          {templates.map(template => (
            <button
              key={template.id}
              className={`template-btn ${selectedTemplate === template.id ? 'active' : ''}`}
              style={{ backgroundColor: template.color }}
              onClick={() => setSelectedTemplate(template.id)}
            >
              {template.name}
            </button>
          ))}
        </div>
      </header>
      
      <div className="app-content">
        <div className="input-section">
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'personal' ? 'active' : ''}`}
              onClick={() => setActiveTab('personal')}
            >
              Personal
            </button>
            <button 
              className={`tab ${activeTab === 'experience' ? 'active' : ''}`}
              onClick={() => setActiveTab('experience')}
            >
              Experience
            </button>
            <button 
              className={`tab ${activeTab === 'skills' ? 'active' : ''}`}
              onClick={() => setActiveTab('skills')}
            >
              Skills
            </button>
            <button 
              className={`tab ${activeTab === 'saved' ? 'active' : ''}`}
              onClick={() => setActiveTab('saved')}
            >
              Saved
            </button>
            <button 
              className={`tab ${activeTab === 'ats' ? 'active' : ''}`}
              onClick={() => setActiveTab('ats')}
            >
              ATS Scan
            </button>
            <button 
              className={`tab ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('analytics');
                generateAnalytics();
              }}
            >
              Analytics
            </button>
            <button 
              className={`tab ${activeTab === 'skillgap' ? 'active' : ''}`}
              onClick={() => setActiveTab('skillgap')}
            >
              Skill Gap
            </button>
          </div>
          
          {activeTab === 'personal' && (
            <div className="tab-content">
              <h2>Personal Information</h2>
              
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={resumeData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={resumeData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  value={resumeData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="address">Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={resumeData.address}
                  onChange={handleInputChange}
                  placeholder="Enter your address"
                />
              </div>

              <div className="form-group">
                <label htmlFor="linkedin">LinkedIn</label>
                <input
                  type="text"
                  id="linkedin"
                  name="linkedin"
                  value={resumeData.linkedin}
                  onChange={handleInputChange}
                  placeholder="LinkedIn profile URL"
                />
              </div>

              <div className="form-group">
                <label htmlFor="portfolio">Portfolio</label>
                <input
                  type="text"
                  id="portfolio"
                  name="portfolio"
                  value={resumeData.portfolio}
                  onChange={handleInputChange}
                  placeholder="Portfolio website URL"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="summary">Professional Summary</label>
                <textarea
                  id="summary"
                  name="summary"
                  rows="4"
                  value={resumeData.summary}
                  onChange={handleInputChange}
                  placeholder="Briefly describe your professional background"
                />
                <button className="ai-suggestion-btn" onClick={() => generateAISuggestions()}>
                  Get AI Suggestions
                </button>
                {aiSuggestions.summary && (
                  <div className="suggestion-box">
                    <p>AI Suggestion:</p>
                    <div className="suggestion-text">{aiSuggestions.summary}</div>
                    <button onClick={() => applySuggestion('summary', aiSuggestions.summary)}>
                      Apply Suggestion
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {activeTab === 'experience' && (
            <div className="tab-content">
              <h2>Work Experience</h2>
              
              {resumeData.experiences.map(exp => (
                <div key={exp.id} className="form-group experience-group">
                  <label>Position</label>
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) => handleExperienceChange(exp.id, 'position', e.target.value)}
                    placeholder="e.g. Senior Developer"
                  />
                  
                  <label>Company</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => handleExperienceChange(exp.id, 'company', e.target.value)}
                    placeholder="Company name"
                  />
                  
                  <label>Duration</label>
                  <input
                    type="text"
                    value={exp.duration}
                    onChange={(e) => handleExperienceChange(exp.id, 'duration', e.target.value)}
                    placeholder="e.g. 2020 - Present"
                  />
                  
                  <label>Description</label>
                  <div className="description-with-suggestions">
            <textarea
              rows="3"
              value={exp.description}
              onChange={(e) => handleExperienceChange(exp.id, 'description', e.target.value)}
              placeholder="Describe your responsibilities and achievements"
            />
            <button 
              className="suggest-verbs-btn"
              onClick={() => suggestActionVerbs(exp.id)}
              title="Get action verb suggestions"
            >
              Suggest Verbs
            </button>
            <button 
                className="quantify-achievement-btn"
                onClick={() => openAchievementQuantifier(exp.id)}
                title="Quantify achievements with metrics"
              >
                Add Metrics
              </button>
          </div>
                  
                  <button className="remove-btn" onClick={() => removeExperience(exp.id)}>
                    Remove Experience
                  </button>
                </div>
              ))}
              
              <button className="add-btn" onClick={addExperience}>Add Experience</button>

                {/* Action Verb Suggestions Modal */}
      {actionVerbSuggestions.length > 0 && (
        <div className="modal-overlay">
          <div className="modal action-verbs-modal">
            <h3>Action Verb Suggestions</h3>
            <p>Select a verb to add to your experience description:</p>
            <div className="verb-suggestions">
              {actionVerbSuggestions.map((verb, index) => (
                <button
                  key={index}
                  className="verb-btn"
                  onClick={() => applyActionVerb(verb)}
                >
                  {verb}
                </button>
              ))}
            </div>
            <div className="modal-actions">
              <button onClick={() => setActionVerbSuggestions([])}>Close</button>
            </div>
          </div>
        </div>
      )}
      {/* Achievement Quantifier Modal */}
      {isAchievementModalOpen && (
        <div className="modal-overlay">
          <div className="modal achievement-modal">
            <h3>Quantify Your Achievement</h3>
            <p>Add measurable metrics to make your achievements stand out</p>
            
            <div className="achievement-templates">
              <h4>Quick Templates</h4>
              <div className="template-grid">
                {achievementTemplates.map((template, index) => (
                  <button
                    key={index}
                    className="template-btn"
                    onClick={() => applyAchievementTemplate(template)}
                  >
                    {template.example}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="achievement-builder">
              <h4>Custom Achievement</h4>
              <div className="achievement-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Action</label>
                    <select
                      value={achievementMetrics.action}
                      onChange={(e) => setAchievementMetrics({...achievementMetrics, action: e.target.value})}
                    >
                      <option value="Increased">Increased</option>
                      <option value="Improved">Improved</option>
                      <option value="Reduced">Reduced</option>
                      <option value="Decreased">Decreased</option>
                      <option value="Saved">Saved</option>
                      <option value="Generated">Generated</option>
                      <option value="Grew">Grew</option>
                      <option value="Managed">Managed</option>
                      <option value="Led">Led</option>
                      <option value="Optimized">Optimized</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label>Subject</label>
                    <input
                      type="text"
                      value={achievementMetrics.subject}
                      onChange={(e) => setAchievementMetrics({...achievementMetrics, subject: e.target.value})}
                      placeholder="e.g., performance, costs, efficiency"
                    />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Amount</label>
                    <input
                      type="text"
                      value={achievementMetrics.amount}
                      onChange={(e) => setAchievementMetrics({...achievementMetrics, amount: e.target.value})}
                      placeholder="e.g., 25, 500K, 2M"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Metric</label>
                    <select
                      value={achievementMetrics.metric}
                      onChange={(e) => setAchievementMetrics({...achievementMetrics, metric: e.target.value})}
                    >
                      <option value="%">% (percentage)</option>
                      <option value="$">$ (dollars)</option>
                      <option value="hours">hours</option>
                      <option value="days">days</option>
                      <option value="users">users</option>
                      <option value="points">points</option>
                      <option value="">(none)</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Time Period (optional)</label>
                  <input
                    type="text"
                    value={achievementMetrics.timePeriod}
                    onChange={(e) => setAchievementMetrics({...achievementMetrics, timePeriod: e.target.value})}
                    placeholder="e.g., per week, in 6 months, annually"
                  />
                </div>
                
                <div className="achievement-preview">
                  <strong>Preview:</strong> 
                  {achievementMetrics.amount ? 
                    ` ${achievementMetrics.action} ${achievementMetrics.subject} by ${achievementMetrics.amount}${achievementMetrics.metric} ${achievementMetrics.timePeriod}`.trim() : 
                    " Complete the form to see a preview"}
                </div>
              </div>
            </div>
            
            <div className="modal-actions">
              <button className="primary-btn" onClick={applyAchievement}>
                Add to Experience
              </button>
              <button onClick={() => setIsAchievementModalOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
              <h2>Education</h2>
              
              {resumeData.education.map(edu => (
                <div key={edu.id} className="form-group education-group">
                  <label>Degree</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => handleExperienceChange(edu.id, 'degree', e.target.value)}
                    placeholder="e.g. B.S. in Computer Science"
                  />
                  
                  <label>Institution</label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => handleExperienceChange(edu.id, 'institution', e.target.value)}
                    placeholder="Institution name"
                  />
                  
                  <label>Year</label>
                  <input
                    type="text"
                    value={edu.year}
                    onChange={(e) => handleExperienceChange(edu.id, 'year', e.target.value)}
                    placeholder="e.g. 2014 - 2018"
                  />
                  
                  <label>Achievements</label>
                  <input
                    type="text"
                    value={edu.achievements}
                    onChange={(e) => handleExperienceChange(edu.id, 'achievements', e.target.value)}
                    placeholder="Honors, awards, etc."
                  />
                </div>
              ))}
            </div>
          )}
          
          {activeTab === 'skills' && (
            <div className="tab-content">
              <h2>Skills</h2>
              
              {resumeData.skills.map((skill, index) => (
                <div key={index} className="form-group skill-group">
                  <label>Skill Name</label>
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => handleSkillChange(index, 'name', e.target.value)}
                    placeholder="e.g. JavaScript"
                  />
                  
                  <label>Proficiency Level</label>
                  <div className="slider-container">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={skill.level}
                      onChange={(e) => handleSkillChange(index, 'level', e.target.value)}
                      className="slider"
                    />
                    <span className="slider-value">{skill.level}%</span>
                  </div>
                  
                  <button className="remove-btn" onClick={() => removeSkill(index)}>
                    Remove Skill
                  </button>
                </div>
              ))}
              
              <button className="add-btn" onClick={addSkill}>Add Skill</button>
              
              {aiSuggestions.skills && (
                <div className="suggestion-box">
                  <p>AI Skill Suggestions:</p>
                  <ul>
                    {aiSuggestions.skills.map((skill, index) => (
                      <li key={index}>
                        {skill.name} 
                        <button onClick={() => applySuggestion('skills', [skill])}>
                          Add
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeTab === 'saved' && (
            <div className="tab-content">
              <h2>Saved Resumes</h2>
              {savedResumes.length === 0 ? (
                <p>No saved resumes yet. Create one and click "Save Resume".</p>
              ) : (
                <div className="saved-resumes-list">
                  {savedResumes.map(resume => (
                    <div key={resume.id} className="saved-resume-item">
                      <div className="resume-info">
                        <h4>{resume.name}</h4>
                        <p>Saved on: {resume.date}</p>
                      </div>
                      <div className="resume-actions">
                        <button className="load-btn" onClick={() => loadResume(resume.id)}>
                          Load
                        </button>
                        <button className="delete-btn" onClick={() => deleteResume(resume.id)}>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'ats' && (
            <div className="tab-content">
              <h2>ATS Optimization Scanner</h2>
              <p>Scan your resume for compatibility with Applicant Tracking Systems used by employers.</p>
              
              <div className="ats-scanner">
                <button className="primary-btn" onClick={scanAtsCompatibility}>
                  Scan Resume for ATS Compatibility
                </button>
                
                {isAtsScanComplete && (
                  <div className="ats-results">
                    <h3>ATS Compatibility Score: {atsScore}/100</h3>
                    
                    <div className="score-visual">
                      <div className="score-bar">
                        <div 
                          className="score-progress" 
                          style={{ width: `${atsScore}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="score-interpretation">
                      {atsScore >= 80 && (
                        <p className="score-good">Excellent! Your resume is well-optimized for ATS systems.</p>
                      )}
                      {atsScore >= 60 && atsScore < 80 && (
                        <p className="score-medium">Good, but there's room for improvement in ATS optimization.</p>
                      )}
                      {atsScore < 60 && (
                        <p className="score-poor">Your resume needs significant improvements for ATS compatibility.</p>
                      )}
                    </div>
                    
                    {atsFeedback.length > 0 && (
                      <div className="ats-feedback">
                        <h4>Recommendations for Improvement:</h4>
                        <ul>
                          {atsFeedback.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
                
                <div className="ats-tips">
                  <h4>Tips for ATS-Optimized Resumes:</h4>
                  <ul>
                    <li>Use standard section headings (e.e., "Work Experience", "Education")</li>
                    <li>Include relevant keywords from job descriptions</li>
                    <li>Use common job titles rather than creative ones</li>
                    <li>Avoid tables, columns, and graphics that may not parse correctly</li>
                    <li>Include quantifiable achievements with numbers</li>
                    <li>Use standard fonts (e.g., Arial, Calibri, Times New Roman)</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="tab-content">
              <h2>Resume Analytics Dashboard</h2>
              <p>Comprehensive analysis of your resume's strengths and areas for improvement.</p>
              
              {analyticsData ? (
                <div className="analytics-dashboard">
                  <div className="analytics-score">
                    <h3>Overall Resume Score: {analyticsData.score}/100</h3>
                    <div className="score-circle">
                      <div className="circle-progress">
                        <span>{analyticsData.score}</span>
                      </div>
                    </div>
                    
                    <div className="score-interpretation">
                      {analyticsData.score >= 80 && (
                        <p className="score-good">Excellent! Your resume is strong and well-structured.</p>
                      )}
                      {analyticsData.score >= 60 && analyticsData.score < 80 && (
                        <p className="score-medium">Good resume, but there's room for improvement.</p>
                      )}
                      {analyticsData.score < 60 && (
                        <p className="score-poor">Your resume needs significant improvements to be competitive.</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="metrics-grid">
                    <div className="metric-card">
                      <h4>Content Metrics</h4>
                      <div className="metric-item">
                        <span className="metric-label">Word Count</span>
                        <span className="metric-value">{analyticsData.metrics.wordCount}</span>
                      </div>
                      <div className="metric-item">
                        <span className="metric-label">Skills</span>
                        <span className="metric-value">{analyticsData.metrics.skillsCount}</span>
                      </div>
                      <div className="metric-item">
                        <span className="metric-label">Experiences</span>
                        <span className="metric-value">{analyticsData.metrics.expCount}</span>
                      </div>
                      <div className="metric-item">
                        <span className="metric-label">Education</span>
                        <span className="metric-value">{analyticsData.metrics.educationCount}</span>
                      </div>
                      <div className="metric-item">
                        <span className="metric-label">Projects</span>
                        <span className="metric-value">{analyticsData.metrics.projectCount}</span>
                      </div>
                    </div>
                    
                    <div className="metric-card">
                      <h4>Quality Indicators</h4>
                      <div className="metric-item">
                        <span className="metric-label">Quantifiable Achievements</span>
                        <span className="metric-value">{analyticsData.metrics.quantifiableAchievements}</span>
                      </div>
                      <div className="metric-item">
                        <span className="metric-label">Action Verbs</span>
                        <span className="metric-value">{analyticsData.metrics.actionVerbCount}</span>
                      </div>
                      <div className="metric-item">
                        <span className="metric-label">Avg. Skill Proficiency</span>
                        <span className="metric-value">
                          {Math.round(resumeData.skills.reduce((acc, skill) => acc + skill.level, 0) / resumeData.skills.length)}%
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="strengths-improvements">
                    <div className="strengths-section">
                      <h4>Strengths</h4>
                      <ul>
                        {analyticsData.strengths.map((strength, index) => (
                          <li key={index} className="strength-item">{strength}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="improvements-section">
                      <h4>Areas for Improvement</h4>
                      <ul>
                        {analyticsData.improvements.map((improvement, index) => (
                          <li key={index} className="improvement-item">{improvement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="analytics-tips">
                    <h4>Tips to Improve Your Resume</h4>
                    <ul>
                      <li>Add more quantifiable achievements with numbers and percentages</li>
                      <li>Include industry-specific keywords from job descriptions you're targeting</li>
                      <li>Use strong action verbs to start each bullet point in your experience section</li>
                      <li>Keep your resume to 1-2 pages maximum</li>
                      <li>Tailor your resume for each specific job application</li>
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="no-analytics">
                  <p>Click "Analyze Resume" to generate detailed analytics for your resume.</p>
                  <button className="primary-btn" onClick={generateAnalytics}>
                    Generate Analytics
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'skillgap' && (
            <div className="tab-content">
              <h2>Skill Gap Analyzer</h2>
              <p>Identify gaps between your current skills and job requirements to better target your job search.</p>
              
              <div className="skill-gap-analyzer">
                <div className="job-description-input">
                  <h3>Paste Job Description</h3>
                  <textarea
                    value={jobDescriptionText}
                    onChange={(e) => setJobDescriptionText(e.target.value)}
                    placeholder="Paste the job description you want to analyze against your current skills..."
                    rows="6"
                  />
                  <button className="primary-btn" onClick={analyzeSkillGaps}>
                    Analyze Skill Gaps
                  </button>
                </div>
                
                {skillGapData && (
                  <div className="skill-gap-results">
                    <div className="gap-summary">
                      <h3>Skill Match: {skillGapData.matchPercentage}%</h3>
                      <p>Your skills match {skillGapData.matchedSkills} out of {skillGapData.totalSkills} required skills</p>
                      
                      <div className="match-visual">
                        <div className="match-bar">
                          <div 
                            className="match-progress" 
                            style={{ width: `${skillGapData.matchPercentage}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div className="match-interpretation">
                        {skillGapData.matchPercentage >= 80 && (
                          <p className="match-good">Excellent match! You have most of the required skills.</p>
                        )}
                        {skillGapData.matchPercentage >= 60 && skillGapData.matchPercentage < 80 && (
                          <p className="match-medium">Good match. Consider developing the missing skills to be more competitive.</p>
                        )}
                        {skillGapData.matchPercentage < 60 && (
                          <p className="match-poor">Significant skill gaps. Focus on developing the missing skills before applying.</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="skills-breakdown">
                      <div className="skills-section">
                        <h4>Skills You Have</h4>
                        {skillGapData.matchingSkills.length > 0 ? (
                          <ul>
                            {skillGapData.matchingSkills.map((skill, index) => (
                              <li key={index} className="skill-match">
                                <span className="skill-name">{skill.name}</span>
                                <span className="skill-level">Your level: {skill.userLevel}% (Required: {skill.requiredLevel}%)</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p>No matching skills found.</p>
                        )}
                      </div>
                      
                      <div className="skills-section">
                        <h4>Skills Needing Improvement</h4>
                        {skillGapData.skillsNeedingImprovement.length > 0 ? (
                          <ul>
                            {skillGapData.skillsNeedingImprovement.map((skill, index) => (
                              <li key={index} className="skill-improve">
                                <span className="skill-name">{skill.name}</span>
                                <span className="skill-level">Your level: {skill.userLevel}% (Required: {skill.requiredLevel}%)</span>
                                <span className="skill-gap">Gap: {skill.gap}%</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p>No skills need improvement.</p>
                        )}
                      </div>
                      
                      <div className="skills-section">
                        <h4>Missing Skills</h4>
                        {skillGapData.missingSkills.length > 0 ? (
                          <ul>
                            {skillGapData.missingSkills.map((skill, index) => (
                              <li key={index} className="skill-missing">
                                <span className="skill-name">{skill.name}</span>
                                <span className="skill-level">Required level: {skill.requiredLevel}%</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p>No missing skills.</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="learning-resources">
                      <h4>Recommended Learning Resources</h4>
                      {skillGapData.learningResources.length > 0 ? (
                        <div className="resources-list">
                          {skillGapData.learningResources.map((resource, index) => (
                            <div key={index} className="resource-item">
                              <h5>{resource.skill} {resource.type === 'missing' ? '(New Skill)' : '(Improvement)'}</h5>
                              <ul>
                                {resource.resources.map((item, idx) => (
                                  <li key={idx}>
                                    <a href={item.url} target="_blank" rel="noopener noreferrer">{item.name}</a>
                                    <span className="resource-type">{item.type}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p>No learning resources recommended.</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
          
          <div className="action-buttons">
            <button className="primary-btn" onClick={exportToPDF}>Export to PDF</button>
            <button className="save-btn" onClick={saveResume}>Save Resume</button>
            <button className="export-btn" onClick={exportResumeData}>Export Data</button>
            <button className="import-btn" onClick={() => setIsImportModalOpen(true)}>Import Data</button>
            <button className="cover-letter-btn" onClick={generateCoverLetter}>Generate Cover Letter</button>
            <button className="ai-generator-btn" onClick={() => setIsAIGeneratorOpen(true)}>
              AI Content Generator
            </button>
            <button className="analyze-btn" onClick={analyzeResume}>Analyze Resume</button>
            <button className="ats-btn" onClick={optimizeForATS}>Optimize for ATS</button>
            <button className="grammar-btn" onClick={checkGrammar}>
              {isChecking ? 'Checking...' : 'Grammar Check'}
            </button>
            <button className="consistency-btn" onClick={checkConsistency}>
              {isCheckingConsistency ? 'Checking...' : 'Consistency Check'}
            </button>
            <button className="readability-btn" onClick={calculateResumeReadability}>
              {isCalculatingReadability ? 'Calculating...' : 'Readability Score'}
            </button>
            <button className="accessibility-btn" onClick={checkAccessibility}>
              {isCheckingAccessibility ? 'Checking...' : 'Accessibility Check'}
            </button>
            <button className="share-btn" onClick={shareResume}>Share Resume</button>
            <button className="secondary-btn" onClick={resetForm}>Reset Form</button>
            <button className="sample-btn" onClick={loadSampleData}>Load Sample</button>
          </div>
        </div>
        
        <div className="preview-section">
          <h2>Resume Preview</h2>
          {isResumeAnalyzed && resumeScore && (
            <div className="resume-score">
              <h3>Resume Score: {resumeScore.score}/100</h3>
              <div className="score-breakdown">
                <h4>Strengths:</h4>
                <ul>
                  {resumeScore.strengths.map((strength, index) => (
                    <li key={index}>{strength}</li>
                  ))}
                </ul>
                <h4>Areas for Improvement:</h4>
                <ul>
                  {resumeScore.improvements.map((improvement, index) => (
                    <li key={index}>{improvement}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          <div id="resume-preview" className={`resume-preview ${selectedTemplate}`} ref={resumeRef}>
            <div className="resume-header">
              <h3>{resumeData.name}</h3>
              <p>
                {resumeData.email} | {resumeData.phone} | {resumeData.address}
                {resumeData.linkedin && ` | LinkedIn: ${resumeData.linkedin}`}
                {resumeData.portfolio && ` | Portfolio: ${resumeData.portfolio}`}
              </p>
            </div>
            
            <div className="resume-section">
              <h4>Professional Summary</h4>
              <p>{resumeData.summary}</p>
            </div>
            
            <div className="resume-section">
              <h4>Work Experience</h4>
              {resumeData.experiences.map(exp => (
                <div key={exp.id} className="experience-item">
                  <div className="experience-header">
                    <h5>{exp.position} at {exp.company}</h5>
                    <span className="duration">{exp.duration}</span>
                  </div>
                  <p>{exp.description}</p>
                </div>
              ))}
            </div>
            
            <div className="resume-section">
              <h4>Education</h4>
              {resumeData.education.map(edu => (
                <div key={edu.id} className="education-item">
                  <h5>{edu.degree}</h5>
                  <p>{edu.institution}, {edu.year}</p>
                  {edu.achievements && <p className="achievements">{edu.achievements}</p>}
                </div>
              ))}
            </div>
            
            <div className="resume-section">
              <h4>Skills</h4>
              <div className="skills-container">
                {resumeData.skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <span className="skill-name">{skill.name}</span>
                    <div className="skill-level">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {resumeData.projects && resumeData.projects.length > 0 && (
              <div className="resume-section">
                <h4>Projects</h4>
                {resumeData.projects.map(project => (
                  <div key={project.id} className="project-item">
                    <h5>{project.name}</h5>
                    <p className="technologies">{project.technologies}</p>
                    <p>{project.description}</p>
                  </div>
                ))}
              </div>
            )}

            {resumeData.languages && resumeData.languages.length > 0 && (
              <div className="resume-section">
                <h4>Languages</h4>
                <div className="languages-list">
                  {resumeData.languages.map((lang, index) => (
                    <div key={index} className="language-item">
                      <span className="language-name">{lang.name}</span>
                      <span className="language-proficiency">({lang.proficiency})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {resumeData.certifications && resumeData.certifications.length > 0 && (
              <div className="resume-section">
                <h4>Certifications</h4>
                {resumeData.certifications.map((cert, index) => (
                  <div key={index} className="certification-item">
                    <h5>{cert.name}</h5>
                    <p>{cert.issuer}, {cert.year}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {isImportModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Import Resume Data</h3>
            <p>Paste your JSON resume data below:</p>
            <textarea
              value={importData}
              onChange={(e) => setImportData(e.target.value)}
              rows="10"
              placeholder='Paste JSON data here...'
            />
            <div className="modal-actions">
              <button onClick={importResumeData}>Import</button>
              <button onClick={() => setIsImportModalOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {isCoverLetterModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>AI-Generated Cover Letter</h3>
            <textarea
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              rows="15"
              placeholder='Your cover letter will appear here...'
            />
            <div className="modal-actions">
              <button onClick={() => navigator.clipboard.writeText(coverLetter)}>Copy to Clipboard</button>
              <button onClick={() => setIsCoverLetterModalOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {isAIGeneratorOpen && (
        <div className="modal-overlay">
          <div className="modal ai-generator-modal">
            <h3>AI Content Generator</h3>
            <p>Generate optimized content for your resume using AI</p>
            
            <div className="ai-options">
              <div className="option-group">
                <label>What would you like to generate?</label>
                <select 
                  value={aiGenerationType} 
                  onChange={(e) => setAiGenerationType(e.target.value)}
                >
                  <option value="summary">Professional Summary</option>
                  <option value="experience">Work Experience</option>
                  <option value="skills">Skills List</option>
                  <option value="bulletpoints">Achievement Bullet Points</option>
                </select>
              </div>
              
              {(aiGenerationType === 'experience' || aiGenerationType === 'skills' || aiGenerationType === 'bulletpoints') && (
                <div className="option-group">
                  <label>Additional context (optional):</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Software Engineer, Project Management, etc."
                    onChange={(e) => setAiGeneratedContent(e.target.value)}
                  />
                </div>
              )}
            </div>
            
            <button 
              className="primary-btn generate-btn"
              onClick={() => generateAIContent(aiGenerationType)}
              disabled={isGenerating}
            >
              {isGenerating ? 'Generating...' : 'Generate Content'}
            </button>
            
            {aiGeneratedContent && (
              <div className="generated-content">
                <h4>Generated Content:</h4>
                <textarea
                  value={aiGeneratedContent}
                  onChange={(e) => setAiGeneratedContent(e.target.value)}
                  rows="6"
                  placeholder='AI generated content will appear here...'
                />
                <div className="generated-actions">
                  <button onClick={applyAIContent}>Apply to Resume</button>
                  <button onClick={() => navigator.clipboard.writeText(aiGeneratedContent)}>
                    Copy to Clipboard
                  </button>
                </div>
            </div>
            )}
            
            <div className="modal-actions">
              <button onClick={() => {
                setIsAIGeneratorOpen(false);
                setAiGeneratedContent('');
              }}>Close</button>
            </div>
          </div>
        </div>
      )}
      {isGrammarCheckOpen && (
    <div className="modal-overlay">
      <div className="modal grammar-modal">
        <h3>Grammar & Spell Check</h3>
        
        {grammarIssues.length === 0 ? (
          <div className="grammar-success">
            <div className="success-icon">✓</div>
            <h4>No issues found!</h4>
            <p>Your resume looks great. No grammar or spelling issues detected.</p>
          </div>
        ) : (
          <>
            <div className="grammar-summary">
              <p>Found {grammarIssues.length} potential issue{grammarIssues.length !== 1 ? 's' : ''}</p>
              <div className="severity-counts">
                <span className="severity-high">High: {grammarIssues.filter(i => i.severity === 'high').length}</span>
                <span className="severity-medium">Medium: {grammarIssues.filter(i => i.severity === 'medium').length}</span>
                <span className="severity-low">Low: {grammarIssues.filter(i => i.severity === 'low').length}</span>
              </div>
            </div>
            
            <div className="grammar-issues">
              {grammarIssues.map((issue, index) => (
                <div key={index} className={`grammar-issue severity-${issue.severity}`}>
                  <div className="issue-header">
                    <span className="issue-section">{issue.section}</span>
                    <span className="issue-severity">{issue.severity}</span>
                  </div>
                  
                  <div className="issue-context">
                    {issue.context}
                  </div>
                  
                  <div className="issue-suggestion">
                    <strong>Suggestion:</strong> {issue.suggestion}
                  </div>
                  
                  <div className="issue-actions">
                    {issue.replacement && (
                      <button 
                        className="apply-btn"
                        onClick={() => applyGrammarSuggestion(index)}
                      >
                        Apply Fix
                      </button>
                    )}
                    <button 
                      className="ignore-btn"
                      onClick={() => ignoreGrammarSuggestion(index)}
                    >
                      Ignore
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        
        <div className="modal-actions">
          <button onClick={() => setIsGrammarCheckOpen(false)}>
            {grammarIssues.length === 0 ? 'Close' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  )}
  {isConsistencyCheckOpen && (
    <div className="modal-overlay">
      <div className="modal consistency-modal">
        <h3>Consistency Checker</h3>
        
        {consistencyIssues.length === 0 ? (
          <div className="consistency-success">
            <div className="success-icon">✓</div>
            <h4>No consistency issues found!</h4>
            <p>Your resume maintains good consistency across all sections.</p>
          </div>
        ) : (
          <>
            <div className="consistency-summary">
              <p>Found {consistencyIssues.length} consistency issue{consistencyIssues.length !== 1 ? 's' : ''}</p>
              <div className="severity-counts">
                <span className="severity-high">High: {consistencyIssues.filter(i => i.severity === 'high').length}</span>
                <span className="severity-medium">Medium: {consistencyIssues.filter(i => i.severity === 'medium').length}</span>
                <span className="severity-low">Low: {consistencyIssues.filter(i => i.severity === 'low').length}</span>
              </div>
            </div>
            
            <div className="consistency-issues">
              {consistencyIssues.map((issue, index) => (
                <div key={index} className={`consistency-issue severity-${issue.severity}`}>
                  <div className="issue-header">
                    <span className="issue-type">{issue.type}</span>
                    <span className="issue-severity">{issue.severity}</span>
                  </div>
                  
                  <div className="issue-message">
                    <strong>{issue.message}</strong>
                  </div>
                  
                  <div className="issue-description">
                    {issue.description}
                  </div>
                  
                  <div className="issue-section">
                    <strong>Section:</strong> {issue.section}
                  </div>
                  
                  <div className="issue-fix">
                    <strong>Suggested Fix:</strong> {issue.fix}
                  </div>
                  
                  <div className="issue-actions">
                    {(issue.type === 'date-format' || issue.type === 'bullet-consistency' || issue.type === 'skills-consistency') && (
                      <button 
                        className="apply-btn"
                        onClick={() => applyConsistencyFix(index)}
                      >
                        Apply Fix
                      </button>
                    )}
                    <button 
                      className="ignore-btn"
                      onClick={() => ignoreConsistencyIssue(index)}
                    >
                      Ignore
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        
        <div className="modal-actions">
          <button onClick={() => setIsConsistencyCheckOpen(false)}>
            {consistencyIssues.length === 0 ? 'Close' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  )}

  {isReadabilityOpen && (
    <div className="modal-overlay">
      <div className="modal readability-modal">
        <h3>Readability Analysis</h3>
        
        {!readabilityScores.overall?.metrics ? (
          <div className="readability-error">
            <p>Not enough text to calculate readability scores.</p>
            <p>Add more content to your resume to get readability analysis.</p>
          </div>
        ) : (
          <>
            <div className="readability-tabs">
              <button 
                className={activeReadabilitySection === 'overall' ? 'active' : ''}
                onClick={() => setActiveReadabilitySection('overall')}
              >
                Overall
              </button>
              <button 
                className={activeReadabilitySection === 'summary' ? 'active' : ''}
                onClick={() => setActiveReadabilitySection('summary')}
              >
                Summary
              </button>
              <button 
                className={activeReadabilitySection === 'experiences' ? 'active' : ''}
                onClick={() => setActiveReadabilitySection('experiences')}
              >
                Experiences
              </button>
              <button 
                className={activeReadabilitySection === 'education' ? 'active' : ''}
                onClick={() => setActiveReadabilitySection('education')}
              >
                Education
              </button>
              <button 
                className={activeReadabilitySection === 'projects' ? 'active' : ''}
                onClick={() => setActiveReadabilitySection('projects')}
              >
                Projects
              </button>
            </div>
            
            {activeReadabilitySection === 'overall' && (
              <ReadabilitySection 
                data={readabilityScores.overall} 
                isOverall={true}
              />
            )}
            
            {activeReadabilitySection === 'summary' && (
              <ReadabilitySection 
                data={readabilityScores.summary} 
              />
            )}
            
            {activeReadabilitySection === 'experiences' && (
              <div className="readability-subsection">
                {readabilityScores.experiences.map((exp, index) => (
                  <ReadabilitySection 
                    key={index}
                    data={exp} 
                  />
                ))}
              </div>
            )}
            
            {activeReadabilitySection === 'education' && (
              <div className="readability-subsection">
                {readabilityScores.education.map((edu, index) => (
                  <ReadabilitySection 
                    key={index}
                    data={edu} 
                  />
                ))}
              </div>
            )}
            
            {activeReadabilitySection === 'projects' && (
              <div className="readability-subsection">
                {readabilityScores.projects.map((proj, index) => (
                  <ReadabilitySection 
                    key={index}
                    data={proj} 
                  />
                ))}
              </div>
            )}
          </>
        )}
        
        <div className="modal-actions">
          <button onClick={() => setIsReadabilityOpen(false)}>
            Close
          </button>
        </div>
      </div>
    </div>
  )}
  {isAccessibilityOpen && (
    <div className="modal-overlay">
      <div className="modal accessibility-modal">
        <h3>Accessibility Checker</h3>
        <p className="modal-subtitle">Ensuring your resume is accessible to people with disabilities</p>
        
        <div className="accessibility-score">
          <div className="score-circle">
            <div className="circle-progress" style={{ 
              background: `conic-gradient(#4f46e5 ${accessibilityScore * 3.6}deg, #e5e7eb 0deg)` 
            }}>
              <span>{accessibilityScore}</span>
            </div>
            <div className="score-label">Accessibility Score</div>
          </div>
          
          <div className="score-interpretation">
            <h4>WCAG Compliance</h4>
            <p className={`score-level-${getAccessibilityInterpretation(accessibilityScore).level.toLowerCase()}`}>
              {getAccessibilityInterpretation(accessibilityScore).level}
            </p>
            <p>{getAccessibilityInterpretation(accessibilityScore).description}</p>
          </div>
        </div>
        
        {accessibilityIssues.length === 0 ? (
          <div className="accessibility-success">
            <div className="success-icon">✓</div>
            <h4>No accessibility issues found!</h4>
            <p>Your resume meets basic accessibility guidelines.</p>
          </div>
        ) : (
          <>
            <div className="accessibility-issues">
              <h4>Accessibility Issues ({accessibilityIssues.length})</h4>
              <p className="issues-subtitle">Fixing these issues will make your resume more accessible to people with disabilities.</p>
              
              {accessibilityIssues.map((issue, index) => (
                <div key={index} className={`accessibility-issue severity-${issue.severity}`}>
                  <div className="issue-header">
                    <span className="issue-type">{issue.type.replace(/-/g, ' ')}</span>
                    <span className="issue-severity">{issue.severity}</span>
                  </div>
                  
                  <div className="issue-message">
                    <strong>{issue.message}</strong>
                  </div>
                  
                  <div className="issue-description">
                    {issue.description}
                  </div>
                  
                  <div className="issue-section">
                    <strong>Section:</strong> {issue.section}
                  </div>
                  
                  <div className="wcag-info">
                    <strong>WCAG {issue.wcag}:</strong> {getWCAGInfo(issue.wcag).title} (Level {getWCAGInfo(issue.wcag).level})
                    <div className="wcag-description">{getWCAGInfo(issue.wcag).description}</div>
                  </div>
                  
                  <div className="issue-fix">
                    <strong>Suggested Fix:</strong> {issue.fix}
                  </div>
                  
                  <div className="issue-actions">
                    {(issue.type === 'link-accessibility' || issue.type === 'text-accessibility') && (
                      <button 
                        className="apply-btn"
                        onClick={() => applyAccessibilityFix(index)}
                      >
                        Apply Fix
                      </button>
                    )}
                    <button 
                      className="ignore-btn"
                      onClick={() => ignoreAccessibilityIssue(index)}
                    >
                      Ignore
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="accessibility-tips">
              <h4>Accessibility Best Practices</h4>
              <ul>
                <li>Use sufficient color contrast (minimum 4.5:1 for normal text)</li>
                <li>Provide meaningful link text (avoid "click here")</li>
                <li>Use proper heading structure (h1, h2, h3, etc.)</li>
                <li>Ensure text can be resized without loss of content</li>
                <li>Use simple, clear language</li>
                <li>Break up long paragraphs into shorter sections</li>
              </ul>
            </div>
          </>
        )}
        
        <div className="modal-actions">
          <button onClick={() => setIsAccessibilityOpen(false)}>
            {accessibilityIssues.length === 0 ? 'Close' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  )}
    </div>
  );
};


export default ResumeBuilder;