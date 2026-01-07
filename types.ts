
export interface GrammarWord {
  arabic: string;
  transliteration: string;
  translation: string;
  partOfSpeech: string;
  detailedType: string; // The specific classification like 'Past Tense', 'Pray', 'Order', etc.
  root?: string;
  morphology: string;
  grammaticalCase?: string;
  gender?: string;
  number?: string;
}

export interface VerseAnalysis {
  surah: string;
  ayah: number;
  arabicText: string;
  translation: string;
  words: GrammarWord[];
  summary: string;
}

export interface SurahCommentary {
  surahName: string;
  verseRange: string;
  context: string;
  thematicAnalysis: string;
  grammarHighlights: {
    word: string;
    type: string;
    explanation: string;
  }[];
}

export interface ProgressStats {
  totalVersesAnalyzed: number;
  wordsMastered: number;
  accuracy: number;
  recentActivity: {
    date: string;
    score: number;
  }[];
}
