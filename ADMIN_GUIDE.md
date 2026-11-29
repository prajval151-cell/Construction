# How to update your website (for Aarav Construction)

You can change prices, packages, photos, projects and contact details yourself, from any browser. No coding.

---

## 1. Open the editor

1. Go to **aaravconstructioncompany.com/admin** (until the domain is switched: your `…netlify.app` address + `/admin`).
2. Click **Login with GitHub**.
3. The first time, GitHub asks "Authorize Aarav Construction?" → click **Authorize**.

> You need a free GitHub account that has been added to the website's project. Ask your web developer to add you (see the developer note at the end).

You'll see a menu on the left: **Company details, Packages, Projects, Photo gallery, Customer reviews, Calculator, steps, services & more, Services**.

---

## 2. Everyday jobs

### Change a package price or spec
1. Click **Packages** → click the package (e.g. *Essential Living*).
2. Change **Price per sq ft**, or open a **Specifications** section and edit a line.
   - Keep the style **Label: details**, e.g. `Cement: Ramco / Dalmia`. The comparison table lines packages up by the label.
3. Click **Publish** (top right) → **Publish now**.
4. Wait **2–3 minutes**, then refresh the website.

### Add a new project
1. **Projects** → **New Project**.
2. Fill in the name, location, status (*completed* or *ongoing*).
3. **Cover photo**: click **Choose an image** → **Upload** → pick the photo from your phone/computer.
4. Optional: **Build photos** (add as many as you like), and **Slider – before / after photos** for the drag slider (e.g. brickwork and finished house).
5. Write a few lines in **Story of the build**.
6. **Publish** → **Publish now**.

### Add photos to "Inside the homes"
1. **Photo gallery** → **Inside the homes (gallery)**.
2. Scroll down → **Add Photos** → upload the photo.
3. Fill **What the photo shows** (e.g. *Kitchen with granite counter*). This helps blind visitors and Google.
4. **Position**: 1 shows first.
5. **Publish**.

### Change phone, WhatsApp, address
**Company details** → **Phone, WhatsApp, address & homepage numbers** → edit → **Publish**.
The WhatsApp number must include the country code: `+91 95143 26282`.

### Change calculator rates
**Calculator, steps, services & more** → **Cost calculator rates** → edit sump / septic / wall rates → **Publish**.
Package prices in the calculator come from the **Packages** section automatically.

### Add a customer review
**Customer reviews** → **New Review** → name, what they said, optional photo (only with their permission) → **Publish**.

---

## 3. Good to know

- **Nothing changes on the site until you click Publish.** Then it takes 2–3 minutes.
- **Photos:** JPG from your phone is fine. The website shrinks them automatically. Landscape photos look best for project covers.
- **Made a mistake?** Every change is saved in history. Tell your developer the date and what changed; it can be undone.
- **Site-visit requests** (the form on the website) arrive in **Netlify → Forms**, and by email once your developer switches on notifications.

---

## Developer note: one-time setup (not for the owner)
See `docs/LAUNCH.md`. In short: deploy on Netlify from the GitHub repo, enable **Netlify → Site configuration → Access & security → OAuth → Install provider → GitHub** (with a GitHub OAuth app whose callback URL is `https://api.netlify.com/auth/done`), and add the owner's GitHub account as a collaborator with **Write** access on the repository.
