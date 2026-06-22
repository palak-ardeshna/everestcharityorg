// Stock photos (free, from Unsplash) shown on cards and hero sections.
// To use your own image instead, upload a file to public/images/... and point
// the entry below at it (e.g. '/images/templates/daily-planner-template.jpg').
const U = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=60`;

export const templateImage: Record<string, string> = {
  'daily-planner-template': U('photo-1484480974693-6ca0a78fb36b'),
  'weekly-planner-template': U('photo-1499750310107-5fef28a66643'),
  'monthly-planner-template': U('photo-1517842645767-c639042777db'),
  'habit-tracker-template': U('photo-1434030216411-0b793f4b4173'),
  'goal-tracker-template': U('photo-1488190211105-8b0e65b80b4e'),
  'study-planner-template': U('photo-1456513080510-7bf3a84b82f8'),
  'exam-planner-template': U('photo-1522202176988-66273c2fd55f'),
  'assignment-tracker-template': U('photo-1497032628192-86f99bcd76bc'),
  'resume-template': U('photo-1486312338219-ce68d2c6f44d'),
  'resume-template-for-students': U('photo-1517245386807-bb43f82c33c4'),
  'cover-letter-template': U('photo-1450101499163-c8848c66ca85'),
  'job-tracker-template': U('photo-1454165804606-c3d57bc86b40'),
  'invoice-template': U('photo-1554224155-6726b3ff858f'),
  'project-tracker-template': U('photo-1531403009284-440f080d1e12'),
  'budget-planner-template': U('photo-1611224923853-80b023f02d71'),
  'content-calendar-template': U('photo-1432888622747-4eb9a8efeb07'),
};

export const blogImage: Record<string, string> = {
  'how-to-build-a-daily-routine': U('photo-1506784983877-45594efa4cbe'),
  'time-blocking-101': U('photo-1501504905252-473c47e087f8'),
  'how-to-make-a-study-plan': U('photo-1507925921958-8a62f3d1a50d'),
  'how-to-write-a-resume-2026': U('photo-1517048676732-d65bc937f952'),
  'how-to-create-an-invoice': U('photo-1556761175-5973dc0f32e7'),
};
