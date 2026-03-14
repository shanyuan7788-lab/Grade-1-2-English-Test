export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type GrammarCategory = 
  | 'Pronouns' 
  | 'Be Verbs' 
  | 'Plural Nouns' 
  | 'Articles' 
  | 'Prepositions' 
  | 'Conjunctions'
  | 'Question Words';

export interface Question {
  id: string;
  sentence: string; // Use "____" as placeholder
  options: string[];
  correctAnswer: string;
  explanation: {
    rule: string;
    example: string;
    commonMistake: string;
  };
  difficulty: Difficulty;
  category: GrammarCategory;
}

export interface UserAnswer {
  questionId: string;
  selectedAnswer: string;
  isCorrect: boolean;
}
