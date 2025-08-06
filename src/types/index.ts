export interface Viaggio {
  id: string;
  nome: string;
  destinazione: string;
  nomePet: string;
  tipoPet: string;
  dataInizio: string;
  dataFine: string;
  fotoCopertina?: string;
  descrizione?: string;
  createdAt: string;
}

export interface Ricordo {
  id: string;
  viaggioId: string;
  titolo: string;
  descrizione: string;
  data: string;
  foto: string[];
  video: string[];
  isSelected?: boolean;
  createdAt: string;
}

export interface Luogo {
  id: string;
  nome: string;
  citta: string;
  regione: string;
  coordinate: {
    lat: number;
    lng: number;
  };
  immagine: string;
  descrizione: string;
  veterinari: Veterinario[];
  strutture: Struttura[];
  createdAt: string;
}

export interface Veterinario {
  id: string;
  nome: string;
  indirizzo: string;
  telefono: string;
  distanza: number;
  orari: string;
  likes: number;
}

export interface Struttura {
  id: string;
  nome: string;
  tipo: string;
  indirizzo: string;
  telefono: string;
  website: string;
  servizi: string[];
  isPreferita: boolean;
}

export interface RegistroMedico {
  id: string;
  petId: string;
  tipo: 'vaccino' | 'malattia' | 'controllo' | 'cura' | 'visita';
  data: string;
  descrizione: string;
  dataScadenza?: string;
  veterinario?: string;
  note?: string;
  farmaco?: string;
  dosaggio?: string;
  frequenza?: string;
  alertGiorni?: number;
}

export interface Amico {
  id: string;
  nome: string;
  telefono: string;
  email?: string;
  nomePet: string;
  tipoPet: string;
  avatar?: string;
  ratingUmani: number;
  ratingAnimali: number;
  note: string;
  audioNote?: string;
  coordinate?: {
    lat: number;
    lng: number;
  };
  createdAt: string;
}

export interface Album {
  id: string;
  titolo: string;
  template: 'classico' | 'moderno' | 'minimalista';
  ricordi: string[];
  dedica: string;
  musica: string;
  dataCreazione: string;
}

export interface StatisticheApp {
  spazioUsato: number;
  spazioDisponibile: number;
  numeroFoto: number;
  numeroVideo: number;
  numeroDatiTestuali: number;
}