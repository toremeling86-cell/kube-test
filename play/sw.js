/* Kube – service worker, versjon 040e24393d26 */
const BASE = "/kube-test/play/";
// Navnet inneholder stien, så flere apper på samme domene (for eksempel github.io) ikke rydder hverandres lager.
const PREFIX = 'kube:' + BASE + ':';
const CACHE = PREFIX + '040e24393d26';
const FILES = ["/kube-test/play/index.html","/kube-test/play/manifest.webmanifest","/kube-test/play/icons/icon-192.png","/kube-test/play/icons/maskable-192.png","/kube-test/play/icons/apple-touch-icon.png","/kube-test/play/icons/favicon-32.png","/kube-test/play/assets/AboutSheet-Duq6Cc5p.js","/kube-test/play/assets/actions-YKBx8UbW.js","/kube-test/play/assets/bandRoom-BUUrwKBB.js","/kube-test/play/assets/bests-DRGl90S_.js","/kube-test/play/assets/board-B9NROEte.js","/kube-test/play/assets/cheat-D9yFaCLB.css","/kube-test/play/assets/clouds-C5OtG5hg.webp","/kube-test/play/assets/cockpit-29RA0TnQ.css","/kube-test/play/assets/cockpit-CRCMgvWE.js","/kube-test/play/assets/contract-DwJsU_9h.js","/kube-test/play/assets/controls-DY8IjTa0.js","/kube-test/play/assets/core-6Fox2abY.js","/kube-test/play/assets/cube-iSAOp81T.js","/kube-test/play/assets/debug-e29s2OK3.js","/kube-test/play/assets/download-CmO0QBqH.js","/kube-test/play/assets/duel-CuuhWITX.css","/kube-test/play/assets/DuelLayers-DA_rXwNC.js","/kube-test/play/assets/earth-CvNxVQs_.webp","/kube-test/play/assets/earth-DsmIZYLX.js","/kube-test/play/assets/earthDownload-BBrcIryo.js","/kube-test/play/assets/earthLevels-CSK8qppi.js","/kube-test/play/assets/earthTextures-CFEr15c-.js","/kube-test/play/assets/environment-CQvEdt1d.js","/kube-test/play/assets/facelets-CtRHj3-H.js","/kube-test/play/assets/FailedBody-DRdrrBQK.js","/kube-test/play/assets/features-D4dUVg3H.js","/kube-test/play/assets/FeedbackSheet-DnozhuNw.js","/kube-test/play/assets/follow-9XNXtwim.js","/kube-test/play/assets/forest-D68Bxaqq.js","/kube-test/play/assets/format-B4EgxHMe.js","/kube-test/play/assets/frame-BVWJ_ivi.js","/kube-test/play/assets/frameTime-Cj_LihFi.js","/kube-test/play/assets/gps-CdJJ24lq.css","/kube-test/play/assets/GpsScreen-DAys0M4x.js","/kube-test/play/assets/GpsScreen-DtP78DDB.css","/kube-test/play/assets/GuideCheck-5VEFtbwm.js","/kube-test/play/assets/helpShowsEdit-Dy4cIZIK.js","/kube-test/play/assets/identity-C-wlmO54.js","/kube-test/play/assets/index-bymBeIIL.js","/kube-test/play/assets/index-DQKP_PnQ.css","/kube-test/play/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube-test/play/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube-test/play/assets/JoinScreen-ymbpKUJ8.js","/kube-test/play/assets/keyHints-06D0FPgV.js","/kube-test/play/assets/keys-BMdKzqYR.js","/kube-test/play/assets/KTX2Loader-ByiqbxeH.js","/kube-test/play/assets/lang-DyXZ4AgC.js","/kube-test/play/assets/lantern-BWKWrAw5.js","/kube-test/play/assets/lazyDebug-t_Asd_f7.js","/kube-test/play/assets/leave-Cj-evHqB.js","/kube-test/play/assets/legacyLooks-6GNeMdkn.js","/kube-test/play/assets/listen-pyZw7ec5.js","/kube-test/play/assets/listName-CrvBFvSE.js","/kube-test/play/assets/lookColors-DPp3Z3Du.js","/kube-test/play/assets/looks-CSd6olQK.js","/kube-test/play/assets/marks-DhD57rME.js","/kube-test/play/assets/measure-DchQ6NL3.js","/kube-test/play/assets/messages.nb-BMDNYnGy.js","/kube-test/play/assets/migrations-CqLXANnM.js","/kube-test/play/assets/MovePad-BYzhdWYm.js","/kube-test/play/assets/MovePad-q7KtqyIy.css","/kube-test/play/assets/MoveSigns-BSx5_hy0.js","/kube-test/play/assets/moveText-BJI-1Pr_.js","/kube-test/play/assets/MyReplay-DKHSsx4Z.js","/kube-test/play/assets/name-DwzOVzEQ.js","/kube-test/play/assets/notation-CaTfMHiJ.js","/kube-test/play/assets/ocean-fKNgDhZU.js","/kube-test/play/assets/orientation-B-U0aCyU.js","/kube-test/play/assets/paint-D9E9aprt.js","/kube-test/play/assets/pending-DpidiNzq.js","/kube-test/play/assets/place-BwP5FIXz.js","/kube-test/play/assets/placeCache-B--XcW1Y.js","/kube-test/play/assets/plan-C3jIFBD1.js","/kube-test/play/assets/PlayHelpRow-DXiFu828.js","/kube-test/play/assets/playPlan-CapbV7Bf.js","/kube-test/play/assets/precompile-DPZwKZPA.js","/kube-test/play/assets/prefs-DjBNJ4rd.js","/kube-test/play/assets/preload-helper-CrqkzOrV.js","/kube-test/play/assets/ranked-DAlcpVJa.css","/kube-test/play/assets/ranked-xrc3it1z.js","/kube-test/play/assets/rankedFlow-VnoZrUQp.js","/kube-test/play/assets/RankedScreen-BgVLnfHZ.js","/kube-test/play/assets/rankedSession-DuOeWdI6.js","/kube-test/play/assets/rankedTwo-BJK7GSKm.js","/kube-test/play/assets/react-CFYXFdqO.js","/kube-test/play/assets/realStart-Co9U_0LR.js","/kube-test/play/assets/Recipe-CeTGj5YP.js","/kube-test/play/assets/recognize-CmBWoua2.js","/kube-test/play/assets/replay-ChvWIbxr.js","/kube-test/play/assets/replayDb-C6U2CxT7.js","/kube-test/play/assets/replayLog-P6fIxFcG.js","/kube-test/play/assets/replays-DXx5H7sn.js","/kube-test/play/assets/rolldown-runtime-XKyaHtl9.js","/kube-test/play/assets/roundFlow-FvlIobpJ.js","/kube-test/play/assets/roundMachine-BR9is1Y8.js","/kube-test/play/assets/rounds-Bk2NBpDt.js","/kube-test/play/assets/RoundScreen-DR5HnuX1.js","/kube-test/play/assets/RoundScreen-MJYmJz-x.css","/kube-test/play/assets/roundView-qnM2sSqg.js","/kube-test/play/assets/rules-DJUn4HCk.js","/kube-test/play/assets/rules2-D1EqYLSe.js","/kube-test/play/assets/Say-Bx5lw_PW.js","/kube-test/play/assets/scan-CCvwulkd.js","/kube-test/play/assets/ScanExperience-Dyif3rbi.js","/kube-test/play/assets/ScanScreen-CcenrkbP.js","/kube-test/play/assets/ScanScreen-Db4HH_G0.css","/kube-test/play/assets/scene-Dqmueb4n.js","/kube-test/play/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube-test/play/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube-test/play/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube-test/play/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube-test/play/assets/scrambler-G0OaiABY.js","/kube-test/play/assets/scrambler.worker-BdiG_Bnn.js","/kube-test/play/assets/scrambles-ZaTfaPaa.js","/kube-test/play/assets/ScrambleSheet-CqN7zgGR.js","/kube-test/play/assets/ScramblesSheet-DFY3w75j.js","/kube-test/play/assets/ScrambleSteps-6jyJVimS.css","/kube-test/play/assets/ScrambleSteps-B0Rfuz5X.js","/kube-test/play/assets/ScrambleView-DG3VCTcJ.js","/kube-test/play/assets/sea-CiXG2hjt.webp","/kube-test/play/assets/SettingsSheet-CTik5HCf.js","/kube-test/play/assets/shareCard-BcHKR0vU.js","/kube-test/play/assets/ShareSheet-BxZ-b5lT.js","/kube-test/play/assets/ShareSheet-D_a5F9BZ.css","/kube-test/play/assets/Sheets-D5sKLdef.js","/kube-test/play/assets/shell-CJWZtMIw.js","/kube-test/play/assets/sky-DH0IOF_4.js","/kube-test/play/assets/SkyRecords-CXmR6mK2.css","/kube-test/play/assets/SkyRecords-R_e38kL-.js","/kube-test/play/assets/slices-DZrzc4lX.js","/kube-test/play/assets/SmartCubeMount-B0-7gcK4.js","/kube-test/play/assets/SmartCubeMount-DNSu9C-J.css","/kube-test/play/assets/SmartOffer-6aVicMbn.js","/kube-test/play/assets/SmartOffer-Bg5MZJkP.css","/kube-test/play/assets/snapshot-BMwSW8DL.js","/kube-test/play/assets/SolveSheet-8XNq6gUL.js","/kube-test/play/assets/soundKit-03-sSh2j.js","/kube-test/play/assets/soundProfiles-P1M56CQL.js","/kube-test/play/assets/stein-atlas-DIHe4h0B.webp","/kube-test/play/assets/stein-C2S5c6By.js","/kube-test/play/assets/stopt-CydflzMf.js","/kube-test/play/assets/store-BeMlcJmk.js","/kube-test/play/assets/studioRig-D3o7HlsV.js","/kube-test/play/assets/t-Qj5LWjtW.js","/kube-test/play/assets/terrain.worker-CqBzxqHc.js","/kube-test/play/assets/terrainCache-us76TUyH.js","/kube-test/play/assets/text-BCK7wiZu.js","/kube-test/play/assets/text-smUeHjRy.js","/kube-test/play/assets/three-DU1byTKr.js","/kube-test/play/assets/tokens-CVRN3UQW.js","/kube-test/play/assets/version-DUU5KDjK.js","/kube-test/play/assets/viewControl-BrdgU0HZ.js","/kube-test/play/assets/WatchLayer-D-2zwwoR.css","/kube-test/play/assets/WatchLayer-D41bl7w5.js","/kube-test/play/assets/wipeFlow-CzchPif-.js","/kube-test/play/assets/wiping-C43ZGAKh.js","/kube-test/play/assets/World-BwzON4rm.js","/kube-test/play/assets/World-zOsguwo0.css","/kube-test/play/assets/worldHint-_vQIgNxi.js","/kube-test/play/assets/WorldLeagues-023Ykd7R.js","/kube-test/play/assets/WorldLeagues-C0wej4nd.css","/kube-test/play/assets/WorldLink-BPDNvoWS.js","/kube-test/play/assets/worldModel-DaMao3vS.js","/kube-test/play/assets/worldNav-BrNg6NAL.js","/kube-test/play/assets/WorldWatch-C9AZ7esI.js","/kube-test/play/icons/monochrome-432.png","/kube-test/play/leaderboard-rules.html","/kube-test/play/privacy.html"];
// Sidene i bygget som ikke er appen (for eksempel personvern.html eller lisenser.txt), som stier i adressen.
const PAGES = ["/kube-test/play/leaderboard-rules.html","/kube-test/play/lisenser.txt","/kube-test/play/privacy.html"];
const ENTRY = "/kube-test/play/assets/index-bymBeIIL.js";
// Alle filene i bygget (uten steder/, som har sitt eget lager), som stier i adressen. Bare disse svarer service workeren på fra lageret, og bare disse lagres.
const KNOWN = new Set(["/kube-test/play/assets/AboutSheet-Duq6Cc5p.js","/kube-test/play/assets/DuelLayers-DA_rXwNC.js","/kube-test/play/assets/FailedBody-DRdrrBQK.js","/kube-test/play/assets/FeedbackSheet-DnozhuNw.js","/kube-test/play/assets/GpsScreen-DAys0M4x.js","/kube-test/play/assets/GpsScreen-DtP78DDB.css","/kube-test/play/assets/GuideCheck-5VEFtbwm.js","/kube-test/play/assets/JoinScreen-ymbpKUJ8.js","/kube-test/play/assets/KTX2Loader-ByiqbxeH.js","/kube-test/play/assets/MovePad-BYzhdWYm.js","/kube-test/play/assets/MovePad-q7KtqyIy.css","/kube-test/play/assets/MoveSigns-BSx5_hy0.js","/kube-test/play/assets/MyReplay-DKHSsx4Z.js","/kube-test/play/assets/PlayHelpRow-DXiFu828.js","/kube-test/play/assets/RankedScreen-BgVLnfHZ.js","/kube-test/play/assets/Recipe-CeTGj5YP.js","/kube-test/play/assets/RoundScreen-DR5HnuX1.js","/kube-test/play/assets/RoundScreen-MJYmJz-x.css","/kube-test/play/assets/Say-Bx5lw_PW.js","/kube-test/play/assets/ScanExperience-Dyif3rbi.js","/kube-test/play/assets/ScanScreen-CcenrkbP.js","/kube-test/play/assets/ScanScreen-Db4HH_G0.css","/kube-test/play/assets/ScrambleSheet-CqN7zgGR.js","/kube-test/play/assets/ScrambleSteps-6jyJVimS.css","/kube-test/play/assets/ScrambleSteps-B0Rfuz5X.js","/kube-test/play/assets/ScrambleView-DG3VCTcJ.js","/kube-test/play/assets/ScramblesSheet-DFY3w75j.js","/kube-test/play/assets/SettingsSheet-CTik5HCf.js","/kube-test/play/assets/ShareSheet-BxZ-b5lT.js","/kube-test/play/assets/ShareSheet-D_a5F9BZ.css","/kube-test/play/assets/Sheets-D5sKLdef.js","/kube-test/play/assets/SkyRecords-CXmR6mK2.css","/kube-test/play/assets/SkyRecords-R_e38kL-.js","/kube-test/play/assets/SmartCubeMount-B0-7gcK4.js","/kube-test/play/assets/SmartCubeMount-DNSu9C-J.css","/kube-test/play/assets/SmartOffer-6aVicMbn.js","/kube-test/play/assets/SmartOffer-Bg5MZJkP.css","/kube-test/play/assets/SolveSheet-8XNq6gUL.js","/kube-test/play/assets/WatchLayer-D-2zwwoR.css","/kube-test/play/assets/WatchLayer-D41bl7w5.js","/kube-test/play/assets/World-BwzON4rm.js","/kube-test/play/assets/World-zOsguwo0.css","/kube-test/play/assets/WorldLeagues-023Ykd7R.js","/kube-test/play/assets/WorldLeagues-C0wej4nd.css","/kube-test/play/assets/WorldLink-BPDNvoWS.js","/kube-test/play/assets/WorldWatch-C9AZ7esI.js","/kube-test/play/assets/actions-YKBx8UbW.js","/kube-test/play/assets/bandRoom-BUUrwKBB.js","/kube-test/play/assets/bests-DRGl90S_.js","/kube-test/play/assets/board-B9NROEte.js","/kube-test/play/assets/cheat-D9yFaCLB.css","/kube-test/play/assets/clouds-C5OtG5hg.webp","/kube-test/play/assets/cockpit-29RA0TnQ.css","/kube-test/play/assets/cockpit-CRCMgvWE.js","/kube-test/play/assets/contract-DwJsU_9h.js","/kube-test/play/assets/controls-DY8IjTa0.js","/kube-test/play/assets/core-6Fox2abY.js","/kube-test/play/assets/cube-iSAOp81T.js","/kube-test/play/assets/debug-e29s2OK3.js","/kube-test/play/assets/download-CmO0QBqH.js","/kube-test/play/assets/duel-CuuhWITX.css","/kube-test/play/assets/earth-CvNxVQs_.webp","/kube-test/play/assets/earth-DsmIZYLX.js","/kube-test/play/assets/earthDownload-BBrcIryo.js","/kube-test/play/assets/earthLevels-CSK8qppi.js","/kube-test/play/assets/earthTextures-CFEr15c-.js","/kube-test/play/assets/environment-CQvEdt1d.js","/kube-test/play/assets/facelets-CtRHj3-H.js","/kube-test/play/assets/features-D4dUVg3H.js","/kube-test/play/assets/follow-9XNXtwim.js","/kube-test/play/assets/forest-D68Bxaqq.js","/kube-test/play/assets/format-B4EgxHMe.js","/kube-test/play/assets/frame-BVWJ_ivi.js","/kube-test/play/assets/frameTime-Cj_LihFi.js","/kube-test/play/assets/gps-CdJJ24lq.css","/kube-test/play/assets/helpShowsEdit-Dy4cIZIK.js","/kube-test/play/assets/identity-C-wlmO54.js","/kube-test/play/assets/index-DQKP_PnQ.css","/kube-test/play/assets/index-bymBeIIL.js","/kube-test/play/assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff","/kube-test/play/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2","/kube-test/play/assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff","/kube-test/play/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2","/kube-test/play/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube-test/play/assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","/kube-test/play/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube-test/play/assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff","/kube-test/play/assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff","/kube-test/play/assets/keyHints-06D0FPgV.js","/kube-test/play/assets/keys-BMdKzqYR.js","/kube-test/play/assets/lang-DyXZ4AgC.js","/kube-test/play/assets/lantern-BWKWrAw5.js","/kube-test/play/assets/lazyDebug-t_Asd_f7.js","/kube-test/play/assets/leave-Cj-evHqB.js","/kube-test/play/assets/legacyLooks-6GNeMdkn.js","/kube-test/play/assets/listName-CrvBFvSE.js","/kube-test/play/assets/listen-pyZw7ec5.js","/kube-test/play/assets/lookColors-DPp3Z3Du.js","/kube-test/play/assets/looks-CSd6olQK.js","/kube-test/play/assets/marks-DhD57rME.js","/kube-test/play/assets/measure-DchQ6NL3.js","/kube-test/play/assets/messages.nb-BMDNYnGy.js","/kube-test/play/assets/migrations-CqLXANnM.js","/kube-test/play/assets/moveText-BJI-1Pr_.js","/kube-test/play/assets/name-DwzOVzEQ.js","/kube-test/play/assets/notation-CaTfMHiJ.js","/kube-test/play/assets/ocean-fKNgDhZU.js","/kube-test/play/assets/orientation-B-U0aCyU.js","/kube-test/play/assets/paint-D9E9aprt.js","/kube-test/play/assets/pending-DpidiNzq.js","/kube-test/play/assets/place-BwP5FIXz.js","/kube-test/play/assets/placeCache-B--XcW1Y.js","/kube-test/play/assets/plan-C3jIFBD1.js","/kube-test/play/assets/playPlan-CapbV7Bf.js","/kube-test/play/assets/precompile-DPZwKZPA.js","/kube-test/play/assets/prefs-DjBNJ4rd.js","/kube-test/play/assets/preload-helper-CrqkzOrV.js","/kube-test/play/assets/ranked-DAlcpVJa.css","/kube-test/play/assets/ranked-xrc3it1z.js","/kube-test/play/assets/rankedFlow-VnoZrUQp.js","/kube-test/play/assets/rankedSession-DuOeWdI6.js","/kube-test/play/assets/rankedTwo-BJK7GSKm.js","/kube-test/play/assets/react-CFYXFdqO.js","/kube-test/play/assets/realStart-Co9U_0LR.js","/kube-test/play/assets/recognize-CmBWoua2.js","/kube-test/play/assets/replay-ChvWIbxr.js","/kube-test/play/assets/replayDb-C6U2CxT7.js","/kube-test/play/assets/replayLog-P6fIxFcG.js","/kube-test/play/assets/replays-DXx5H7sn.js","/kube-test/play/assets/rolldown-runtime-XKyaHtl9.js","/kube-test/play/assets/roundFlow-FvlIobpJ.js","/kube-test/play/assets/roundMachine-BR9is1Y8.js","/kube-test/play/assets/roundView-qnM2sSqg.js","/kube-test/play/assets/rounds-Bk2NBpDt.js","/kube-test/play/assets/rules-DJUn4HCk.js","/kube-test/play/assets/rules2-D1EqYLSe.js","/kube-test/play/assets/scan-CCvwulkd.js","/kube-test/play/assets/scene-Dqmueb4n.js","/kube-test/play/assets/schibsted-grotesk-latin-500-normal-Ba39e-CX.woff","/kube-test/play/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube-test/play/assets/schibsted-grotesk-latin-600-normal-BieE9YjJ.woff","/kube-test/play/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube-test/play/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube-test/play/assets/schibsted-grotesk-latin-700-normal-Dz-okVa0.woff","/kube-test/play/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube-test/play/assets/schibsted-grotesk-latin-800-normal-Dl5-MP1T.woff","/kube-test/play/assets/schibsted-grotesk-latin-ext-500-normal-BjmYCtCC.woff","/kube-test/play/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-600-normal-DQsnXf5q.woff","/kube-test/play/assets/schibsted-grotesk-latin-ext-700-normal-DDW2aNyx.woff","/kube-test/play/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-800-normal-DS3YHxa9.woff","/kube-test/play/assets/scrambler-G0OaiABY.js","/kube-test/play/assets/scrambler.worker-BdiG_Bnn.js","/kube-test/play/assets/scrambles-ZaTfaPaa.js","/kube-test/play/assets/sea-CiXG2hjt.webp","/kube-test/play/assets/shareCard-BcHKR0vU.js","/kube-test/play/assets/shell-CJWZtMIw.js","/kube-test/play/assets/sky-DH0IOF_4.js","/kube-test/play/assets/slices-DZrzc4lX.js","/kube-test/play/assets/snapshot-BMwSW8DL.js","/kube-test/play/assets/soundKit-03-sSh2j.js","/kube-test/play/assets/soundProfiles-P1M56CQL.js","/kube-test/play/assets/stein-C2S5c6By.js","/kube-test/play/assets/stein-atlas-DIHe4h0B.webp","/kube-test/play/assets/stopt-CydflzMf.js","/kube-test/play/assets/store-BeMlcJmk.js","/kube-test/play/assets/studioRig-D3o7HlsV.js","/kube-test/play/assets/t-Qj5LWjtW.js","/kube-test/play/assets/terrain.worker-CqBzxqHc.js","/kube-test/play/assets/terrainCache-us76TUyH.js","/kube-test/play/assets/text-BCK7wiZu.js","/kube-test/play/assets/text-smUeHjRy.js","/kube-test/play/assets/three-DU1byTKr.js","/kube-test/play/assets/tokens-CVRN3UQW.js","/kube-test/play/assets/version-DUU5KDjK.js","/kube-test/play/assets/viewControl-BrdgU0HZ.js","/kube-test/play/assets/wipeFlow-CzchPif-.js","/kube-test/play/assets/wiping-C43ZGAKh.js","/kube-test/play/assets/worldHint-_vQIgNxi.js","/kube-test/play/assets/worldModel-DaMao3vS.js","/kube-test/play/assets/worldNav-BrNg6NAL.js","/kube-test/play/icons/apple-touch-icon.png","/kube-test/play/icons/favicon-32.png","/kube-test/play/icons/favicon-64.png","/kube-test/play/icons/icon-1024.png","/kube-test/play/icons/icon-192.png","/kube-test/play/icons/icon-512.png","/kube-test/play/icons/maskable-192.png","/kube-test/play/icons/maskable-512.png","/kube-test/play/icons/monochrome-432.png","/kube-test/play/index.html","/kube-test/play/leaderboard-rules.html","/kube-test/play/lisenser.txt","/kube-test/play/manifest.webmanifest","/kube-test/play/privacy.html","/kube-test/play/screenshots/bred.jpg","/kube-test/play/screenshots/telefon.jpg","/kube-test/play/splash/splash-1125x2436.png","/kube-test/play/splash/splash-1170x2532.png","/kube-test/play/splash/splash-1179x2556.png","/kube-test/play/splash/splash-1206x2622.png","/kube-test/play/splash/splash-1284x2778.png","/kube-test/play/splash/splash-1290x2796.png","/kube-test/play/splash/splash-1320x2868.png","/kube-test/play/splash/splash-750x1334.png","/kube-test/play/splash/splash-828x1792.png"]);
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
  // Forsiden vil vise appen i rammen og spør den nye versjonen som venter, om den kan ta over nå (landing/index.html, nyesteIRammen; Wing 06.12).
  // Den tar over bare når ingen side under BASE er åpen: da lastes ingen annen fane på nytt, og ingen gammel side mister filene sine. Ellers venter forsiden.
  if (event.data === 'ramme' && event.ports && event.ports[0]) {
    const port = event.ports[0];
    // Er denne versjonen den som venter? self.serviceWorker finnes i nyere nettlesere; ellers sendes meldingen bare til reg.waiting (forsiden), så en ventende finnes.
    const venter = self.serviceWorker ? self.serviceWorker.state === 'installed' : !!self.registration.waiting;
    event.waitUntil(
      self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
        const apper = list.filter((c) => { try { return new URL(c.url).pathname.startsWith(BASE); } catch (e) { return false; } }).length;
        if (!venter) return void port.postMessage('ikke-ventende');
        if (apper > 0) return void port.postMessage('opptatt');
        self.skipWaiting();
        port.postMessage('tar-over');
      }),
    );
  }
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
