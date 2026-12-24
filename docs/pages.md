# The pages

How each page of the portal behaves. The rules the server enforces are in
[server/README.md](../server/README.md).

## Signing in

The portal signs in through its API (`server/`), on the same origin under
`/api/portal`. Brothers read it with the shared brother password. Members sign in with Google
to make changes: the API lets them in when their email is on the roster, when they came from an
invite link (`/join#invite=…`), or when they type the invite's code (`XXXX-XXXX`) on the
screen a pending account sees, which leads with "Have a code from the chapter? Type it to get in
now". Anyone without one waits for an admin, with a note saying who they are. On the Admin page,
a new member invite shows its link and its code once, each with a copy button, and "Make a
chapter code" makes one member invite for the whole chapter (no person, 500 uses, 60 days). The
portal keeps an invite's token in the tab's `sessionStorage` until the Google
sign-in uses it, and takes it out of the address before its first API call, so no URL, Referer
or history entry carries it; a brother already reading with the password gets the invite and a
Google button at the top of the portal. Every API call is sent with `referrerPolicy:
"strict-origin"`. The session is an HttpOnly cookie, so the site never keeps a password or
session token. Every password field in the portal (the sign-in and the Admin page's two new
password fields) has an eye button, named "Show password" with `aria-pressed` for its state
(`PasswordInput.jsx`), that switches the field between hidden and shown text, keeps focus and
the cursor where they were, and hides it again after a sign-in or a save.
Every call goes through `src/components/api.js`, and `PortalContext.jsx` loads the
session and the portal's data once for every page.

Members edit professionals, interactions and resources from the pages that list them, and set
their own photo on the Profile page from a picture they upload there (the API links only a
member's own uploads). A photo or venture logo over 1.5 MB, a HEIC photo from an iPhone, and
every JPEG are made smaller and saved again in the browser first (`imageUpload.js`: at most 1200
px on its longest side, saved as WebP, or JPEG where the browser can't make WebP), so a picture
straight from a phone works and leaves out what the camera wrote into it, such as where it was
taken. A JPEG is told by its first bytes, so one named `.png` is saved again too. Small WebP and
PNG files go as they are.
Browsers other than Safari mostly can't open HEIC; they say to save it as a JPEG.

## Your profile and account

The portal's menu has two tabs for a member's own things. Profile (`Profile.jsx`), right after
the directory, is where they change everything about themselves: "Edit profile" at the top, their
photo, their contact email and their card on entcornell.com. Account (`Account.jsx`), always the
last tab, has only the Google account they sign in with and Sign out. Each page says what is on
the other. The profile form takes the page's place and opens and closes at its top, with the
keyboard's focus there; every other part says it is saved under its own button. A brother reading
with a password has no profile, so both pages offer Google sign-in instead
(`SharedPassword.jsx`).

Members keep their portal account when they leave Cornell. "Contact email" on the Profile page
(`ContactEmail.jsx`) is the email on their profile, where the chapter reaches them, with a
reminder to change it before they lose a school address. "Sign-in" on the Account page names the
Google account they sign in with, and "Use another Google account" moves the portal account to
another one, such as a personal Gmail: they sign in to it with Google's button, the API checks
its token as it does at sign-in and moves the account (`POST /me/google`), and from then on only
the new Google account signs them in; the profile and the session stay.
Focus moves to the instructions when they start and back to the button on Cancel, as it does to
the contact email's field and back (`useSwapFocus.js`). If Google's button doesn't load, the page
asks them to check their connection and try again; only the sign-in screen offers the brother
password instead.
A Google account that already has a portal account of its own is refused with a note to ask an
admin. For someone who already lost access, an admin moves the profile instead: they sign in
with a new Google account, and on the Admin page's Accounts, "Move a profile here" on that
account picks the profile, asks first, and moves it (`POST /admin/accounts/:id/move`), which
also unlinks and disables the account that held it. A person-named invite says, when it is
made, that it only works while no other account has that profile. An edit sends only the fields that changed, with the
record's version in `If-Match`: when someone else saved first, the page loads the newest
version, keeps what was typed and saves only those changes again. Admins also see a Delete
button under each edit form, the venture form included, and on each person's profile
(`DeleteRecord.jsx`), which asks first. Deletes are soft: Admin, Deleted restores them.

Ventures belong to their founders (server README, "Ventures"). The Ventures page shows Edit
only on the ventures whose `canEdit` the API sent as true: for a member, the ones they founded
and the ones with no founder yet, which they may claim by adding founders; for an admin, all of
them. The form's "Show on entcornell.com" box, in its own shaded panel, can be ticked by an
admin, or by a member whose own profile is among the founders the form will send; otherwise it
says "Add yourself as a founder to show this on entcornell.com." Removing yourself from the
founders of a shown venture unticks it and says why. Saving founders that leave the writer out
asks first, because only those founders and admins can change the venture from then on. The
form refuses a name another loaded venture already has (compared with `ventureNameKey` from
`server/lib/schema.js`) or one with no letter or digit before sending it, and shows the
API's own `409 conflict` on the name too. The API's two refusals (`403 forbidden`, for a
venture only its founders may change, and with `{ showOnSite: "founders only" }`) show their
message, the second under the box, and reload the data so the Edit buttons catch up. A
`409 version_conflict` reloads too. Whenever the saved venture changes under an open form, the
form moves onto it: fields the writer hadn't touched take the saved values, the ones they changed
keep theirs, and the message names the fields someone else changed. A refusal that leaves the
venture no longer the writer's disables Save. Enter in "Find a brother" adds the first match
instead of saving the form.

A venture shows on entcornell.com as soon as it is saved with "Show on entcornell.com" ticked,
and a member's later changes to it show there too, with no admin in between. The shaded panel
says where the venture stands (showing on entcornell.com, or not shown) and that it shows there
within a few minutes of saving, as later changes and unticking it do. Founders and admins see
"On entcornell.com" on a shown venture's card. Admins look at what is on the site afterwards, in
the Admin page's entcornell.com section (`AdminSite.jsx`). It lists the ventures new on
entcornell.com (shown, and never checked by an admin) and those changed since an admin checked
them (saved after the check, `siteApprovedAt`; server README, "Ventures"). Each row has
"Looks fine" (marks it checked as it is now), "Take off" (clears the check and unticks "Show on
entcornell.com") and "Open" (its form), and shows the logo the public page shows. Below the
ventures, the same section lists the brothers' cards new on the site and those changed since an
admin checked them (see the Brothers page below), with the same buttons. The number left to look
at, ventures and brothers together, shows next to Admin in the portal's nav and on the section's
button. A check never changes what the site shows; it only records that an admin has looked.
