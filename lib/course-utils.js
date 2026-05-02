export function slugifyCourseTitle(title) {
  return String(title || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "course";
}

export function serializeCourse(course) {
  return {
    ...course,
    slug: course.slug || slugifyCourseTitle(course.title),
    price: typeof course.price === "number" ? course.price : Number(course.price || 0),
  };
}

export function findCourseBySlug(courses, slug) {
  return courses.find((course) => {
    const computedSlug = course.slug || slugifyCourseTitle(course.title);
    return course.slug === slug || computedSlug === slug;
  });
}