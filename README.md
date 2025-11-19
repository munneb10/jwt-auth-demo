# 🎬 **JWT Auth + Refresh Tokens The Mini System That Never Sleeps**

> *“Every system has a bouncer. You just built yours.”*
> Anonymous Backend Engineer

---

## 🕶️ **Prologue: The Tale of Two Tokens**

In the digital underground, there are two powerful artifacts:

1. **The Access Token**
   Short-tempered. Expires quickly.
   Perfect for quick missions.

2. **The Refresh Token**
   Calm. Long-lived.
   Holds the authority to create new warriors (access tokens).

This project is the story of how both work together to protect a small kingdom (your API) without keeping any session logs or remembering anyone’s face.

---

## **Cast of Characters**

| Character           | Role                                   |
| ------------------- | -------------------------------------- |
| **User**            | Wants access to your protected kingdom |
| **Access Token**    | The “visitor badge”                    |
| **Refresh Token**   | The “I know the king personally” pass  |
| **JWT**             | Magical seal proving identities        |
| **Auth Middleware** | The suspicious guard                   |
| **Fake DB**         | The kingdom’s ledger                   |

---

# 🔍 **The Plot, Unfolded in Chapters**

## **Chapter 1: The Birth of a Citizen**

A user enters the gates for the first time.

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"taha@example.com","password":"mypassword"}'
```

The kingdom writes their name in the ledger.

---

## **Chapter 2: The Identity Ceremony**

A citizen proves who they are.

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"taha@example.com","password":"mypassword"}'
```

Two scrolls are created:

* **Access Token** → Expires quickly
* **Refresh Token** → Precious, long-lived

These scrolls open doors.

---

## **Chapter 3: The Gatekeeper’s Test**

The citizen approaches `/auth/me`.

```bash
curl -X GET http://localhost:3000/auth/me \
  -H "Authorization: Bearer <ACCESS_TOKEN>"
```

If the magical seal is intact → entry allowed.
If it’s expired → denied.

---

## **Chapter 4: The Secret Ritual of Renewal**

When the access token dies, fear not.
Your refresh token performs the **Ceremony of Token Rebirth**:

```bash
curl -X POST http://localhost:3000/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{"refreshToken":"<REFRESH_TOKEN>"}'
```

Two new scrolls appear.
The old refresh scroll turns to dust. ☠️

(A powerful security trick known as **rotation**.)

---

## **Chapter 5: Exile**

A citizen decides to leave the kingdom.

```bash
curl -X POST http://localhost:3000/auth/logout \
  -H "Content-Type: application/json" \
  -d '{"refreshToken":"<REFRESH_TOKEN>"}'
```

Their refresh token is erased from the ledger.
No scrolls, no entry.

---

## **Chapter 6: The Forbidden Chamber**

A route protected by magic:

```bash
curl -X GET http://localhost:3000/protected \
  -H "Authorization: Bearer <ACCESS_TOKEN>"
```

Only the brave (and authenticated) may pass.

---

# ⚙️ **Running the Kingdom**

### Install the royal tools:

```bash
npm install
```

### Declare your secrets:

```
ACCESS_SECRET=supersecretaccesstoken
REFRESH_SECRET=supersecretrefreshtoken
PORT=3000
```

### Start the server:

```bash
npm run dev
```

---

# 🧠 **Why This System Matters**

Because this isn’t just authentication.
This is how **95% of modern web/mobile systems** verify identity:

* OAuth providers
* Mobile apps
* Microservices
* Cloud APIs
* Banking apps
* Gaming backends
* Streaming platforms

You just recreated their **core security flow**, but in a tiny version you can understand, extend, and explain in interviews.

---

# 🎉 **Bonus: Things You Can Try**

### ⭐ Try a race condition

Use the same refresh token twice quickly one will fail.
You’ll witness token rotation working.

### 🧯 Try revoking a token mid-flow

Logout, then try refreshing.
You get a clean “refresh token invalidated” message.

### 👹 Try accessing protected routes with:

* expired tokens
* random strings
* manipulated JWT payload

Watch your guard middleware catch them.

### 🔀 Add multiple users

Register 3–4 users, login with each, compare tokens.

### 🔐 Decode the JWT

Paste your access token here:
[https://jwt.io/](https://jwt.io/)

See your payload come alive.

---

# 🏁 **Epilogue**

This project is small.
But the concept behind it is **massive**.

You’ve built:

* a token factory
* a rotating security layer
* a stateless authentication system
* a real-world login flow
* and a tiny kingdom with gates, guards, and scrolls

All in 150 lines of TypeScript.