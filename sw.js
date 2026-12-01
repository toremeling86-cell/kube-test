/* Kube – service worker, versjon 3a43bec8ea8b */
const BASE = "/kube-test/";
// Navnet inneholder stien, så flere apper på samme domene (for eksempel github.io) ikke rydder hverandres lager.
const PREFIX = 'kube:' + BASE + ':';
const CACHE = PREFIX + '3a43bec8ea8b';
const FILES = ["/kube-test/index.html","/kube-test/manifest.webmanifest","/kube-test/icons/icon-192.png","/kube-test/icons/maskable-192.png","/kube-test/icons/apple-touch-icon.png","/kube-test/icons/favicon-32.png","/kube-test/assets/AboutSheet-DJ701cAT.js","/kube-test/assets/actions-BzaDsV0a.js","/kube-test/assets/bandRoom-BZ12rXfM.js","/kube-test/assets/bests-BtM4844u.js","/kube-test/assets/board-DpkqHtcY.js","/kube-test/assets/cheat-D9yFaCLB.css","/kube-test/assets/clouds-C5OtG5hg.webp","/kube-test/assets/cockpit-29RA0TnQ.css","/kube-test/assets/cockpit-CDb1B-ba.js","/kube-test/assets/contract-DfVUIiPb.js","/kube-test/assets/controls-CUbJd5L2.js","/kube-test/assets/core-6Fox2abY.js","/kube-test/assets/cube-iSAOp81T.js","/kube-test/assets/debug-CKJpNOfX.js","/kube-test/assets/download-CmO0QBqH.js","/kube-test/assets/duel-CuuhWITX.css","/kube-test/assets/DuelLayers-Cjso-XIZ.js","/kube-test/assets/earth-CLgKAVKI.js","/kube-test/assets/earth-CvNxVQs_.webp","/kube-test/assets/earthDownload-BCwnYOU4.js","/kube-test/assets/earthLevels-DTsBNkMT.js","/kube-test/assets/earthTextures-C8VOFIMu.js","/kube-test/assets/environment-BY3a20gl.js","/kube-test/assets/facelets-Cz6QXO3t.js","/kube-test/assets/FailedBody-B0zUemag.js","/kube-test/assets/features-DPwMmuB2.js","/kube-test/assets/FeedbackSheet-DClOytQO.js","/kube-test/assets/follow-BUcqg6cd.js","/kube-test/assets/forest-B4BNSzeK.js","/kube-test/assets/format-DFjYY0pr.js","/kube-test/assets/frame-BVWJ_ivi.js","/kube-test/assets/gps-CdJJ24lq.css","/kube-test/assets/GpsScreen-DaN7eZln.js","/kube-test/assets/GpsScreen-DtP78DDB.css","/kube-test/assets/GuideCheck-N322SYvt.js","/kube-test/assets/helpShowsEdit-Bcg3dMVB.js","/kube-test/assets/identity-C-wlmO54.js","/kube-test/assets/index-CoqS9Cjy.css","/kube-test/assets/index-u2ra1DSF.js","/kube-test/assets/inlineFake-D_TqkaDZ.js","/kube-test/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube-test/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube-test/assets/JoinScreen-DddEPNz_.js","/kube-test/assets/keyHints-06D0FPgV.js","/kube-test/assets/keys-BMdKzqYR.js","/kube-test/assets/KTX2Loader-DPFYyMVZ.js","/kube-test/assets/lang-DyXZ4AgC.js","/kube-test/assets/leave-D_l8SXis.js","/kube-test/assets/listName-Db770qQT.js","/kube-test/assets/marks-DhD57rME.js","/kube-test/assets/messages.nb-L3ilIEBD.js","/kube-test/assets/migrations-GyIKsqe5.js","/kube-test/assets/MovePad-q7KtqyIy.css","/kube-test/assets/MovePad-smYKrRpc.js","/kube-test/assets/MoveSigns-BSx5_hy0.js","/kube-test/assets/moveText-BJI-1Pr_.js","/kube-test/assets/MyReplay-TC18Q61P.js","/kube-test/assets/name-wsikKE0_.js","/kube-test/assets/notation-CaTfMHiJ.js","/kube-test/assets/ocean-Ha5HiLlc.js","/kube-test/assets/orientation-Be_D1Qwf.js","/kube-test/assets/paint-GOCzU4Vt.js","/kube-test/assets/pending-CX-jmbNu.js","/kube-test/assets/place-CAVSwQem.js","/kube-test/assets/placeCache-CDy4pKPf.js","/kube-test/assets/plan-C3jIFBD1.js","/kube-test/assets/PlayHelpRow-BAHeIzDz.js","/kube-test/assets/playPlan-CapbV7Bf.js","/kube-test/assets/prefs-DjBNJ4rd.js","/kube-test/assets/preload-helper-BVxZAXUP.js","/kube-test/assets/random-UAc98jV9.js","/kube-test/assets/ranked-B9k0c_cG.css","/kube-test/assets/ranked-CWnO65Zc.js","/kube-test/assets/rankedFlow-BSNFg3TT.js","/kube-test/assets/RankedScreen-nwmJTSwu.js","/kube-test/assets/rankedSession-BgmyeOsT.js","/kube-test/assets/rankedTwo-D6heIfVs.js","/kube-test/assets/react-CFYXFdqO.js","/kube-test/assets/realStart-Dzl_B4Ge.js","/kube-test/assets/Recipe-DaDd6k7v.js","/kube-test/assets/recognize-CmBWoua2.js","/kube-test/assets/replay-CcrB-PJO.js","/kube-test/assets/replayDb-C6U2CxT7.js","/kube-test/assets/replayLog-BzgxA7Vb.js","/kube-test/assets/replays-CAZs_oCB.js","/kube-test/assets/rolldown-runtime-XKyaHtl9.js","/kube-test/assets/round-Ibb8SZtS.js","/kube-test/assets/roundFlow-C851uwqZ.js","/kube-test/assets/roundMachine-DSQq4KAg.js","/kube-test/assets/rounds-Bk2NBpDt.js","/kube-test/assets/RoundScreen-BjEOEOyi.js","/kube-test/assets/RoundScreen-COT7dNDO.css","/kube-test/assets/roundView-CZNmg2II.js","/kube-test/assets/rules-CrITLKl4.js","/kube-test/assets/rules2-CUzebNiQ.js","/kube-test/assets/Say-KIEwVINd.js","/kube-test/assets/scan-CCvwulkd.js","/kube-test/assets/ScanExperience-DqjE7YXz.js","/kube-test/assets/ScanScreen-B9oZOzC6.js","/kube-test/assets/ScanScreen-Db4HH_G0.css","/kube-test/assets/scene-CmMVtdc8.js","/kube-test/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube-test/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube-test/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube-test/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube-test/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube-test/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube-test/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube-test/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube-test/assets/scrambler-BBIbHGcB.js","/kube-test/assets/scrambler.worker-BdiG_Bnn.js","/kube-test/assets/scrambles-CrqoVZ9q.js","/kube-test/assets/ScrambleSheet-JmUAd1Kr.js","/kube-test/assets/ScramblesSheet-udmZtKCr.js","/kube-test/assets/ScrambleSteps-6jyJVimS.css","/kube-test/assets/ScrambleSteps-6PVXEfHV.js","/kube-test/assets/ScrambleView-BmjI0amX.js","/kube-test/assets/sea-CiXG2hjt.webp","/kube-test/assets/SettingsSheet-C86ePmAv.js","/kube-test/assets/shareCard-a5bxYiuD.js","/kube-test/assets/ShareSheet-CHqE0DPU.js","/kube-test/assets/ShareSheet-D_a5F9BZ.css","/kube-test/assets/Sheets-CUISmwIk.js","/kube-test/assets/shell-CJWZtMIw.js","/kube-test/assets/sky-CqXenjfV.js","/kube-test/assets/SkyRecords-Bdg8fcZj.css","/kube-test/assets/SkyRecords-BXaEsyW1.js","/kube-test/assets/slices-DZrzc4lX.js","/kube-test/assets/SmartCubeMount-BtW3whq3.js","/kube-test/assets/SmartCubeMount-DNSu9C-J.css","/kube-test/assets/SmartOffer-Bg5MZJkP.css","/kube-test/assets/SmartOffer-C3orxgqx.js","/kube-test/assets/snapshot-BUcLsa4q.js","/kube-test/assets/SolveSheet-BvMg6iQz.js","/kube-test/assets/store-DHo6JacP.js","/kube-test/assets/t-CtQG-Vt4.js","/kube-test/assets/terrain.worker-CqBzxqHc.js","/kube-test/assets/terrainCache-us76TUyH.js","/kube-test/assets/text-BCK7wiZu.js","/kube-test/assets/text-C3ImiY6H.js","/kube-test/assets/three-DTSqHtj7.js","/kube-test/assets/tokens-CVRN3UQW.js","/kube-test/assets/version-DeAvJlPq.js","/kube-test/assets/viewControl-DJmfO3Ei.js","/kube-test/assets/WatchLayer-D-2zwwoR.css","/kube-test/assets/WatchLayer-Df1ulGIy.js","/kube-test/assets/week-CFQCvZeT.js","/kube-test/assets/wipeFlow-D4w0A6p_.js","/kube-test/assets/wiping-C43ZGAKh.js","/kube-test/assets/World-B376xxIb.js","/kube-test/assets/World-BfnFrXhW.css","/kube-test/assets/worldHint-_vQIgNxi.js","/kube-test/assets/WorldLeagues-BzH5_ujQ.js","/kube-test/assets/WorldLeagues-ClA58qud.css","/kube-test/assets/WorldLink-DJh-iNP6.js","/kube-test/assets/worldModel-DI19VwT4.js","/kube-test/assets/worldNav-CN0ZtnOA.js","/kube-test/assets/WorldWatch-CBkrWY5s.js","/kube-test/icons/monochrome-432.png","/kube-test/leaderboard-rules.html","/kube-test/privacy.html"];
// Sidene i bygget som ikke er appen (for eksempel personvern.html eller lisenser.txt), som stier i adressen.
const PAGES = ["/kube-test/leaderboard-rules.html","/kube-test/lisenser.txt","/kube-test/privacy.html"];
const ENTRY = "/kube-test/assets/index-u2ra1DSF.js";
// Alle filene i bygget (uten steder/, som har sitt eget lager), som stier i adressen. Bare disse svarer service workeren på fra lageret, og bare disse lagres.
const KNOWN = new Set(["/kube-test/assets/AboutSheet-DJ701cAT.js","/kube-test/assets/DuelLayers-Cjso-XIZ.js","/kube-test/assets/FailedBody-B0zUemag.js","/kube-test/assets/FeedbackSheet-DClOytQO.js","/kube-test/assets/GpsScreen-DaN7eZln.js","/kube-test/assets/GpsScreen-DtP78DDB.css","/kube-test/assets/GuideCheck-N322SYvt.js","/kube-test/assets/JoinScreen-DddEPNz_.js","/kube-test/assets/KTX2Loader-DPFYyMVZ.js","/kube-test/assets/MovePad-q7KtqyIy.css","/kube-test/assets/MovePad-smYKrRpc.js","/kube-test/assets/MoveSigns-BSx5_hy0.js","/kube-test/assets/MyReplay-TC18Q61P.js","/kube-test/assets/PlayHelpRow-BAHeIzDz.js","/kube-test/assets/RankedScreen-nwmJTSwu.js","/kube-test/assets/Recipe-DaDd6k7v.js","/kube-test/assets/RoundScreen-BjEOEOyi.js","/kube-test/assets/RoundScreen-COT7dNDO.css","/kube-test/assets/Say-KIEwVINd.js","/kube-test/assets/ScanExperience-DqjE7YXz.js","/kube-test/assets/ScanScreen-B9oZOzC6.js","/kube-test/assets/ScanScreen-Db4HH_G0.css","/kube-test/assets/ScrambleSheet-JmUAd1Kr.js","/kube-test/assets/ScrambleSteps-6PVXEfHV.js","/kube-test/assets/ScrambleSteps-6jyJVimS.css","/kube-test/assets/ScrambleView-BmjI0amX.js","/kube-test/assets/ScramblesSheet-udmZtKCr.js","/kube-test/assets/SettingsSheet-C86ePmAv.js","/kube-test/assets/ShareSheet-CHqE0DPU.js","/kube-test/assets/ShareSheet-D_a5F9BZ.css","/kube-test/assets/Sheets-CUISmwIk.js","/kube-test/assets/SkyRecords-BXaEsyW1.js","/kube-test/assets/SkyRecords-Bdg8fcZj.css","/kube-test/assets/SmartCubeMount-BtW3whq3.js","/kube-test/assets/SmartCubeMount-DNSu9C-J.css","/kube-test/assets/SmartOffer-Bg5MZJkP.css","/kube-test/assets/SmartOffer-C3orxgqx.js","/kube-test/assets/SolveSheet-BvMg6iQz.js","/kube-test/assets/WatchLayer-D-2zwwoR.css","/kube-test/assets/WatchLayer-Df1ulGIy.js","/kube-test/assets/World-B376xxIb.js","/kube-test/assets/World-BfnFrXhW.css","/kube-test/assets/WorldLeagues-BzH5_ujQ.js","/kube-test/assets/WorldLeagues-ClA58qud.css","/kube-test/assets/WorldLink-DJh-iNP6.js","/kube-test/assets/WorldWatch-CBkrWY5s.js","/kube-test/assets/actions-BzaDsV0a.js","/kube-test/assets/bandRoom-BZ12rXfM.js","/kube-test/assets/bests-BtM4844u.js","/kube-test/assets/board-DpkqHtcY.js","/kube-test/assets/cheat-D9yFaCLB.css","/kube-test/assets/clouds-C5OtG5hg.webp","/kube-test/assets/cockpit-29RA0TnQ.css","/kube-test/assets/cockpit-CDb1B-ba.js","/kube-test/assets/contract-DfVUIiPb.js","/kube-test/assets/controls-CUbJd5L2.js","/kube-test/assets/core-6Fox2abY.js","/kube-test/assets/cube-iSAOp81T.js","/kube-test/assets/debug-CKJpNOfX.js","/kube-test/assets/download-CmO0QBqH.js","/kube-test/assets/duel-CuuhWITX.css","/kube-test/assets/earth-CLgKAVKI.js","/kube-test/assets/earth-CvNxVQs_.webp","/kube-test/assets/earthDownload-BCwnYOU4.js","/kube-test/assets/earthLevels-DTsBNkMT.js","/kube-test/assets/earthTextures-C8VOFIMu.js","/kube-test/assets/environment-BY3a20gl.js","/kube-test/assets/facelets-Cz6QXO3t.js","/kube-test/assets/features-DPwMmuB2.js","/kube-test/assets/follow-BUcqg6cd.js","/kube-test/assets/forest-B4BNSzeK.js","/kube-test/assets/format-DFjYY0pr.js","/kube-test/assets/frame-BVWJ_ivi.js","/kube-test/assets/gps-CdJJ24lq.css","/kube-test/assets/helpShowsEdit-Bcg3dMVB.js","/kube-test/assets/identity-C-wlmO54.js","/kube-test/assets/index-CoqS9Cjy.css","/kube-test/assets/index-u2ra1DSF.js","/kube-test/assets/inlineFake-D_TqkaDZ.js","/kube-test/assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff","/kube-test/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2","/kube-test/assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff","/kube-test/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2","/kube-test/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube-test/assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","/kube-test/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube-test/assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff","/kube-test/assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff","/kube-test/assets/keyHints-06D0FPgV.js","/kube-test/assets/keys-BMdKzqYR.js","/kube-test/assets/lang-DyXZ4AgC.js","/kube-test/assets/leave-D_l8SXis.js","/kube-test/assets/listName-Db770qQT.js","/kube-test/assets/marks-DhD57rME.js","/kube-test/assets/messages.nb-L3ilIEBD.js","/kube-test/assets/migrations-GyIKsqe5.js","/kube-test/assets/moveText-BJI-1Pr_.js","/kube-test/assets/name-wsikKE0_.js","/kube-test/assets/notation-CaTfMHiJ.js","/kube-test/assets/ocean-Ha5HiLlc.js","/kube-test/assets/orientation-Be_D1Qwf.js","/kube-test/assets/paint-GOCzU4Vt.js","/kube-test/assets/pending-CX-jmbNu.js","/kube-test/assets/place-CAVSwQem.js","/kube-test/assets/placeCache-CDy4pKPf.js","/kube-test/assets/plan-C3jIFBD1.js","/kube-test/assets/playPlan-CapbV7Bf.js","/kube-test/assets/prefs-DjBNJ4rd.js","/kube-test/assets/preload-helper-BVxZAXUP.js","/kube-test/assets/random-UAc98jV9.js","/kube-test/assets/ranked-B9k0c_cG.css","/kube-test/assets/ranked-CWnO65Zc.js","/kube-test/assets/rankedFlow-BSNFg3TT.js","/kube-test/assets/rankedSession-BgmyeOsT.js","/kube-test/assets/rankedTwo-D6heIfVs.js","/kube-test/assets/react-CFYXFdqO.js","/kube-test/assets/realStart-Dzl_B4Ge.js","/kube-test/assets/recognize-CmBWoua2.js","/kube-test/assets/replay-CcrB-PJO.js","/kube-test/assets/replayDb-C6U2CxT7.js","/kube-test/assets/replayLog-BzgxA7Vb.js","/kube-test/assets/replays-CAZs_oCB.js","/kube-test/assets/rolldown-runtime-XKyaHtl9.js","/kube-test/assets/round-Ibb8SZtS.js","/kube-test/assets/roundFlow-C851uwqZ.js","/kube-test/assets/roundMachine-DSQq4KAg.js","/kube-test/assets/roundView-CZNmg2II.js","/kube-test/assets/rounds-Bk2NBpDt.js","/kube-test/assets/rules-CrITLKl4.js","/kube-test/assets/rules2-CUzebNiQ.js","/kube-test/assets/scan-CCvwulkd.js","/kube-test/assets/scene-CmMVtdc8.js","/kube-test/assets/schibsted-grotesk-latin-500-normal-Ba39e-CX.woff","/kube-test/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube-test/assets/schibsted-grotesk-latin-600-normal-BieE9YjJ.woff","/kube-test/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube-test/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube-test/assets/schibsted-grotesk-latin-700-normal-Dz-okVa0.woff","/kube-test/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube-test/assets/schibsted-grotesk-latin-800-normal-Dl5-MP1T.woff","/kube-test/assets/schibsted-grotesk-latin-ext-500-normal-BjmYCtCC.woff","/kube-test/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube-test/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube-test/assets/schibsted-grotesk-latin-ext-600-normal-DQsnXf5q.woff","/kube-test/assets/schibsted-grotesk-latin-ext-700-normal-DDW2aNyx.woff","/kube-test/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube-test/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube-test/assets/schibsted-grotesk-latin-ext-800-normal-DS3YHxa9.woff","/kube-test/assets/scrambler-BBIbHGcB.js","/kube-test/assets/scrambler.worker-BdiG_Bnn.js","/kube-test/assets/scrambles-CrqoVZ9q.js","/kube-test/assets/sea-CiXG2hjt.webp","/kube-test/assets/shareCard-a5bxYiuD.js","/kube-test/assets/shell-CJWZtMIw.js","/kube-test/assets/sky-CqXenjfV.js","/kube-test/assets/slices-DZrzc4lX.js","/kube-test/assets/snapshot-BUcLsa4q.js","/kube-test/assets/store-DHo6JacP.js","/kube-test/assets/t-CtQG-Vt4.js","/kube-test/assets/terrain.worker-CqBzxqHc.js","/kube-test/assets/terrainCache-us76TUyH.js","/kube-test/assets/text-BCK7wiZu.js","/kube-test/assets/text-C3ImiY6H.js","/kube-test/assets/three-DTSqHtj7.js","/kube-test/assets/tokens-CVRN3UQW.js","/kube-test/assets/version-DeAvJlPq.js","/kube-test/assets/viewControl-DJmfO3Ei.js","/kube-test/assets/week-CFQCvZeT.js","/kube-test/assets/wipeFlow-D4w0A6p_.js","/kube-test/assets/wiping-C43ZGAKh.js","/kube-test/assets/worldHint-_vQIgNxi.js","/kube-test/assets/worldModel-DI19VwT4.js","/kube-test/assets/worldNav-CN0ZtnOA.js","/kube-test/icons/apple-touch-icon.png","/kube-test/icons/favicon-32.png","/kube-test/icons/favicon-64.png","/kube-test/icons/icon-1024.png","/kube-test/icons/icon-192.png","/kube-test/icons/icon-512.png","/kube-test/icons/maskable-192.png","/kube-test/icons/maskable-512.png","/kube-test/icons/monochrome-432.png","/kube-test/index.html","/kube-test/leaderboard-rules.html","/kube-test/lisenser.txt","/kube-test/manifest.webmanifest","/kube-test/privacy.html","/kube-test/screenshots/bred.jpg","/kube-test/screenshots/telefon.jpg","/kube-test/splash/splash-1125x2436.png","/kube-test/splash/splash-1170x2532.png","/kube-test/splash/splash-1179x2556.png","/kube-test/splash/splash-1206x2622.png","/kube-test/splash/splash-1284x2778.png","/kube-test/splash/splash-1290x2796.png","/kube-test/splash/splash-1320x2868.png","/kube-test/splash/splash-750x1334.png","/kube-test/splash/splash-828x1792.png"]);
// Filene med innholdet i navnet.
const ASSETS = BASE + 'assets/';
// Bildene til stedene som lastes ned (jorda, sted-jorda.md 2.4): et eget, varig lager. Navnet begynner ikke med PREFIX («kube:»), ellers sletter activate det ved hver oppdatering, og 10 MB måtte lastes ned på nytt.
// Appen rydder gamle versjoner selv (src/engine/world/placeCache.ts) og sletter lageret i «Delete all data».
const PLACES_CACHE = 'kube-steder:' + BASE;
const PLACES_DIR = BASE + 'steder/';

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      // Lagrene fra tidligere versjoner. Bare lagrene til denne appen (PREFIX): andre apper på samme domene har sine egne.
      const older = (await caches.keys()).filter((k) => k.startsWith(PREFIX) && k !== CACHE);
      const previous = async (url) => {
        for (const name of older) {
          const hit = await caches.match(url, { cacheName: name });
          if (hit) return hit;
        }
        return null;
      };
      const responses = await Promise.all(
        FILES.map(async (url) => {
          const hashed = url.startsWith(ASSETS);
          const kept = hashed ? await previous(url) : null;
          if (kept) return [url, kept];
          const res = await fetch(hashed ? new Request(url) : new Request(url, { cache: 'reload' }));
          if (!res.ok) throw new Error('Mangler ' + url + ' (' + res.status + ')');
          return [url, res];
        }),
      );
      const index = responses.find(([url]) => url === BASE + 'index.html');
      // Svarer serveren eller et mellomlager med en eldre side, avbrytes installasjonen og den gamle versjonen blir stående.
      if (index && ENTRY && !(await index[1].clone().text()).includes(ENTRY.slice(BASE.length))) throw new Error('Utdatert index.html');
      const cache = await caches.open(CACHE);
      await Promise.all(responses.map(([url, res]) => cache.put(url, res)));
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Så lenge den nye versjonen venter før den ser om siden som ba den ta over, fortsatt finnes (ms). Nettleseren tar selv over når siden er lukket: 23-96 ms i 150 runder på en rask PC (25.11.2026, Chromium 151).
// Ventingen må være lengre enn det, og en treg telefon er ikke målt, så 500 (Wing 25.11.2026). 150, 250 og 500 ms ga alle 0 blanke sider av 50, mot 28 av 50 uten ventingen.
const SKIP_WAIT_MS = 500;

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') {
    const from = event.source && event.source.id;
    // Kan ikke nettleseren si om siden finnes (clients.get mangler, avvises eller svarer ikke), tar den nye versjonen over som før: «Update» skal aldri bli død.
    if (typeof self.clients.get !== 'function') return void self.skipWaiting();
    event.waitUntil(
      new Promise((resolve) => setTimeout(resolve, SKIP_WAIT_MS))
        .then(() => !from || Promise.race([self.clients.get(from), new Promise((resolve) => setTimeout(resolve, 1000, true))]))
        .catch(() => true)
        .then((alive) => void (alive && self.skipWaiting())),
    );
  }
  // Siden spør hvilken startfil denne versjonen har: er det den siden alt kjører, tar den over med en gang, uten omlasting (main.tsx).
  if (event.data === 'entry' && event.ports && event.ports[0]) event.ports[0].postMessage(ENTRY);
});

// Fra lageret først, ellers fra nettet. Det som hentes, lagres under key til neste gang, også uten nett.
function cachedOrFetched(key, req) {
  return caches.match(key, { cacheName: CACHE }).then(
    (hit) =>
      hit ||
      fetch(req).then((res) => {
        if (res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(key, copy));
        }
        return res;
      }),
  );
}

// Bildene til stedene: fra lageret først, ellers fra nettet og så lagret til neste gang, også uten nett. Feiler nettet første gang, feiler henting (appen viser meldingen).
function placeFetched(req) {
  return caches.open(PLACES_CACHE).then((cache) =>
    cache.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok && res.status === 200 && res.type !== 'opaque') cache.put(req, res.clone());
          return res;
        }),
    ),
  );
}

// Siden en adresse viser til, også uten «.html», slik vertene serverer den (/personvern gir personvern.html).
function pageFor(path) {
  if (PAGES.includes(path)) return path;
  if (PAGES.includes(path + '.html')) return path + '.html';
  return null;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  if (req.mode === 'navigate') {
    // En side i bygget, for eksempel personvern.html eller lisenser.txt, vises som seg selv.
    const page = pageFor(url.pathname);
    if (page) {
      event.respondWith(cachedOrFetched(page, req));
      return;
    }
    // Alle andre sidebesøk er appen: den lagrede index.html med en gang, uten å vente på nettet. Første gang, uten noe lagret, fra nettet.
    // NETT_FORST_TESTLENKE: nettet først for sidebesøk, bare på testlenken (build/pwa.ts, TEST_BASE).
    const fresh = Promise.race([
      fetch(BASE + 'index.html', { cache: 'no-cache' })
        .then((res) => (res.status === 200 && !res.redirected ? res : null))
        .catch(() => null),
      new Promise((resolve) => setTimeout(() => resolve(null), 3000)),
    ]).catch(() => null);
    event.respondWith(fresh.then((res) => res || caches.match(BASE + 'index.html', { cacheName: CACHE }).then((hit) => hit || fetch(req))));
    return;
  }
  if (url.pathname.startsWith(PLACES_DIR)) {
    event.respondWith(placeFetched(req));
    return;
  }
  // Bare filene i bygget, uten «?», svares fra lageret og lagres. Alt annet går til nettet som om service workeren ikke var der.
  if (url.search || !KNOWN.has(url.pathname)) return;
  event.respondWith(cachedOrFetched(req, req));
});
