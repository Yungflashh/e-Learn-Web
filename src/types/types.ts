export type User = {
  id: string;
  email: string;
  name?: string;
};

export type ModuleItem = {
  id: string;
  title: string;
  description: string;
  lessons: {
    id: string;
    title: string;
    content: string;
    objectives: string[];
    keyConcepts: string[];
    examples: string[];
    resources: {
      title: string;
      url: string;
    }[];
    quiz: {
      questions: {
        question: string;
        options: string[];
        answer: number;
      }[];
    };
  }[];
};
