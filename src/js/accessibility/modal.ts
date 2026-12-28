/**
 * For the full copyright and license information, please view the
 * LICENSE.md file that was distributed with this source code.
 */

export default () => {
  // Bootstrap sets aria-hidden on the modal before `hidden.bs.modal`: release the focus it still holds beforehand
  document.addEventListener('hide.bs.modal', (event) => {
    if (event.defaultPrevented) return;

    const modal = event.target as HTMLElement;
    const focusedElement = document.activeElement;

    if (focusedElement instanceof HTMLElement && modal.contains(focusedElement)) {
      focusedElement.blur();
    }
  });
};
