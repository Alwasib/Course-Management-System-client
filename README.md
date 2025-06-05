ore Features (must be implemented):
1. Authentication
 Login and Register pages using Firebase Auth

 Update profile with name and photo after registration

 Password validation (8+ chars, upper/lower/special/number, no email)

 Redirect back to intended page after login

 Social login (Google, GitHub)

2. Course Management
 Add Course (Private route) with: title, description, image, duration

 Show latest 6 courses on homepage (sorted by time)

 Popular Courses section (sorted by enrollment count)

 Course Details page with:

 Enroll/Unenroll feature (1 user = 1 seat)

 Seat counter (e.g., “7 seats left” or “No seats left”)

 Enroll button disabled if not logged in

 Manage Courses (only own added courses) with Edit/Delete

 Edit Course (form prefilled with data)

 My Enrolled Courses (with remove enrollment button)

 Additional route (e.g., "About Us", "Instructor", "FAQ")

3. Backend
 JWT Auth for all protected API endpoints

 MongoDB with course and enrollment collections

 Add timestamps when course is created

 Add enrollment logic that blocks over-enrollment

 Create GET /popular-courses and GET /latest-courses