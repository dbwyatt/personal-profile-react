const config = {
  email: 'hello@danielwyatt.me',
  company: { name: 'Reactful Bytes', url: 'https://reactfulbytes.com/' },
  linkedin: 'https://www.linkedin.com/in/daniel-b-wyatt',
  github: 'https://github.com/dbwyatt',
};

export function sitePath(path = '') {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

export default config;
