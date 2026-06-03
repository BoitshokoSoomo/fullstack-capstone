# GiftLink User Stories

## Story 1: Browse Gift Items

As a community member, I want to browse available household items so that I can find useful things without buying new products.

Acceptance criteria:
- The user can see a list of available items.
- Each item shows a title, category, condition, location, and short description.
- The list only includes items marked as available.

## Story 2: Search by Category

As a user, I want to filter items by category so that I can quickly find the type of item I need.

Acceptance criteria:
- The user can select or provide a category.
- The API returns matching items.
- Category matching is case-insensitive.

## Story 3: Search by Keyword

As a user, I want to search item titles and descriptions so that I can locate relevant listings.

Acceptance criteria:
- The user can enter a search term.
- Matching results include terms from title, description, or category.
- Empty searches return available items.

## Story 4: View Item Details

As a user, I want to open a listing details page so that I can decide whether the item is right for me.

Acceptance criteria:
- The detail view shows the full item description.
- The detail view shows condition and pickup location.
- The detail API returns a 404 response for missing items.

## Story 5: Register an Account

As a new user, I want to register with my name, email, and password so that I can participate in GiftLink.

Acceptance criteria:
- Registration requires name, email, and password.
- Duplicate emails are rejected.
- A JWT is returned after successful registration.

## Story 6: Login

As a returning user, I want to log in securely so that I can access my profile.

Acceptance criteria:
- Login requires email and password.
- Incorrect credentials are rejected.
- A JWT is returned after successful login.

## Story 7: Edit Profile

As an authenticated user, I want to update my profile so that other users can see my current location and bio.

Acceptance criteria:
- The profile update endpoint requires a valid JWT.
- Users can only update their own profile.
- Name, location, and bio can be updated.

## Story 8: Comment on Item

As a user, I want to add comments to an item so that I can ask questions or share pickup information.

Acceptance criteria:
- A comment requires an author and text.
- Comments are appended without replacing existing comments.
- The updated item is returned after the comment is saved.
