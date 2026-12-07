import { describe, expect, it } from 'vitest';
import { isTypingTarget } from './keyboard-target';

describe('isTypingTarget', () => {
  it.each(['input', 'textarea', 'select'])('treats <%s> as a typing target', (tag) => {
    expect(isTypingTarget(document.createElement(tag))).toBe(true);
  });

  it('treats contenteditable elements as typing targets', () => {
    const editable = document.createElement('div');
    // jsdom does not derive isContentEditable from the attribute, so set the property the browser exposes.
    Object.defineProperty(editable, 'isContentEditable', { value: true });

    expect(isTypingTarget(editable)).toBe(true);
  });

  it.each(['div', 'button', 'a'])('does not treat <%s> as a typing target', (tag) => {
    expect(isTypingTarget(document.createElement(tag))).toBe(false);
  });

  it('handles targets that are not elements', () => {
    expect(isTypingTarget(null)).toBe(false);
    expect(isTypingTarget(document)).toBe(false);
    expect(isTypingTarget(window)).toBe(false);
  });
});
