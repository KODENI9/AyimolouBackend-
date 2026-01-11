import { ClerkExpressRequireAuth } from '@clerk/clerk-sdk-node';

// Ce middleware bloque la requête si l'utilisateur n'est pas connecté
export const protectRoute = ClerkExpressRequireAuth();