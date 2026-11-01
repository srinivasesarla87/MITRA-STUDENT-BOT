const messages = document.querySelector('#messages');
const form = document.querySelector('#chatForm');
const input = document.querySelector('#question');
const chips = document.querySelector('.chips');
const data = window.COLLEGE_DATA || {};
const colleges = data.colleges || [];
const faq = data.faq || {};

// Mitra uses a local college knowledge base. Normalizing common spelling and
// chat-style variations helps students ask naturally without changing meaning.
const spellingFixes = new Map(Object.entries({
  collage: 'college', collages: 'colleges', colage: 'college', colege: 'college',
  clg: 'college', clgs: 'colleges', btect: 'btech', bteck: 'btech', btechh: 'btech',
  corse: 'course', cousre: 'course', coures: 'course', cources: 'courses', cour: 'course',
  progam: 'program', prog: 'program', progamme: 'programme', programmmes: 'programmes',
  admision: 'admission', admisions: 'admissions', addmission: 'admission', addmissions: 'admissions',
  eligiblity: 'eligibility', eligibilty: 'eligibility',
  placemnt: 'placement', palcement: 'placement', placemnts: 'placements', intership: 'internship', internhsip: 'internship',
  scholorship: 'scholarship', scholership: 'scholarship', scolarship: 'scholarship',
  univercity: 'university', universty: 'university', univeristy: 'university',
  addresss: 'address', adress: 'address', addres: 'address',
  speeling: 'spelling', speclization: 'specialization', specialisation: 'specialization',
  clgfees: 'college fees', feeses: 'fees', collge: 'college', tirupathi: 'tirupati',
  vizag: 'visakhapatnam', vishakapatnam: 'visakhapatnam', vishakhapatnam: 'visakhapatnam',
  sri: 'sri', 'ai&ml': 'ai ml', 'ai/ml': 'ai ml', 'ai&ds': 'ai ds', 'ai/ds': 'ai ds'
}));

function normalize(value) {
  let q = String(value || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  q = q.split(/\s+/).map(word => spellingFixes.get(word) || word).join(' ');
  q = q.replace(/\bai\s+and\s+ml\b/g, 'ai ml').replace(/\bb\s+tect\b/g, 'btech').replace(/\bb\s+tech\b/g, 'btech');
  return q.replace(/\biiit\s+sri\s+city\b/g, 'iiit sri city')
    .replace(/\biit\s+tirupati\b/g, 'iit tirupati')
    .replace(/\biim\s+vizag\b/g, 'iim visakhapatnam')
    .replace(/\bvit\s+ap\b/g, 'vit ap')
    .replace(/\bsrm\s+ap\b/g, 'srm ap')
    .replace(/\bkl\s+university\b/g, 'kl university');
}

function addMessage(text, role) {
  const row = document.createElement('div');
  row.className = `message-row ${role === 'user' ? 'user-row' : 'bot-row'}`;
  if (role !== 'user') {
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar'; avatar.textContent = 'm';
    avatar.setAttribute('aria-hidden', 'true'); row.append(avatar);
  }
  const bubble = document.createElement('div'); bubble.className = `bubble ${role}`;
  for (const line of text.split('\n')) {
    const source = line.match(/^Official source: (.+?) \| (https:\/\/\S+)$/);
    if (source) {
      const p = document.createElement('p'); p.className = 'source-line';
      const link = document.createElement('a'); link.textContent = source[1]; link.href = source[2];
      link.target = '_blank'; link.rel = 'noopener noreferrer'; p.append('Official reference: ', link); bubble.append(p);
    } else {
      const p = document.createElement('p'); p.textContent = line || '\u00a0'; bubble.append(p);
    }
  }
  row.append(bubble); messages.append(row); messages.scrollTop = messages.scrollHeight;
}

function sourceLines(list, filter = null) {
  const selected = filter ? list.filter(s => filter.test(s.label)) : list;
  return selected.slice(0, 4).map(s => `Official source: ${s.label} | ${s.url}`).join('\n');
}

const aliases = {
  'iit-tirupati': ['iit tirupati', 'iit tpt', 'tirupati iit'],
  'iim-visakhapatnam': ['iim visakhapatnam', 'iim vizag', 'iimv'],
  'aiims-mangalagiri': ['aiims mangalagiri', 'aiims ap', 'mangalagiri aiims'],
  'iiit-sri-city': ['iiit sri city', 'iiit sricity', 'sri city iiit'],
  'nit-andhra': ['nit andhra pradesh', 'nit ap', 'nit andhra'],
  'andhra-university': ['andhra university', 'au vizag', 'au visakhapatnam'],
  'kl-university': ['kl university', 'klu', 'kl vijayawada'],
  'srm-ap': ['srm university ap', 'srm ap', 'srm amaravati'],
  'vit-ap': ['vit ap university', 'vit ap', 'vit amaravati'],
  'gitam-vizag': ['gitam visakhapatnam', 'gitam vizag', 'gitam university']
};

function findColleges(q) {
  return colleges.filter(c => {
    const names = [c.short_name, c.name, ...(c.aliases || []), ...(aliases[c.id] || [])].map(normalize);
    return names.some(name => name && (` ${q} `).includes(` ${name} `));
  });
}

const subjectRules = [
  { name: 'CSE with AI & ML', re: /\b(cse|computer science)\b.*\b(ai ml|artificial intelligence|machine learning)\b|\b(ai ml|artificial intelligence|machine learning)\b.*\b(cse|computer science)\b/, match: /computer science.*artificial intelligence and machine learning|cse.*ai.*ml/i },
  { name: 'AI & Data Science', re: /\b(ai ds|artificial intelligence|data science)\b/, match: /artificial intelligence|data science/i },
  { name: 'AI and Machine Learning', re: /\b(ai ml|machine learning)\b/, match: /artificial intelligence.*machine learning|machine learning/i },
  { name: 'CSE', re: /\b(cse|computer science|software engineering|coding|programming)\b/, match: /computer science|software engineering/i },
  { name: 'Mechanical Engineering', re: /\b(mechanical|mechanical engineering)\b/, match: /mechanical/i },
  { name: 'MBA and management', re: /\b(mba|management|business administration)\b/, match: /mba|management|business administration/i },
  { name: 'MBBS and medicine', re: /\b(mbbs|medicine|medical|doctor)\b/, match: /mbbs/i },
  { name: 'Marine Engineering', re: /\b(marine|naval architecture)\b/, match: /marine|naval architecture/i },
  { name: 'Chemical Engineering', re: /\b(chemical|chemical engineering)\b/, match: /chemical/i },
  { name: 'ECE', re: /\b(ece|electronics and communication)\b/, match: /electronics and communication/i },
  { name: 'EEE', re: /\b(eee|electrical and electronics|electrical engineering)\b/, match: /electrical and electronics|electrical engineering/i },
  { name: 'Law', re: /\b(law|llb|llb)\b/, match: /ll\.b|law/i },
  { name: 'Architecture', re: /\b(architecture|b arch)\b/, match: /architecture/i },
  { name: 'BBA', re: /\b(bba|business administration)\b/, match: /business administration|bba/i }
];
function getSubject(q) { return subjectRules.find(s => s.re.test(q)); }

let lastContext = { collegeIds: [], subject: null };
function contextColleges() {
  return lastContext.collegeIds.map(id => colleges.find(c => c.id === id)).filter(Boolean);
}
function sourcesIfAsked(q, list, filter = null) {
  return /\b(source|sources|link|links|official page|reference|where did you get)\b/.test(q)
    ? `\n\n${sourceLines(list, filter)}` : '';
}

// Keep the suggested prompts useful by following the student's latest topic.
function updateSuggestions(question) {
  if (!chips) return;
  const q = normalize(question);
  if (!q) {
    const starters = ['Explore colleges', 'Where can I study CSE?', 'Tell me about IIT Tirupati'];
    chips.replaceChildren(...starters.map(label => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', () => {
        input.value = label;
        form.requestSubmit();
      });
      return button;
    }));
    return;
  }
  const namedCollege = findColleges(q)[0];
  const college = namedCollege || contextColleges()[0];
  const subject = getSubject(q) || lastContext.subject;
  const name = college?.short_name;
  const suggestions = name
    ? /fee|cost|tuition|hostel|mess|budget/.test(q)
      ? [`What scholarships are available at ${name}?`, `How do I apply to ${name}?`, `What courses does ${name} offer?`]
      : /admission|apply|eligibility|cutoff|entrance|jee|neet|cat|counselling/.test(q)
        ? [`What courses does ${name} offer?`, `What are the fees at ${name}?`, `How are placements at ${name}?`]
        : /placement|salary|job|career|internship/.test(q)
          ? [`What internships can ${name} students pursue?`, `What courses does ${name} offer?`, `What are the fees at ${name}?`]
          : /course|program|programme|degree|branch|study|specialization/.test(q)
            ? [`How do I get admission to ${name}?`, `What are the fees at ${name}?`, `How are placements at ${name}?`]
            : [`What courses does ${name} offer?`, `How do I apply to ${name}?`, `What are the fees at ${name}?`]
    : subject
      ? [`Which AP colleges offer ${subject.name}?`, `What should I look for in a ${subject.name} course?`, `How do admissions work for ${subject.name}?`]
      : /compare|difference/.test(q)
        ? ['Compare their fees', 'Compare their courses', 'Compare their placements']
        : ['Which AP colleges offer CSE?', 'How do college admissions work?', 'What should I compare before choosing a college?'];

  chips.replaceChildren(...suggestions.map(label => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => {
      input.value = label;
      form.requestSubmit();
    });
    return button;
  }));
}

function genericCourseExplanation(subject) {
  const term = subject?.name || '';
  if (/\b(ai|artificial intelligence|machine learning|ai ml)\b/.test(term.toLowerCase()))
    return 'AI is the broader field of making software perform tasks that normally need human judgement. Machine learning is one part of AI: it learns patterns from examples to make predictions or decisions. In a B.Tech, look for strong programming, maths, data structures, statistics, and hands-on projects—not just the specialisation name.';
  if (/\b(cse|computer science)\b/i.test(term))
    return 'Computer Science and Engineering teaches programming, algorithms, data structures, operating systems, databases, networks, and software design. Specialisations such as AI/ML add focused subjects on top of those foundations.';
  if (/\bece\b/i.test(term)) return 'Electronics and Communication Engineering focuses on electronic circuits, communication systems, signal processing, embedded systems, and related hardware and software.';
  if (/\beee\b/i.test(term)) return 'Electrical and Electronics Engineering focuses on electrical machines, power systems, control, electronics, and energy technologies.';
  if (/\b(mechanical)\b/i.test(term)) return 'Mechanical Engineering studies how machines and physical systems are designed, analysed, manufactured, and maintained. Common areas include mechanics, materials, thermal systems, manufacturing, and robotics.';
  if (/\b(marine|naval)\b/i.test(term)) return 'Marine Engineering applies mechanical and electrical engineering to ships and marine power systems. Naval Architecture focuses more on ship design, stability, hydrodynamics, and structures; some university programmes combine both.';
  if (/\b(mba|management)\b/i.test(term)) return 'An MBA develops business and management skills across areas such as finance, marketing, operations, people management, and strategy. Compare the curriculum, internship opportunities, fees, and batch-specific placement reports.';
  if (/\b(mbbs|medicine)\b/i.test(term)) return 'MBBS is the undergraduate medical degree. Admission in India is through NEET-UG and the applicable counselling process; the course combines classroom learning, clinical training, and a required internship.';
  return '';
}

function answerBestBtech(q, subject) {
  if (subject?.name === 'CSE with AI & ML') {
    const exact = colleges.filter(c => c.highlighted_courses.some(x => /CSE.*Artificial Intelligence and Machine Learning/i.test(x)));
    const close = colleges.filter(c => !exact.includes(c) && c.highlighted_courses.some(x => /Artificial Intelligence and Data Science|AI.*Data Science/i.test(x)));
    const exactNames = exact.map(c => `${c.short_name} (${c.location}) — ${c.highlighted_courses.find(x => /CSE.*Artificial Intelligence and Machine Learning/i.test(x))}.`).join('\n');
    const closeNames = close.map(c => `${c.short_name} (${c.location}) — ${c.highlighted_courses.find(x => /Artificial Intelligence and Data Science|AI.*Data Science/i.test(x))}. This is a related AI & Data Science programme, with a different degree title.`).join('\n');
    return `For CSE with AI & ML, these are the closest matches among the colleges covered here:\n${exactNames}${closeNames ? `\n${closeNames}` : ''}\n\nCompare the actual curriculum, programming and maths depth, total cost, and campus fit before choosing. Want a side-by-side comparison?`;
  }
  if (subject) {
    const matches = colleges.filter(c => c.highlighted_courses.some(x => subject.match.test(x)));
    if (matches.length) return `For ${subject.name}, these Andhra Pradesh colleges have matching options:\n${matches.map(c => `${c.short_name} (${c.location}) — ${c.highlighted_courses.filter(x => subject.match.test(x)).join('; ')}`).join('\n')}\n\nThe right fit depends on the exact course, admission route, cost, and campus environment. Tell me what matters most, and I’ll help you compare.`;
  }
  const choices = [
    'IIT Tirupati — a national institute with B.Tech CSE and Mechanical Engineering.',
    'IIIT Sri City — focused B.Tech choices in CSE, AI & Data Science, and ECE.',
    'NIT Andhra Pradesh — B.Tech options include ECE and Electrical and Electronics Engineering.',
    'VIT-AP, SRM University-AP, and KL University — private-university alternatives with several computing specialisations.'
  ];
  return `Here are some strong B.Tech options in Andhra Pradesh to compare:\n${choices.map(x => `• ${x}`).join('\n')}\n\nThere isn’t one best college for every student. For CSE/AI, compare the course content, admission route, total cost, and campus fit at IIT Tirupati, IIIT Sri City, VIT-AP, SRM AP, and KL University. For ECE/EEE, also consider NIT Andhra Pradesh. Which branch are you interested in?`;
}

function answerCourses(q, subject, mentioned) {
  if (subject && /\b(what is|explain|meaning|about|difference|learn|study)\b/.test(q)) {
    const explanation = genericCourseExplanation(subject);
    if (explanation && !mentioned.length) return explanation;
  }
  if (subject) {
    const matches = colleges.filter(c => c.highlighted_courses.some(x => subject.match.test(x)));
    if (matches.length) return `Here’s the simple answer for ${subject.name}:\n${matches.map(c => `• ${c.short_name} (${c.location}): ${c.highlighted_courses.filter(x => subject.match.test(x)).join('; ')}.`).join('\n')}\n\n${genericCourseExplanation(subject)}\n\nWant me to compare the course structure or admission route at any two of them?`;
  }
  if (mentioned.length) return `${mentioned.map(c => `${c.short_name} (${c.location}) offers these courses to explore: ${c.highlighted_courses.join('; ')}.`).join('\n')}\n\nTell me which course interests you, and I’ll explain what you study and how the options compare.`;
  return 'Tell me the subject you have in mind—such as CSE, AI/ML, ECE, medicine, management, law, or architecture—and I’ll explain the course and show the matching colleges.';
}

function collegeSummary(c) {
  return `${c.short_name} is in ${c.location}. ${c.focus}\nThe courses highlighted in this guide are ${c.highlighted_courses.join('; ')}.\n\nFor admissions, requirements depend on the programme and intake. I can also explain its fees, internships, scholarships, or placement information.`;
}

function answer(raw) {
  const q = normalize(raw);
  if (!colleges.length) return 'I’m having trouble loading the college information just now. Please refresh the page and try again.';
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q) && q.split(' ').length < 7)
    return 'Hi! I’m Mitra. Tell me what you’re thinking about—choosing a branch, comparing colleges, fees, admissions, campus life, or career options—and we’ll work through it together.';
  if (/\b(thank you|thanks|thx)\b/.test(q)) return 'You’re welcome! What would you like to figure out next?';
  if (/\b(bye|goodbye|see you)\b/.test(q)) return 'Good luck with your college search. Come back whenever you want to compare another option.';

  let mentioned = findColleges(q);
  const followUp = /^(and |what about|how about|its |their |that |those |there |fees|fee|placements|placement|admission|internship|scholarship|tell me more|explain more)/.test(q);
  if (!mentioned.length && followUp && lastContext.collegeIds.length) mentioned = contextColleges();
  const currentSubject = getSubject(q);
  const subject = currentSubject || (followUp ? lastContext.subject : null);
  if (mentioned.length) lastContext.collegeIds = mentioned.map(c => c.id);
  if (currentSubject) lastContext.subject = currentSubject;

  const wantsCompare = /\b(compare|comparison|difference|versus|vs|better than|which one|which is better)\b/.test(q);
  const wantsBest = /\b(best|top|recommend|recommendation|which.*(choose|join|take|college)|good college)\b/.test(q);
  const wantsBtech = /\b(btech|b tech|engineering|engineer)\b/.test(q);
  if (wantsBest && wantsBtech) return answerBestBtech(q, getSubject(q));

  if (wantsCompare && mentioned.length >= 2) {
    const items = mentioned.map(c => `${c.short_name}: ${c.highlighted_courses.join(', ')}. ${c.location}.`).join('\n');
    return `Here’s a quick comparison of the colleges you named:\n${items}\n\nWhich matters most to you—your branch, fees, location, or placements? I can compare them on that point.`;
  }
  if (wantsCompare && mentioned.length === 1)
    return `Sure. Which other college should I compare with ${mentioned[0].short_name}? If you tell me the branch too, I can make the comparison more useful.`;

  const wantsFee = /\b(fee|fees|cost|tuition|hostel|mess|budget|afford)\b/.test(q);
  const wantsPlacement = /\b(placement|salary|package|recruiter|job offer|career|job prospects|scope)\b/.test(q);
  const wantsInternship = /\b(internship|internships|industrial training)\b/.test(q);
  const wantsScholarship = /\b(scholarship|scholarships|financial aid|fee remission|education loan)\b/.test(q);
  const wantsAdmission = /\b(admission|admissions|apply|application|eligibility|eligible|cutoff|deadline|entrance exam|entrance test|jee|neet|cat|counselling|counseling)\b/.test(q);
  const kind = wantsFee ? 'fees' : wantsPlacement ? 'placements' : wantsInternship ? 'internships' : wantsScholarship ? 'scholarships' : wantsAdmission ? 'admissions' : null;
  if (kind) {
    if (!mentioned.length) {
      const answers = colleges.filter(c => c.answers?.[kind] && subject && c.highlighted_courses.some(x => subject.match.test(x)));
      if (answers.length) mentioned = answers;
    }
    if (!mentioned.length) return `${faq[kind] || 'The answer depends on the college, programme, and intake year.'}\n\nWhich college and course are you asking about?`;
    lastContext.collegeIds = mentioned.map(c => c.id);
    const text = mentioned.map(c => `${c.short_name}: ${(c.answers && c.answers[kind]) || (kind === 'admissions' ? c.admissions : faq[kind]) || `For ${kind}, the exact details depend on the course and intake. Tell me the programme you mean, and I can help you narrow down what to check.`}`).join('\n\n');
    const filter = kind === 'placements' ? /placement|career|training|annual report/i : kind === 'internships' ? /internship|career|placement|programme/i : kind === 'scholarships' ? /scholarship|financial aid|fee|admission/i : kind === 'fees' ? /fee|admission|programme|josaa|prospectus/i : /admission|josaa|entrance|neet|gat|aueet|application/i;
    const sourceText = sourcesIfAsked(q, mentioned.flatMap(c => c.sources || []), filter);
    return `${text}\n\n${kind === 'fees' || kind === 'admissions' ? 'These details can change by programme and intake, so confirm the current notice before applying.' : 'These figures or opportunities describe the published information; they do not guarantee an individual outcome.'}${sourceText}`;
  }

  if (wantsBest && subject) return answerBestBtech(q, subject);
  if (subject && /\b(explain|meaning|what is|what does|difference|tell me about|about)\b/.test(q) && !mentioned.length) {
    const explanation = genericCourseExplanation(subject);
    if (explanation) return explanation;
  }
  if (/\b(list|show|explore|all|top|best)\b/.test(q) && /college|university|institute|btech|engineering/.test(q)) {
    if (wantsBtech) return answerBestBtech(q, getSubject(q));
    return `Here are some notable colleges and universities in Andhra Pradesh, where they’re located, and courses you may want to explore:\n\n${colleges.map((c, i) => `${i + 1}. ${c.short_name}\n   Location: ${c.location}\n   Courses to explore: ${c.highlighted_courses.join('; ')}`).join('\n\n')}\n\nThese options span engineering, medicine, management, law, and more. This is a helpful guide, not an official ranking—the right fit depends on your subject, budget, and campus preferences. Tell me what you want to study, and I’ll help you compare suitable choices.`;
  }
  if (mentioned.length && (subject || /\b(course|courses|program|programme|degree|study|branch|specialization|specialisation)\b/.test(q)))
    return answerCourses(q, subject, mentioned);
  if (!mentioned.length && subject && /\b(which|where|college|universit|institute|offer|options|best|top)\b/.test(q))
    return subject.name === 'CSE with AI & ML' ? answerBestBtech(q, subject) : answerCourses(q, subject, []);
  if (mentioned.length && /\b(where|location|located|address|city|campus)\b/.test(q))
    return mentioned.map(c => `${c.short_name} is based in ${c.location}.`).join('\n');
  if (mentioned.length && /\b(why|good|strength|strong|known|focus)\b/.test(q))
    return mentioned.map(c => `${c.short_name}: ${c.focus} Its highlighted course options are ${c.highlighted_courses.join(', ')}.`).join('\n\n');
  if (mentioned.length) {
    lastContext.collegeIds = mentioned.map(c => c.id);
    return mentioned.map(collegeSummary).join('\n\n');
  }

  if (/\b(best|top|rank|ranking)\b/.test(q))
    return `There isn’t one college that is best for every subject. For engineering, compare IIT Tirupati, IIIT Sri City, and NIT Andhra Pradesh; for computing specialisations, VIT-AP, SRM University-AP, and KL University are also options to explore. The best fit depends on the course, admission route, cost, and campus. Which subject are you considering?`;
  if (/\b(ai|artificial intelligence|machine learning|ai ml)\b/.test(q))
    return 'AI is the broader field of building systems that can make predictions or decisions. Machine learning is one way to do that: a model learns patterns from examples. In college, the useful foundations are programming, maths, statistics, algorithms, and real projects. Are you asking about the subject itself or which AP colleges teach it?';
  if (/\b(cse|computer science)\b/.test(q))
    return genericCourseExplanation({ name: 'CSE' });
  if (/\b(hello|hi|hey)\b/.test(q)) return 'Hi! What would you like help deciding today?';
  if (/\b(college|university|institute)\b/.test(q))
    return 'I can help compare colleges and explain courses, admissions, fees, internships, placements, scholarships, and campus fit. Share a college name or the branch you want, and I’ll tailor the answer. If you have another AP college in mind, ask about it too.';
  return 'I may need one more detail to answer accurately. Are you asking about a course, a particular college, admissions, fees, or career options? You can write naturally—even with a small spelling mistake—and I’ll do my best to understand.';
}

if (!colleges.length) addMessage('I can’t load Mitra’s college guide right now. Please refresh the page and check that college-data.js is beside index.html.', 'bot');
form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, 'user'); input.value = '';
  updateSuggestions(text);
  setTimeout(() => addMessage(answer(text), 'bot'), 240);
});
updateSuggestions('');
