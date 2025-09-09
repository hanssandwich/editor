'use client';

import * as React from 'react';
import { Plate, usePlateEditor } from 'platejs/react';

import { EditorKit } from '@/components/editor/editor-kit';
import { Editor, EditorContainer } from '@/components/ui/editor';

const initialValue = [
  {
    children: [
      { text: 'Welcome to the Floating Input Test!' },
    ],
    type: 'p',
  },
  {
    children: [
      { text: 'This floating input will grow as you type multiple lines:' },
    ],
    type: 'p',
  },
  {
    type: 'floatingInput',
    label: 'Multiline Message',
    placeholder: 'Type something to see the animation and height growth...',
    inputType: 'textarea',
    children: [{ text: 'Try typing multiple lines here!\nPress Enter to create new lines.\nWatch how the container grows with the content.' }],
  },
  {
    children: [
      { text: 'Here\'s an example with an error state (red border):' },
    ],
    type: 'p',
  },
  {
    type: 'floatingInput',
    label: 'Field with Error',
    placeholder: 'This field has validation errors',
    inputType: 'text',
    error: 'This field is required and must be at least 10 characters',
    children: [{ text: 'Short text' }],
  },
  {
    children: [
      { text: 'You can also use the slash menu to insert a floating input: /input' },
    ],
    type: 'p',
  },
];

export default function TestFloatingInputPage() {
  const editor = usePlateEditor({
    plugins: EditorKit,
    value: initialValue,
  });

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Floating Input Test with Pill Labels</h1>
          <p className="text-muted-foreground">
            Test the custom floating input Plate.js block with beautiful pill-style labels, multiline support and red error borders. Try:
          </p>
          <ul className="list-disc list-inside mt-2 text-muted-foreground space-y-1">
            <li>Clicking on the floating inputs in the editor</li>
            <li>Typing multiple lines to see the container grow</li>
            <li>Notice the red border on the error state example</li>
            <li>Using the slash menu: type <code className="bg-muted px-1 rounded">/input</code></li>
          </ul>
        </div>

        <div className="border rounded-lg">
          <Plate editor={editor}>
            <EditorContainer>
              <Editor variant="demo" />
            </EditorContainer>
          </Plate>
        </div>

        <div className="mt-8 p-4 bg-muted rounded-lg">
          <h2 className="text-lg font-semibold mb-2">Features:</h2>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li><strong>Beautiful Pill Labels:</strong> Inspired by Kibo UI design with smooth animations</li>
            <li><strong>Multiline Support:</strong> The container automatically grows with content height</li>
            <li><strong>Floating Labels:</strong> Pill labels animate up when focused or when there's content</li>
            <li><strong>Error States:</strong> Red pill labels and borders for validation</li>
            <li><strong>Plate.js Integration:</strong> Full undo/redo and selection support</li>
            <li><strong>Responsive Design:</strong> Works with different screen sizes</li>
            <li><strong>Keyboard Navigation:</strong> Proper focus management and accessibility</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
