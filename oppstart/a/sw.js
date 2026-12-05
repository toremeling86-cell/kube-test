/* Kube – service worker, versjon 99da89f82a66 */
const BASE = "/kube-test/oppstart/a/";
// Navnet inneholder stien, så flere apper på samme domene (for eksempel github.io) ikke rydder hverandres lager.
const PREFIX = 'kube:' + BASE + ':';
const CACHE = PREFIX + '99da89f82a66';
const FILES = ["/kube-test/oppstart/a/index.html","/kube-test/oppstart/a/manifest.webmanifest","/kube-test/oppstart/a/icons/icon-192.png","/kube-test/oppstart/a/icons/maskable-192.png","/kube-test/oppstart/a/icons/apple-touch-icon.png","/kube-test/oppstart/a/icons/favicon-32.png","/kube-test/oppstart/a/assets/AboutSheet-CBtFlSfO.js","/kube-test/oppstart/a/assets/actions-CljpJ8q4.js","/kube-test/oppstart/a/assets/bandRoom-B21mSqgy.js","/kube-test/oppstart/a/assets/bests-gv7TULqf.js","/kube-test/oppstart/a/assets/board-CM6db2a0.js","/kube-test/oppstart/a/assets/cheat-D9yFaCLB.css","/kube-test/oppstart/a/assets/clouds-C5OtG5hg.webp","/kube-test/oppstart/a/assets/cockpit-29RA0TnQ.css","/kube-test/oppstart/a/assets/cockpit-CRCMgvWE.js","/kube-test/oppstart/a/assets/contract-DfVUIiPb.js","/kube-test/oppstart/a/assets/controls-DY8IjTa0.js","/kube-test/oppstart/a/assets/core-6Fox2abY.js","/kube-test/oppstart/a/assets/cube-iSAOp81T.js","/kube-test/oppstart/a/assets/debug-CKJpNOfX.js","/kube-test/oppstart/a/assets/download-CmO0QBqH.js","/kube-test/oppstart/a/assets/duel-CuuhWITX.css","/kube-test/oppstart/a/assets/DuelLayers-CVuHxzuN.js","/kube-test/oppstart/a/assets/earth-CvNxVQs_.webp","/kube-test/oppstart/a/assets/earth-D81rt3mZ.js","/kube-test/oppstart/a/assets/earthDownload-BEDXhwY6.js","/kube-test/oppstart/a/assets/earthLevels-DTsBNkMT.js","/kube-test/oppstart/a/assets/earthTextures-CKFAqnuo.js","/kube-test/oppstart/a/assets/environment-BY3a20gl.js","/kube-test/oppstart/a/assets/facelets-Cz6QXO3t.js","/kube-test/oppstart/a/assets/FailedBody-DAdXTMsL.js","/kube-test/oppstart/a/assets/features-DPwMmuB2.js","/kube-test/oppstart/a/assets/FeedbackSheet-DkOSuITO.js","/kube-test/oppstart/a/assets/follow-BWwQx91i.js","/kube-test/oppstart/a/assets/forest-B4BNSzeK.js","/kube-test/oppstart/a/assets/format-CjUCOIHT.js","/kube-test/oppstart/a/assets/frame-BVWJ_ivi.js","/kube-test/oppstart/a/assets/gps-CdJJ24lq.css","/kube-test/oppstart/a/assets/GpsScreen-BUGW24QE.js","/kube-test/oppstart/a/assets/GpsScreen-DtP78DDB.css","/kube-test/oppstart/a/assets/GuideCheck-hgsTWixe.js","/kube-test/oppstart/a/assets/helpShowsEdit-sLq18OXS.js","/kube-test/oppstart/a/assets/identity-C-wlmO54.js","/kube-test/oppstart/a/assets/index-CkDNnYCc.js","/kube-test/oppstart/a/assets/index-iNYGoBd4.css","/kube-test/oppstart/a/assets/inlineFake-BqdXnqu8.js","/kube-test/oppstart/a/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube-test/oppstart/a/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube-test/oppstart/a/assets/JoinScreen-DyuqVlL4.js","/kube-test/oppstart/a/assets/keyHints-06D0FPgV.js","/kube-test/oppstart/a/assets/keys-BMdKzqYR.js","/kube-test/oppstart/a/assets/KTX2Loader-DPFYyMVZ.js","/kube-test/oppstart/a/assets/lang-DyXZ4AgC.js","/kube-test/oppstart/a/assets/leave-CD4unUnz.js","/kube-test/oppstart/a/assets/listName-CgD0WKqT.js","/kube-test/oppstart/a/assets/marks-DhD57rME.js","/kube-test/oppstart/a/assets/messages.nb-L3ilIEBD.js","/kube-test/oppstart/a/assets/migrations-GyIKsqe5.js","/kube-test/oppstart/a/assets/MovePad-D300Ka5Z.js","/kube-test/oppstart/a/assets/MovePad-q7KtqyIy.css","/kube-test/oppstart/a/assets/MoveSigns-BSx5_hy0.js","/kube-test/oppstart/a/assets/moveText-BJI-1Pr_.js","/kube-test/oppstart/a/assets/MyReplay-q_uKRwaz.js","/kube-test/oppstart/a/assets/name-wsikKE0_.js","/kube-test/oppstart/a/assets/notation-CaTfMHiJ.js","/kube-test/oppstart/a/assets/ocean-Ha5HiLlc.js","/kube-test/oppstart/a/assets/orientation-Be_D1Qwf.js","/kube-test/oppstart/a/assets/paint-DxeTpyhk.js","/kube-test/oppstart/a/assets/pending-CydJ6hDk.js","/kube-test/oppstart/a/assets/place-BwP5FIXz.js","/kube-test/oppstart/a/assets/placeCache-BhM6CquS.js","/kube-test/oppstart/a/assets/plan-C3jIFBD1.js","/kube-test/oppstart/a/assets/PlayHelpRow-CPhySIal.js","/kube-test/oppstart/a/assets/playPlan-CapbV7Bf.js","/kube-test/oppstart/a/assets/prefs-DjBNJ4rd.js","/kube-test/oppstart/a/assets/preload-helper-CBDSi3aY.js","/kube-test/oppstart/a/assets/random-UAc98jV9.js","/kube-test/oppstart/a/assets/ranked-B9k0c_cG.css","/kube-test/oppstart/a/assets/ranked-cT6_utol.js","/kube-test/oppstart/a/assets/rankedFlow-sszKhTHE.js","/kube-test/oppstart/a/assets/RankedScreen-BxYAI_no.js","/kube-test/oppstart/a/assets/rankedSession-C4qdA8qq.js","/kube-test/oppstart/a/assets/rankedTwo-D6heIfVs.js","/kube-test/oppstart/a/assets/react-CFYXFdqO.js","/kube-test/oppstart/a/assets/realStart-C8E-KoAC.js","/kube-test/oppstart/a/assets/Recipe-Cg5EKCsa.js","/kube-test/oppstart/a/assets/recognize-CmBWoua2.js","/kube-test/oppstart/a/assets/replay-CcrB-PJO.js","/kube-test/oppstart/a/assets/replayDb-C6U2CxT7.js","/kube-test/oppstart/a/assets/replayLog-BzgxA7Vb.js","/kube-test/oppstart/a/assets/replays-CUvCN1tO.js","/kube-test/oppstart/a/assets/rolldown-runtime-XKyaHtl9.js","/kube-test/oppstart/a/assets/round-Ibb8SZtS.js","/kube-test/oppstart/a/assets/roundFlow-Wz3limTh.js","/kube-test/oppstart/a/assets/roundMachine-CM3jShvp.js","/kube-test/oppstart/a/assets/rounds-Bk2NBpDt.js","/kube-test/oppstart/a/assets/RoundScreen-9_J3ix6E.js","/kube-test/oppstart/a/assets/RoundScreen-COT7dNDO.css","/kube-test/oppstart/a/assets/roundView-Ds8fiXW7.js","/kube-test/oppstart/a/assets/rules-CrITLKl4.js","/kube-test/oppstart/a/assets/rules2-CUzebNiQ.js","/kube-test/oppstart/a/assets/Say-DHM2vnYT.js","/kube-test/oppstart/a/assets/scan-CCvwulkd.js","/kube-test/oppstart/a/assets/ScanExperience-BL6-OVsS.js","/kube-test/oppstart/a/assets/ScanScreen-DAgNkCq3.js","/kube-test/oppstart/a/assets/ScanScreen-Db4HH_G0.css","/kube-test/oppstart/a/assets/scene-CdRWQUjP.js","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube-test/oppstart/a/assets/scrambler-CDzgbGhJ.js","/kube-test/oppstart/a/assets/scrambler.worker-BdiG_Bnn.js","/kube-test/oppstart/a/assets/scrambles-CrqoVZ9q.js","/kube-test/oppstart/a/assets/ScrambleSheet-B791fYsM.js","/kube-test/oppstart/a/assets/ScramblesSheet-CEtdO6OZ.js","/kube-test/oppstart/a/assets/ScrambleSteps-6jyJVimS.css","/kube-test/oppstart/a/assets/ScrambleSteps-BeBN4-N6.js","/kube-test/oppstart/a/assets/ScrambleView-C7JgwWp8.js","/kube-test/oppstart/a/assets/sea-CiXG2hjt.webp","/kube-test/oppstart/a/assets/SettingsSheet-C7BA-Hwd.js","/kube-test/oppstart/a/assets/shareCard-D5bkI-ck.js","/kube-test/oppstart/a/assets/ShareSheet-D8Kbp4C2.js","/kube-test/oppstart/a/assets/ShareSheet-D_a5F9BZ.css","/kube-test/oppstart/a/assets/Sheets-h6Iga2st.js","/kube-test/oppstart/a/assets/shell-CJWZtMIw.js","/kube-test/oppstart/a/assets/sky-CqXenjfV.js","/kube-test/oppstart/a/assets/SkyRecords-1QKbmeJq.js","/kube-test/oppstart/a/assets/SkyRecords-t2M3zUE3.css","/kube-test/oppstart/a/assets/slices-DZrzc4lX.js","/kube-test/oppstart/a/assets/SmartCubeMount-CsgXYkoK.js","/kube-test/oppstart/a/assets/SmartCubeMount-DNSu9C-J.css","/kube-test/oppstart/a/assets/SmartOffer-Bg5MZJkP.css","/kube-test/oppstart/a/assets/SmartOffer-WExolImD.js","/kube-test/oppstart/a/assets/snapshot-BUcLsa4q.js","/kube-test/oppstart/a/assets/SolveSheet-CjqZrw3u.js","/kube-test/oppstart/a/assets/store-BUzjzpv-.js","/kube-test/oppstart/a/assets/t-CJG1qe7y.js","/kube-test/oppstart/a/assets/terrain.worker-CqBzxqHc.js","/kube-test/oppstart/a/assets/terrainCache-us76TUyH.js","/kube-test/oppstart/a/assets/text-BCK7wiZu.js","/kube-test/oppstart/a/assets/text-C07tMo_f.js","/kube-test/oppstart/a/assets/three-DTSqHtj7.js","/kube-test/oppstart/a/assets/tokens-CVRN3UQW.js","/kube-test/oppstart/a/assets/version-BZL_7KkX.js","/kube-test/oppstart/a/assets/viewControl-DJmfO3Ei.js","/kube-test/oppstart/a/assets/WatchLayer-D-2zwwoR.css","/kube-test/oppstart/a/assets/WatchLayer-DIJ_8k1A.js","/kube-test/oppstart/a/assets/week-CFQCvZeT.js","/kube-test/oppstart/a/assets/wipeFlow-plvYNBK-.js","/kube-test/oppstart/a/assets/wiping-C43ZGAKh.js","/kube-test/oppstart/a/assets/World-CFQDi9np.js","/kube-test/oppstart/a/assets/World-zOsguwo0.css","/kube-test/oppstart/a/assets/worldHint-_vQIgNxi.js","/kube-test/oppstart/a/assets/WorldLeagues-C0wej4nd.css","/kube-test/oppstart/a/assets/WorldLeagues-DFas3ByN.js","/kube-test/oppstart/a/assets/WorldLink-D0aHI_Bp.js","/kube-test/oppstart/a/assets/worldModel-BeIG1umC.js","/kube-test/oppstart/a/assets/worldNav-B08m4eHn.js","/kube-test/oppstart/a/assets/WorldWatch-43bAp67C.js","/kube-test/oppstart/a/icons/monochrome-432.png","/kube-test/oppstart/a/leaderboard-rules.html","/kube-test/oppstart/a/privacy.html"];
// Sidene i bygget som ikke er appen (for eksempel personvern.html eller lisenser.txt), som stier i adressen.
const PAGES = ["/kube-test/oppstart/a/leaderboard-rules.html","/kube-test/oppstart/a/lisenser.txt","/kube-test/oppstart/a/privacy.html"];
const ENTRY = "/kube-test/oppstart/a/assets/index-CkDNnYCc.js";
// Alle filene i bygget (uten steder/, som har sitt eget lager), som stier i adressen. Bare disse svarer service workeren på fra lageret, og bare disse lagres.
const KNOWN = new Set(["/kube-test/oppstart/a/assets/AboutSheet-CBtFlSfO.js","/kube-test/oppstart/a/assets/DuelLayers-CVuHxzuN.js","/kube-test/oppstart/a/assets/FailedBody-DAdXTMsL.js","/kube-test/oppstart/a/assets/FeedbackSheet-DkOSuITO.js","/kube-test/oppstart/a/assets/GpsScreen-BUGW24QE.js","/kube-test/oppstart/a/assets/GpsScreen-DtP78DDB.css","/kube-test/oppstart/a/assets/GuideCheck-hgsTWixe.js","/kube-test/oppstart/a/assets/JoinScreen-DyuqVlL4.js","/kube-test/oppstart/a/assets/KTX2Loader-DPFYyMVZ.js","/kube-test/oppstart/a/assets/MovePad-D300Ka5Z.js","/kube-test/oppstart/a/assets/MovePad-q7KtqyIy.css","/kube-test/oppstart/a/assets/MoveSigns-BSx5_hy0.js","/kube-test/oppstart/a/assets/MyReplay-q_uKRwaz.js","/kube-test/oppstart/a/assets/PlayHelpRow-CPhySIal.js","/kube-test/oppstart/a/assets/RankedScreen-BxYAI_no.js","/kube-test/oppstart/a/assets/Recipe-Cg5EKCsa.js","/kube-test/oppstart/a/assets/RoundScreen-9_J3ix6E.js","/kube-test/oppstart/a/assets/RoundScreen-COT7dNDO.css","/kube-test/oppstart/a/assets/Say-DHM2vnYT.js","/kube-test/oppstart/a/assets/ScanExperience-BL6-OVsS.js","/kube-test/oppstart/a/assets/ScanScreen-DAgNkCq3.js","/kube-test/oppstart/a/assets/ScanScreen-Db4HH_G0.css","/kube-test/oppstart/a/assets/ScrambleSheet-B791fYsM.js","/kube-test/oppstart/a/assets/ScrambleSteps-6jyJVimS.css","/kube-test/oppstart/a/assets/ScrambleSteps-BeBN4-N6.js","/kube-test/oppstart/a/assets/ScrambleView-C7JgwWp8.js","/kube-test/oppstart/a/assets/ScramblesSheet-CEtdO6OZ.js","/kube-test/oppstart/a/assets/SettingsSheet-C7BA-Hwd.js","/kube-test/oppstart/a/assets/ShareSheet-D8Kbp4C2.js","/kube-test/oppstart/a/assets/ShareSheet-D_a5F9BZ.css","/kube-test/oppstart/a/assets/Sheets-h6Iga2st.js","/kube-test/oppstart/a/assets/SkyRecords-1QKbmeJq.js","/kube-test/oppstart/a/assets/SkyRecords-t2M3zUE3.css","/kube-test/oppstart/a/assets/SmartCubeMount-CsgXYkoK.js","/kube-test/oppstart/a/assets/SmartCubeMount-DNSu9C-J.css","/kube-test/oppstart/a/assets/SmartOffer-Bg5MZJkP.css","/kube-test/oppstart/a/assets/SmartOffer-WExolImD.js","/kube-test/oppstart/a/assets/SolveSheet-CjqZrw3u.js","/kube-test/oppstart/a/assets/WatchLayer-D-2zwwoR.css","/kube-test/oppstart/a/assets/WatchLayer-DIJ_8k1A.js","/kube-test/oppstart/a/assets/World-CFQDi9np.js","/kube-test/oppstart/a/assets/World-zOsguwo0.css","/kube-test/oppstart/a/assets/WorldLeagues-C0wej4nd.css","/kube-test/oppstart/a/assets/WorldLeagues-DFas3ByN.js","/kube-test/oppstart/a/assets/WorldLink-D0aHI_Bp.js","/kube-test/oppstart/a/assets/WorldWatch-43bAp67C.js","/kube-test/oppstart/a/assets/actions-CljpJ8q4.js","/kube-test/oppstart/a/assets/bandRoom-B21mSqgy.js","/kube-test/oppstart/a/assets/bests-gv7TULqf.js","/kube-test/oppstart/a/assets/board-CM6db2a0.js","/kube-test/oppstart/a/assets/cheat-D9yFaCLB.css","/kube-test/oppstart/a/assets/clouds-C5OtG5hg.webp","/kube-test/oppstart/a/assets/cockpit-29RA0TnQ.css","/kube-test/oppstart/a/assets/cockpit-CRCMgvWE.js","/kube-test/oppstart/a/assets/contract-DfVUIiPb.js","/kube-test/oppstart/a/assets/controls-DY8IjTa0.js","/kube-test/oppstart/a/assets/core-6Fox2abY.js","/kube-test/oppstart/a/assets/cube-iSAOp81T.js","/kube-test/oppstart/a/assets/debug-CKJpNOfX.js","/kube-test/oppstart/a/assets/download-CmO0QBqH.js","/kube-test/oppstart/a/assets/duel-CuuhWITX.css","/kube-test/oppstart/a/assets/earth-CvNxVQs_.webp","/kube-test/oppstart/a/assets/earth-D81rt3mZ.js","/kube-test/oppstart/a/assets/earthDownload-BEDXhwY6.js","/kube-test/oppstart/a/assets/earthLevels-DTsBNkMT.js","/kube-test/oppstart/a/assets/earthTextures-CKFAqnuo.js","/kube-test/oppstart/a/assets/environment-BY3a20gl.js","/kube-test/oppstart/a/assets/facelets-Cz6QXO3t.js","/kube-test/oppstart/a/assets/features-DPwMmuB2.js","/kube-test/oppstart/a/assets/follow-BWwQx91i.js","/kube-test/oppstart/a/assets/forest-B4BNSzeK.js","/kube-test/oppstart/a/assets/format-CjUCOIHT.js","/kube-test/oppstart/a/assets/frame-BVWJ_ivi.js","/kube-test/oppstart/a/assets/gps-CdJJ24lq.css","/kube-test/oppstart/a/assets/helpShowsEdit-sLq18OXS.js","/kube-test/oppstart/a/assets/identity-C-wlmO54.js","/kube-test/oppstart/a/assets/index-CkDNnYCc.js","/kube-test/oppstart/a/assets/index-iNYGoBd4.css","/kube-test/oppstart/a/assets/inlineFake-BqdXnqu8.js","/kube-test/oppstart/a/assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff","/kube-test/oppstart/a/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2","/kube-test/oppstart/a/assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff","/kube-test/oppstart/a/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2","/kube-test/oppstart/a/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube-test/oppstart/a/assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","/kube-test/oppstart/a/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube-test/oppstart/a/assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff","/kube-test/oppstart/a/assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff","/kube-test/oppstart/a/assets/keyHints-06D0FPgV.js","/kube-test/oppstart/a/assets/keys-BMdKzqYR.js","/kube-test/oppstart/a/assets/lang-DyXZ4AgC.js","/kube-test/oppstart/a/assets/leave-CD4unUnz.js","/kube-test/oppstart/a/assets/listName-CgD0WKqT.js","/kube-test/oppstart/a/assets/marks-DhD57rME.js","/kube-test/oppstart/a/assets/messages.nb-L3ilIEBD.js","/kube-test/oppstart/a/assets/migrations-GyIKsqe5.js","/kube-test/oppstart/a/assets/moveText-BJI-1Pr_.js","/kube-test/oppstart/a/assets/name-wsikKE0_.js","/kube-test/oppstart/a/assets/notation-CaTfMHiJ.js","/kube-test/oppstart/a/assets/ocean-Ha5HiLlc.js","/kube-test/oppstart/a/assets/orientation-Be_D1Qwf.js","/kube-test/oppstart/a/assets/paint-DxeTpyhk.js","/kube-test/oppstart/a/assets/pending-CydJ6hDk.js","/kube-test/oppstart/a/assets/place-BwP5FIXz.js","/kube-test/oppstart/a/assets/placeCache-BhM6CquS.js","/kube-test/oppstart/a/assets/plan-C3jIFBD1.js","/kube-test/oppstart/a/assets/playPlan-CapbV7Bf.js","/kube-test/oppstart/a/assets/prefs-DjBNJ4rd.js","/kube-test/oppstart/a/assets/preload-helper-CBDSi3aY.js","/kube-test/oppstart/a/assets/random-UAc98jV9.js","/kube-test/oppstart/a/assets/ranked-B9k0c_cG.css","/kube-test/oppstart/a/assets/ranked-cT6_utol.js","/kube-test/oppstart/a/assets/rankedFlow-sszKhTHE.js","/kube-test/oppstart/a/assets/rankedSession-C4qdA8qq.js","/kube-test/oppstart/a/assets/rankedTwo-D6heIfVs.js","/kube-test/oppstart/a/assets/react-CFYXFdqO.js","/kube-test/oppstart/a/assets/realStart-C8E-KoAC.js","/kube-test/oppstart/a/assets/recognize-CmBWoua2.js","/kube-test/oppstart/a/assets/replay-CcrB-PJO.js","/kube-test/oppstart/a/assets/replayDb-C6U2CxT7.js","/kube-test/oppstart/a/assets/replayLog-BzgxA7Vb.js","/kube-test/oppstart/a/assets/replays-CUvCN1tO.js","/kube-test/oppstart/a/assets/rolldown-runtime-XKyaHtl9.js","/kube-test/oppstart/a/assets/round-Ibb8SZtS.js","/kube-test/oppstart/a/assets/roundFlow-Wz3limTh.js","/kube-test/oppstart/a/assets/roundMachine-CM3jShvp.js","/kube-test/oppstart/a/assets/roundView-Ds8fiXW7.js","/kube-test/oppstart/a/assets/rounds-Bk2NBpDt.js","/kube-test/oppstart/a/assets/rules-CrITLKl4.js","/kube-test/oppstart/a/assets/rules2-CUzebNiQ.js","/kube-test/oppstart/a/assets/scan-CCvwulkd.js","/kube-test/oppstart/a/assets/scene-CdRWQUjP.js","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-500-normal-Ba39e-CX.woff","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-600-normal-BieE9YjJ.woff","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-700-normal-Dz-okVa0.woff","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-800-normal-Dl5-MP1T.woff","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-ext-500-normal-BjmYCtCC.woff","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-ext-600-normal-DQsnXf5q.woff","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-ext-700-normal-DDW2aNyx.woff","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube-test/oppstart/a/assets/schibsted-grotesk-latin-ext-800-normal-DS3YHxa9.woff","/kube-test/oppstart/a/assets/scrambler-CDzgbGhJ.js","/kube-test/oppstart/a/assets/scrambler.worker-BdiG_Bnn.js","/kube-test/oppstart/a/assets/scrambles-CrqoVZ9q.js","/kube-test/oppstart/a/assets/sea-CiXG2hjt.webp","/kube-test/oppstart/a/assets/shareCard-D5bkI-ck.js","/kube-test/oppstart/a/assets/shell-CJWZtMIw.js","/kube-test/oppstart/a/assets/sky-CqXenjfV.js","/kube-test/oppstart/a/assets/slices-DZrzc4lX.js","/kube-test/oppstart/a/assets/snapshot-BUcLsa4q.js","/kube-test/oppstart/a/assets/store-BUzjzpv-.js","/kube-test/oppstart/a/assets/t-CJG1qe7y.js","/kube-test/oppstart/a/assets/terrain.worker-CqBzxqHc.js","/kube-test/oppstart/a/assets/terrainCache-us76TUyH.js","/kube-test/oppstart/a/assets/text-BCK7wiZu.js","/kube-test/oppstart/a/assets/text-C07tMo_f.js","/kube-test/oppstart/a/assets/three-DTSqHtj7.js","/kube-test/oppstart/a/assets/tokens-CVRN3UQW.js","/kube-test/oppstart/a/assets/version-BZL_7KkX.js","/kube-test/oppstart/a/assets/viewControl-DJmfO3Ei.js","/kube-test/oppstart/a/assets/week-CFQCvZeT.js","/kube-test/oppstart/a/assets/wipeFlow-plvYNBK-.js","/kube-test/oppstart/a/assets/wiping-C43ZGAKh.js","/kube-test/oppstart/a/assets/worldHint-_vQIgNxi.js","/kube-test/oppstart/a/assets/worldModel-BeIG1umC.js","/kube-test/oppstart/a/assets/worldNav-B08m4eHn.js","/kube-test/oppstart/a/icons/apple-touch-icon.png","/kube-test/oppstart/a/icons/favicon-32.png","/kube-test/oppstart/a/icons/favicon-64.png","/kube-test/oppstart/a/icons/icon-1024.png","/kube-test/oppstart/a/icons/icon-192.png","/kube-test/oppstart/a/icons/icon-512.png","/kube-test/oppstart/a/icons/maskable-192.png","/kube-test/oppstart/a/icons/maskable-512.png","/kube-test/oppstart/a/icons/monochrome-432.png","/kube-test/oppstart/a/index.html","/kube-test/oppstart/a/leaderboard-rules.html","/kube-test/oppstart/a/lisenser.txt","/kube-test/oppstart/a/manifest.webmanifest","/kube-test/oppstart/a/privacy.html","/kube-test/oppstart/a/screenshots/bred.jpg","/kube-test/oppstart/a/screenshots/telefon.jpg","/kube-test/oppstart/a/splash/splash-1125x2436.png","/kube-test/oppstart/a/splash/splash-1170x2532.png","/kube-test/oppstart/a/splash/splash-1179x2556.png","/kube-test/oppstart/a/splash/splash-1206x2622.png","/kube-test/oppstart/a/splash/splash-1284x2778.png","/kube-test/oppstart/a/splash/splash-1290x2796.png","/kube-test/oppstart/a/splash/splash-1320x2868.png","/kube-test/oppstart/a/splash/splash-750x1334.png","/kube-test/oppstart/a/splash/splash-828x1792.png"]);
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
    event.respondWith(caches.match(BASE + 'index.html', { cacheName: CACHE }).then((hit) => hit || fetch(req)));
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
