
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  ACADEMIA = 'ACADEMIA',
  LABORATORIO = 'LABORATORIO',
  NEGOCIO = 'NEGOCIO',
  MARKETING = 'MARKETING',
  COMUNIDAD = 'COMUNIDAD',
  LIVE_CONSULTA = 'LIVE_CONSULTA'
}

export type UserTier = 'free' | 'pro';

export interface User {
  name: string;
  tier: UserTier;
  xp: number;
  level: string;
}

export interface CourseKeyPoint {
  title: string;
  detail: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  isFree: boolean;
  points: number;
  image: string;
  duration: string;
  level: 'Novato' | 'Intermedio' | 'Maestro';
  videoUrl?: string;
  intro?: string;
  keyPoints?: CourseKeyPoint[];
  practicalAction?: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  unlocked: boolean;
  description: string;
}

export interface Recipe {
  id: string;
  name: string;
  baseFat: number;
  baseProtein: number;
  targetMoisture: number;
}

export interface BatchRecord {
  id: string;
  recipeId: string;
  date: string;
  milkVolume: number; // liters
  milkFat: number; // %
  milkProtein: number; // %
  milkPrice: number; // per liter
  otherCosts: number; // rennet, salt, cultures, labor
  targetYield?: number;
  actualYield?: number;
  costPerKg?: number;
  status: 'planning' | 'making' | 'aging' | 'completed';
}

export interface TroubleshootingResult {
  diagnosis: string;
  cause: string;
  solution: string;
  prevention: string;
}

export interface MarketplaceItem {
  id: string;
  name: string;
  provider: string;
  price: number;
  category: 'cultures' | 'molds' | 'equipment' | 'rennet';
}
