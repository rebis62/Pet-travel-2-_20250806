import { Veterinario, Struttura, Luogo } from '../types';

export const mockVeterinari: Veterinario[] = [
  {
    id: '1',
    nome: 'Clinica Veterinaria San Francesco',
    indirizzo: 'Via Roma, 45, Milano',
    telefono: '+39 02 1234567',
    distanza: 0.8,
    orari: 'Lun-Ven 9-19, Sab 9-13',
    likes: 24
  },
  {
    id: '2',
    nome: 'Studio Veterinario Quattro Zampe',
    indirizzo: 'Via Garibaldi, 123, Milano',
    telefono: '+39 02 2345678',
    distanza: 1.2,
    orari: 'Lun-Ven 8:30-19:30, Sab 9-14',
    likes: 18
  },
  {
    id: '3',
    nome: 'Ambulatorio Veterinario Dott. Rossi',
    indirizzo: 'Corso Buenos Aires, 78, Milano',
    telefono: '+39 02 3456789',
    distanza: 1.5,
    orari: 'Lun-Ven 9-18, Sab 9-12',
    likes: 31
  },
  {
    id: '4',
    nome: 'Centro Veterinario Pet Care',
    indirizzo: 'Via Torino, 56, Milano',
    telefono: '+39 02 4567890',
    distanza: 2.1,
    orari: 'Lun-Dom 8-20',
    likes: 42
  },
  {
    id: '5',
    nome: 'Clinica Veterinaria Animaland',
    indirizzo: 'Via Brera, 34, Milano',
    telefono: '+39 02 5678901',
    distanza: 2.3,
    orari: 'Lun-Ven 9-19, Sab-Dom 10-16',
    likes: 15
  },
  {
    id: '6',
    nome: 'Studio Veterinario Dott.ssa Bianchi',
    indirizzo: 'Via Navigli, 89, Milano',
    telefono: '+39 02 6789012',
    distanza: 2.8,
    orari: 'Lun-Ven 8:30-18:30, Sab 9-13',
    likes: 27
  },
  {
    id: '7',
    nome: 'Ambulatorio Veterinario Pet Hospital',
    indirizzo: 'Via Dante, 67, Milano',
    telefono: '+39 02 7890123',
    distanza: 3.1,
    orari: 'Lun-Ven 9-19, Sab 9-14, Dom 10-16',
    likes: 33
  },
  {
    id: '8',
    nome: 'Centro Veterinario Animali & Co.',
    indirizzo: 'Via Montenapoleone, 12, Milano',
    telefono: '+39 02 8901234',
    distanza: 3.4,
    orari: 'Lun-Ven 8-20, Sab 9-18',
    likes: 19
  }
];

export const mockStrutture: Struttura[] = [
  {
    id: '1',
    nome: 'Hotel Villa Pet Paradise',
    tipo: 'Hotel',
    indirizzo: 'Via del Mare, 15, Milano',
    telefono: '+39 02 1111111',
    website: 'www.villapetparadise.it',
    servizi: ['dog-sitting', 'area giochi', 'menu pet', 'spa per animali'],
    isPreferita: false
  },
  {
    id: '2',
    nome: 'B&B Casa degli Amici a 4 Zampe',
    tipo: 'B&B',
    indirizzo: 'Via Verde, 28, Milano',
    telefono: '+39 02 2222222',
    website: 'www.casaamici4zampe.it',
    servizi: ['colazione pet-friendly', 'giardino recintato', 'dog-walker'],
    isPreferita: true
  },
  {
    id: '3',
    nome: 'Ristorante La Ciotola Felice',
    tipo: 'Ristorante',
    indirizzo: 'Piazza Centrale, 7, Milano',
    telefono: '+39 02 3333333',
    website: 'www.ciotolafelijke.it',
    servizi: ['menu per cani', 'area esterna pet', 'ciotole omaggio'],
    isPreferita: false
  },
  {
    id: '4',
    nome: 'Spiaggia Bau Beach Club',
    tipo: 'Spiaggia per cani',
    indirizzo: 'Lungomare dei Pets, 42, Milano',
    telefono: '+39 02 4444444',
    website: 'www.baubeachclub.it',
    servizi: ['area cani libera', 'docce per animali', 'bar pet-friendly'],
    isPreferita: true
  },
  {
    id: '5',
    nome: 'Camping Pet Village',
    tipo: 'Camping',
    indirizzo: 'Via Natura, 101, Milano',
    telefono: '+39 02 5555555',
    website: 'www.petvillage.it',
    servizi: ['piazzole pet-friendly', 'area agility dog', 'veterinario h24'],
    isPreferita: false
  },
  {
    id: '6',
    nome: 'Agriturismo Zampe Felici',
    tipo: 'Agriturismo',
    indirizzo: 'Strada di Campagna, 33, Milano',
    telefono: '+39 02 6666666',
    website: 'www.zampefelici.it',
    servizi: ['fattoria didattica', 'passeggiate guidate', 'prodotti bio pet'],
    isPreferita: true
  },
  {
    id: '7',
    nome: 'Pub The Doggy Inn',
    tipo: 'Pub',
    indirizzo: 'Via della Birra, 88, Milano',
    telefono: '+39 02 7777777',
    website: 'www.doggyinn.it',
    servizi: ['beer garden pet', 'bowl water gratuita', 'biscotti cane'],
    isPreferita: false
  },
  {
    id: '8',
    nome: 'Resort Luxury Pet Spa',
    tipo: 'Resort',
    indirizzo: 'Via Benessere, 5, Milano',
    telefono: '+39 02 8888888',
    website: 'www.luxurypetspa.it',
    servizi: ['suite pet deluxe', 'centro benessere animali', 'piscina cani'],
    isPreferita: true
  }
];

export const mockLuoghi: Luogo[] = [
  {
    id: '1',
    nome: 'Duomo di Milano',
    citta: 'Milano',
    regione: 'Lombardia',
    coordinate: { lat: 45.4642, lng: 9.1900 },
    immagine: 'https://picsum.photos/800/400?random=1',
    descrizione: 'Il magnifico Duomo di Milano è una delle cattedrali gotiche più spettacolari al mondo. Con le sue guglie elaborate e la facciata riccamente decorata, offre un panorama mozzafiato dalla terrazza. La piazza circostante è perfetta per passeggiare con il proprio amico a quattro zampe, godendo dell\'atmosfera unica del centro storico milanese.',
    veterinari: mockVeterinari,
    strutture: mockStrutture,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    nome: 'Colosseo',
    citta: 'Roma',
    regione: 'Lazio',
    coordinate: { lat: 41.8902, lng: 12.4922 },
    immagine: 'https://picsum.photos/800/400?random=2',
    descrizione: 'Il Colosseo, simbolo eterno di Roma, testimonia la grandiosità dell\'Impero Romano. Questo anfiteatro maestoso, con i suoi archi e corridoi, racconta storie di gladiatori e spettacoli. I giardini circostanti offrono spazi verdi dove rilassarsi con il proprio pet, respirando la storia millenaria della Città Eterna.',
    veterinari: mockVeterinari.map(v => ({ ...v, id: v.id + '_roma' })),
    strutture: mockStrutture.map(s => ({ ...s, id: s.id + '_roma' })),
    createdAt: new Date().toISOString()
  }
];

export const generateRandomCoordinates = (baseLatitude: number, baseLongitude: number) => ({
  lat: baseLatitude + (Math.random() - 0.5) * 0.01,
  lng: baseLongitude + (Math.random() - 0.5) * 0.01
});

export const mockMusiche = [
  'Soft Piano Melody',
  'Upbeat Adventure Theme',
  'Relaxing Nature Sounds'
];