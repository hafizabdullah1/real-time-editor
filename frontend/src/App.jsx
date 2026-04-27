import React, { useRef } from 'react'
import { Editor } from '@monaco-editor/react'
import { MonacoBinding } from 'y-monaco'
import * as Y from 'yjs'
import { SocketIOProvider } from 'y-socket.io'

function App() {

  const editroRef = useRef(null);

  const ydoc = new Y.Doc();
  const yText = ydoc.getText('monaco');


  const handleMount = (editor) => {
    editroRef.current = editor;

    const provider = new SocketIOProvider(
      'http://localhost:5000',
      'my-roomname',
      ydoc,
      { autoConnect: true }
    );

    // eslint-disable-next-line no-unused-vars
    const monacoBinding = new MonacoBinding(
      yText,
      editroRef.current.getModel(),
      new Set([editroRef.current]),
      provider.awareness
    )
  }


  return (
    <main
      className="h-screen w-full bg-gray-950 flex gap-4 p-4">
      <aside
        className="h-full w-1/4 bg-amber-50 rounded-lg"
      ></aside>
      <section
        className="w-3/4 bg-neutral-800 rounded-lg overflow-hidden">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          defaultValue="// some comment"
          theme='vs-dark'
          onMount={handleMount}
        />
      </section>
    </main>
  )
}
export default App