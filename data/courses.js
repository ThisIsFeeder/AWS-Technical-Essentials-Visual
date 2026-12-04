/* Course registry (static site): maps each course to its header tab, title key, module list, and lesson/quiz order globals. */
window.COURSES = {
  essentials: {
    id: 'essentials',
    tab: 'learn',
    titleKey: 'courseEss',
    modsKey: 'mods',
    lessonsKey: 'LESSON_ORDER',
    quizzesKey: 'QUIZ_ORDER',
  },
  solutions: {
    id: 'solutions',
    tab: 'cloud',
    titleKey: 'courseSol',
    modsKey: 'mods2',
    lessonsKey: 'LESSON_ORDER_SOLUTIONS',
    quizzesKey: 'QUIZ_ORDER_SOLUTIONS',
  },
};
window.COURSE_LIST = [window.COURSES.essentials, window.COURSES.solutions];
