// The help desk's knowledge base and the two read-only tools the chat calls to search it.
// The page hands `tools` to <aiconnect-chat>, so the visitor's own AI answers from these articles only.

export const ARTICLES = [
  {
    id: 'password-reset',
    title: 'Reset a forgotten password',
    tags: ['password', 'forgot', 'reset', 'login', 'sign in', 'expired'],
    body: [
      'Open the self-service password reset page from the sign-in screen and choose "Forgot password".',
      'Confirm your identity with the phone number or backup email registered on your account.',
      'Choose a new password of at least 12 characters that you have not used before.',
      'Sign out and back in on every device (phone mail app, laptop, Wi-Fi) so they pick up the new password.',
      'If you no longer have the registered phone or email, contact the help desk in person with your staff or student ID.',
    ],
  },
  {
    id: 'account-locked',
    title: 'My account is locked',
    tags: ['locked', 'lockout', 'too many attempts', 'disabled', 'blocked', 'login'],
    body: [
      'Accounts lock after several wrong passwords in a row, often from an old password saved on a phone or laptop.',
      'Wait 30 minutes: the lock clears by itself.',
      'Before you try again, remove or update the saved password in your phone mail app and Wi-Fi settings.',
      'If the account is still locked after 30 minutes, contact the help desk. Nobody from the help desk will ask you for your password.',
    ],
  },
  {
    id: 'mfa-setup',
    title: 'Set up multi-factor authentication (MFA)',
    tags: ['mfa', '2fa', 'two factor', 'authenticator', 'verification code', 'new phone'],
    body: [
      'Install an authenticator app on your phone.',
      'Sign in to your account security page on a computer and choose "Add sign-in method", then "Authenticator app".',
      'Scan the QR code with the app and type the 6-digit code it shows to confirm.',
      'Add a second method, such as a phone number, so a lost phone does not lock you out.',
      'Changing phones: add the new phone first, then remove the old one. If the old phone is already gone, the help desk can reset your MFA after checking your ID.',
    ],
  },
  {
    id: 'wifi',
    title: 'Cannot connect to the Wi-Fi',
    tags: ['wifi', 'wi-fi', 'wireless', 'network', 'internet', 'connect', 'eduroam'],
    body: [
      'Check that you picked the right network name and that airplane mode is off.',
      'Choose "Forget this network", then connect again and sign in with your full username and current password.',
      'If you changed your password recently, the old one may still be saved: forgetting the network fixes that.',
      'Restart the device. If other people near you are also offline, the access point may be down: report the building and room to the help desk.',
    ],
  },
  {
    id: 'vpn',
    title: 'VPN will not connect from home',
    tags: ['vpn', 'remote', 'home', 'off campus', 'tunnel', 'connect'],
    body: [
      'Make sure your home internet works by opening any website first.',
      'Quit the VPN client fully and open it again, then sign in with your current password and MFA code.',
      'Check that the VPN client is up to date; old versions are refused.',
      'If it still fails, note the exact error message and the time, and send both to the help desk.',
    ],
  },
  {
    id: 'phone-email',
    title: 'Add work email to a phone',
    tags: ['email', 'mail', 'phone', 'outlook', 'android', 'iphone', 'sync'],
    body: [
      'Install the official mail app for your organisation\'s email system.',
      'Add an account with your full work email address, then complete the sign-in and MFA prompt.',
      'If mail stops syncing after a password change, remove the account from the app and add it again.',
    ],
  },
  {
    id: 'phishing',
    title: 'Report a suspicious email',
    tags: ['phishing', 'scam', 'suspicious', 'spam', 'link', 'clicked', 'hacked'],
    body: [
      'Do not click links, open attachments or reply.',
      'Use the "Report phishing" button in your mail app, or forward the email as an attachment to the help desk.',
      'If you already clicked a link or typed your password, change your password at once and tell the help desk so they can check your account.',
    ],
  },
  {
    id: 'slow-computer',
    title: 'My computer is slow',
    tags: ['slow', 'freeze', 'frozen', 'laptop', 'performance', 'restart', 'updates'],
    body: [
      'Restart the computer: many problems clear after a full restart, not just closing the lid.',
      'Let pending updates finish, then restart again.',
      'Close browser tabs and programs you are not using.',
      'If it is still slow, tell the help desk the computer\'s asset tag and what you were doing when it slowed down.',
    ],
  },
];

const words = (text) => text.toLowerCase().split(/[^a-z0-9-]+/).filter((word) => word.length > 2);

// Scores each article by the query's words found in its title and tags, so "locked out of my account" finds the lockout article.
export function searchArticles(query, limit = 3) {
  const terms = words(String(query));
  return ARTICLES
    .map((article) => {
      const haystack = `${article.title} ${article.tags.join(' ')}`.toLowerCase();
      const score = terms.filter((term) => haystack.includes(term)).length;
      return { id: article.id, title: article.title, score };
    })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ id, title }) => ({ id, title }));
}

export function getArticle(id) {
  const article = ARTICLES.find((entry) => entry.id === id);
  return article ? { id: article.id, title: article.title, steps: article.body } : null;
}

// The shape <aiconnect-chat> takes in its `tools` property: listTools() and callTool(name, args).
export const tools = {
  async listTools() {
    return [
      {
        name: 'search_articles',
        description: 'Find help desk articles whose title or topics match the visitor\'s problem. Returns ids and titles.',
        inputSchema: {
          type: 'object',
          properties: { query: { type: 'string', description: 'A few words describing the problem' } },
          required: ['query'],
        },
      },
      {
        name: 'get_article',
        description: 'Read the steps of one help desk article by its id.',
        inputSchema: {
          type: 'object',
          properties: { id: { type: 'string', description: 'An article id from search_articles' } },
          required: ['id'],
        },
      },
    ];
  },
  async callTool(name, args) {
    if (name === 'search_articles') {
      return JSON.stringify(searchArticles(args.query));
    }
    if (name === 'get_article') {
      const article = getArticle(String(args.id));
      if (!article) {
        throw new Error(`No article with the id ${args.id}`);
      }
      return JSON.stringify(article);
    }
    throw new Error(`Unknown tool ${name}`);
  },
};
