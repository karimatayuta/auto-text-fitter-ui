import { Dispatch, SetStateAction, useState } from 'react';
import { DEFAULT_SETTINGS, INITIAL_TEXT } from '../model/editorConstants';
import { BoxSettings } from '../model/editorTypes';

const detectInitialDarkMode = (): boolean => (
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-color-scheme: dark)').matches
    : false
);

export interface EditorState {
  text: string;
  previewScale: number;
  isDarkMode: boolean;
  settings: BoxSettings;
}

export interface EditorStateSetters {
  setText: Dispatch<SetStateAction<string>>;
  setPreviewScale: Dispatch<SetStateAction<number>>;
  setIsDarkMode: Dispatch<SetStateAction<boolean>>;
  setSettings: Dispatch<SetStateAction<BoxSettings>>;
}

export const useEditorState = (): { state: EditorState; setters: EditorStateSetters } => {
  const [text, setText] = useState(INITIAL_TEXT);
  const [previewScale, setPreviewScale] = useState(0.75);
  const [isDarkMode, setIsDarkMode] = useState(detectInitialDarkMode);
  const [settings, setSettings] = useState<BoxSettings>(DEFAULT_SETTINGS);

  return {
    state: {
      text,
      previewScale,
      isDarkMode,
      settings,
    },
    setters: {
      setText,
      setPreviewScale,
      setIsDarkMode,
      setSettings,
    },
  };
};
