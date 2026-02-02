# Functional tests

Created by: Aurélien
Created time: April 9, 2024 10:48 AM

# 1- Authentification

## User registration

- Title: Successful registration of a new user.
- Conditions: None required.
- Steps:
    1. Go to the registration page.
    2. Fill in the required fields (name, email, password).
    3. Confirm your registration.
- Expected result: The user is redirected to the login page

## User login

- Title: Successful login with valid credentials.
- Requirements: You must have an existing user account.
- Steps:
    1. Go to the login page.
    2. Enter the valid email and password.
    3. Click on the login button.
- Expected result: The user is redirected to the home page and is identified as being logged in.

# 2- Scheduling

## Selecting a destination

- Title: Successful selection of a destination for a trip.
- Preconditions: Be logged in and on the trip planning page.
- Steps:
    1. Select "Add a destination".
    2. Search for and select a destination from the list.
    3. Confirm the selection.
- Expected result: The destination is added to the user's trip itinerary. The user is redirected to the trip view page.

# 3- Events

## Viewing events

- Title: Displays the events available for a given destination.
- Preconditions: You must have created/selected a destination for a trip.
- Steps:
    1. Go to the page of the chosen trip.
    2. Browse the list of available events.
- Expected result: The list of available events (concerts, exhibitions, etc.) is displayed, with the necessary details for each event.