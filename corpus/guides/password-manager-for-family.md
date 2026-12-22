---
id: guides-password-manager-for-family
title: "A password manager for your family"
summary: "How to move a household onto a password manager, step by step, without locking anyone out."
short:
  - "Use separate personal accounts and only the sharing features supported by your chosen product."
  - "Set up recovery first and keep it on paper at home, since most products can't let you back in without it."
  - "Move email, banking, and the phone carrier first, and the rest over the following weeks. [Recovery by product](#recovery-by-product)."
type: guide
status: adopted
updated: 2026-11-19
created: 2026-11-09
edition: "1.6"
consumers: [knowledge, ai]
pdf: true
audience: "Families and households"
related: [case-cameras-to-grandmas-email, standards-security-and-data]
---

# A password manager for your family

A password manager remembers a different strong password for every account, so nobody reuses one, a common way accounts get taken over.

## Pick one together

Choose a well-known manager with family sharing and apps for all your devices, including those built into Apple and Google devices, that everyone will use.

Recovery differs in each and in most only works if set up beforehand. Read the [recovery section](#recovery-by-product) for the one you picked before moving important accounts.

## Before you start

- [ ] If using a family plan, agree who administers membership and recovery
- [ ] Pick a time when everyone has their phone and computer nearby
- [ ] Have a pen and paper ready for the recovery details
- [ ] Know which product and plan you're using, and which recovery options it offers on that plan
- [ ] Make sure each person can get into the email address and phone number their account uses for recovery, on their own

## Set it up

1. **Use the setup for your chosen product.** Apple and Google managers use each person's platform account and supported sharing features. A dedicated family plan may use an organizer, invitations, and separate vaults. Do not create a shared household login or master password for personal accounts.
2. **Secure each account** with the provider's supported sign-in protections. A dedicated manager may require a separate account password; built-in managers use the platform's authentication.
3. **Set up recovery before moving important accounts.** Follow the product's instructions and protect recovery codes, keys, or kits separately from the vault. Do not assume an organizer can recover another person's account.
4. **Share only what needs sharing.** Use supported groups or shared vaults, confirm who can see each entry, and keep personal credentials private.
5. **Enable supported apps or autofill** on the devices each person uses and confirm sign-in before changing important credentials.

## Move the important accounts first

Start with email, banking, and the phone carrier, the accounts that can reset everything else. For each:

1. Sign in with the old password.
2. Let the manager generate a new one and save it.
3. Turn on two-step sign-in while you're there.

Do the rest over the following weeks as each account comes up, not all in one evening.

## When someone wants help

- Keep it to one device at first.
- Ask what assistance they prefer, then check that they can complete the tasks they need.
- Leave a one-page printed guide with the three things they'll do most: open the manager, find a password, and fill it in.
- If your product has a trusted contact or family recovery feature, set it up now so a family member can help if they get stuck.

## Recovery by product

*Reviewed 2026-11-10.* Products change their options, so follow each one's instructions, linked below, over this summary. Recovery may be impossible if nothing was set up beforehand. Don't test by recovering, since some steps reset passwords or keys or can't be undone. Check that your setup is still in place instead.

### Apple Passwords and iCloud Keychain

Recovering your passwords means recovering your Apple Account. Apple offers a [recovery contact](https://support.apple.com/102641), a trusted person who can help you get a code, and an optional [recovery key](https://support.apple.com/109345). If you turn on a recovery key and later can't provide it, Apple says you can be locked out permanently, and Apple can't give it back to you. Don't store the key in the Passwords app itself.

### Google Password Manager

Passwords may be saved to your Google Account or locally on a device, depending on settings. Confirm where they are stored before relying on account recovery. See [Google Password Manager help](https://support.google.com/chrome/answer/95606). By default you get them back on a new device by signing in with your Google password, so keep your Google recovery phone and email current. If you turned on [on-device encryption](https://support.google.com/accounts/answer/11350823), Google says losing every recovery option (your Google password, an eligible device's screen lock, and every signed-in device) can mean losing the saved passwords.

### Bitwarden

Bitwarden [can't reset or recover a forgotten master password](https://bitwarden.com/help/forgot-master-password/). Recovery only works through something set up in advance, such as a password hint, a device that's still signed in, a passkey configured to unlock and decrypt the vault, or emergency access. A passkey that only signs in is not sufficient to decrypt a vault; follow [Bitwarden's passkey and encryption requirements](https://bitwarden.com/help/login-with-passkeys/). If none of those work, the vault can't be recovered. [Emergency access](https://bitwarden.com/help/emergency-access/) has to be set up before it's needed, and the person granting it needs a paid plan (Premium, or a paid organization such as Families). The trusted contact can use a free account.

### 1Password

Sign-in uses your account password together with a Secret Key, which is printed on your Emergency Kit. The Secret Key isn't a recovery method: you need it to sign in on a new device. Separately, you can generate a [recovery code](https://support.1password.com/recovery-codes/) on individual and family accounts and keep it safe. It lets you recover your own account with access to your email, and it doesn't exist until you create it. In a family account, the [family organizer can also recover](https://support.1password.com/recovery/) a member's account. After either kind of recovery you get a new Secret Key, so save the new Emergency Kit.

## If something goes wrong

- **Forgot the master password:** use your product's [recovery steps](#recovery-by-product) and what you set up in step 3.
- **Lost a phone:** sign in on another device and remove the lost one from the account.
- **A site says the password is wrong:** check that you're on the real site, not a look-alike from a link in an email.

## Sources

- [Digital identity guidelines, SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html), NIST: current advice on passwords and second steps.
- [Passkeys](https://fidoalliance.org/passkeys/), FIDO Alliance: sign-in without passwords, and why it resists phishing.
- [Small organisations guide to cyber security](https://www.ncsc.gov.uk/collection/small-organisations-guide-to-cyber-security), UK National Cyber Security Centre: passwords and two-step sign-in, in plain terms.
