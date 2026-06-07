import React, { useRef, useState } from 'react'
import { Editor } from '@monaco-editor/react'
import { MonacoBinding } from 'y-monaco'
import * as Y from 'yjs'
import { SocketIOProvider } from 'y-socket.io'

function App() {

  const [username, setUsername] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('username') || '';
  });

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

  const handleJoin = (e) => {
    e.preventDefault();
    setUsername(e.target.username.value);
    window.history.pushState({}, '', `?username=${e.target.username.value}`);
  }


  if (!username) {
    return (
      <main className='h-screen w-full bg-gray-950 flex gap-4 p-4 items-center justify-center '>
        <form
          onSubmit={handleJoin}
          className='flex flex-col gap-4 items-center justify-center bg-amber-50 p-10 rounded-lg'>
          <h1 className='text-2xl font-bold'>Enter your username</h1>
          <input
            type="text"
            placeholder='Enter your username'
            className='w-full p-2 rounded-lg border border-gray-300'
            name='username'
          />
          <button
            type='submit'
            className='w-full cursor-pointer py-2 bg-blue-500 text-white rounded-lg'>
            Join
          </button>
        </form>
      </main>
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
