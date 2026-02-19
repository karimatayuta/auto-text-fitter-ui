import React, { useRef } from 'react';
import { HeaderBar } from './components/HeaderBar';
import { PreviewWorkspace } from './components/PreviewWorkspace';
import { SidebarPanel } from './components/SidebarPanel';
import { useEditorActions } from './hooks/useEditorActions';
import { useEditorState } from './hooks/useEditorState';

export const EditorPage: React.FC = () => {
  const previewCaptureRef = useRef<HTMLDivElement>(null);
  const { state, setters } = useEditorState();
  const actions = useEditorActions({
    text: state.text,
    previewCaptureRef,
    setIsDarkMode: setters.setIsDarkMode,
  });

  return (
    <div className={`${state.isDarkMode ? 'dark' : ''} h-screen flex flex-col overflow-hidden transition-colors duration-300`}>
      <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-950">
        <HeaderBar
          previewScale={state.previewScale}
          setPreviewScale={setters.setPreviewScale}
          isDarkMode={state.isDarkMode}
          onToggleDarkMode={actions.toggleDarkMode}
          onCopy={actions.handleCopy}
          onDownloadJpg={actions.handleDownloadJpg}
        />

        <div className="flex flex-1 overflow-hidden">
          <SidebarPanel
            text={state.text}
            setText={setters.setText}
            settings={state.settings}
            setSettings={setters.setSettings}
          />
          <PreviewWorkspace
            text={state.text}
            settings={state.settings}
            previewScale={state.previewScale}
            previewCaptureRef={previewCaptureRef}
          />
        </div>
      </div>
    </div>
  );
};
