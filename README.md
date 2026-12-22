# NEXOVATE’27 — TechVerse

A responsive event-registration website for the Computer Science and Design Department, Kongu Engineering College.

## Run locally

Requirements: Python 3.8 or later. No third-party Python packages are required.

1. Extract the ZIP.
2. Open a terminal in the extracted `NEXOVATE27` folder.
3. Run:

   ```bash
   python server.py
   ```

4. Open `http://localhost:8000` in your browser.

Registrations are stored in `registrations.db` (SQLite), created automatically on first run. Keep the server running while participants register.

## Before publishing — important edits

Open `public/config.js` and replace:
- Faculty In-Charge placeholder names and phone numbers.
- Each event coordinator placeholder name and phone number.

The official department email `csda@kongu.edu` is already included.

The durations, team sizes, procedures and guidelines in `public/app.js` are starter suggestions because final event rules were not provided. Confirm and edit them with the event/faculty coordinators before publishing.

## Eligibility rule implemented

A participant must first register for at least one of the four technical events. The participant can then register for a non-technical event using the **same email address**. The server checks this rule, so it is not only a browser-side message.

Technical events: Code Clash, Debugging Battle, Paper Presentation, Project Presentation.
Non-technical events: Treasure Hunt, Connections, Dumb Charades.

## Registration data

- One registration per email address per event.
- Registration records are stored in SQLite. Locally, the database is `registrations.db`; on Railway, the app uses the attached volume path automatically.
- The public `GET /api/registrations` endpoint is disabled so visitors cannot download participant records.
- This starter project does not include an admin dashboard, payment, email confirmation or a participant export workflow. Add these only with appropriate access control and college approval.

## Publish a public link with Railway

1. Create/sign in to GitHub and create a **private** repository for this project.
2. Upload the contents of this folder to the repository. Do not upload `registrations.db` or any participant data.
3. Create/sign in to Railway and choose **New Project → Deploy from GitHub Repo**. Connect GitHub and select the repository.
4. After the service is created, open **Settings → Networking → Generate Domain**. Railway will create the public website URL.
5. Open the service's **Volumes** section, add a volume, and set its mount path to `/data`. The app automatically stores registrations on this volume so they survive redeploys.
6. Wait for deployment to finish, open the generated URL and test a registration. Test the technical-first eligibility rule with a test email address before sharing the link.

The included `Dockerfile` starts the Python server. The server listens on Railway's `PORT` and `0.0.0.0`, and stores SQLite data in `RAILWAY_VOLUME_MOUNT_PATH` when a volume is attached. Railway's domain generation and volume setup are described in its documentation: https://docs.railway.com/ and https://docs.railway.com/volumes.

**Before sharing publicly:** replace coordinator placeholders in `public/config.js`; confirm event rules/team sizes with the department; add a privacy notice explaining collection and use of names, email addresses and phone numbers; obtain college approval; and keep the GitHub repository private. The generated Railway domain is the public link, but it will not exist until you deploy and generate it in Railway. Review Railway's current pricing and usage limits before launch.


## Team member details (updated)

Each event registration asks for the team size allowed for that event and then dynamically displays fields for every member:
- Full name
- Gmail / email address
- Phone number

For teams with **more than 2 members**, selecting a team leader is mandatory. The server validates team size, all member details, email format and the team leader selection. The event team-size limits are:
- Code Clash: 1
- Debugging Battle: 1
- Paper Presentation: 1–2
- Project Presentation: 1–3
- Treasure Hunt: 2–4
- Connections: 2
- Dumb Charades: 2–4

These are the starter limits shown on the event pages; adjust them in `public/app.js` and the matching `allowed_sizes` dictionary in `server.py` if the department confirms different limits.


## Institution logos

The college and department/association logos are stored in `public/images/` and displayed in a responsive branding strip below the hero section. Replace those image files to update the logos; keep the same filenames or update the image paths in `public/index.html`.
