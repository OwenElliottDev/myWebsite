import React, { useState, useEffect } from 'react';
import { useCommandLineStore } from '@/store/commandlineStore';
import processCommand, { autoCompleteDir } from '@/commandLogic/commandProcessor';

import LoginMessage from './terminalBootup';

function interleaveHistory(commands: string[], responses: string[]): React.JSX.Element[] {
  const interleavedArr: React.JSX.Element[] = [];
  for (let i = 0; i < commands.length; i++) {
    interleavedArr.push(<span>{commands[i]}</span>);
    interleavedArr.push(<span>{responses[i]}</span>);
  }
  return interleavedArr;
}

export const CommandLine = () => {
  const username = useCommandLineStore((s) => s.username);
  const responses = useCommandLineStore((s) => s.responses);
  const commands = useCommandLineStore((s) => s.commands);
  const pureCommands = useCommandLineStore((s) => s.pureCommands);
  const dirBiscuitCrumbs = useCommandLineStore((s) => s.dirBiscuitCrumbs);
  const updateCommands = useCommandLineStore((s) => s.setCommands);
  const updatePureCommands = useCommandLineStore((s) => s.setPureCommands);
  const updateResponses = useCommandLineStore((s) => s.setResponses);
  const updateBiscuitCrumbs = useCommandLineStore((s) => s.setDirBiscuitCrumbs);

  const [promptLine, setPromptLine] = useState<string>('guest@oe-dev:~');

  const [commandIndex, setCommandIndex] = useState<number>(commands.length);
  const [currentCommand, setCurrentCommand] = useState<string>('');

  useEffect(() => {
    setPromptLine(`${username}@my-website:~`);
  }, [username]);

  useEffect(() => {
    if (window.innerHeight < window.innerWidth) {
      window.scrollTo(0, document.body.scrollHeight);
    }
  }, [responses]);

  const onFormSubmit = (e: any) => {
    e.preventDefault();
    const command: string = e.target.value;

    const tmpSentCommands = [...commands];
    tmpSentCommands.push(promptLine + dirBiscuitCrumbs.join('/') + '$ ' + command);
    updateCommands(tmpSentCommands);

    updatePureCommands([...pureCommands, command]);

    const response = processCommand({
      command: command,
      dirBiscuitCrumbs: dirBiscuitCrumbs,
      updateCommands: updateCommands,
      updateResponses: updateResponses,
      updateBiscuitCrumbs: updateBiscuitCrumbs,
      updateCurrent: setCurrentCommand,
    });
    if (response == 'clear') return;

    const tmpResponses = [...responses];
    tmpResponses.push(response);
    updateResponses(tmpResponses);

    setCurrentCommand('');
  };

  function specialKeyActions(e: any) {
    // if up arrow then cycle command up
    if (e.keyCode == 38) {
      if (commandIndex > 0) {
        setCurrentCommand(pureCommands[commandIndex]);
        setCommandIndex(commandIndex - 1);
      }
    }

    // if down arrow then cycle commands down
    if (e.keyCode == 40) {
      if (commandIndex < pureCommands.length) {
        setCurrentCommand(pureCommands[commandIndex]);
        setCommandIndex(commandIndex + 1);
      }
    }

    // if tab then autocomplete
    if (e.keyCode == 9) {
      e.preventDefault();
      const autoCompleteCommand = autoCompleteDir(currentCommand, dirBiscuitCrumbs);
      setCurrentCommand(autoCompleteCommand);
    }

    // if enter key then submit
    if (e.keyCode == 13 && e.shiftKey == false) {
      setCommandIndex(pureCommands.length);
      onFormSubmit(e);
    }
  }
  return (
    <>
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0"
      ></meta>
      <div className={'terminal'}>
        <div className="multiline">
          <LoginMessage />
        </div>
        {interleaveHistory(commands, responses).map((txt: React.JSX.Element, i: number) => {
          return (
            <div key={i.toString()} style={{ whiteSpace: 'pre-wrap' }}>
              {txt}
            </div>
          );
        })}

        <div className="terminal-line">
          <label id="prompt" htmlFor={'textarea'}>
            {promptLine + dirBiscuitCrumbs.join('/') + '$ '}
          </label>
          <textarea
            id="textarea"
            value={currentCommand}
            onChange={(e: any) => setCurrentCommand(e.target.value)}
            onKeyDown={specialKeyActions}
            rows={8}
            autoCapitalize="off"
            autoCorrect="off"
          />
        </div>
      </div>
    </>
  );
};
