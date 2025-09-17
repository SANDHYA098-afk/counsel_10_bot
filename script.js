let lastBotContext = null; // to track follow-up situations

const responses = [
  { keywords: ["hi","hello","hey"], reply: "Hello! 👋 I'm your student mentor. How are you feeling today? Do you want to discuss academics, stress, or career planning?" },
  { keywords: ["stress","anxious","pressure","overwhelmed"], reply: "It’s okay to feel stressed 😟. Try deep breathing, Pomodoro study sessions, or a short walk. Would you like me to suggest a calming study schedule?", context: "stress_suggestion" },
  { keywords: ["marks","grades","fail","failed","exam"], reply: "Marks don’t define your potential 💡. Focus on understanding concepts, practicing daily, and reviewing mistakes. Want me to share memory tips?", context: "memory_tips" },
  { keywords: ["dropout","quit","leave college"], reply: "Thinking about quitting is tough 😔. Many students bounce back with small changes. Want me to suggest a recovery plan?", context: "dropout_plan" },
  { keywords: ["study","routine","schedule","time management"], reply: "A consistent study routine 📆 improves productivity. Divide your day into focus blocks, add short breaks, and review nightly. Want me to prepare a weekly study plan?", context: "study_plan" },
  { keywords: ["motivation","inspiration","confidence"], reply: "Believe in yourself 🌟. Small wins daily build confidence. Do you want motivational tips to stay consistent?", context: "motivation_tips" },
  { keywords: ["technique","method","learning"], reply: "Try these techniques:\n- Active recall 📖\n- Spaced repetition 🕰\n- Mind maps 🗺\nWould you like me to suggest one based on your subject?", context: "study_methods" },
  { keywords: ["depression","sad","lonely","mental health"], reply: "I hear you 💙. Talking about feelings helps. Do you want me to suggest simple mental wellness activities?", context: "wellness" },
  { keywords: ["career","future","job","internship"], reply: "Planning ahead is smart 🌟. I can suggest a roadmap for your career. Would you like me to?", context: "career_roadmap" },
  { keywords: ["help","support","advice"], reply: "I’m here for you 🤗. You can ask me about stress, study tips, exams, career, or motivation. What’s on your mind?" },
  { keywords: [], reply: "I’m here to listen 😊. Tell me more so I can guide you better." }
];

// Follow-up answers
const followUps = {
  "stress_suggestion": { yes: "Here’s a quick stress-free schedule: 25 min study + 5 min break. After 4 rounds, take a longer break. Stay hydrated 💧.", no: "Alright 👍. Just remember, short breaks and proper rest help reduce stress naturally." },
  "memory_tips": { yes: "Memory tip 🧠: Revise after 24 hours, then after 3 days, then after a week. This is called spaced repetition.", no: "No worries 👍. Just keep practicing regularly, that itself will help improve memory." },
  "dropout_plan": { yes: "Recovery plan 📘: 1) Start with easy subjects, 2) Make small goals, 3) Talk with mentors or peers. You’re not alone 💙.", no: "Got it 👍. Even without a plan, try breaking tasks into tiny goals. That helps ease the load." },
  "study_plan": { yes: "Here’s a weekly routine idea 📅:\n- 2 hrs focused study in morning\n- 1 hr revision evening\n- 30 min weekend recap.", no: "Okay 👍. Just try to study at the same time daily. Consistency matters more than duration." },
  "motivation_tips": { yes: "Motivation tip 🌈: Keep a small ‘success journal’. Write one win every day, even small ones.", no: "That’s fine 👍. Sometimes the best motivation is just starting with one small task." },
  "study_methods": { yes: "For theory-heavy subjects, use mind maps 🗺. For problem-solving subjects, practice problems daily ✅.", no: "Alright 👍. Keep experimenting and stick with what feels comfortable for you." },
  "wellness": { yes: "Wellness tip 🧘: Sleep 7–8 hrs, take 15-min walks, and talk with a trusted friend. Small steps make big changes.", no: "Understood 👍. Just remember you’re not alone, and reaching out for help is always an option." },
  "career_roadmap": { yes: "Career roadmap idea 🚀: 1) Learn core skills, 2) Do internships, 3) Build projects, 4) Network on LinkedIn.", no: "No problem 👍. You can always explore slowly and keep learning at your own pace." }
};

function getBotReply(msg){
  msg = msg.toLowerCase();

  // Handle yes/no for last bot context
  if((msg === "yes" || msg === "no") && lastBotContext){
    let reply = followUps[lastBotContext]?.[msg];
    lastBotContext = null; // reset context
    return reply || "Okay 👍.";
  }

  for(let r of responses){
    if(r.keywords.some(k => msg.includes(k))){
      if(r.context) lastBotContext = r.context;
      else lastBotContext = null;
      return r.reply;
    }
  }

  lastBotContext = null;
  return responses[responses.length-1].reply;
}

// DOM references
const messages = document.getElementById('chatbot-messages');
const input = document.getElementById('chatbot-input');
const form = document.getElementById('chatbot-input-area');

function appendMessage(text, sender){
  const div = document.createElement('div');
  div.className = 'chatbot-msg ' + sender;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

form.addEventListener('submit', () => {
  const userMsg = input.value.trim();
  if(userMsg){
    appendMessage(userMsg, 'user');
    setTimeout(() => {
      appendMessage(getBotReply(userMsg), 'bot');
    }, 500);
    input.value = '';
  }
});

// Initial Greeting
appendMessage("Hi! 🎓 I'm your mentor chatbot. I can help with studies, stress, motivation, and career planning. How are you feeling today?", 'bot');