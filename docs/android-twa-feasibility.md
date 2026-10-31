# Stage 15 - Android-first TWA feasibility

Assessment: 2026-10-31. The owner selected Android first, wrapping the existing
PWA with a Trusted Web Activity. This approves the architecture to evaluate,
not fees, publication or hosted changes. Stage 14 hosted gates remain open;
Stage 16 native release implementation has not begun. Runtime remains v144.

## Finding

The current static/classic-script app is a plausible TWA candidate. It already
has a web manifest, icons, HTTPS deployment history and a service-worker/offline
implementation. TWA uses browser-rendered web content; it does not require a
React/Next conversion. Native-package feasibility is conditional, not yet proven
by an APK build, installation or verified fullscreen launch.

Android's [TWA overview](https://developer.android.com/develop/ui/views/layout/webapps/trusted-web-activities)
describes this browser-based model. [Bubblewrap's CLI documentation](https://github.com/GoogleChromeLabs/bubblewrap/blob/main/packages/cli/README.md)
provides the packaging workflow and Node/JDK requirements. Recheck a pinned CLI's
requirements when tool setup begins; old Chrome tutorials are not SDK-policy proof.

## Local evidence

Read-only checks executed on the owner's Windows computer:

| Component | Observed result |
| --- | --- |
| Node | v24.19.0 |
| Java | Temurin 21.0.12.1 runs; JDK 25 also present |
| Android SDK | Existing local SDK with android-36 platform |
| Build tools | 35.0.0 and 36.0.0 present; 36 aapt2 runs |
| ADB | Version command runs; no device was enumerated or modified |
| Android Studio | Not found in its standard Program Files location; custom installs were not searched |
| Bubblewrap/JDK 17 | No Bubblewrap doctor/build executed; no JDK 17 found in the inspected Adoptium directory |
| Web manifest | Name/start URL/scope/standalone display present |
| Icons | PNG dimensions match all four declarations: regular and maskable 192/512 |
| Website association | No repository .well-known/assetlinks.json |

Bubblewrap currently documents Node 18+ and an isolated JDK 17 setup. Installed
JDK 21 is not treated as verified Bubblewrap compatibility. CLI setup should pin
its version and validate its JDK/SDK configuration before generating a package.
The command-line workflow can use Android command-line tools without requiring
the full IDE. Existing SDK tools alone do not prove Gradle compilation.

Google's [target API requirements](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en)
state API 36+ for new normal Android app submissions from August 31, 2026. The
installed platform is suitable input, but the eventual generated Android config
must explicitly target the policy-required level. Recheck at submission time.

## Site and signing preparation

Use one owner-confirmed canonical public HTTPS origin. The existing public address
is a candidate, not an approved new release target. The recorded public build is
older than local v144. TWA launches the hosted site, so an APK cannot by itself
ship unpublished local fixes. Protected previews are not a substitute for a
publicly retrievable verification endpoint. No hosted endpoint was re-audited here.

Pick the permanent Android application ID and a signing strategy before generating
release artifacts. Keep private keys/passwords outside Git. No keystore, package ID
or signing certificate was created or chosen by this assessment.

The website must serve a valid /.well-known/assetlinks.json association containing
the app ID and the relevant signing certificate SHA-256 fingerprint. Under Play
App Signing the installed app's certificate can differ from the upload key; use
the installed-app signing identity. See [Android's association guide](https://developer.android.com/training/app-links/configure-assetlinks).
Failure of TWA verification falls back to a Custom Tab with browser chrome, per
[Chrome's quick start](https://developer.chrome.com/docs/android/trusted-web-activity/quick-start).

The current SPA rewrite excludes paths containing dots, suggesting a static
assetlinks.json should avoid that rewrite once added. This is a local config
inference, not hosted verification. Its actual HTTP response and association must
be tested later with the chosen origin and certificate. Do not publish placeholders.

## Costs and scope

- Google Play registration: US$25 once, per [Google's registration guide](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en).
  This fee is not approved or paid by the architecture choice.
- New personal accounts subject to [Google's testing policy](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en)
  need at least 12 opted-in testers continuously for 14 days before applying for
  production access. Passing the minimum is not automatic production approval.
- No iOS packaging or Apple membership is included in this Android-first plan.
- Existing hosting/backend/content usage costs continue; TWA is not a new backend
  or a guarantee of zero ongoing cost. No new paid service or spending is approved.

## Subsequent work

1. Verify a pinned Bubblewrap CLI against an isolated documented JDK/SDK setup.
2. Confirm Android app ID, canonical site origin and signing ownership. Check the
   expected store budget before store enrollment; no payment is implicit.
3. Prepare a separate native packaging directory after Stage 15 decisions. Keep
   the live static/classic-script web architecture and source-of-truth assets.
4. In Stage 16, build and inspect APK/AAB artifacts; do not equate compilation
   with verified TWA launch. Test links/back navigation, sign-in/recovery flows,
   online downloads, offline cold reopening, queued progress and app updates.
5. Resolve held hosted release/Smart migration gates only on an explicit request.
   Publish the correct site association only when the actual app/signing identity
   exists and hosted changes are authorized.

Existing accepted phone web tests retain scope. Native-wrapper tests will be
additional installed-app acceptance, not another phone-authoring request. AI,
phone Studio authoring and held academic content remain deferred.

## Review this assessment

Read this report and the Stage 15 roadmap entry. The evidence above is manifest,
icon-header and tool-version inspection only. No APK/AAB, signing keys, SDK/JDK
installation, license acceptance, emulator/device interaction, hosted config,
publication or spending occurred. No production app files changed. The next
bounded technical task is toolchain verification, not store submission.
