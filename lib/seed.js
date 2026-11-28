const L = (title, content) => ({ title, content });
const Q = (q, options, answer) => ({ q, options, answer });

const courses = [
  { title: 'Workplace Safety Essentials', category: 'Compliance', level: 'Beginner', emoji: '🦺', color: '#e8590c',
    description: 'Core safety practices every employee should know: hazards, reporting, and emergency response.',
    lessons: [
      L('Identifying hazards', 'A hazard is anything that can cause harm. Common workplace hazards include slippery floors, exposed wiring, poor ergonomics and unsafe lifting.\n\nWalk your area at the start of each shift and look for anything out of place. Report hazards immediately rather than assuming someone else already did.'),
      L('Reporting incidents', 'Every incident, including near misses, must be reported to your supervisor within 24 hours.\n\nA good report states what happened, where, when, who was involved and any immediate actions taken. Reporting is about prevention, not blame.'),
      L('Emergency response', 'Know your nearest exits, assembly point and fire extinguisher before you need them.\n\nIn a fire alarm: stop work, leave by the nearest safe exit, do not use lifts, and gather at the assembly point for a head count.'),
    ],
    quiz: [
      Q('Within how long should incidents be reported?', ['1 week', '24 hours', 'End of month', 'Only if injured'], 1),
      Q('What should you do first when a fire alarm sounds?', ['Finish your task', 'Use the lift', 'Stop work and exit safely', 'Call a friend'], 2),
      Q('Near misses should be:', ['Ignored', 'Reported', 'Hidden', 'Discussed only at lunch'], 1),
    ] },
  { title: 'Effective Communication', category: 'Soft Skills', level: 'Beginner', emoji: '💬', color: '#1c7ed6',
    description: 'Write clearly, listen actively and give feedback that people can act on.',
    lessons: [
      L('Active listening', 'Active listening means giving full attention, paraphrasing what you heard and asking clarifying questions.\n\nAvoid planning your reply while the other person speaks. Summarise first: "So what I hear is..."'),
      L('Writing clear messages', 'Lead with the point. State the decision or request in the first sentence, then give context.\n\nUse short sentences, concrete numbers and a clear deadline. Reread once before sending.'),
      L('Giving feedback', 'Good feedback is specific, timely and focused on behaviour and impact.\n\nUse the pattern: situation, behaviour, impact, next step. Avoid personality labels such as "lazy".'),
    ],
    quiz: [
      Q('Active listening includes:', ['Interrupting', 'Paraphrasing', 'Multitasking', 'Silence only'], 1),
      Q('In a clear message you should lead with:', ['Background', 'The point', 'An apology', 'A joke'], 1),
      Q('Good feedback focuses on:', ['Personality', 'Behaviour and impact', 'Rumours', 'Past mistakes only'], 1),
    ] },
  { title: 'Data Privacy Fundamentals', category: 'Compliance', level: 'Intermediate', emoji: '🔒', color: '#2f9e44',
    description: 'Understand personal data, lawful handling, and what to do when something goes wrong.',
    lessons: [
      L('What is personal data?', 'Personal data is any information that can identify a person, directly or in combination with other data: names, emails, ID numbers, location and online identifiers.\n\nSome categories, such as health data, need extra protection.'),
      L('Principles of handling data', 'Collect only what you need, use it only for the stated purpose, keep it accurate, store it securely and delete it when no longer needed.\n\nThese principles are called data minimisation, purpose limitation and storage limitation.'),
      L('Responding to a breach', 'If you suspect a breach, tell the security or privacy team immediately. Do not try to hide or fix it alone.\n\nRegulators may require notification within a short window, often 72 hours, so speed matters.'),
    ],
    quiz: [
      Q('Data minimisation means:', ['Collect everything', 'Collect only what you need', 'Delete all data daily', 'Share widely'], 1),
      Q('On a suspected breach you should:', ['Wait', 'Fix quietly', 'Report immediately', 'Delete logs'], 2),
      Q('Which is personal data?', ['Weather forecast', 'Email address', 'Public holiday', 'Company slogan'], 1),
    ] },
  { title: 'Customer Service Excellence', category: 'Customer Success', level: 'Beginner', emoji: '🎧', color: '#7048e8',
    description: 'Handle customer conversations with empathy, clarity and ownership.',
    lessons: [
      L('Empathy first', 'Acknowledge the customer feeling before solving the problem: "I understand how frustrating this is."\n\nEmpathy lowers tension and makes the customer more open to a solution.'),
      L('Owning the problem', 'Take ownership: say what you will do, by when, and follow up even if the answer is not ready.\n\nAvoid passing the customer between teams without a warm handover.'),
      L('De-escalation', 'Stay calm, lower your voice, let the customer finish and restate the issue.\n\nOffer options rather than refusals, and escalate when a request is outside your authority.'),
    ],
    quiz: [
      Q('First step with an upset customer:', ['Argue', 'Acknowledge feelings', 'Transfer', 'Ignore'], 1),
      Q('Ownership means:', ['Blaming others', 'Committing to next steps', 'Avoiding follow-up', 'Closing the ticket'], 1),
      Q('Best way to de-escalate:', ['Raise voice', 'Stay calm and restate', 'Hang up', 'Interrupt'], 1),
    ] },
  { title: 'Intro to Project Management', category: 'Management', level: 'Intermediate', emoji: '📋', color: '#0c8599',
    description: 'Scope, schedule and risk: the basics of delivering projects on time.',
    lessons: [
      L('Defining scope', 'Scope states what is in and out of the project. Write clear objectives, deliverables and acceptance criteria.\n\nUncontrolled scope growth, known as scope creep, is a leading cause of late projects.'),
      L('Planning the schedule', 'Break work into tasks, estimate effort, map dependencies and identify the critical path: the longest chain of dependent tasks.\n\nAdd buffer to risky tasks rather than to every task.'),
      L('Managing risk', 'A risk is an uncertain event that could affect objectives. List risks, rate likelihood and impact, assign owners and plan responses.\n\nReview the risk register at every status meeting.'),
    ],
    quiz: [
      Q('Scope creep is:', ['Planned growth', 'Uncontrolled scope growth', 'A risk response', 'A schedule tool'], 1),
      Q('The critical path is:', ['Shortest chain', 'Longest dependent chain', 'Cheapest tasks', 'Optional tasks'], 1),
      Q('Each risk should have:', ['No owner', 'An owner and response', 'Only a name', 'A deadline of never'], 1),
    ] },
];

export function seed(hashPassword, uid) {
  const now = Date.now();
  const users = [
    { id: uid('u_'), name: 'Admin User', email: 'admin@learnly.test', role: 'admin', password: hashPassword('admin123'), points: 0, createdAt: now },
    { id: uid('u_'), name: 'Demo Learner', email: 'learner@learnly.test', role: 'learner', password: hashPassword('learner123'), points: 0, createdAt: now },
  ];
  return {
    users,
    sessions: {},
    enrollments: [],
    aiUsage: {},
    courses: courses.map((c) => ({
      id: uid('c_'), published: true, createdAt: now, ...c,
      lessons: c.lessons.map((l) => ({ id: uid('l_'), ...l })),
    })),
  };
}
