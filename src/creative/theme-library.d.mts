export type ReusableTheme = {
  version: string;
  id: string;
  family: string;
  status: "owner_selected_candidate" | "reusable_reference";
  corePromise: string;
  narrativePattern: string[];
  visualLanguage: string[];
  learningRules: string[];
  adaptationBySubject: Record<string, string>;
  reuseConstraints: string[];
};

export const reusableThemeLibrary: Record<string, ReusableTheme>;
