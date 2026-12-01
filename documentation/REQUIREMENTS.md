The website:

1. The website will have three pages: the landing page, the portfolio page and the contact page.

The landing page:

2. The landing page will show the logo, the header, the tagline, the intro line and two buttons, and no other text
   or picture in front of its background.
3. The logo will be the monogram of nordenbrink.fi/brand/logo.svg.
4. The landing page's logo will be centred above the intro line.
5. The header will read "Carl Nordenbrink".
6. The header will be at the top left of the landing page.
7. The tagline will read "Software Engineer in Lahti, Finland."
8. The tagline will be at the bottom right of the landing page.
9. The intro line will read "[adjective] software by default.", where [adjective] is one word of a list.
10. The intro line's list will be, in this order: Maintainable, Accessible, Secure, Tested, Sustainable, Usable, Robust, Available.
11. The intro line will be at the centre of the screen.
12. The intro line will be above the two buttons.
13. The intro line's adjective will turn into the next of the list every 2.6 seconds, and the last into the first.
14. The intro line's adjective will turn into the next by fading.
15. The intro line's adjective will not change on a device set to reduce motion.
16. The landing page's buttons will read "Portfolio" and "Contact".
17. The "Portfolio" button will lead to the portfolio page.
18. The "Contact" button will lead to the contact page.
19. The "Portfolio" button will be in orange, a colour the "Contact" button does not have.
20. The landing page's background will show the rain: green glyphs lit by light that falls down their columns.
21. The rain will never be drawn behind the landing page's text, logo or buttons.
22. The landing page will show no rain on a device set to reduce motion.

The portfolio and contact pages:

23. The portfolio page and the contact page will each have the logo at the top left, as a link to the landing page.

The contact page:

24. The contact page will have the title "Contact" at the top centre.
25. The contact page will show the email address as a picture, and nowhere as text.
26. The contact page will have a contact form with fields for a name, an email address and a message.
27. The contact form will send a message without an email address.
28. The contact form will refuse an email address that is not valid.
29. The server will mail each message of the contact form to the website's inbox, with the sender's name and email
    address.
30. The contact page will thank the sender when a message has been sent.
31. The contact page will say why when a message could not be sent.
32. The contact form will send a message that could not be sent again with the same button.
33. The contact form's message box will be draggable taller, and never shorter than it starts and never taller than what fits on page without scrolling.
34. The server will not mail a message whose hidden field is filled in.
35. The server will mail at most 3 messages per day from the same visitor IP.
36. The contact page will have a link to LinkedIn at the bottom right.

The portfolio page:

37. The portfolio page will have the title "Portfolio" at the top centre.
38. The portfolio page will have two tabs: "Browse" and "Overview".
39. The portfolio page will open on Browse.
40. The portfolio page will have a link to the account on GitHub in its bottom bar.
41. The projects will be the account's public repositories on GitHub, without forks and those the settings hide.
42. The server will read the projects from GitHub once a day.
43. The server will keep the projects it has read over a restart.
44. A project's tag will be the main language GitHub names for its repository.
45. A project's KLOC will be the lines of code the counter counts in its repository.
46. The server will count a project's lines again only after a push to its repository.
47. Browse will have a search bar that reads "Search by tech or skill, eg. "Python" or "CI/CD"" while it is empty.
48. The search bar will narrow the list to the projects with a tag that starts with what is typed, whatever the
    case.
49. Browse will have a "Sort by" menu of "Recently updated", "Name" and "Size", in that order.
50. "Recently updated" will put the project last pushed to first.
51. "Name" will order the projects from A to Z.
52. "Size" will put the project with the most lines first.
53. Browse will have a "Filters" button that opens a popup of the possible filters.
54. The filters will keep the projects that have any chosen tag of each kind chosen.
55. Browse will have a scrollable list of the projects.
56. Each project in the list will show its name, KLOC, description, tags and the date of its last commit.
57. Each project in the list will link to its repository on GitHub, in a new tab.
58. Overview will have a pie chart of the projects' languages.
59. Each language's slice of the pie chart will be its share of all the projects' lines.
60. The pie chart will have at most six slices: with more languages, the five largest and Other.
61. Each language will be drawn in its language colour in the pie chart and its legend, and Other in grey.
62. Overview will have a table of the total KLOC and the average KLOC per project.
63. Overview will have the commit graph, as GitHub shows it on the account's profile.
64. The server will read the commit graph from GitHub again once per day.
65. Overview will have the code graph.