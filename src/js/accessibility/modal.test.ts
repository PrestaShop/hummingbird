/**
 * For the full copyright and license information, please view the
 * LICENSE.md file that was distributed with this source code.
 */
import {Modal} from 'bootstrap';
import initModalAccessibility from './modal';

describe('Modal accessibility', () => {
  let modalElement: HTMLElement;
  let dismissButton: HTMLButtonElement;
  let outsideButton: HTMLButtonElement;

  beforeAll(() => {
    initModalAccessibility();
  });

  beforeEach(() => {
    document.body.innerHTML = `
      <button type="button" id="outside">Outside</button>
      <div class="modal" id="modal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <button type="button" id="dismiss" data-bs-dismiss="modal">Continue shopping</button>
        </div>
      </div>
    `;

    modalElement = document.querySelector<HTMLElement>('#modal')!;
    dismissButton = document.querySelector<HTMLButtonElement>('#dismiss')!;
    outsideButton = document.querySelector<HTMLButtonElement>('#outside')!;
  });

  it('should release the focus before the modal gets aria-hidden', () => {
    const setAttribute = modalElement.setAttribute.bind(modalElement);
    let focusInsideWhenHidden: boolean | null = null;

    Modal.getOrCreateInstance(modalElement).show();
    dismissButton.focus();
    expect(document.activeElement).toBe(dismissButton);

    jest.spyOn(modalElement, 'setAttribute').mockImplementation((name, value) => {
      if (name === 'aria-hidden') {
        focusInsideWhenHidden = modalElement.contains(document.activeElement);
      }
      setAttribute(name, value);
    });

    dismissButton.click();

    expect(modalElement.getAttribute('aria-hidden')).toBe('true');
    expect(focusInsideWhenHidden).toBe(false);
  });

  it('should keep the focus when it is outside the modal', () => {
    outsideButton.focus();
    modalElement.dispatchEvent(new Event('hide.bs.modal', {bubbles: true, cancelable: true}));

    expect(document.activeElement).toBe(outsideButton);
  });

  it('should keep the focus when the closing is prevented', () => {
    modalElement.addEventListener('hide.bs.modal', (event) => event.preventDefault());
    dismissButton.focus();
    modalElement.dispatchEvent(new Event('hide.bs.modal', {bubbles: true, cancelable: true}));

    expect(document.activeElement).toBe(dismissButton);
  });
});
