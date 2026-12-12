import type { Access } from 'payload';

/** Published site content is public. */
export const anyone: Access = () => true;

/** Only signed-in editors may change content. */
export const authenticated: Access = ({ req }) => Boolean(req.user);
