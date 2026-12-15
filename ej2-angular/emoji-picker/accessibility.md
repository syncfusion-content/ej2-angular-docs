---
layout: post
title: Accessibility in Angular Emoji Picker | Syncfusion
description: Learn about the accessibility of the Syncfusion Angular Emoji Picker, including WAI-ARIA attributes, keyboard navigation, and screen reader support.
platform: ej2-angular
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Accessibility in Angular Emoji Picker

The Emoji Picker follows the [WAI-ARIA](https://www.w3.org/WAI/ARIA/apg/) patterns for a button that opens a dialog with a grid. It can be used with the keyboard only and with screen readers.

## WAI-ARIA attributes

| Element | Attributes |
|---|---|
| Emoji Picker button | `aria-haspopup="dialog"`, `aria-expanded`, `aria-owns` (while the popup is open), and `aria-label` with the localized **Emoji Picker** text. |
| Popup | `role="dialog"` and `aria-label`. |
| Search box | `aria-label` with the localized **Search emoji** text, and `aria-controls` that refers to the grid. |
| Category toolbar | `aria-label` with the localized **Emoji categories** text. Each category button has an `aria-label` and `aria-pressed`. |
| Grid | `role="grid"` and `aria-label`. Each category is a `role="rowgroup"` with the category name as `aria-label`. |
| Item | `role="gridcell"`, `aria-label` with the item name, and `aria-selected`. |
| Live region | `role="status"` and `aria-live="polite"`. It announces the number of search results and the focused item. |

## Keyboard interaction

**Emoji Picker button**

| Key | Action |
|---|---|
| <kbd>Enter</kbd> / <kbd>Space</kbd> / <kbd>Down Arrow</kbd> | Opens the popup. |
| <kbd>Esc</kbd> | Closes the popup. |

**Popup**

| Key | Action |
|---|---|
| <kbd>Tab</kbd> / <kbd>Shift</kbd> + <kbd>Tab</kbd> | Moves the focus between the search box, the category toolbar, and the grid. The focus stays in the popup. |
| <kbd>Esc</kbd> | Clears the search text, or closes the popup when the search box is empty. |
| <kbd>Down Arrow</kbd> (in the search box or the toolbar) | Moves the focus to the grid. |
| <kbd>Enter</kbd> (in the search box) | Selects the first result. |

**Grid**

| Key | Action |
|---|---|
| <kbd>Left Arrow</kbd> / <kbd>Right Arrow</kbd> | Moves the focus to the previous or next item. |
| <kbd>Up Arrow</kbd> / <kbd>Down Arrow</kbd> | Moves the focus to the item in the previous or next row. |
| <kbd>Home</kbd> / <kbd>End</kbd> | Moves the focus to the first or last item in the row. |
| <kbd>Ctrl</kbd> + <kbd>Home</kbd> / <kbd>Ctrl</kbd> + <kbd>End</kbd> | Moves the focus to the first or last item. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Selects the focused item. |

## Right-to-left support

When the [`enableRtl`](https://ej2.syncfusion.com/angular/documentation/api/emoji-picker/#enablertl) property is `true`, the layout is mirrored and the <kbd>Left Arrow</kbd> and <kbd>Right Arrow</kbd> keys are reversed in the grid.

## Localization

All the texts that are announced to screen readers, such as the button label, the search box label, and the result count, can be localized. For more information, see [Globalization](./globalization).
