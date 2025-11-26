# WEBSITE_SPEC.md - PollingBooth (Encrypted Polling Platform)

> **NOTE:** This file is for the frontend developer. After the website is created, this file can be deleted from the repository.

## General Description

PollingBooth is a polling system with encrypted responses. Poll answers remain private until decrypted by poll creator.

## Website Structure

### Home Page (/)

**Header:**
- Logo "PollingBooth" (click → home)
- Navigation:
  - "Polls" (click → /polls)
  - "Create Poll" (click → /create-poll)
  - "My Polls" (click → /my-polls)
  - "Results" (click → /results)
- "Connect Wallet" button

**Hero:**
- Title: "Private Polling Platform"
- Subtitle: "Create polls with encrypted responses"
- Button "View Polls" (click → /polls)

**Features:**
- "Encrypted Responses" - poll answers stay private
- "Private Polling" - vote without revealing choice
- "Confidential Results" - results computed privately
- "Fair Polling" - polling without bias

### Page "Polls" (/polls)

**Poll List:**
- Cards for each poll:
  - Poll Title
  - Description
  - Options (public)
  - Response Count (encrypted)
  - Status (Active, Closed)
  - End Date
  - Button "Vote"
  - Button "View Results" (if closed)

**Filters:**
- By Status
- By Category
- By Date
- Search bar

### Page "Create Poll" (/create-poll)

**Form:**
- Field "Poll Title" (text)
- Field "Description" (textarea)
- Field "Options" (dynamic list, add/remove options)
- Field "End Date" (date/time picker)
- Field "Category" (dropdown)
- Toggle "Allow Multiple Choices" (yes/no)
- Button "Create Poll"
  - On click: creates poll
  - Shows "Poll created successfully"
  - Redirects to /polls

### Page "Vote" (/vote/[pollId])

**Poll Details:**
- Title and description
- Options list
- Time remaining
- Your vote status (if already voted)

**Voting Form:**
- Radio buttons or checkboxes for options
- Selected option highlighted
- Button "Encrypt Vote"
  - On click: encrypts vote choice
  - Shows "Vote encrypted ✓"
- Button "Submit Vote"
  - On click: submits encrypted vote
  - Shows "Voting..."
  - After success: "Vote submitted successfully"
  - Redirects to /polls

### Page "My Polls" (/my-polls)

**Tabs:**
- "Created" (polls you created)
- "Voted" (polls you voted in)

**Tab "Created":**
- List of your polls
- Response count (encrypted)
- Status
- Button "Close Poll" (if active)
- Button "View Results"
- Button "Decrypt Results" - decrypt all responses

**Tab "Voted":**
- Polls you voted in
- Your vote (encrypted, button "Decrypt")
- Status
- Button "View Poll"

### Page "Results" (/results/[pollId])

**Poll Results:**
- Poll title and description
- Results (encrypted counts, shown as "***")
- Button "Decrypt Results" - decrypt vote counts (poll creator only)
- Charts (pie/bar chart, after decryption)
- Vote distribution

## Common UI Elements

### Modals

**Modal "Poll Details":**
- Full poll information
- Options
- Response count (encrypted)
- Status
- Button "Vote"
- Button "Close"

**Modal "Confirm Vote":**
- Warning: "Your vote will be encrypted. Continue?"
- Selected option
- Buttons: "Cancel", "Confirm & Encrypt"

**Modal "Decrypt Results":**
- Warning: "Decrypting will reveal all vote counts. Continue?"
- Buttons: "Cancel", "Confirm Decrypt"

### Notifications

- "Poll created successfully" (green)
- "Vote submitted successfully" (green)
- "Poll closed" (info)
- "Results decrypted" (info)

### Loading

- "Encrypting vote..."
- "Submitting vote..."
- "Closing poll..."
- "Decrypting results..."

## Navigation

- `/` - Home
- `/polls` - Browse polls
- `/create-poll` - Create poll
- `/vote/[id]` - Vote in poll
- `/my-polls` - My polls
- `/results/[id]` - Poll results

## Design

- Polling/voting theme
- Clean, simple design
- Encrypted data as "***"
- Charts for results
- Responsive design

## Technical Requirements

- Web3 wallet integration
- Zama FHEVM for vote encryption
- Display encrypted data as "***"
- Poll creation and management
- Vote submission
- Results decryption (poll creator)
- Chart visualization

