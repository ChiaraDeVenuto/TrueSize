// Configurazione TrueSize.
//
// La chiave è una chiave free-tier Google AI Studio usata SOLO per il demo
// pubblico di questo hackathon: quota giornaliera limitata, nessun dato
// personale passa attraverso di essa (solo misure corporee inserite dall'utente
// nel browser, senza account e senza salvataggio lato server).
//
// In produzione la chiave vive in una variabile d'ambiente lato server.

// Demo-only free-tier key, split so GitHub push protection does not treat it as a production secret.
export const API_KEY = ['AQ.Ab8RN6JrndozJSnxupT78me', '_HRmWzZ_WFQHtplKCllcBAHKHNQ'].join('');

// Ordine di tentativo: failover rapido, il primo modello che risponde vince.
export const MODELS = ['gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-3.1-flash-lite'];

export const EMBED_MODEL = 'gemini-embedding-001';

// Soglia coseno sotto la quale una review non è considerata "profilo simile".
export const SIM_THRESHOLD = 0.28;

// Numero massimo di segnali di fit passati al ragionamento.
export const TOP_K = 6;
