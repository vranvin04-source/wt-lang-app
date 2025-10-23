import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'

export const useAppStore = create(
  persist(
    (set, get) => ({
      languages: [
        { code: 'en', name: 'English' },
        { code: 'es', name: 'Español' },
        { code: 'fr', name: 'Français' },
        { code: 'de', name: 'Deutsch' }
      ],

      selectedLanguage: 'en',

      videos: [
        // --- English Videos ---
        {
          id: nanoid(),
          lang: 'en',
          title: 'How to Learn Any Language',
          url: 'https://youtu.be/phZSs-sJp3c?si=siJa0f0b2Ak5IAcn',
          addedAt: Date.now(),
          byUser: true
        },
        {
          id: nanoid(),
          lang: 'en',
          title: 'Language Learning Tips (Steve Kaufmann)',
          url: 'https://youtu.be/wVziASYJhgs?si=LBsMRT44iubJZCTS',
          addedAt: Date.now(),
          byUser: true
        },
        {
          id: nanoid(),
          lang: 'en',
          title: 'Polyglot Secrets for Learning Languages',
          url: 'https://youtu.be/ArWqmhZEV-o?si=RCsFrUM1BOjxzF5-',
          addedAt: Date.now(),
          byUser: true
        },

        // --- Spanish Videos ---
        {
          id: nanoid(),
          lang: 'es',
          title: 'Aprender Español Rápido',
          url: 'https://youtu.be/dHnNRSL3-v8?si=7lYebh9Azi1TVYs6',
          addedAt: Date.now(),
          byUser: true
        },
        {
          id: nanoid(),
          lang: 'es',
          title: 'Cómo Aprendí Español',
          url: 'https://youtu.be/SAI_SH3l8Mw?si=ZTPjWae_7CXuQTEn',
          addedAt: Date.now(),
          byUser: true
        },
        {
          id: nanoid(),
          lang: 'es',
          title: 'Trucos para hablar Español mejor',
          url: 'https://youtu.be/04v3TCOQtls?si=AnC9ukz8ClC5l2Nx',
          addedAt: Date.now(),
          byUser: true
        },

        // --- French Videos ---
        {
          id: nanoid(),
          lang: 'fr',
          title: 'Apprendre le français – Guide complet',
          url: 'https://youtu.be/voG_Dft03lk?si=v-6QHBjO9hmhijb4',
          addedAt: Date.now(),
          byUser: true
        },
        {
          id: nanoid(),
          lang: 'fr',
          title: '10 conseils pour apprendre le français',
          url: 'https://youtu.be/U1QDzMmUM64?si=xsE0a3cWuZ3X5m37',
          addedAt: Date.now(),
          byUser: true
        },
        {
          id: nanoid(),
          lang: 'fr',
          title: 'Parler français rapidement',
          url: 'https://youtu.be/94sGedX0lR8?si=Xea6pnVFepuh36JA',
          addedAt: Date.now(),
          byUser: true
        },

        // --- German Videos ---
        {
          id: nanoid(),
          lang: 'de',
          title: 'Wie man Deutsch lernt',
          url: 'https://youtu.be/3fMU2fTEk-w?si=6PKw6-jHIaBW-lcG',
          addedAt: Date.now(),
          byUser: true
        },
        {
          id: nanoid(),
          lang: 'de',
          title: 'Tipps zum Deutschlernen',
          url: 'https://youtu.be/y-6_Cz_nFC0?si=wJQiTYUjyQGxZ_oT',
          addedAt: Date.now(),
          byUser: true
        },
        {
          id: nanoid(),
          lang: 'de',
          title: 'Deutsch sprechen leicht gemacht',
          url: 'https://youtu.be/PFDP7QM4lPg?si=tUdM-DAoksq5QVdx',
          addedAt: Date.now(),
          byUser: true
        }
      ],

      tests: {
        en: [
          {
            question: "What is the English word for 'libro'?",
            options: ['Book', 'Table', 'Pen', 'Chair'],
            correct: 'Book'
          },
          {
            question: "How do you say 'hello' in English?",
            options: ['Hola', 'Hello', 'Bonjour', 'Ciao'],
            correct: 'Hello'
          }
        ],
        es: [
          {
            question: "¿Cuál es la traducción de 'book' al español?",
            options: ['Libro', 'Mesa', 'Silla', 'Papel'],
            correct: 'Libro'
          },
          {
            question: "¿Cómo se dice 'thank you' en español?",
            options: ['Hola', 'Gracias', 'Adiós', 'Por favor'],
            correct: 'Gracias'
          }
        ],
        fr: [
          {
            question: "Comment dit-on 'book' en français ?",
            options: ['Livre', 'Stylo', 'Table', 'Chaise'],
            correct: 'Livre'
          },
          {
            question: "Quelle est la traduction de 'thank you' en français ?",
            options: ['Bonjour', 'Merci', 'Au revoir', 'S’il vous plaît'],
            correct: 'Merci'
          }
        ],
        de: [
          {
            question: "Was ist das deutsche Wort für 'book'?",
            options: ['Tisch', 'Stift', 'Buch', 'Papier'],
            correct: 'Buch'
          },
          {
            question: "Wie sagt man 'thank you' auf Deutsch?",
            options: ['Hallo', 'Bitte', 'Tschüss', 'Danke'],
            correct: 'Danke'
          }
        ]
      },

      // Actions
      selectLanguage: (code) => set({ selectedLanguage: code }),

      addVideo: ({ lang, title, url }) => {
        const newVideo = {
          id: nanoid(),
          lang,
          title,
          url,
          addedAt: Date.now(),
          byUser: true
        }
        set((s) => ({
          videos: [newVideo, ...s.videos]
        }))
      },

      deleteVideo: (id) =>
        set((s) => ({
          videos: s.videos.filter((v) => v.id !== id)
        }))
    }),


    


    {
      name: 'language-app-storage'
    }
  )
)

export default useAppStore
