import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: '1',
    sentence: "I ____ a student.",
    options: ["am", "is", "are", "be"],
    correctAnswer: "am",
    explanation: {
      rule: "Use 'am' with the subject 'I'.",
      example: "I am happy.",
      commonMistake: "Using 'is' or 'are' with 'I'."
    },
    difficulty: 'Beginner',
    category: 'Be Verbs'
  },
  {
    id: '2',
    sentence: "She ____ a beautiful dress.",
    options: ["has", "have", "is", "are"],
    correctAnswer: "has",
    explanation: {
      rule: "Use 'has' for third-person singular subjects (he, she, it).",
      example: "He has a red ball.",
      commonMistake: "Using 'have' for 'she' or 'he'."
    },
    difficulty: 'Beginner',
    category: 'Be Verbs'
  },
  {
    id: '3',
    sentence: "There are two ____ on the table.",
    options: ["apple", "apples", "an apple", "a apple"],
    correctAnswer: "apples",
    explanation: {
      rule: "Add 's' to make most nouns plural when there is more than one.",
      example: "Three cats, five books.",
      commonMistake: "Forgetting to add 's' for plural nouns."
    },
    difficulty: 'Intermediate',
    category: 'Plural Nouns'
  },
  {
    id: '4',
    sentence: "The cat is ____ the chair.",
    options: ["under", "at", "to", "of"],
    correctAnswer: "under",
    explanation: {
      rule: "'Under' describes a position below something.",
      example: "The ball is under the bed.",
      commonMistake: "Using 'at' or 'to' for positions."
    },
    difficulty: 'Beginner',
    category: 'Prepositions'
  },
  {
    id: '5',
    sentence: "This is ____ apple.",
    options: ["a", "an", "the", "/"],
    correctAnswer: "an",
    explanation: {
      rule: "Use 'an' before words that start with a vowel sound (a, e, i, o, u).",
      example: "An elephant, an orange.",
      commonMistake: "Using 'a' before a vowel sound."
    },
    difficulty: 'Beginner',
    category: 'Articles'
  },
  {
    id: '6',
    sentence: "____ is your name?",
    options: ["What", "Who", "Where", "How"],
    correctAnswer: "What",
    explanation: {
      rule: "Use 'What' to ask about things or names.",
      example: "What is this?",
      commonMistake: "Using 'Who' to ask for a name."
    },
    difficulty: 'Beginner',
    category: 'Question Words'
  },
  {
    id: '7',
    sentence: "He is tall ____ strong.",
    options: ["and", "but", "or", "so"],
    correctAnswer: "and",
    explanation: {
      rule: "Use 'and' to join two similar ideas or words.",
      example: "I like apples and bananas.",
      commonMistake: "Using 'but' when the ideas are not contrasting."
    },
    difficulty: 'Beginner',
    category: 'Conjunctions'
  },
  {
    id: '8',
    sentence: "____ are you from?",
    options: ["Where", "What", "Who", "When"],
    correctAnswer: "Where",
    explanation: {
      rule: "Use 'Where' to ask about places.",
      example: "Where is my bag?",
      commonMistake: "Using 'What' to ask about a location."
    },
    difficulty: 'Intermediate',
    category: 'Question Words'
  },
  {
    id: '9',
    sentence: "Look at ____ sun. It is very bright.",
    options: ["the", "a", "an", "/"],
    correctAnswer: "the",
    explanation: {
      rule: "Use 'the' for things that are unique, like the sun or the moon.",
      example: "The sky is blue.",
      commonMistake: "Using 'a' for the sun."
    },
    difficulty: 'Intermediate',
    category: 'Articles'
  },
  {
    id: '10',
    sentence: "These are ____ books.",
    options: ["my", "I", "me", "mine"],
    correctAnswer: "my",
    explanation: {
      rule: "Use 'my' before a noun to show possession.",
      example: "This is my hat.",
      commonMistake: "Using 'I' or 'me' before a noun."
    },
    difficulty: 'Advanced',
    category: 'Pronouns'
  }
];
