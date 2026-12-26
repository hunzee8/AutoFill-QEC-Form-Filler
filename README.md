# AutoFill-QEC-Form-Filler

A Chrome extension that fills and submits the Course, Teacher and Online Learning evaluation forms on the Air University QEC portal (`portals.au.edu.pk`).

---

## Features

- Handles all three feedback forms.
- One rating (`A`, `B`, `C` or `D`) is applied to every rating question. The default is `B`.
- Fills the written answers on the Course and Teacher forms.
- Returns to the QEC home page when a form has nothing left to evaluate.

---

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/hunzee8/AutoFill-QEC-Form-Filler.git
   ```

2. Open `chrome://extensions/` in Chrome.
3. Turn on **Developer mode** (top-right corner).
4. Click **Load unpacked** and select the cloned folder.

After updating the code, click the reload icon on the extension's card.

---

## How to Use

1. Sign in to the portal and open one of the QEC evaluation forms.
2. Click the extension icon in the toolbar.
3. Pick a rating.
4. Click the button that matches the open form.

Each click fills and submits **one** course, teacher or subject. Wait for the page to finish, then click again for the next one.

> The form is submitted immediately, without a chance to review it. Check that the rating and written answers reflect your opinion before you use it.

---

## Written Answers

Every course and teacher gets the same text. To change it, edit `popup.js` and keep each answer within 100 characters.

| Form | Question | Answer |
|---|---|---|
| Course | What worked best in this course? | The lectures and practical examples made the topics easy to understand. |
| Course | What specific improvements would you suggest? | More practical examples and practice exercises would be helpful. |
| Course | Study with the same teacher next semester? | Maybe (A, B) or No (C, D) |
| Teacher | What are the instructor's key strengths? | Explains concepts clearly and is well prepared for class. |
| Teacher | What one area of teaching can be improved? | Could include more real-world examples and class discussion. |
| Teacher | Take another course with this instructor? | Maybe (A, B) or No (C, D) |
| Online Learning | Comments about instructor | Very Good Teacher |

---

## Contributing

Feel free to submit a pull request or open an issue for improvements or bugs.
