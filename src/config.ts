const config = {
  email: 'daniel@danielwyatt.me',
  company: { name: 'Pinpoint Predictive', url: 'https://pinpoint.ai/' },
  linkedin: 'https://www.linkedin.com/in/daniel-b-wyatt',
  github: 'https://github.com/dbwyatt',
  x: 'https://x.com/dbwyatt23',
};

export function sitePath(path = '') {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

export default config;
