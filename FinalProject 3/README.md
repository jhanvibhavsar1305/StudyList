# StudyList

Students can keep deadlines for different courses in one list. Open index.html in Chrome. No installation or account is needed.

## Using the planner

Choose Add task, enter a title, course and due date, then save. Click the status to switch between Pending and Completed. Edit changes the same task. Delete asks for confirmation.

Search by course or title, filter by status and sort by date or title. Clear filters restores the full list. The three counters always describe the whole list. Changes stay in the current browser using localStorage. Different devices do not share tasks.

## How it works

index.html contains the dashboard, table and form. css/style.css controls the layout and mobile view. js/app.js handles the data and clicks.

- tasks is an array. Each object stores title, course, date and done.
- openForm remembers the selected object in editing. A new task starts with editing set to null.
- saveTask checks the inputs, then updates the selected object or uses push to add one.
- changeStatus flips done between true and false.
- deleteTask finds the object's position and removes one item using splice.
- saveChanges stores the array as JSON and calls displayTasks.
- displayTasks sorts the array and loops through it. It skips tasks that do not match the search or status and creates a row for each match.
- updateStats counts completed tasks. Pending equals the array length minus the completed count.


## Screenshots

[Dashboard](screenshots/dashboard.png) · [Add task](screenshots/form.png) · [Mobile](screenshots/mobile.png)

## Team

Repository link — [add GitHub URL]

- [Name] — [features implemented and tested]
- [Name] — [features implemented and tested]
