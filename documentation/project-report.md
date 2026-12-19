# Personal Portfolio Website: Project Report

**Course:** Internet Programming I (INSY3061)  
**Student:** Biniyam Wendmagegn (Ben)  
**Programme:** BSc in Information Systems  
**Institution:** Wollo University, Kombolcha Institute of Technology  
**Project type:** Individual assignment

## 1. Introduction
This project is a personal portfolio website developed to present the student's academic background, developing technical skills, projects and learning activities, interests, and contact interface. It applies HTML5, CSS3, and JavaScript concepts from Internet Programming I.

## 2. Objectives
- Present personal and educational information in a clear structure.
- Demonstrate semantic HTML5 page organization.
- Apply CSS3 for a consistent, responsive interface.
- Use JavaScript to provide meaningful client-side interactions.
- Organize source files and prepare the project for Git/GitHub version control.

## 3. Scope and intended users
The website is a student portfolio intended for instructors, classmates, potential collaborators, and visitors who want to learn about the student's academic interests and developing work. It is a static front-end website. It does not include a server, database, authentication, or message-delivery service.

## 4. Website structure
The website contains Home, About, Skills, Projects, Education, Activities and Development, Interests, and Contact sections. A shared navigation menu links to the main sections. The footer includes the current year and a back-to-top link.

## 5. Technologies used
- **HTML5:** semantic elements such as `header`, `nav`, `main`, `section`, `article`, `form`, and `footer`; labels and input types; alternative text for the illustration.
- **CSS3:** custom properties, Grid, Flexbox, hover/focus states, and media queries.
- **JavaScript:** event listeners, DOM selection and updates, menu state, theme preference in local storage, project filtering, and form validation.
- **Git/GitHub:** planned version control and remote repository workflow. The student must create and publish the repository.

## 6. Functional features
1. Responsive navigation menu that opens and closes on small screens.
2. Light/dark theme switch. The selected theme is saved in the browser's local storage.
3. Project filtering by category.
4. Contact form validation using HTML constraints and JavaScript.
5. Dynamic year in the footer.

The contact form is a demonstration only. It does not transmit or store submitted messages.

## 7. Testing plan and results to record
The following checks should be performed before submission. Record the actual browser, date, and outcome after testing.

| Test | Expected result | Actual result |
|---|---|---|
| Open `index.html` | Page loads without missing local files | To be tested |
| Main navigation links | Each link moves to the correct section | To be tested |
| Mobile menu | Menu opens, closes, and updates expanded state | To be tested |
| Theme switch | Light/dark appearance changes and persists after refresh | To be tested |
| Project filters | Only matching project cards remain visible | To be tested |
| Empty/invalid form | Browser prevents submission and shows validation | To be tested |
| Valid form | Validation message appears; no network submission occurs | To be tested |
| Responsive layout | Content remains readable on mobile and desktop widths | To be tested |
| HTML validation | No major markup errors remain | To be tested |

Do not claim tests passed until they have actually been performed. Test in at least two browsers where possible, as requested in the assignment instructions.

## 8. Limitations
- No backend or database is connected.
- Contact messages are not delivered.
- The project descriptions include work in progress and learning exercises, not three completed software products.
- Public contact details and external profile links have not been supplied.

## 9. Future improvements
- Connect the contact form to a secure backend or trusted form service.
- Add verified project links, screenshots, and GitHub repositories.
- Add a downloadable CV after preparing an accurate CV.
- Add further completed projects and verified certificates.
- Publish the website using GitHub Pages after the repository is ready.

## 10. Conclusion
The portfolio provides a structured demonstration of HTML5, CSS3, and JavaScript. It includes responsive layout and several client-side interactions. The student should review the personal information, run the tests, update the test results, and be ready to explain the implementation during the final demonstration.

## References
- INSY3061 Individual Assignment and Group Project Instruction, Wollo University, Kombolcha Institute of Technology, October 31, 2026.
- MDN Web Docs, HTML, CSS, and JavaScript documentation: https://developer.mozilla.org/
- Git documentation: https://git-scm.com/doc
- GitHub Docs: https://docs.github.com/
