(function (global) {
  const DEFAULT_STATE = {
    version: 1,
    classInfo: {
      teacherName: 'Ms. Mai Huynh',
      brandName: 'Ms. Mai Huynh English',
      tagline: 'Tri thức là chìa khóa mở ra tương lai',
      classes: [],
    },
    teacherAccount: {
      code: 'COMAI',
      name: 'Cô Mai Huỳnh (Giáo viên)',
      role: 'teacher',
    },
    students: [],
    courses: [],
    materials: [],
    publicHtmlItems: [],
    exams: [],
    submissions: [],
  };

  global.MS_MAI_DEFAULT_STATE = DEFAULT_STATE;
})(window);
