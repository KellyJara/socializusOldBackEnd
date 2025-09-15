bil@bil-Dev:~$ cd /home/bil/Projects/2025-socializus/frontendweb
bil@bil-Dev:~/Projects/2025-socializus/frontendweb$ npm run web

> frontendweb@5.0.0 web
> rimraf .cache && webpack serve --config webpack.config.js --mode development

<i> [webpack-dev-server] [HPM] Proxy created: /api/places  -> http://localhost:3000
<i> [webpack-dev-server] Project is running at:
<i> [webpack-dev-server] Loopback: http://localhost:8080/
<i> [webpack-dev-server] On Your Network (IPv4): http://192.168.10.106:8080/
<i> [webpack-dev-server] On Your Network (IPv6): http://[fe80::d4da:da1f:e648:c3a7]:8080/
<i> [webpack-dev-server] Content not from webpack is served from '/home/bil/Projects/2025-socializus/frontendweb/public' directory
<i> [webpack-dev-server] 404s will fallback to '/index.html'
Error parsing bundle asset "/home/bil/Projects/2025-socializus/frontendweb/web-build/main.6bb8ca9671146262851f.js": no such file
Error parsing bundle asset "/home/bil/Projects/2025-socializus/frontendweb/web-build/vendors-node_modules_babel_runtime_helpers_asyncToGenerator_js-node_modules_googlemaps_marker-1e4897.84adb7ada94bd9e7e899.js": no such file

No bundles were parsed. Analyzer will show only original module sizes from stats file.

Webpack Bundle Analyzer saved report to /home/bil/Projects/2025-socializus/frontendweb/web-build/report.html
assets by chunk 1.37 MiB (auxiliary name: main)
  assets by path assets/images/*.jpg 335 KiB 13 assets
  assets by path assets/images/*.png 308 KiB 7 assets
  assets by path assets/images/*.gif 764 KiB
    asset assets/images/SettingsGif.gif 551 KiB [emitted] [from: src/assets/Images/General/SettingsGif.gif] (auxiliary name: main)
    asset assets/images/SettingsAnimated.gif 212 KiB [emitted] [from: ../frontendmobile/src/assets/Images/General/SettingsAnimated.gif] (auxiliary name: main)
assets by chunk 1010 bytes (auxiliary id hint: vendors)
  asset assets/images/back-icon-mask.png 439 bytes [emitted] [from: node_modules/@react-navigation/elements/lib/module/assets/back-icon-mask.png] (auxiliary id hint: vendors)
  asset assets/images/back-chevron.png 362 bytes [emitted] [from: node_modules/react-native-paper/lib/module/assets/back-chevron.png] (auxiliary id hint: vendors)
  asset assets/images/back-icon.png 213 bytes [emitted] [from: node_modules/@react-navigation/elements/lib/module/assets/back-icon.png] (auxiliary id hint: vendors)
assets by path *.js 19.1 MiB
  asset main.6bb8ca9671146262851f.js 12.9 MiB [emitted] [immutable] (name: main) 1 related asset
  asset vendors-node_modules_babel_runtime_helpers_asyncToGenerator_js-node_modules_googlemaps_marker-1e4897.84adb7ada94bd9e7e899.js 6.21 MiB [emitted] [immutable] (id hint: vendors) 1 related asset
asset index.html 901 bytes [emitted]
Entrypoint main 19.1 MiB (15 MiB) = vendors-node_modules_babel_runtime_helpers_asyncToGenerator_js-node_modules_googlemaps_marker-1e4897.84adb7ada94bd9e7e899.js 6.21 MiB main.6bb8ca9671146262851f.js 12.9 MiB 27 auxiliary assets
cached modules 15.7 MiB (javascript) 1.37 MiB (asset) [cached] 2319 modules
runtime modules 28.6 KiB 15 modules

WARNING in ./node_modules/react-native-web/dist/exports/findNodeHandle/index.js 20:11-22
export 'findDOMNode' (imported as 'findDOMNode') was not found in 'react-dom' (possible exports: __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, createPortal, flushSync, preconnect, prefetchDNS, preinit, preinitModule, preload, preloadModule, requestFormReset, unstable_batchedUpdates, useFormState, useFormStatus, version)
 @ ./node_modules/react-native-web/dist/index.js 2:0-69 2:0-69
 @ ./index.web.js 1:131-154

WARNING in ./node_modules/react-native-web/dist/exports/render/index.js 26:2-18
export 'hydrate' (imported as 'domLegacyHydrate') was not found in 'react-dom' (possible exports: __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, createPortal, flushSync, preconnect, prefetchDNS, preinit, preinitModule, preload, preloadModule, requestFormReset, unstable_batchedUpdates, useFormState, useFormStatus, version)
 @ ./node_modules/react-native-web/dist/index.js 4:0-53 4:0-53
 @ ./index.web.js 1:131-154

WARNING in ./node_modules/react-native-web/dist/exports/render/index.js 35:2-17
export 'render' (imported as 'domLegacyRender') was not found in 'react-dom' (possible exports: __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, createPortal, flushSync, preconnect, prefetchDNS, preinit, preinitModule, preload, preloadModule, requestFormReset, unstable_batchedUpdates, useFormState, useFormStatus, version)
 @ ./node_modules/react-native-web/dist/index.js 4:0-53 4:0-53
 @ ./index.web.js 1:131-154

WARNING in ./node_modules/react-native-web/dist/exports/unmountComponentAtNode/index.js 11:15-37
export 'unmountComponentAtNode' (imported as 'unmountComponentAtNode') was not found in 'react-dom' (possible exports: __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, createPortal, flushSync, preconnect, prefetchDNS, preinit, preinitModule, preload, preloadModule, requestFormReset, unstable_batchedUpdates, useFormState, useFormStatus, version)
 @ ./node_modules/react-native-web/dist/index.js 5:0-85 5:0-85
 @ ./index.web.js 1:131-154

webpack 5.98.0 compiled with 4 warnings in 1249 ms
Type-checking in progress...
Error parsing bundle asset "/home/bil/Projects/2025-socializus/frontendweb/web-build/main.30c8b464f36bbe84094b.js": no such file
Error parsing bundle asset "/home/bil/Projects/2025-socializus/frontendweb/web-build/vendors-node_modules_babel_runtime_helpers_asyncToGenerator_js-node_modules_googlemaps_marker-1e4897.84adb7ada94bd9e7e899.js": no such file
Error parsing bundle asset "/home/bil/Projects/2025-socializus/frontendweb/web-build/main.b6fb29c2520261a345fc.hot-update.js": no such file

No bundles were parsed. Analyzer will show only original module sizes from stats file.

Webpack Bundle Analyzer saved report to /home/bil/Projects/2025-socializus/frontendweb/web-build/report.html
assets by status 7.59 MiB [cached] 26 assets
assets by status 12.9 MiB [emitted]
  assets by path *.js 12.9 MiB
    asset main.30c8b464f36bbe84094b.js 12.9 MiB [emitted] [immutable] (name: main) 1 related asset
    asset main.b6fb29c2520261a345fc.hot-update.js 356 bytes [emitted] [immutable] [hmr] (name: main) 1 related asset
  asset index.html 901 bytes [emitted]
  asset main.b6fb29c2520261a345fc.hot-update.json 28 bytes [emitted] [immutable] [hmr]
Entrypoint main 19.1 MiB (15 MiB) = vendors-node_modules_babel_runtime_helpers_asyncToGenerator_js-node_modules_googlemaps_marker-1e4897.84adb7ada94bd9e7e899.js 6.21 MiB main.30c8b464f36bbe84094b.js 12.9 MiB main.b6fb29c2520261a345fc.hot-update.js 356 bytes 28 auxiliary assets
cached modules 15.7 MiB (javascript) 1.37 MiB (asset) [cached] 2319 modules
runtime modules 28.6 KiB 15 modules

WARNING in ./node_modules/react-native-web/dist/exports/findNodeHandle/index.js 20:11-22
export 'findDOMNode' (imported as 'findDOMNode') was not found in 'react-dom' (possible exports: __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, createPortal, flushSync, preconnect, prefetchDNS, preinit, preinitModule, preload, preloadModule, requestFormReset, unstable_batchedUpdates, useFormState, useFormStatus, version)
 @ ./node_modules/react-native-web/dist/index.js 2:0-69 2:0-69
 @ ./index.web.js 1:131-154

WARNING in ./node_modules/react-native-web/dist/exports/render/index.js 26:2-18
export 'hydrate' (imported as 'domLegacyHydrate') was not found in 'react-dom' (possible exports: __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, createPortal, flushSync, preconnect, prefetchDNS, preinit, preinitModule, preload, preloadModule, requestFormReset, unstable_batchedUpdates, useFormState, useFormStatus, version)
 @ ./node_modules/react-native-web/dist/index.js 4:0-53 4:0-53
 @ ./index.web.js 1:131-154

WARNING in ./node_modules/react-native-web/dist/exports/render/index.js 35:2-17
export 'render' (imported as 'domLegacyRender') was not found in 'react-dom' (possible exports: __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, createPortal, flushSync, preconnect, prefetchDNS, preinit, preinitModule, preload, preloadModule, requestFormReset, unstable_batchedUpdates, useFormState, useFormStatus, version)
 @ ./node_modules/react-native-web/dist/index.js 4:0-53 4:0-53
 @ ./index.web.js 1:131-154

WARNING in ./node_modules/react-native-web/dist/exports/unmountComponentAtNode/index.js 11:15-37
export 'unmountComponentAtNode' (imported as 'unmountComponentAtNode') was not found in 'react-dom' (possible exports: __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, createPortal, flushSync, preconnect, prefetchDNS, preinit, preinitModule, preload, preloadModule, requestFormReset, unstable_batchedUpdates, useFormState, useFormStatus, version)
 @ ./node_modules/react-native-web/dist/index.js 5:0-85 5:0-85
 @ ./index.web.js 1:131-154

webpack 5.98.0 compiled with 4 warnings in 232 ms
Type-checking in progress...
ERROR in ./src/components/ActivitySection/ActivityDetailsAuthorOrganiser/Code.tsx:97:11
TS2339: Property 'allUsers' does not exist on type 'UserState'.
     95 |   // const { author, activityView } = useActivity();
     96 |   const { activityView, author}=useSelector((state: RootState)=>state.activities);
  >  97 |   const { allUsers } = useSelector((state: RootState) => state.user);
        |           ^^^^^^^^
     98 |   const [status, setStatus] = useState<string | null>();
     99 |   const [coOrganizers, setCoOrganizers] = useState<CoOrganizer[]>([]);
    100 |

ERROR in ./src/components/ActivitySection/ActivityDetailsAuthorOrganiser/Code.tsx:207:23
TS18047: 'user' is possibly 'null'.
    205 |       </View>
    206 |
  > 207 |     {requestCoOrga && user._id !== activityAuthorId ? (
        |                       ^^^^
    208 |         <View>
    209 |             <View style={styles.coOrganizersContainer}>
    210 |             <Text style={styles.textCoOrganizers}>{t.JsonActivityDetailsAuthorOrganizerCoOrganizedBy}:</Text>

ERROR in ./src/components/ActivitySection/ActivityDetailsScrollBarParticipants/Code.tsx:47:13
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    45 |
    46 |     const navigation = useNavigation<ProfileScreenNavigationProp>();
  > 47 |     const { allUsers } = useSelector((state: RootState) => state.user);
       |             ^^^^^^^^
    48 |     const { getAllUsers } = userServices;
    49 |     // const { activityView } = useActivity();
    50 |     const { activityView } = useSelector((state: RootState) => state.activities);

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:68:71
TS18047: 'user' is possibly 'null'.
    66 |   const dispatch = useDispatch();
    67 |   const leaveCoOrganisateur = () => {
  > 68 |     ParticipantsServices.leaveCoOrganisateurWaitingList(activityView, user._id, setActivityView, false);
       |                                                                       ^^^^
    69 |   };
    70 |
    71 |   const setCurrentActivity = (data: IActivity) => {

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:341:40
TS18047: 'user' is possibly 'null'.
    339 |   };
    340 |
  > 341 |   console.log("role de l'utilisateur", user.firstName, user.roleApp);
        |                                        ^^^^
    342 |
    343 |   const [showCoOrganizers, setShowCoOrganizers] = useState(false);
    344 |   const [requestCoOrga, setRequestCoOrga] = useState<boolean | null>(null);

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:341:45
TS2339: Property 'firstName' does not exist on type 'User'.
    339 |   };
    340 |
  > 341 |   console.log("role de l'utilisateur", user.firstName, user.roleApp);
        |                                             ^^^^^^^^^
    342 |
    343 |   const [showCoOrganizers, setShowCoOrganizers] = useState(false);
    344 |   const [requestCoOrga, setRequestCoOrga] = useState<boolean | null>(null);

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:341:56
TS18047: 'user' is possibly 'null'.
    339 |   };
    340 |
  > 341 |   console.log("role de l'utilisateur", user.firstName, user.roleApp);
        |                                                        ^^^^
    342 |
    343 |   const [showCoOrganizers, setShowCoOrganizers] = useState(false);
    344 |   const [requestCoOrga, setRequestCoOrga] = useState<boolean | null>(null);

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:341:61
TS2339: Property 'roleApp' does not exist on type 'User'.
    339 |   };
    340 |
  > 341 |   console.log("role de l'utilisateur", user.firstName, user.roleApp);
        |                                                             ^^^^^^^
    342 |
    343 |   const [showCoOrganizers, setShowCoOrganizers] = useState(false);
    344 |   const [requestCoOrga, setRequestCoOrga] = useState<boolean | null>(null);

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:435:76
TS18047: 'user' is possibly 'null'.
    433 |               // EN To send the co-organizer request, to do
    434 |               // CoOrganizerServices.sendCoOrganiserRequest(activityView._id, user._id, () => {});
  > 435 |               CoOrganizerServices.sendCoOrganiserRequest(activityView._id, user._id, setActivityView, activityView, () => null);
        |                                                                            ^^^^
    436 |             }}
    437 |             showCoOrganizers={showCoOrganizers}
    438 |             closeCoOrganizersPopup={closeCoOrganizersPopup}

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:446:29
TS18047: 'user' is possibly 'null'.
    444 |       {/* 🇫🇷 Seuls les admins/modos et le créateur de l'activité peut modifier et supprimer l'activité et ont accès aux boutons edit et delete */}
    445 |       {/* 🇬🇧 Only admins/mods and the activity creator can edit and delete the activity and have access to the edit and delete buttons */}
  > 446 |       {author._id === id || user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |                             ^^^^
    447 |         <View style={!style ? styles.ButtonsContainer : style}>
    448 |           <MyButtonPress // Edit activity button
    449 |             disabled={activityView.isPassed}

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:446:34
TS2339: Property 'roleApp' does not exist on type 'User'.
    444 |       {/* 🇫🇷 Seuls les admins/modos et le créateur de l'activité peut modifier et supprimer l'activité et ont accès aux boutons edit et delete */}
    445 |       {/* 🇬🇧 Only admins/mods and the activity creator can edit and delete the activity and have access to the edit and delete buttons */}
  > 446 |       {author._id === id || user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |                                  ^^^^^^^
    447 |         <View style={!style ? styles.ButtonsContainer : style}>
    448 |           <MyButtonPress // Edit activity button
    449 |             disabled={activityView.isPassed}

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:446:61
TS18047: 'user' is possibly 'null'.
    444 |       {/* 🇫🇷 Seuls les admins/modos et le créateur de l'activité peut modifier et supprimer l'activité et ont accès aux boutons edit et delete */}
    445 |       {/* 🇬🇧 Only admins/mods and the activity creator can edit and delete the activity and have access to the edit and delete buttons */}
  > 446 |       {author._id === id || user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |                                                             ^^^^
    447 |         <View style={!style ? styles.ButtonsContainer : style}>
    448 |           <MyButtonPress // Edit activity button
    449 |             disabled={activityView.isPassed}

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:446:66
TS2339: Property 'roleApp' does not exist on type 'User'.
    444 |       {/* 🇫🇷 Seuls les admins/modos et le créateur de l'activité peut modifier et supprimer l'activité et ont accès aux boutons edit et delete */}
    445 |       {/* 🇬🇧 Only admins/mods and the activity creator can edit and delete the activity and have access to the edit and delete buttons */}
  > 446 |       {author._id === id || user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |                                                                  ^^^^^^^
    447 |         <View style={!style ? styles.ButtonsContainer : style}>
    448 |           <MyButtonPress // Edit activity button
    449 |             disabled={activityView.isPassed}

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:504:12
TS18047: 'user' is possibly 'null'.
    502 |           />
    503 |
  > 504 |           {user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |            ^^^^
    505 |             activityView.isShadowBanned ? (
    506 |               <MyButtonPress // Unban button
    507 |                 disabled={activityView.isPassed}

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:504:17
TS2339: Property 'roleApp' does not exist on type 'User'.
    502 |           />
    503 |
  > 504 |           {user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |                 ^^^^^^^
    505 |             activityView.isShadowBanned ? (
    506 |               <MyButtonPress // Unban button
    507 |                 disabled={activityView.isPassed}

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:504:44
TS18047: 'user' is possibly 'null'.
    502 |           />
    503 |
  > 504 |           {user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |                                            ^^^^
    505 |             activityView.isShadowBanned ? (
    506 |               <MyButtonPress // Unban button
    507 |                 disabled={activityView.isPassed}

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:504:49
TS2339: Property 'roleApp' does not exist on type 'User'.
    502 |           />
    503 |
  > 504 |           {user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |                                                 ^^^^^^^
    505 |             activityView.isShadowBanned ? (
    506 |               <MyButtonPress // Unban button
    507 |                 disabled={activityView.isPassed}

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:538:66
TS18047: 'user' is possibly 'null'.
    536 |       ) : (
    537 |         <View style={!style ? styles.ButtonsContainer : style}>
  > 538 |           {requestCoOrga && !activityView.coOrganizers?.includes(user._id) && (
        |                                                                  ^^^^
    539 |             <CoOrganizeButton
    540 |               requestCoOrga={requestCoOrga}
    541 |               userId={user._id}

ERROR in ./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx:541:23
TS18047: 'user' is possibly 'null'.
    539 |             <CoOrganizeButton
    540 |               requestCoOrga={requestCoOrga}
  > 541 |               userId={user._id}
        |                       ^^^^
    542 |               activityAuthorId={activityAuthorId ?? ''}
    543 |               activityView={activityView}
    544 |               openCoOrganizersPopup={openCoOrganizersPopup}

ERROR in ./src/components/ButtonSection/ActivityDetailsTopButton/Code.tsx:49:101
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    47 |       {/* 🇫🇷 Bouton pour inviter un ami à une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
    48 |              🇬🇧 Button to invite a friend to an activity. It uses the MyButtonPress component and passes the relevant props to it. */}
  > 49 |       <ParticipateUnsubscribeInviteButton disabled={disabled} type="invite" activity={activityView} user={user} handleClick={cbInvite} scale={scale !== undefined ? scale : 1} />
       |                                                                                                     ^^^^
    50 |       {!activityView.attendees?.includes(user._id) ? (
    51 |         activityView.waitingList?.includes(user._id) ? (
    52 |           // 🇫🇷 Bouton pour quitter la liste d'attente d'une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.

ERROR in ./src/components/ButtonSection/ActivityDetailsTopButton/Code.tsx:50:42
TS18047: 'user' is possibly 'null'.
    48 |              🇬🇧 Button to invite a friend to an activity. It uses the MyButtonPress component and passes the relevant props to it. */}
    49 |       <ParticipateUnsubscribeInviteButton disabled={disabled} type="invite" activity={activityView} user={user} handleClick={cbInvite} scale={scale !== undefined ? scale : 1} />
  > 50 |       {!activityView.attendees?.includes(user._id) ? (
       |                                          ^^^^
    51 |         activityView.waitingList?.includes(user._id) ? (
    52 |           // 🇫🇷 Bouton pour quitter la liste d'attente d'une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
    53 |           // 🇬🇧 Button to leave the waiting list for an activity. It uses the MyButtonPress component and passes the relevant props to it.

ERROR in ./src/components/ButtonSection/ActivityDetailsTopButton/Code.tsx:51:44
TS18047: 'user' is possibly 'null'.
    49 |       <ParticipateUnsubscribeInviteButton disabled={disabled} type="invite" activity={activityView} user={user} handleClick={cbInvite} scale={scale !== undefined ? scale : 1} />
    50 |       {!activityView.attendees?.includes(user._id) ? (
  > 51 |         activityView.waitingList?.includes(user._id) ? (
       |                                            ^^^^
    52 |           // 🇫🇷 Bouton pour quitter la liste d'attente d'une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
    53 |           // 🇬🇧 Button to leave the waiting list for an activity. It uses the MyButtonPress component and passes the relevant props to it.
    54 |           <ParticipateUnsubscribeInviteButton disabled={disabled} type="leave" activity={activityView} user={user} handleClick={cbLeave} scale={scale !== undefined ? scale : 1} />

ERROR in ./src/components/ButtonSection/ActivityDetailsTopButton/Code.tsx:54:104
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    52 |           // 🇫🇷 Bouton pour quitter la liste d'attente d'une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
    53 |           // 🇬🇧 Button to leave the waiting list for an activity. It uses the MyButtonPress component and passes the relevant props to it.
  > 54 |           <ParticipateUnsubscribeInviteButton disabled={disabled} type="leave" activity={activityView} user={user} handleClick={cbLeave} scale={scale !== undefined ? scale : 1} />
       |                                                                                                        ^^^^
    55 |         ) : (
    56 |           // 🇫🇷 Bouton pour participer à une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
    57 |           // 🇬🇧 Button to join an activity. It uses the MyButtonPress component and passes the relevant props to it.

ERROR in ./src/components/ButtonSection/ActivityDetailsTopButton/Code.tsx:58:110
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    56 |           // 🇫🇷 Bouton pour participer à une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
    57 |           // 🇬🇧 Button to join an activity. It uses the MyButtonPress component and passes the relevant props to it.
  > 58 |           <ParticipateUnsubscribeInviteButton disabled={disabled} type="participate" activity={activityView} user={user} handleClick={cbParticipate} scale={scale !== undefined ? scale : 1} />
       |                                                                                                              ^^^^
    59 |         )
    60 |       ) : (
    61 |         !authorServices.isAuthor(activityView.author, id) && (

ERROR in ./src/components/ButtonSection/ActivityDetailsTopButton/Code.tsx:64:105
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    62 |           // 🇫🇷 Bouton pour quitter une activité. Il utilise le composant MyButtonPress et lui envoie les props appropriées.
    63 |           // 🇬🇧 Button to leave an activity. It uses the MyButtonPress component and passes the relevant props to it.
  > 64 |           <ParticipateUnsubscribeInviteButton disabled={disabled} type="delete" activity={activityView} user={user} handleClick={cbDeleteParticipate} scale={scale !== undefined ? scale : 1} />
       |                                                                                                         ^^^^
    65 |         )
    66 |       )}
    67 |     </View>

ERROR in ./src/components/ButtonSection/UserChatButton/Code.tsx:42:11
TS18047: 'user' is possibly 'null'.
    40 |
    41 |     if (!friendsWithUser()) {
  > 42 |       if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
       |           ^^^^
    43 |         return true;
    44 |       }
    45 |       switch (user.rolePremium) {

ERROR in ./src/components/ButtonSection/UserChatButton/Code.tsx:42:16
TS2339: Property 'roleApp' does not exist on type 'User'.
    40 |
    41 |     if (!friendsWithUser()) {
  > 42 |       if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
       |                ^^^^^^^
    43 |         return true;
    44 |       }
    45 |       switch (user.rolePremium) {

ERROR in ./src/components/ButtonSection/UserChatButton/Code.tsx:42:43
TS18047: 'user' is possibly 'null'.
    40 |
    41 |     if (!friendsWithUser()) {
  > 42 |       if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
       |                                           ^^^^
    43 |         return true;
    44 |       }
    45 |       switch (user.rolePremium) {

ERROR in ./src/components/ButtonSection/UserChatButton/Code.tsx:42:48
TS2339: Property 'roleApp' does not exist on type 'User'.
    40 |
    41 |     if (!friendsWithUser()) {
  > 42 |       if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
       |                                                ^^^^^^^
    43 |         return true;
    44 |       }
    45 |       switch (user.rolePremium) {

ERROR in ./src/components/ButtonSection/UserChatButton/Code.tsx:45:15
TS18047: 'user' is possibly 'null'.
    43 |         return true;
    44 |       }
  > 45 |       switch (user.rolePremium) {
       |               ^^^^
    46 |         case 'diamondStarUser':
    47 |           if (count < 4) return true;
    48 |           break;

ERROR in ./src/components/ButtonSection/UserChatButton/Code.tsx:45:20
TS2339: Property 'rolePremium' does not exist on type 'User'.
    43 |         return true;
    44 |       }
  > 45 |       switch (user.rolePremium) {
       |                    ^^^^^^^^^^^
    46 |         case 'diamondStarUser':
    47 |           if (count < 4) return true;
    48 |           break;

ERROR in ./src/components/ButtonSection/UserLikeButton/Code.tsx:32:23
TS18047: 'user' is possibly 'null'.
    30 |   useEffect(() => {
    31 |     fetchLikeStatus();
  > 32 |   }, [profileOwnerId, user._id]); // Re-fetch when the profile owner or current user changes
       |                       ^^^^
    33 |
    34 |   // This function handles adding or removing a like on a user's profile.
    35 |   const toggleLike = async () => {

ERROR in ./src/components/CardSection/ParticpantsCard/Code.tsx:79:12
TS18047: 'user' is possibly 'null'.
    77 |
    78 |        useEffect(() => {
  > 79 |         if(user.roleApp === 'adminUser'){
       |            ^^^^
    80 |           setIsAdmin(true);
    81 |         } else{
    82 |           setIsAdmin(false);

ERROR in ./src/components/CardSection/ParticpantsCard/Code.tsx:79:17
TS2339: Property 'roleApp' does not exist on type 'User'.
    77 |
    78 |        useEffect(() => {
  > 79 |         if(user.roleApp === 'adminUser'){
       |                 ^^^^^^^
    80 |           setIsAdmin(true);
    81 |         } else{
    82 |           setIsAdmin(false);

ERROR in ./src/components/CardSection/ParticpantsCard/Code.tsx:179:36
TS18047: 'user' is possibly 'null'.
    177 |         } 
    178 |        else if (actionModal === "Delete") {
  > 179 |         if(activityView.author === user._id || isAdmin){
        |                                    ^^^^
    180 |           ParticipantsServices.leaveWaitingList(activityView, participant._id, setActivityView, setModalWaitingListVisible, true);
    181 |         } else{
    182 |           ParticipantsServices.leaveWaitingList(activityView, participant._id, setActivityView, setModalWaitingListVisible , false);

ERROR in ./src/components/CardSection/ParticpantsCard/Code.tsx:210:50
TS18047: 'user' is possibly 'null'.
    208 |             updateActivity(activityView._id, updatedActivity);
    209 |
  > 210 |             if(activityCopie.attendees?.includes(user._id)){
        |                                                  ^^^^
    211 |               updateUserPointsActivity(participant._id , "Add");
    212 |             }else {
    213 |               updateUserPointsActivity(participant._id , "AddOrganisateur");

ERROR in ./src/components/CardSection/ParticpantsCard/Code.tsx:219:37
TS18047: 'user' is possibly 'null'.
    217 |        else if (actionModal === "Delete") {
    218 |
  > 219 |          if(activityView.author === user._id || isAdmin){
        |                                     ^^^^
    220 |           ParticipantsServices.leaveCoOrganisateurWaitingList(activityView, participant._id, setActivityView, true);
    221 |         } else{
    222 |           ParticipantsServices.leaveCoOrganisateurWaitingList(activityView, participant._id, setActivityView, false);

ERROR in ./src/components/CardSection/ParticpantsCard/Code.tsx:228:37
TS18047: 'user' is possibly 'null'.
    226 |       else if (actionModal === "DeleteCoOrga") {
    227 |
  > 228 |          if(activityView.author === user._id || isAdmin){
        |                                     ^^^^
    229 |           ParticipantsServices.leaveCoOrganisateurWaitingList(activityView, participant._id, setActivityView, true);
    230 |         } else{
    231 |           ParticipantsServices.leaveCoOrganisateurWaitingList(activityView, participant._id, setActivityView, false);

ERROR in ./src/components/CardSection/UserCard/Code.tsx:41:37
TS18047: 'user' is possibly 'null'.
    39 |   const navigation = useNavigation<NavigationProp<ParamListBase>>();
    40 |   const { user } = useSelector((state: RootState) => state.user);
  > 41 |   const isOnline = userCard._id === user._id ? 'online' : userCard.status === 'online';
       |                                     ^^^^
    42 |
    43 |   
    44 |   if (!userCard) {

ERROR in ./src/components/CardSection/UserCardNetwork/Code.tsx:38:9
TS18047: 'currentUser' is possibly 'null'.
    36 |   function completeProfile(): boolean {
    37 |     return (
  > 38 |       !!currentUser.dateOfBirth &&
       |         ^^^^^^^^^^^
    39 |       (!!currentUser.useMyBirthday || !!currentUser.useMyPhone || !!currentUser.useMyEmail || !!currentUser.useMyLastName)
    40 |     );
    41 |   }

ERROR in ./src/components/CardSection/UserCardNetwork/Code.tsx:38:21
TS2339: Property 'dateOfBirth' does not exist on type 'User'.
    36 |   function completeProfile(): boolean {
    37 |     return (
  > 38 |       !!currentUser.dateOfBirth &&
       |                     ^^^^^^^^^^^
    39 |       (!!currentUser.useMyBirthday || !!currentUser.useMyPhone || !!currentUser.useMyEmail || !!currentUser.useMyLastName)
    40 |     );
    41 |   }

ERROR in ./src/components/CardSection/UserCardNetwork/Code.tsx:39:10
TS18047: 'currentUser' is possibly 'null'.
    37 |     return (
    38 |       !!currentUser.dateOfBirth &&
  > 39 |       (!!currentUser.useMyBirthday || !!currentUser.useMyPhone || !!currentUser.useMyEmail || !!currentUser.useMyLastName)
       |          ^^^^^^^^^^^
    40 |     );
    41 |   }
    42 |

ERROR in ./src/components/CardSection/UserCardNetwork/Code.tsx:39:22
TS2339: Property 'useMyBirthday' does not exist on type 'User'.
    37 |     return (
    38 |       !!currentUser.dateOfBirth &&
  > 39 |       (!!currentUser.useMyBirthday || !!currentUser.useMyPhone || !!currentUser.useMyEmail || !!currentUser.useMyLastName)
       |                      ^^^^^^^^^^^^^
    40 |     );
    41 |   }
    42 |

ERROR in ./src/components/CardSection/UserCardNetwork/Code.tsx:39:41
TS18047: 'currentUser' is possibly 'null'.
    37 |     return (
    38 |       !!currentUser.dateOfBirth &&
  > 39 |       (!!currentUser.useMyBirthday || !!currentUser.useMyPhone || !!currentUser.useMyEmail || !!currentUser.useMyLastName)
       |                                         ^^^^^^^^^^^
    40 |     );
    41 |   }
    42 |

ERROR in ./src/components/CardSection/UserCardNetwork/Code.tsx:39:53
TS2339: Property 'useMyPhone' does not exist on type 'User'.
    37 |     return (
    38 |       !!currentUser.dateOfBirth &&
  > 39 |       (!!currentUser.useMyBirthday || !!currentUser.useMyPhone || !!currentUser.useMyEmail || !!currentUser.useMyLastName)
       |                                                     ^^^^^^^^^^
    40 |     );
    41 |   }
    42 |

ERROR in ./src/components/CardSection/UserCardNetwork/Code.tsx:39:69
TS18047: 'currentUser' is possibly 'null'.
    37 |     return (
    38 |       !!currentUser.dateOfBirth &&
  > 39 |       (!!currentUser.useMyBirthday || !!currentUser.useMyPhone || !!currentUser.useMyEmail || !!currentUser.useMyLastName)
       |                                                                     ^^^^^^^^^^^
    40 |     );
    41 |   }
    42 |

ERROR in ./src/components/CardSection/UserCardNetwork/Code.tsx:39:81
TS2339: Property 'useMyEmail' does not exist on type 'User'.
    37 |     return (
    38 |       !!currentUser.dateOfBirth &&
  > 39 |       (!!currentUser.useMyBirthday || !!currentUser.useMyPhone || !!currentUser.useMyEmail || !!currentUser.useMyLastName)
       |                                                                                 ^^^^^^^^^^
    40 |     );
    41 |   }
    42 |

ERROR in ./src/components/CardSection/UserCardNetwork/Code.tsx:39:97
TS18047: 'currentUser' is possibly 'null'.
    37 |     return (
    38 |       !!currentUser.dateOfBirth &&
  > 39 |       (!!currentUser.useMyBirthday || !!currentUser.useMyPhone || !!currentUser.useMyEmail || !!currentUser.useMyLastName)
       |                                                                                                 ^^^^^^^^^^^
    40 |     );
    41 |   }
    42 |

ERROR in ./src/components/CardSection/UserCardNetwork/Code.tsx:39:109
TS2339: Property 'useMyLastName' does not exist on type 'User'.
    37 |     return (
    38 |       !!currentUser.dateOfBirth &&
  > 39 |       (!!currentUser.useMyBirthday || !!currentUser.useMyPhone || !!currentUser.useMyEmail || !!currentUser.useMyLastName)
       |                                                                                                             ^^^^^^^^^^^^^
    40 |     );
    41 |   }
    42 |

ERROR in ./src/components/DrawerNavigator/DrawerWeb/Code.tsx:96:54
TS18047: 'user' is possibly 'null'.
    94 |
    95 |   const {user} = useSelector((state: RootState) => state.user);
  > 96 |   const [appPoints, setAppPoints] = useState<number>(user.appPoints ?? 0);
       |                                                      ^^^^
    97 |   const {translations} = useSelector((state: RootState) => state.language);
    98 |   const {isOpen, toggleDrawer} = useWebDrawer();
    99 |   console.log('[DrawerWeb] isOpen:', isOpen);

ERROR in ./src/components/DrawerNavigator/DrawerWeb/Code.tsx:96:59
TS2339: Property 'appPoints' does not exist on type 'User'.
    94 |
    95 |   const {user} = useSelector((state: RootState) => state.user);
  > 96 |   const [appPoints, setAppPoints] = useState<number>(user.appPoints ?? 0);
       |                                                           ^^^^^^^^^
    97 |   const {translations} = useSelector((state: RootState) => state.language);
    98 |   const {isOpen, toggleDrawer} = useWebDrawer();
    99 |   console.log('[DrawerWeb] isOpen:', isOpen);

ERROR in ./src/components/DrawerNavigator/DrawerWeb/Code.tsx:240:19
TS2339: Property 'profileImage' does not exist on type 'User'.
    238 |         <View style={styles.drawerHeader}>
    239 |           <Pressable onPress={() => navigateToScreen('MyProfileScreen')}>
  > 240 |             {user.profileImage ? <Image source={{uri: user.profileImage}} style={styles.profileImage} /> : <Vectors.ProfilesNoGender />}
        |                   ^^^^^^^^^^^^
    241 |           </Pressable>
    242 |           <View style={styles.userInfosContainer}>
    243 |             <View style={styles.userNameContainer}>

ERROR in ./src/components/DrawerNavigator/DrawerWeb/Code.tsx:240:60
TS2339: Property 'profileImage' does not exist on type 'User'.
    238 |         <View style={styles.drawerHeader}>
    239 |           <Pressable onPress={() => navigateToScreen('MyProfileScreen')}>
  > 240 |             {user.profileImage ? <Image source={{uri: user.profileImage}} style={styles.profileImage} /> : <Vectors.ProfilesNoGender />}
        |                                                            ^^^^^^^^^^^^
    241 |           </Pressable>
    242 |           <View style={styles.userInfosContainer}>
    243 |             <View style={styles.userNameContainer}>

ERROR in ./src/components/DrawerNavigator/DrawerWeb/Code.tsx:244:33
TS2339: Property 'sexe' does not exist on type 'User'.
    242 |           <View style={styles.userInfosContainer}>
    243 |             <View style={styles.userNameContainer}>
  > 244 |               <Text style={user.sexe === 'Male' ? styles.userNameMale : styles.userNameFemale} numberOfLines={1}>
        |                                 ^^^^
    245 |                 {user.userName}
    246 |               </Text>
    247 |             </View>

ERROR in ./src/components/DrawerNavigator/DrawerWeb/Code.tsx:245:23
TS2339: Property 'userName' does not exist on type 'User'.
    243 |             <View style={styles.userNameContainer}>
    244 |               <Text style={user.sexe === 'Male' ? styles.userNameMale : styles.userNameFemale} numberOfLines={1}>
  > 245 |                 {user.userName}
        |                       ^^^^^^^^
    246 |               </Text>
    247 |             </View>
    248 |             <View style={styles.trophyContainer}>

ERROR in ./src/components/DrawerNavigator/DrawerWeb/Code.tsx:251:28
TS2339: Property 'rolePremium' does not exist on type 'User'.
    249 |               {/* {🇬🇧 Display of the user's points}  {🇫🇷 Affichage des points de l'utilisateur}*/}
    250 |               <ProfileMedal
  > 251 |                 role={user.rolePremium}
        |                            ^^^^^^^^^^^
    252 |                 noOfSponsorships={user.sponsoredUsers?.length || 0}
    253 |                 points={appPoints}
    254 |                 isAmbassador={user.roleApp ? user.roleApp === 'ambassadorUser' : false}

ERROR in ./src/components/DrawerNavigator/DrawerWeb/Code.tsx:252:40
TS2339: Property 'sponsoredUsers' does not exist on type 'User'.
    250 |               <ProfileMedal
    251 |                 role={user.rolePremium}
  > 252 |                 noOfSponsorships={user.sponsoredUsers?.length || 0}
        |                                        ^^^^^^^^^^^^^^
    253 |                 points={appPoints}
    254 |                 isAmbassador={user.roleApp ? user.roleApp === 'ambassadorUser' : false}
    255 |                 size={40}

ERROR in ./src/components/DrawerNavigator/DrawerWeb/Code.tsx:254:36
TS2339: Property 'roleApp' does not exist on type 'User'.
    252 |                 noOfSponsorships={user.sponsoredUsers?.length || 0}
    253 |                 points={appPoints}
  > 254 |                 isAmbassador={user.roleApp ? user.roleApp === 'ambassadorUser' : false}
        |                                    ^^^^^^^
    255 |                 size={40}
    256 |               />
    257 |               <Text style={styles.textPoint}>

ERROR in ./src/components/DrawerNavigator/DrawerWeb/Code.tsx:254:51
TS2339: Property 'roleApp' does not exist on type 'User'.
    252 |                 noOfSponsorships={user.sponsoredUsers?.length || 0}
    253 |                 points={appPoints}
  > 254 |                 isAmbassador={user.roleApp ? user.roleApp === 'ambassadorUser' : false}
        |                                                   ^^^^^^^
    255 |                 size={40}
    256 |               />
    257 |               <Text style={styles.textPoint}>

ERROR in ./src/components/GeneralSection/InputScreen/Code.tsx:178:65
TS18047: 'user' is possibly 'null'.
    176 |         // 🇬🇧 Update user on the backend
    177 |         setVerificationSuccess(true);
  > 178 |         const success = await userServices.addFriendPostRequest(user._id, currentUser._id);
        |                                                                 ^^^^
    179 |
    180 |         //  🇫🇷 Permet d’ajouter des points à un utilisateur lorsqu’il est ajouté comme ami
    181 |         //  🇬🇧 Adds points to a user when they are added as a friend

ERROR in ./src/components/GeneralSection/InputScreen/Code.tsx:184:36
TS18047: 'user' is possibly 'null'.
    182 |         const userFriendData = await userServices.getUserById(currentUser._id);
    183 |         setUserFriend(userFriendData);
  > 184 |         const userFriendIsOnline = user._id === user._id ? 'online' : userFriend?.status === 'online';
        |                                    ^^^^
    185 |         setIsOnline(userFriendIsOnline);
    186 |
    187 |         navigation.navigate('ProfileScreen', {userId: currentUser._id, status: isOnline});

ERROR in ./src/components/GeneralSection/InputScreen/Code.tsx:184:49
TS18047: 'user' is possibly 'null'.
    182 |         const userFriendData = await userServices.getUserById(currentUser._id);
    183 |         setUserFriend(userFriendData);
  > 184 |         const userFriendIsOnline = user._id === user._id ? 'online' : userFriend?.status === 'online';
        |                                                 ^^^^
    185 |         setIsOnline(userFriendIsOnline);
    186 |
    187 |         navigation.navigate('ProfileScreen', {userId: currentUser._id, status: isOnline});

ERROR in ./src/components/GeneralSection/InputScreen/Code.tsx:192:62
TS18047: 'user' is possibly 'null'.
    190 |         // 🇬🇧 Update User Local State
    191 |         if (success) {
  > 192 |           const updatedUser = await userServices.getUserById(user._id);
        |                                                              ^^^^
    193 |           dispatch(
    194 |             UserSlice.actions.updateUser({
    195 |               value: updatedUser,

ERROR in ./src/components/GeneralSection/InputScreen/Code.tsx:196:19
TS18047: 'user' is possibly 'null'.
    194 |             UserSlice.actions.updateUser({
    195 |               value: updatedUser,
  > 196 |               id: user._id,
        |                   ^^^^
    197 |             }),
    198 |           );
    199 |         }

ERROR in ./src/navigation/ActivitiesNavigator/Code.tsx:106:25
TS18047: 'user' is possibly 'null'.
    104 |       const fetchActivities = async () => {
    105 |         setLoading(true);
  > 106 |         const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
        |                         ^^^^
    107 |         const result = await ActivityServices.getActivities(user._id, isAdmin);
    108 |         if (result && typeof result === 'object' && Array.isArray(result.userAttendedActivities)) {
    109 |           setAllActivities(result.activities);

ERROR in ./src/navigation/ActivitiesNavigator/Code.tsx:106:30
TS2339: Property 'roleApp' does not exist on type 'User'.
    104 |       const fetchActivities = async () => {
    105 |         setLoading(true);
  > 106 |         const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
        |                              ^^^^^^^
    107 |         const result = await ActivityServices.getActivities(user._id, isAdmin);
    108 |         if (result && typeof result === 'object' && Array.isArray(result.userAttendedActivities)) {
    109 |           setAllActivities(result.activities);

ERROR in ./src/navigation/ActivitiesNavigator/Code.tsx:106:57
TS18047: 'user' is possibly 'null'.
    104 |       const fetchActivities = async () => {
    105 |         setLoading(true);
  > 106 |         const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
        |                                                         ^^^^
    107 |         const result = await ActivityServices.getActivities(user._id, isAdmin);
    108 |         if (result && typeof result === 'object' && Array.isArray(result.userAttendedActivities)) {
    109 |           setAllActivities(result.activities);

ERROR in ./src/navigation/ActivitiesNavigator/Code.tsx:106:62
TS2339: Property 'roleApp' does not exist on type 'User'.
    104 |       const fetchActivities = async () => {
    105 |         setLoading(true);
  > 106 |         const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
        |                                                              ^^^^^^^
    107 |         const result = await ActivityServices.getActivities(user._id, isAdmin);
    108 |         if (result && typeof result === 'object' && Array.isArray(result.userAttendedActivities)) {
    109 |           setAllActivities(result.activities);

ERROR in ./src/navigation/ActivitiesNavigator/Code.tsx:107:61
TS18047: 'user' is possibly 'null'.
    105 |         setLoading(true);
    106 |         const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
  > 107 |         const result = await ActivityServices.getActivities(user._id, isAdmin);
        |                                                             ^^^^
    108 |         if (result && typeof result === 'object' && Array.isArray(result.userAttendedActivities)) {
    109 |           setAllActivities(result.activities);
    110 |           setAttendedActivities(result.userAttendedActivities);

ERROR in ./src/navigation/ActivitiesNavigator/Code.tsx:200:82
TS18047: 'user' is possibly 'null'.
    198 |                 <Text style={styles.DisplayDate}>{formatDate(date)}</Text>
    199 |                 {activitiesForDate.map((activity: IActivity) => (
  > 200 |                   <MyActivityCard key={activity._id} activity={activity} userId={user._id ?? ''} />
        |                                                                                  ^^^^
    201 |                 ))}
    202 |               </View>
    203 |             ))}

ERROR in ./src/navigation/ActivityDetailsNavigator/Code.tsx:78:67
TS18047: 'user' is possibly 'null'.
    76 |           if (
    77 |             (route.name === 'Address' || route.name === 'Online') &&
  > 78 |             !ParticipantsServices.isUserParticipate(activityView, user._id) &&
       |                                                                   ^^^^
    79 |             !!activityView.addressOnlyForAttendees
    80 |           ) {
    81 |             setModalAddressVisible(true);

ERROR in ./src/navigation/ActivityDetailsNavigator/Code.tsx:167:67
TS18047: 'user' is possibly 'null'.
    165 |           if (
    166 |             (route.name === 'Address' || route.name === 'Online') &&
  > 167 |             !ParticipantsServices.isUserParticipate(activityView, user._id) &&
        |                                                                   ^^^^
    168 |             !!activityView.addressOnlyForAttendees
    169 |           ) {
    170 |             setModalAddressVisible(true);

ERROR in ./src/navigation/ActivityDetailsNavigator/Code.tsx:235:28
TS2339: Property 'roleApp' does not exist on type 'User'.
    233 |       }
    234 |
  > 235 |       const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
        |                            ^^^^^^^
    236 |
    237 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    238 |       if (!activityData) return;

ERROR in ./src/navigation/ActivityDetailsNavigator/Code.tsx:235:60
TS2339: Property 'roleApp' does not exist on type 'User'.
    233 |       }
    234 |
  > 235 |       const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
        |                                                            ^^^^^^^
    236 |
    237 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    238 |       if (!activityData) return;

ERROR in ./src/navigation/ActivityDetailsNavigator/Code.tsx:337:49
TS18047: 'user' is possibly 'null'.
    335 |     if (activitiesLoading) {
    336 |       return true;
  > 337 |     } else if (activityView.attendees?.includes(user._id) || valideDate()) {
        |                                                 ^^^^
    338 |       return true;
    339 |     }
    340 |     showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonConflictOfActivityErrorMessage);

ERROR in ./src/navigation/ActivityDetailsNavigator/Code.tsx:422:82
TS2345: Argument of type 'User | null' is not assignable to parameter of type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    420 |                 action={() => {
    421 |                   if (validateContition()) {
  > 422 |                     handleParticipate(activityView, setActivityView, navigation, user, modalWaitingListVisible, setModalWaitingListVisible);
        |                                                                                  ^^^^
    423 |                   }
    424 |                   setModalAddressVisible(false);
    425 |                 }}

ERROR in ./src/navigation/ActivityDetailsNavigator/Code.tsx:430:52
TS2345: Argument of type 'User | null' is not assignable to parameter of type '{ _id: string; }'.
  Type 'null' is not assignable to type '{ _id: string; }'.
    428 |             <MyModal modalVisible={modalWaitingListVisible} onClose={() => setModalWaitingListVisible(false)} w={400}>
    429 |               <ActivityJoinWaitingListModal
  > 430 |                 action={() => action(activityView, user, setActivityView, setModalWaitingListVisible)}
        |                                                    ^^^^
    431 |                 setModalVisible={setModalWaitingListVisible}
    432 |                 activity={activityView}
    433 |                 user={user}

ERROR in ./src/navigation/ActivityDetailsNavigator/Code.tsx:433:17
TS2322: Type 'User | null' is not assignable to type '{ _id: string; }'.
  Type 'null' is not assignable to type '{ _id: string; }'.
    431 |                 setModalVisible={setModalWaitingListVisible}
    432 |                 activity={activityView}
  > 433 |                 user={user}
        |                 ^^^^
    434 |               />
    435 |             </MyModal>
    436 |             {ParticipantsServices.isUserParticipate(activityView, user._id) ? (

ERROR in ./src/navigation/ActivityDetailsNavigator/Code.tsx:436:67
TS18047: 'user' is possibly 'null'.
    434 |               />
    435 |             </MyModal>
  > 436 |             {ParticipantsServices.isUserParticipate(activityView, user._id) ? (
        |                                                                   ^^^^
    437 |               <ChatModal
    438 |                 isVisible={activityModalOpen}
    439 |                 activityId={activityView._id}

ERROR in ./src/navigation/ActivityDetailsNavigator/Code.tsx:443:72
TS18047: 'user' is possibly 'null'.
    441 |                 participants={activityView.attendees ?? []}
    442 |               />
  > 443 |             ) : ParticipantsServices.isUserInWaitingList(activityView, user._id) ? (
        |                                                                        ^^^^
    444 |               <MyModal modalVisible={activityModalOpen} onClose={() => setActivityModalOpen(false)} w={400}>
    445 |                 <ActivityJoinWaitingListModal
    446 |                   action={() => action(activityView, user, setActivityView, setActivityModalOpen)}

ERROR in ./src/navigation/ActivityDetailsNavigator/Code.tsx:446:54
TS2345: Argument of type 'User | null' is not assignable to parameter of type '{ _id: string; }'.
  Type 'null' is not assignable to type '{ _id: string; }'.
    444 |               <MyModal modalVisible={activityModalOpen} onClose={() => setActivityModalOpen(false)} w={400}>
    445 |                 <ActivityJoinWaitingListModal
  > 446 |                   action={() => action(activityView, user, setActivityView, setActivityModalOpen)}
        |                                                      ^^^^
    447 |                   setModalVisible={setActivityModalOpen}
    448 |                   activity={activityView}
    449 |                   user={user}

ERROR in ./src/navigation/ActivityDetailsNavigator/Code.tsx:449:19
TS2322: Type 'User | null' is not assignable to type '{ _id: string; }'.
  Type 'null' is not assignable to type '{ _id: string; }'.
    447 |                   setModalVisible={setActivityModalOpen}
    448 |                   activity={activityView}
  > 449 |                   user={user}
        |                   ^^^^
    450 |                   text={
    451 |                     translations.JsonActivityPages.JsonActivityScreen.JsonActivityDetails.JsonActivityDetailsNavigator.JsonUserInWaitingListMessage
    452 |                   }

ERROR in ./src/navigation/ActivityDetailsNavigator/Code.tsx:461:84
TS2345: Argument of type 'User | null' is not assignable to parameter of type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    459 |                   action={() => {
    460 |                     if (validateContition()) {
  > 461 |                       handleParticipate(activityView, setActivityView, navigation, user, modalWaitingListVisible, setModalWaitingListVisible);
        |                                                                                    ^^^^
    462 |                     }
    463 |                     setActivityModalOpen(false);
    464 |                   }}

ERROR in ./src/navigation/ActivityDetailsNavigator/Code.tsx:483:112
TS18047: 'user' is possibly 'null'.
    481 |                 initialParams={{showErrorInHeader}}
    482 |               />
  > 483 |               {!!activityView.addressOnlyForAttendees && !ParticipantsServices.isUserParticipate(activityView, user._id) ? (
        |                                                                                                                ^^^^
    484 |                 <Tab.Screen
    485 |                   name={activityView.infoLine !== '' ? 'Online' : 'Address'}
    486 |                   options={{

ERROR in ./src/navigation/MembersNavigator/Code.tsx:77:16
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    75 |   const [searchValue, setSearchValue] = useState('');
    76 |   const [isScrolling, setIsScrolling] = useState(false);
  > 77 |   const {user, allUsers} = useSelector((state: RootState) => state.user);
       |                ^^^^^^^^
    78 |   const [userActivities, _setUserActivities] = useState<IActivity[]>([]);
    79 |   const userID = user._id;
    80 |   const profileOwner: ProfileOwner | IUser = userID === user?._id ? user : allUsers.find((u: {_id: string}) => u._id === userID) || user;

ERROR in ./src/navigation/MembersNavigator/Code.tsx:79:18
TS18047: 'user' is possibly 'null'.
    77 |   const {user, allUsers} = useSelector((state: RootState) => state.user);
    78 |   const [userActivities, _setUserActivities] = useState<IActivity[]>([]);
  > 79 |   const userID = user._id;
       |                  ^^^^
    80 |   const profileOwner: ProfileOwner | IUser = userID === user?._id ? user : allUsers.find((u: {_id: string}) => u._id === userID) || user;
    81 |
    82 |   const headerAnim = useRef(new Animated.Value(0)).current;

ERROR in ./src/navigation/Navigator.tsx:792:16
TS2339: Property 'userIdStorage' does not exist on type 'UserState'.
    790 |
    791 | const AppWeb = () => {
  > 792 |   const {user, userIdStorage} = useSelector((state: RootState) => state.user);
        |                ^^^^^^^^^^^^^
    793 |   console.log('user slice data ', user, userIdStorage);
    794 |
    795 |   return (

ERROR in ./src/pages/AchievementModule/CupsAndAwardsScreen/Code.tsx:63:54
TS18047: 'user' is possibly 'null'.
    61 |   const _navigation: NavigationProp<ParamListBase> = useNavigation();
    62 |   const { user } = useSelector((state: RootState) => state.user);
  > 63 |   const [appPoints, setAppPoints] = useState<number>(user.appPoints ?? 0);
       |                                                      ^^^^
    64 |    const [_sponsorshipCount, setSponsorshipCount] = useState<number>(15);
    65 |
    66 |       useEffect(() => {

ERROR in ./src/pages/AchievementModule/CupsAndAwardsScreen/Code.tsx:63:59
TS2339: Property 'appPoints' does not exist on type 'User'.
    61 |   const _navigation: NavigationProp<ParamListBase> = useNavigation();
    62 |   const { user } = useSelector((state: RootState) => state.user);
  > 63 |   const [appPoints, setAppPoints] = useState<number>(user.appPoints ?? 0);
       |                                                           ^^^^^^^^^
    64 |    const [_sponsorshipCount, setSponsorshipCount] = useState<number>(15);
    65 |
    66 |       useEffect(() => {

ERROR in ./src/pages/AchievementModule/CupsAndAwardsScreen/Code.tsx:175:34
TS18047: 'user' is possibly 'null'.
    173 |         const handleCopyText = async () => {
    174 |           try {
  > 175 |              Clipboard.setString(user.memberId);
        |                                  ^^^^
    176 |             console.log(Clipboard, user.memberId);
    177 |             setCopied(true);
    178 |             

ERROR in ./src/pages/AchievementModule/CupsAndAwardsScreen/Code.tsx:175:39
TS2339: Property 'memberId' does not exist on type 'User'.
    173 |         const handleCopyText = async () => {
    174 |           try {
  > 175 |              Clipboard.setString(user.memberId);
        |                                       ^^^^^^^^
    176 |             console.log(Clipboard, user.memberId);
    177 |             setCopied(true);
    178 |             

ERROR in ./src/pages/AchievementModule/CupsAndAwardsScreen/Code.tsx:176:36
TS18047: 'user' is possibly 'null'.
    174 |           try {
    175 |              Clipboard.setString(user.memberId);
  > 176 |             console.log(Clipboard, user.memberId);
        |                                    ^^^^
    177 |             setCopied(true);
    178 |             
    179 |             setTimeout(() => setCopied(false), 10000);

ERROR in ./src/pages/AchievementModule/CupsAndAwardsScreen/Code.tsx:176:41
TS2339: Property 'memberId' does not exist on type 'User'.
    174 |           try {
    175 |              Clipboard.setString(user.memberId);
  > 176 |             console.log(Clipboard, user.memberId);
        |                                         ^^^^^^^^
    177 |             setCopied(true);
    178 |             
    179 |             setTimeout(() => setCopied(false), 10000);

ERROR in ./src/pages/AchievementModule/CupsAndAwardsScreen/Code.tsx:198:70
TS2339: Property 'memberId' does not exist on type 'User'.
    196 |         <View style={styles.sponsorCodeContainer}>
    197 |           <Text style={styles.sponsorCodeLabel}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorCode}</Text>
  > 198 |           <Text style={styles.sponsorCodeValue}>{splitMemberId(user?.memberId)}</Text>
        |                                                                      ^^^^^^^^
    199 |            <Pressable onPress={handleCopyText} style={styles.copyIcon}>
    200 |             {copied 
    201 |                 ? <Vectors.GeneralColorsCopy style={{ marginLeft: 5 }} />

ERROR in ./src/pages/AchievementModule/CupsAndAwardsScreen/Code.tsx:213:19
TS18047: 'user' is possibly 'null'.
    211 |           <View style={styles.mainMedalContainer}>
    212 |             <RewardMedal
  > 213 |             role={user.rolePremium}
        |                   ^^^^
    214 |             points={appPoints}
    215 |             size={180}
    216 |             showAdjacentLevels={true} // Affiche Ruby à gauche, Diamond à droite

ERROR in ./src/pages/AchievementModule/CupsAndAwardsScreen/Code.tsx:213:24
TS2339: Property 'rolePremium' does not exist on type 'User'.
    211 |           <View style={styles.mainMedalContainer}>
    212 |             <RewardMedal
  > 213 |             role={user.rolePremium}
        |                        ^^^^^^^^^^^
    214 |             points={appPoints}
    215 |             size={180}
    216 |             showAdjacentLevels={true} // Affiche Ruby à gauche, Diamond à droite

ERROR in ./src/pages/AchievementModule/RewardScreen/Code.tsx:69:29
TS18047: 'user' is possibly 'null'.
    67 |   // 🇫🇷 Nombre actuel de parrainages, venant du back-end
    68 |   // 🇬🇧 Current number of sponsorships, fetched from backend
  > 69 |   const SponsorshipNumber = user.sponsorshipCount ?? 0;
       |                             ^^^^
    70 |
    71 |   // 🇫🇷 Calcul du nombre de parrainages manquants pour chaque récompense
    72 |   // 🇬🇧 Calculate the missing sponsorships needed for each reward

ERROR in ./src/pages/AchievementModule/RewardScreen/Code.tsx:69:34
TS2339: Property 'sponsorshipCount' does not exist on type 'User'.
    67 |   // 🇫🇷 Nombre actuel de parrainages, venant du back-end
    68 |   // 🇬🇧 Current number of sponsorships, fetched from backend
  > 69 |   const SponsorshipNumber = user.sponsorshipCount ?? 0;
       |                                  ^^^^^^^^^^^^^^^^
    70 |
    71 |   // 🇫🇷 Calcul du nombre de parrainages manquants pour chaque récompense
    72 |   // 🇬🇧 Calculate the missing sponsorships needed for each reward

ERROR in ./src/pages/AchievementModule/RewardScreen/Code.tsx:137:32
TS18047: 'user' is possibly 'null'.
    135 |       const handleCopyText = async () => {
    136 |         try {
  > 137 |            Clipboard.setString(user.memberId);
        |                                ^^^^
    138 |           console.log(Clipboard, user.memberId);
    139 |           setCopied(true);
    140 |           

ERROR in ./src/pages/AchievementModule/RewardScreen/Code.tsx:137:37
TS2339: Property 'memberId' does not exist on type 'User'.
    135 |       const handleCopyText = async () => {
    136 |         try {
  > 137 |            Clipboard.setString(user.memberId);
        |                                     ^^^^^^^^
    138 |           console.log(Clipboard, user.memberId);
    139 |           setCopied(true);
    140 |           

ERROR in ./src/pages/AchievementModule/RewardScreen/Code.tsx:138:34
TS18047: 'user' is possibly 'null'.
    136 |         try {
    137 |            Clipboard.setString(user.memberId);
  > 138 |           console.log(Clipboard, user.memberId);
        |                                  ^^^^
    139 |           setCopied(true);
    140 |           
    141 |           setTimeout(() => setCopied(false), 10000);

ERROR in ./src/pages/AchievementModule/RewardScreen/Code.tsx:138:39
TS2339: Property 'memberId' does not exist on type 'User'.
    136 |         try {
    137 |            Clipboard.setString(user.memberId);
  > 138 |           console.log(Clipboard, user.memberId);
        |                                       ^^^^^^^^
    139 |           setCopied(true);
    140 |           
    141 |           setTimeout(() => setCopied(false), 10000);

ERROR in ./src/pages/AchievementModule/RewardScreen/Code.tsx:171:24
TS2339: Property 'memberId' does not exist on type 'User'.
    169 |               <Text style={styles.text}>
    170 |                 {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorCode}
  > 171 |                 {user?.memberId ? ` ${formatMemberId(user.memberId)}` : ''}
        |                        ^^^^^^^^
    172 |               </Text>
    173 |
    174 |               <Pressable onPress={handleCopyText}>

ERROR in ./src/pages/AchievementModule/RewardScreen/Code.tsx:171:59
TS2339: Property 'memberId' does not exist on type 'User'.
    169 |               <Text style={styles.text}>
    170 |                 {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorCode}
  > 171 |                 {user?.memberId ? ` ${formatMemberId(user.memberId)}` : ''}
        |                                                           ^^^^^^^^
    172 |               </Text>
    173 |
    174 |               <Pressable onPress={handleCopyText}>

ERROR in ./src/pages/AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code.tsx:65:54
TS18047: 'user' is possibly 'null'.
    63 |   //const navigation: NavigationProp<ParamListBase> = useNavigation();
    64 |   const { user } = useSelector((state: RootState) => state.user);
  > 65 |   const [appPoints, setAppPoints] = useState<number>(user.appPoints ?? 0);
       |                                                      ^^^^
    66 |    const [_sponsorshipCount, setSponsorshipCount] = useState<number>(15);
    67 |
    68 |       useEffect(() => {

ERROR in ./src/pages/AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code.tsx:65:59
TS2339: Property 'appPoints' does not exist on type 'User'.
    63 |   //const navigation: NavigationProp<ParamListBase> = useNavigation();
    64 |   const { user } = useSelector((state: RootState) => state.user);
  > 65 |   const [appPoints, setAppPoints] = useState<number>(user.appPoints ?? 0);
       |                                                           ^^^^^^^^^
    66 |    const [_sponsorshipCount, setSponsorshipCount] = useState<number>(15);
    67 |
    68 |       useEffect(() => {

ERROR in ./src/pages/AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code.tsx:177:34
TS18047: 'user' is possibly 'null'.
    175 |         const handleCopyText = async () => {
    176 |           try {
  > 177 |              Clipboard.setString(user.memberId);
        |                                  ^^^^
    178 |             console.log(Clipboard, user.memberId);
    179 |             setCopied(true);
    180 |             

ERROR in ./src/pages/AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code.tsx:177:39
TS2339: Property 'memberId' does not exist on type 'User'.
    175 |         const handleCopyText = async () => {
    176 |           try {
  > 177 |              Clipboard.setString(user.memberId);
        |                                       ^^^^^^^^
    178 |             console.log(Clipboard, user.memberId);
    179 |             setCopied(true);
    180 |             

ERROR in ./src/pages/AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code.tsx:178:36
TS18047: 'user' is possibly 'null'.
    176 |           try {
    177 |              Clipboard.setString(user.memberId);
  > 178 |             console.log(Clipboard, user.memberId);
        |                                    ^^^^
    179 |             setCopied(true);
    180 |             
    181 |             setTimeout(() => setCopied(false), 10000);

ERROR in ./src/pages/AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code.tsx:178:41
TS2339: Property 'memberId' does not exist on type 'User'.
    176 |           try {
    177 |              Clipboard.setString(user.memberId);
  > 178 |             console.log(Clipboard, user.memberId);
        |                                         ^^^^^^^^
    179 |             setCopied(true);
    180 |             
    181 |             setTimeout(() => setCopied(false), 10000);

ERROR in ./src/pages/AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code.tsx:207:78
TS2339: Property 'memberId' does not exist on type 'User'.
    205 |                 <View style={styles.sponsorCodeContainer}>
    206 |                   <Text style={styles.sponsorCodeLabel}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorCode}</Text>
  > 207 |                   <Text style={styles.sponsorCodeValue}>{splitMemberId(user?.memberId)}</Text>
        |                                                                              ^^^^^^^^
    208 |                   <Pressable onPress={handleCopyText} style={styles.copyIcon}>
    209 |                     {copied
    210 |                       ? <Vectors.GeneralColorsCopy style={{ marginLeft: 5 }} />

ERROR in ./src/pages/AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code.tsx:222:29
TS18047: 'user' is possibly 'null'.
    220 |                   <View style={styles.mainMedalContainer}>
    221 |                     <RewardMedal
  > 222 |                       role={user.rolePremium}
        |                             ^^^^
    223 |                       points={appPoints}
    224 |                       size={180}
    225 |                       showAdjacentLevels={true}

ERROR in ./src/pages/AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code.tsx:222:34
TS2339: Property 'rolePremium' does not exist on type 'User'.
    220 |                   <View style={styles.mainMedalContainer}>
    221 |                     <RewardMedal
  > 222 |                       role={user.rolePremium}
        |                                  ^^^^^^^^^^^
    223 |                       points={appPoints}
    224 |                       size={180}
    225 |                       showAdjacentLevels={true}

ERROR in ./src/pages/AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code.tsx:378:74
TS2339: Property 'memberId' does not exist on type 'User'.
    376 |             <View style={styles.sponsorCodeContainer}>
    377 |               <Text style={styles.sponsorCodeLabel}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorCode}</Text>
  > 378 |               <Text style={styles.sponsorCodeValue}>{splitMemberId(user?.memberId)}</Text>
        |                                                                          ^^^^^^^^
    379 |               <Pressable onPress={handleCopyText} style={styles.copyIcon}>
    380 |                 {copied
    381 |                   ? <Vectors.GeneralColorsCopy style={{ marginLeft: 5 }} />

ERROR in ./src/pages/AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code.tsx:393:25
TS18047: 'user' is possibly 'null'.
    391 |               <View style={styles.mainMedalContainer}>
    392 |                 <RewardMedal
  > 393 |                   role={user.rolePremium}
        |                         ^^^^
    394 |                   points={appPoints}
    395 |                   size={180}
    396 |                   showAdjacentLevels={true}

ERROR in ./src/pages/AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code.tsx:393:30
TS2339: Property 'rolePremium' does not exist on type 'User'.
    391 |               <View style={styles.mainMedalContainer}>
    392 |                 <RewardMedal
  > 393 |                   role={user.rolePremium}
        |                              ^^^^^^^^^^^
    394 |                   points={appPoints}
    395 |                   size={180}
    396 |                   showAdjacentLevels={true}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsResponsive/Code.tsx:38:16
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    36 |   const isTablet = width <= 768 && !isMobile;
    37 |   const {translations} = useSelector((state: RootState) => state.language);
  > 38 |   const {user, allUsers} = useSelector((state: RootState) => state.user);
       |                ^^^^^^^^
    39 |   const activityView = useSelector((state: RootState) => state.activities.activityView);
    40 |   if (activityView._id === undefined) navigation.navigate('CalendarResponsive');
    41 |

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsResponsive/Code.tsx:122:28
TS2339: Property 'roleApp' does not exist on type 'User'.
    120 |       }
    121 |
  > 122 |       const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
        |                            ^^^^^^^
    123 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    124 |       if (!activityData) return;
    125 |

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsResponsive/Code.tsx:122:60
TS2339: Property 'roleApp' does not exist on type 'User'.
    120 |       }
    121 |
  > 122 |       const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
        |                                                            ^^^^^^^
    123 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    124 |       if (!activityData) return;
    125 |

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsResponsive/Code.tsx:145:22
TS18047: 'user' is possibly 'null'.
    143 |
    144 |   useEffect(() => {
  > 145 |     setActivityCount(user.activities?.length ?? 0);
        |                      ^^^^
    146 |   }, [activity?._id]);
    147 |
    148 |   useEffect(() => {

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsResponsive/Code.tsx:145:27
TS2339: Property 'activities' does not exist on type 'User'.
    143 |
    144 |   useEffect(() => {
  > 145 |     setActivityCount(user.activities?.length ?? 0);
        |                           ^^^^^^^^^^
    146 |   }, [activity?._id]);
    147 |
    148 |   useEffect(() => {

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsResponsive/Code.tsx:248:49
TS18047: 'user' is possibly 'null'.
    246 |     if (activitiesLoading) {
    247 |       return false;
  > 248 |     } else if (activityView.attendees?.includes(user._id) || valideDate()) {
        |                                                 ^^^^
    249 |       return true;
    250 |     }
    251 |     showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonConflictOfActivityErrorMessage);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsResponsive/Code.tsx:270:56
TS18047: 'user' is possibly 'null'.
    268 |         await AsyncStorage.setItem('isAdded', 'false');
    269 |       }
  > 270 |       const userFetch = await userServices.getUserById(user._id);
        |                                                        ^^^^
    271 |       if (!userFetch) throw new Error('User not found');
    272 |
    273 |       setUserUpdate(userFetch);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsResponsive/Code.tsx:313:40
TS18047: 'user' is possibly 'null'.
    311 |
    312 |       if (!updatedActivity.attendeesValidation) {
  > 313 |         await updateUserPointsActivity(user._id, 'Add');
        |                                        ^^^^
    314 |       }
    315 |     } catch (error) {
    316 |       console.error('Error participating in activity:', error);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsResponsive/Code.tsx:383:27
TS2740: Type 'User' is missing the following properties from type 'IUser': activitiesOrganising, activitiesAttending, activitiesCoOrganising, userName, and 9 more.
    381 |                           disabled={activityView.isPassed}
    382 |                           activity={activityView}
  > 383 |                           user={user}
        |                           ^^^^
    384 |                           type="leave"
    385 |                           handleClick={() => setModalWaitingListVisible(true)}
    386 |                           scale={0.8}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsResponsive/Code.tsx:392:27
TS2322: Type 'User' is not assignable to type 'IUser'.
    390 |                           disabled={activityView.isPassed}
    391 |                           activity={activityView}
  > 392 |                           user={user}
        |                           ^^^^
    393 |                           type="participate"
    394 |                           handleClick={() =>
    395 |                             handleParticipate(activityView, () => setActivityView, navigation, modalWaitingListVisible, setModalWaitingListVisible)

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/ActivityDetailsAddressSecretScreen.tsx:98:56
TS18047: 'user' is possibly 'null'.
     96 |         await AsyncStorage.setItem('isAdded', 'false');
     97 |       }
  >  98 |       const userFetch = await userServices.getUserById(user._id);
        |                                                        ^^^^
     99 |       if (!userFetch) throw new Error('User not found');
    100 |
    101 |       setUserUpdate(userFetch);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/ActivityDetailsAddressSecretScreen.tsx:141:40
TS18047: 'user' is possibly 'null'.
    139 |
    140 |       if (!updatedActivity.attendeesValidation) {
  > 141 |         await updateUserPointsActivity(user._id, 'Add');
        |                                        ^^^^
    142 |       }
    143 |     } catch (error) {
    144 |       console.error('Error participating in activity:', error);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/ActivityDetailsAddressSecretScreen.tsx:168:46
TS2345: Argument of type 'User | null' is not assignable to parameter of type '{ _id: string; }'.
  Type 'null' is not assignable to type '{ _id: string; }'.
    166 |       <MyModal modalVisible={modalWaitingListVisible} onClose={() => setModalWaitingListVisible(false)} w={400}>
    167 |         <ActivityWaitingListModal
  > 168 |           action={() => action(activityView, user, setActivityView, setModalWaitingListVisible)}
        |                                              ^^^^
    169 |           setModalVisible={setModalWaitingListVisible}
    170 |           activity={activityView}
    171 |           user={user}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/ActivityDetailsAddressSecretScreen.tsx:171:11
TS2322: Type 'User | null' is not assignable to type '{ _id: string; }'.
  Type 'null' is not assignable to type '{ _id: string; }'.
    169 |           setModalVisible={setModalWaitingListVisible}
    170 |           activity={activityView}
  > 171 |           user={user}
        |           ^^^^
    172 |         />
    173 |       </MyModal>
    174 |

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/ActivityDetailsAddressSecretScreen.tsx:177:65
TS18047: 'user' is possibly 'null'.
    175 |       <View style={styles.secretAdressContainer}>
    176 |         <Text style={styles.textStyle}>{translations.JsonActivityPages.JsonActivityScreen.JsonSecretAdress}</Text>
  > 177 |         {ParticipantsServices.isUserInWaitingList(activityView, user._id) ? (
        |                                                                 ^^^^
    178 |           <ParticipateUnsubscribeInviteButton
    179 |             disabled={activityView.isPassed}
    180 |             activity={activityView}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/ActivityDetailsAddressSecretScreen.tsx:181:13
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    179 |             disabled={activityView.isPassed}
    180 |             activity={activityView}
  > 181 |             user={user}
        |             ^^^^
    182 |             type="leave"
    183 |             handleClick={() => setModalWaitingListVisible(true)}
    184 |             scale={0.8}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/ActivityDetailsAddressSecretScreen.tsx:190:13
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    188 |             disabled={activityView.isPassed}
    189 |             activity={activityView}
  > 190 |             user={user}
        |             ^^^^
    191 |             type="participate"
    192 |             handleClick={() =>
    193 |               handleParticipate(activityView, () => setActivityView, navigation, modalWaitingListVisible, setModalWaitingListVisible)

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/ActivityDetailsAddressSecretScreen.tsx:204:23
TS18047: 'user' is possibly 'null'.
    202 |         onClose={toggleCompleteModal}
    203 |         isVisible={showCompleteModal}
  > 204 |         userFriendId={user._id}
        |                       ^^^^
    205 |         action="participateActivity"
    206 |         activityId={activityView?._id}
    207 |         dateOfBirth={(userUpdate?.activities?.length ?? 0) === 4 && !userUpdate?.dateOfBirth}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/Code.tsx:117:56
TS18047: 'user' is possibly 'null'.
    115 |         await AsyncStorage.setItem('isAdded', 'false');
    116 |       }
  > 117 |       const userFetch = await userServices.getUserById(user._id);
        |                                                        ^^^^
    118 |       if (!userFetch) throw new Error('User not found');
    119 |
    120 |       setUserUpdate(userFetch);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/Code.tsx:157:40
TS18047: 'user' is possibly 'null'.
    155 |
    156 |       if (!updatedActivity.attendeesValidation) {
  > 157 |         await updateUserPointsActivity(user._id, 'Add');
        |                                        ^^^^
    158 |       }
    159 |
    160 |       navigation.navigate('Description');

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/Code.tsx:175:56
TS18047: 'user' is possibly 'null'.
    173 |     try {
    174 |       const activityCopie = activityView;
  > 175 |       const userFetch = await userServices.getUserById(user._id);
        |                                                        ^^^^
    176 |       if (userFetch) {
    177 |         await deleteActivityParticipate(activityView, setActivityView, navigation, userFetch, setModalWaitingListVisible);
    178 |       }

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/Code.tsx:184:50
TS18047: 'user' is possibly 'null'.
    182 |
    183 |       if (activityData) {
  > 184 |         if (activityCopie.coOrganizers?.includes(user._id)) {
        |                                                  ^^^^
    185 |           await updateUserPointsActivity(user._id, 'DeleteCoOrga');
    186 |         } else {
    187 |           await updateUserPointsActivity(user._id, 'Delete');

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/Code.tsx:185:42
TS18047: 'user' is possibly 'null'.
    183 |       if (activityData) {
    184 |         if (activityCopie.coOrganizers?.includes(user._id)) {
  > 185 |           await updateUserPointsActivity(user._id, 'DeleteCoOrga');
        |                                          ^^^^
    186 |         } else {
    187 |           await updateUserPointsActivity(user._id, 'Delete');
    188 |         }

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/Code.tsx:187:42
TS18047: 'user' is possibly 'null'.
    185 |           await updateUserPointsActivity(user._id, 'DeleteCoOrga');
    186 |         } else {
  > 187 |           await updateUserPointsActivity(user._id, 'Delete');
        |                                          ^^^^
    188 |         }
    189 |         setNewActivity(activityData);
    190 |         navigation.navigate('Description');

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/Code.tsx:216:61
TS18047: 'user' is possibly 'null'.
    214 |               postal={activityView.location.postalCode}
    215 |               infoLine={activityView.infoLine}
  > 216 |               participate={activityView.attendees?.includes(user._id)}
        |                                                             ^^^^
    217 |             />
    218 |             <ActivityDetailsAuthorComponent />
    219 |             <ActivityDetailsScrollBarParticipants />

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/Code.tsx:225:19
TS18047: 'user' is possibly 'null'.
    223 |             <ActivityDetailsButtonTopComponent
    224 |               act={activityView}
  > 225 |               id={user._id}
        |                   ^^^^
    226 |               cbParticipate={() => {
    227 |                 handleParticipate(activityView, () => setActivityView, navigation, modalWaitingListVisible, setModalWaitingListVisible);
    228 |               }}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/Code.tsx:244:56
TS18047: 'user' is possibly 'null'.
    242 |           </View>
    243 |           <View style={stylesMobile.bottom}>
  > 244 |             <ActivityDetailsButtonsBottomComponent id={user._id} /*style={stylesMobile.containerButtonBottom}*/ />
        |                                                        ^^^^
    245 |           </View>
    246 |         </ScrollView>
    247 |       ) : (

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/Code.tsx:263:63
TS18047: 'user' is possibly 'null'.
    261 |                 postal={activityView.location?.postalCode}
    262 |                 infoLine={activityView.infoLine}
  > 263 |                 participate={activityView.attendees?.includes(user._id)}
        |                                                               ^^^^
    264 |               />
    265 |             </View>
    266 |           </View>

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/Code.tsx:291:23
TS18047: 'user' is possibly 'null'.
    289 |         onClose={toggleCompleteModal}
    290 |         isVisible={showCompleteModal}
  > 291 |         userFriendId={user._id}
        |                       ^^^^
    292 |         action="participateActivity"
    293 |         activityId={activityView?._id}
    294 |         dateOfBirth={(userUpdate?.activities?.length ?? 0) === 4 && !userUpdate?.dateOfBirth}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code.tsx:38:16
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    36 |   const {translations} = useSelector((state: RootState) => state.language);
    37 |   const {activityView} = useSelector((state: RootState) => state.activities);
  > 38 |   const {user, allUsers} = useSelector((state: RootState) => state.user);
       |                ^^^^^^^^
    39 |   const [showAttendees, setShowAttendees] = useState(true);
    40 |   const [showWaitingList, setShowWaitingList] = useState(false);
    41 |   const [showCoOrganizersWaitingList, setShowCoOrganizersWaitingList] = useState(false);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code.tsx:57:64
TS18047: 'user' is possibly 'null'.
    55 |   };
    56 |
  > 57 |   const isAutor = authorServices.isAuthor(activityView.author, user._id);
       |                                                                ^^^^
    58 |   const participants = ParticipantsServices.getParticipants(activityView, allUsers);
    59 |   const groupedParticipants = groupItems(participants, 3);
    60 |   const waitingList = ParticipantsServices.getParticipantwaitingList(activityView, allUsers);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code.tsx:66:9
TS18047: 'user' is possibly 'null'.
    64 |
    65 |   useEffect(() => {
  > 66 |     if (user.roleApp === 'adminUser') {
       |         ^^^^
    67 |       setIsAdmin(true);
    68 |     } else {
    69 |       setIsAdmin(false);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code.tsx:66:14
TS2339: Property 'roleApp' does not exist on type 'User'.
    64 |
    65 |   useEffect(() => {
  > 66 |     if (user.roleApp === 'adminUser') {
       |              ^^^^^^^
    67 |       setIsAdmin(true);
    68 |     } else {
    69 |       setIsAdmin(false);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code.tsx:153:71
TS18047: 'user' is possibly 'null'.
    151 |
    152 |   const leaveCoOrganisateur = () => {
  > 153 |     ParticipantsServices.leaveCoOrganisateurWaitingList(activityView, user._id, setActivityView, false);
        |                                                                       ^^^^
    154 |   };
    155 |
    156 |   const cbDeleteParticipate = async () => {

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code.tsx:159:56
TS18047: 'user' is possibly 'null'.
    157 |     try {
    158 |       const activityCopie = activityView;
  > 159 |       const userFetch = await userServices.getUserById(user._id);
        |                                                        ^^^^
    160 |       if (userFetch) {
    161 |         await deleteActivityParticipate(activityView, setActivityView, navigation, userFetch, setModalWaitingListVisible);
    162 |       }

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code.tsx:168:50
TS18047: 'user' is possibly 'null'.
    166 |
    167 |       if (activityData) {
  > 168 |         if (activityCopie.coOrganizers?.includes(user._id)) {
        |                                                  ^^^^
    169 |           await updateUserPointsActivity(user._id, 'DeleteCoOrga');
    170 |         } else {
    171 |           await updateUserPointsActivity(user._id, 'Delete');

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code.tsx:169:42
TS18047: 'user' is possibly 'null'.
    167 |       if (activityData) {
    168 |         if (activityCopie.coOrganizers?.includes(user._id)) {
  > 169 |           await updateUserPointsActivity(user._id, 'DeleteCoOrga');
        |                                          ^^^^
    170 |         } else {
    171 |           await updateUserPointsActivity(user._id, 'Delete');
    172 |         }

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code.tsx:171:42
TS18047: 'user' is possibly 'null'.
    169 |           await updateUserPointsActivity(user._id, 'DeleteCoOrga');
    170 |         } else {
  > 171 |           await updateUserPointsActivity(user._id, 'Delete');
        |                                          ^^^^
    172 |         }
    173 |       }
    174 |     } catch (error) {

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code.tsx:220:82
TS18047: 'user' is possibly 'null'.
    218 |                     // FR Pour envoyer la demande de co-organisateur, à faire
    219 |                     // EN To send the co-organizer request, to do
  > 220 |                     CoOrganizerServices.sendCoOrganiserRequest(activityView._id, user._id, setActivityView, activityView, () => undefined); // Todo
        |                                                                                  ^^^^
    221 |                   }}
    222 |                   showCoOrganizers={showCoOrganizers}
    223 |                   closeCoOrganizersPopup={closeCoOrganizersPopup}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code.tsx:236:31
TS18047: 'user' is possibly 'null'.
    234 |             </View>
    235 |
  > 236 |             {requestCoOrga && user._id !== activityAuthorId ? (
        |                               ^^^^
    237 |               !activityView.coOrganizers?.includes(user._id) ? (
    238 |                 <View style={{flexDirection: 'column', alignItems: 'center', paddingHorizontal: 20, paddingTop: 20}}>
    239 |                   <CoOrganizeButton

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code.tsx:237:52
TS18047: 'user' is possibly 'null'.
    235 |
    236 |             {requestCoOrga && user._id !== activityAuthorId ? (
  > 237 |               !activityView.coOrganizers?.includes(user._id) ? (
        |                                                    ^^^^
    238 |                 <View style={{flexDirection: 'column', alignItems: 'center', paddingHorizontal: 20, paddingTop: 20}}>
    239 |                   <CoOrganizeButton
    240 |                     requestCoOrga={requestCoOrga}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code.tsx:241:29
TS18047: 'user' is possibly 'null'.
    239 |                   <CoOrganizeButton
    240 |                     requestCoOrga={requestCoOrga}
  > 241 |                     userId={user._id}
        |                             ^^^^
    242 |                     activityAuthorId={activityAuthorId ?? ''}
    243 |                     activityView={activityView}
    244 |                     openCoOrganizersPopup={openCoOrganizersPopup}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code.tsx:255:21
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    253 |                     disabled={false}
    254 |                     activity={activityView}
  > 255 |                     user={user}
        |                     ^^^^
    256 |                     handleClick={cbDeleteParticipate}
    257 |                   />
    258 |                 </View>

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsChatScreen/Code.tsx:46:16
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    44 |   const {translations} = useSelector((state: RootState) => state.language);
    45 |   const {activityView} = useSelector((state: RootState) => state.activities);
  > 46 |   const {user, allUsers} = useSelector((state: RootState) => state.user);
       |                ^^^^^^^^
    47 |   const participants = ParticipantsServices.getParticipants(activityView, allUsers);
    48 |   const [_userUpdate, setUserUpdate] = useState<IUser>();
    49 |   const [modalWaitingListVisible, setModalWaitingListVisible] = useState(false);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsChatScreen/Code.tsx:86:56
TS18047: 'user' is possibly 'null'.
    84 |         await AsyncStorage.setItem('isAdded', 'false');
    85 |       }
  > 86 |       const userFetch = await userServices.getUserById(user._id);
       |                                                        ^^^^
    87 |       if (!userFetch) throw new Error('User not found');
    88 |
    89 |       setUserUpdate(userFetch);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsChatScreen/Code.tsx:128:40
TS18047: 'user' is possibly 'null'.
    126 |
    127 |       if (!updatedActivity.attendeesValidation) {
  > 128 |         await updateUserPointsActivity(user._id, 'Add');
        |                                        ^^^^
    129 |       }
    130 |     } catch (error) {
    131 |       console.error('Error participating in activity:', error);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsChatScreen/Code.tsx:215:49
TS18047: 'user' is possibly 'null'.
    213 |     if (activitiesLoading) {
    214 |       return false;
  > 215 |     } else if (activityView.attendees?.includes(user._id) || valideDate()) {
        |                                                 ^^^^
    216 |       return true;
    217 |     }
    218 |     showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonConflictOfActivityErrorMessage);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsChatScreen/Code.tsx:273:64
TS18047: 'user' is possibly 'null'.
    271 |           )}
    272 |         </>
  > 273 |       ) : ParticipantsServices.isUserParticipate(activityView, user._id) ? (
        |                                                                ^^^^
    274 |         <View style={stylesDesktop.commentsContainer}>
    275 |           <View style={stylesDesktop.messageContainer}>
    276 |             {participants.length > 0 && <Message />}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsChatScreen/Code.tsx:283:65
TS18047: 'user' is possibly 'null'.
    281 |             <SeeMoreButton style={{alignSelf: 'flex-end'}} onPress={() => setActivityModalOpen(true)} />
    282 |           </View>
  > 283 |           {ParticipantsServices.isUserParticipate(activityView, user._id) ? (
        |                                                                 ^^^^
    284 |             <ChatModal
    285 |               isVisible={activityModalOpen}
    286 |               activityId={activityView._id}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsChatScreen/Code.tsx:290:70
TS18047: 'user' is possibly 'null'.
    288 |               participants={activityView.attendees ?? []}
    289 |             />
  > 290 |           ) : ParticipantsServices.isUserInWaitingList(activityView, user._id) ? (
        |                                                                      ^^^^
    291 |             <MyModal modalVisible={activityModalOpen} onClose={() => setActivityModalOpen(false)} w={400}>
    292 |               <ActivityJoinWaitingListModal
    293 |                 action={() => action(activityView, user, setActivityView, setActivityModalOpen)}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsChatScreen/Code.tsx:293:52
TS2345: Argument of type 'User | null' is not assignable to parameter of type '{ _id: string; }'.
  Type 'null' is not assignable to type '{ _id: string; }'.
    291 |             <MyModal modalVisible={activityModalOpen} onClose={() => setActivityModalOpen(false)} w={400}>
    292 |               <ActivityJoinWaitingListModal
  > 293 |                 action={() => action(activityView, user, setActivityView, setActivityModalOpen)}
        |                                                    ^^^^
    294 |                 setModalVisible={setActivityModalOpen}
    295 |                 activity={activityView}
    296 |                 user={user}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsChatScreen/Code.tsx:296:17
TS2322: Type 'User | null' is not assignable to type '{ _id: string; }'.
  Type 'null' is not assignable to type '{ _id: string; }'.
    294 |                 setModalVisible={setActivityModalOpen}
    295 |                 activity={activityView}
  > 296 |                 user={user}
        |                 ^^^^
    297 |                 text={translations.JsonActivityPages.JsonActivityScreen.JsonActivityDetails.JsonActivityDetailsNavigator.JsonUserInWaitingListMessage}
    298 |               />
    299 |             </MyModal>

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsChatScreen/Code.tsx:317:67
TS18047: 'user' is possibly 'null'.
    315 |         <View style={styles.secretChatContainer}>
    316 |           <Text style={styles.secretChatText}>{translations.JsonActivityPages.JsonActivityScreen.JsonSecretChat}</Text>
  > 317 |           {ParticipantsServices.isUserInWaitingList(activityView, user._id) ? (
        |                                                                   ^^^^
    318 |             <ParticipateUnsubscribeInviteButton
    319 |               disabled={activityView.isPassed}
    320 |               activity={activityView}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsChatScreen/Code.tsx:321:15
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    319 |               disabled={activityView.isPassed}
    320 |               activity={activityView}
  > 321 |               user={user}
        |               ^^^^
    322 |               type="leave"
    323 |               handleClick={() => setModalWaitingListVisible(true)}
    324 |               scale={0.8}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsChatScreen/Code.tsx:330:15
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    328 |               disabled={activityView.isPassed}
    329 |               activity={activityView}
  > 330 |               user={user}
        |               ^^^^
    331 |               type="participate"
    332 |               handleClick={() =>
    333 |                 handleParticipate(activityView, () => setActivityView, navigation, modalWaitingListVisible, setModalWaitingListVisible)

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:147:16
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    145 | const AttendeesListWrapper = () => {
    146 |   const {translations} = useSelector((state: RootState) => state.language);
  > 147 |   const {user, allUsers} = useSelector((state: RootState) => state.user);
        |                ^^^^^^^^
    148 |   const activityView = useSelector((state: RootState) => state.activities.activityView);
    149 |   const participants = ParticipantsServices.getParticipants(activityView, allUsers);
    150 |   const {width} = useWindowDimensions();

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:207:23
TS18047: 'user' is possibly 'null'.
    205 |         setter={setShowAttendees}
    206 |         getter={() => showAttendees}
  > 207 |         isUserAuthor={user._id === activityView.author}
        |                       ^^^^
    208 |         type="attendees"
    209 |         friendsNumber={activityView.friendsNumber ?? 0}
    210 |         minAge={minAge}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:223:16
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    221 |   const isTablet = width <= 768 && !isMobile;
    222 |   const {translations} = useSelector((state: RootState) => state.language);
  > 223 |   const {user, allUsers} = useSelector((state: RootState) => state.user);
        |                ^^^^^^^^
    224 |   const activityView = useSelector((state: RootState) => state.activities.activityView);
    225 |   const participants = ParticipantsServices.getParticipants(activityView, allUsers);
    226 |   const waitingList = ParticipantsServices.getParticipantwaitingList(activityView, allUsers);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:282:23
TS18047: 'user' is possibly 'null'.
    280 |         setter={setShowAttendees}
    281 |         getter={() => showAttendees}
  > 282 |         isUserAuthor={user._id === activityView.author}
        |                       ^^^^
    283 |         type="waitingList"
    284 |         friendsNumber={activityView.friendsNumber ?? 0}
    285 |         minAge={minAge}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:298:16
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    296 |   const isTablet = width <= 768 && !isMobile;
    297 |   const {translations} = useSelector((state: RootState) => state.language);
  > 298 |   const {user, allUsers} = useSelector((state: RootState) => state.user);
        |                ^^^^^^^^
    299 |   const activityView = useSelector((state: RootState) => state.activities.activityView);
    300 |   const participants = ParticipantsServices.getParticipants(activityView, allUsers);
    301 |   const [showAttendees, setShowAttendees] = useState(true);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:357:23
TS18047: 'user' is possibly 'null'.
    355 |         setter={setShowAttendees}
    356 |         getter={() => showAttendees}
  > 357 |         isUserAuthor={user._id === activityView.author}
        |                       ^^^^
    358 |         type="coOrganizersWaitingList"
    359 |         friendsNumber={activityView.friendsNumber ?? 0}
    360 |         minAge={minAge}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:373:16
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    371 |   const isTablet = width <= 768 && !isMobile;
    372 |   const {translations} = useSelector((state: RootState) => state.language);
  > 373 |   const {user, allUsers} = useSelector((state: RootState) => state.user);
        |                ^^^^^^^^
    374 |   const activityView = useSelector((state: RootState) => state.activities.activityView);
    375 |   const participants = ParticipantsServices.getParticipants(activityView, allUsers);
    376 |   const unApprovedParticipants = ParticipantsServices.getUnApprovedParticipants(activityView, allUsers);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:433:23
TS18047: 'user' is possibly 'null'.
    431 |         setter={setShowAttendees}
    432 |         getter={() => showAttendees}
  > 433 |         isUserAuthor={user._id === activityView.author}
        |                       ^^^^
    434 |         type="unapprovedList"
    435 |         friendsNumber={activityView.friendsNumber ?? 0}
    436 |         minAge={minAge}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:449:10
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    447 | const ParticipantsTab = () => {
    448 |   const {translations} = useSelector((state: RootState) => state.language);
  > 449 |   const {allUsers} = useSelector((state: RootState) => state.user);
        |          ^^^^^^^^
    450 |   const activityView = useSelector((state: RootState) => state.activities.activityView);
    451 |   const participants = ParticipantsServices.getParticipants(activityView, allUsers);
    452 |   const waitingList = ParticipantsServices.getParticipantwaitingList(activityView, allUsers);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:534:19
TS18047: 'user' is possibly 'null'.
    532 |   const activityImage = activityView.activityImage ? activityView.activityImage : undefined;
    533 |   const [showSeeMoreModal, setShowSeeMoreModal] = useState(false);
  > 534 |   const langage = user.appDisplayLanguages !== undefined ? user.appDisplayLanguages : navigator.language;
        |                   ^^^^
    535 |   const activityDateString = toPascalCase(
    536 |     new Date(activityView.date).toLocaleDateString(`${langage.toLowerCase()}`, {
    537 |       dateStyle: 'full',

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:534:24
TS2339: Property 'appDisplayLanguages' does not exist on type 'User'.
    532 |   const activityImage = activityView.activityImage ? activityView.activityImage : undefined;
    533 |   const [showSeeMoreModal, setShowSeeMoreModal] = useState(false);
  > 534 |   const langage = user.appDisplayLanguages !== undefined ? user.appDisplayLanguages : navigator.language;
        |                        ^^^^^^^^^^^^^^^^^^^
    535 |   const activityDateString = toPascalCase(
    536 |     new Date(activityView.date).toLocaleDateString(`${langage.toLowerCase()}`, {
    537 |       dateStyle: 'full',

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:534:60
TS18047: 'user' is possibly 'null'.
    532 |   const activityImage = activityView.activityImage ? activityView.activityImage : undefined;
    533 |   const [showSeeMoreModal, setShowSeeMoreModal] = useState(false);
  > 534 |   const langage = user.appDisplayLanguages !== undefined ? user.appDisplayLanguages : navigator.language;
        |                                                            ^^^^
    535 |   const activityDateString = toPascalCase(
    536 |     new Date(activityView.date).toLocaleDateString(`${langage.toLowerCase()}`, {
    537 |       dateStyle: 'full',

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:534:65
TS2339: Property 'appDisplayLanguages' does not exist on type 'User'.
    532 |   const activityImage = activityView.activityImage ? activityView.activityImage : undefined;
    533 |   const [showSeeMoreModal, setShowSeeMoreModal] = useState(false);
  > 534 |   const langage = user.appDisplayLanguages !== undefined ? user.appDisplayLanguages : navigator.language;
        |                                                                 ^^^^^^^^^^^^^^^^^^^
    535 |   const activityDateString = toPascalCase(
    536 |     new Date(activityView.date).toLocaleDateString(`${langage.toLowerCase()}`, {
    537 |       dateStyle: 'full',

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:550:28
TS2339: Property 'roleApp' does not exist on type 'User'.
    548 |       }
    549 |
  > 550 |       const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
        |                            ^^^^^^^
    551 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    552 |       if (!activityData) return;
    553 |

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:550:60
TS2339: Property 'roleApp' does not exist on type 'User'.
    548 |       }
    549 |
  > 550 |       const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
        |                                                            ^^^^^^^
    551 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    552 |       if (!activityData) return;
    553 |

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:573:22
TS18047: 'user' is possibly 'null'.
    571 |
    572 |   useEffect(() => {
  > 573 |     setActivityCount(user.activities?.length ?? 0);
        |                      ^^^^
    574 |   }, [activity?._id]);
    575 |
    576 |   useEffect(() => {

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:573:27
TS2339: Property 'activities' does not exist on type 'User'.
    571 |
    572 |   useEffect(() => {
  > 573 |     setActivityCount(user.activities?.length ?? 0);
        |                           ^^^^^^^^^^
    574 |   }, [activity?._id]);
    575 |
    576 |   useEffect(() => {

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:676:49
TS18047: 'user' is possibly 'null'.
    674 |     if (activitiesLoading) {
    675 |       return false;
  > 676 |     } else if (activityView.attendees?.includes(user._id) || valideDate()) {
        |                                                 ^^^^
    677 |       return true;
    678 |     }
    679 |     showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonConflictOfActivityErrorMessage);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:697:56
TS18047: 'user' is possibly 'null'.
    695 |         await AsyncStorage.setItem('isAdded', 'false');
    696 |       }
  > 697 |       const userFetch = await userServices.getUserById(user._id);
        |                                                        ^^^^
    698 |       if (!userFetch) throw new Error('User not found');
    699 |
    700 |       setUserUpdate(userFetch);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:740:40
TS18047: 'user' is possibly 'null'.
    738 |
    739 |       if (!updatedActivity.attendeesValidation) {
  > 740 |         await updateUserPointsActivity(user._id, 'Add');
        |                                        ^^^^
    741 |       }
    742 |     } catch (error) {
    743 |       console.error('Error participating in activity:', error);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:756:56
TS18047: 'user' is possibly 'null'.
    754 |     try {
    755 |       const activityCopie = activityView;
  > 756 |       const userFetch = await userServices.getUserById(user._id);
        |                                                        ^^^^
    757 |       if (userFetch) {
    758 |         await deleteActivityParticipate(activityView, setActivityView, navigation, userFetch, setModalWaitingListVisible);
    759 |       }

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:765:50
TS18047: 'user' is possibly 'null'.
    763 |
    764 |       if (activityData) {
  > 765 |         if (activityCopie.coOrganizers?.includes(user._id)) {
        |                                                  ^^^^
    766 |           await updateUserPointsActivity(user._id, 'DeleteCoOrga');
    767 |         } else {
    768 |           await updateUserPointsActivity(user._id, 'Delete');

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:766:42
TS18047: 'user' is possibly 'null'.
    764 |       if (activityData) {
    765 |         if (activityCopie.coOrganizers?.includes(user._id)) {
  > 766 |           await updateUserPointsActivity(user._id, 'DeleteCoOrga');
        |                                          ^^^^
    767 |         } else {
    768 |           await updateUserPointsActivity(user._id, 'Delete');
    769 |         }

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:768:42
TS18047: 'user' is possibly 'null'.
    766 |           await updateUserPointsActivity(user._id, 'DeleteCoOrga');
    767 |         } else {
  > 768 |           await updateUserPointsActivity(user._id, 'Delete');
        |                                          ^^^^
    769 |         }
    770 |       }
    771 |

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:807:43
TS18047: 'user' is possibly 'null'.
    805 |   let widthButtons = 30;
    806 |   if (activityView.requestCoOrga) widthButtons = 50;
  > 807 |   if (activityView.coOrganizers?.includes(user._id)) widthButtons = 70;
        |                                           ^^^^
    808 |   if (user._id === activityView.author) widthButtons = 25;
    809 |
    810 |   return (

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:808:7
TS18047: 'user' is possibly 'null'.
    806 |   if (activityView.requestCoOrga) widthButtons = 50;
    807 |   if (activityView.coOrganizers?.includes(user._id)) widthButtons = 70;
  > 808 |   if (user._id === activityView.author) widthButtons = 25;
        |       ^^^^
    809 |
    810 |   return (
    811 |     <>

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:814:92
TS2345: Argument of type 'User | null' is not assignable to parameter of type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    812 |       <MyModal modalVisible={modalWaitingListVisible} onClose={() => setModalWaitingListVisible(false)} w={400}>
    813 |         <ActivityWaitingListModal
  > 814 |           action={() => (validateContition() ? action(activityView, () => setActivityView, user, setModalWaitingListVisible) : null)}
        |                                                                                            ^^^^
    815 |           setModalVisible={setModalWaitingListVisible}
    816 |           activity={activityView}
    817 |           user={user}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:817:11
TS2322: Type 'User | null' is not assignable to type '{ _id: string; }'.
  Type 'null' is not assignable to type '{ _id: string; }'.
    815 |           setModalVisible={setModalWaitingListVisible}
    816 |           activity={activityView}
  > 817 |           user={user}
        |           ^^^^
    818 |         />
    819 |       </MyModal>
    820 |       {!activityView ? (

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:844:19
TS18047: 'user' is possibly 'null'.
    842 |             <ActivityDetailsButtonTopComponent
    843 |               act={activityView}
  > 844 |               id={user._id}
        |                   ^^^^
    845 |               cbParticipate={() => {
    846 |                 handleParticipate(activityView, () => setActivityView, navigation, modalWaitingListVisible, setModalWaitingListVisible);
    847 |               }}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:864:56
TS18047: 'user' is possibly 'null'.
    862 |           {/* </ScrollView> */}
    863 |           <View style={stylesMobile.bottom}>
  > 864 |             <ActivityDetailsButtonsBottomComponent id={user._id} disabled={activityView.isPassed} />
        |                                                        ^^^^
    865 |           </View>
    866 |         </ScrollView>
    867 |       ) : (

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:919:27
TS18047: 'user' is possibly 'null'.
    917 |                     <ActivityDetailsButtonTopComponent
    918 |                       act={activityView}
  > 919 |                       id={user._id}
        |                           ^^^^
    920 |                       cbParticipate={() => {
    921 |                         handleParticipate(activityView, () => setActivityView, navigation, modalWaitingListVisible, setModalWaitingListVisible);
    922 |                       }}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:935:27
TS18047: 'user' is possibly 'null'.
    933 |                     />
    934 |                     <ActivityDetailsButtonsBottomComponent
  > 935 |                       id={user._id}
        |                           ^^^^
    936 |                       disabled={activityView.isPassed}
    937 |                       style={activityView ? { flexDirection: 'row' , marginLeft:2, gap:2} : {width: `${100 - widthButtons}%`, flexDirection: 'row',marginLeft: 25, gap:2}}
    938 |                       scale={isTablet ? 0.75 : 1}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code.tsx:953:23
TS18047: 'user' is possibly 'null'.
    951 |         onClose={toggleCompleteModal}
    952 |         isVisible={showCompleteModal}
  > 953 |         userFriendId={user._id}
        |                       ^^^^
    954 |         action="participateActivity"
    955 |         activityId={activityView?._id}
    956 |         dateOfBirth={(userUpdate?.activities?.length ?? 0) === 4 && !userUpdate?.dateOfBirth}

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:59:44
TS18047: 'user' is possibly 'null'.
    57 |   const joinActivity = async (activity: IActivity, userId: string) => {
    58 |     const activityJoin = {...activity, attendees: [...(activity?.attendees ?? []), userId]};
  > 59 |     const userJoin = {...user, activities: user.activities ? [...user.activities, activity._id] : [activity._id], status: 'online'};
       |                                            ^^^^
    60 |     try {
    61 |       await ActivityServices.updateActivity(activity._id, activityJoin);
    62 |       // await ActivityServices.joinActivity(activity._id, userId,  inWaitingList=false);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:59:49
TS2339: Property 'activities' does not exist on type 'User'.
    57 |   const joinActivity = async (activity: IActivity, userId: string) => {
    58 |     const activityJoin = {...activity, attendees: [...(activity?.attendees ?? []), userId]};
  > 59 |     const userJoin = {...user, activities: user.activities ? [...user.activities, activity._id] : [activity._id], status: 'online'};
       |                                                 ^^^^^^^^^^
    60 |     try {
    61 |       await ActivityServices.updateActivity(activity._id, activityJoin);
    62 |       // await ActivityServices.joinActivity(activity._id, userId,  inWaitingList=false);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:59:66
TS18047: 'user' is possibly 'null'.
    57 |   const joinActivity = async (activity: IActivity, userId: string) => {
    58 |     const activityJoin = {...activity, attendees: [...(activity?.attendees ?? []), userId]};
  > 59 |     const userJoin = {...user, activities: user.activities ? [...user.activities, activity._id] : [activity._id], status: 'online'};
       |                                                                  ^^^^
    60 |     try {
    61 |       await ActivityServices.updateActivity(activity._id, activityJoin);
    62 |       // await ActivityServices.joinActivity(activity._id, userId,  inWaitingList=false);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:59:71
TS2339: Property 'activities' does not exist on type 'User'.
    57 |   const joinActivity = async (activity: IActivity, userId: string) => {
    58 |     const activityJoin = {...activity, attendees: [...(activity?.attendees ?? []), userId]};
  > 59 |     const userJoin = {...user, activities: user.activities ? [...user.activities, activity._id] : [activity._id], status: 'online'};
       |                                                                       ^^^^^^^^^^
    60 |     try {
    61 |       await ActivityServices.updateActivity(activity._id, activityJoin);
    62 |       // await ActivityServices.joinActivity(activity._id, userId,  inWaitingList=false);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:63:37
TS18047: 'user' is possibly 'null'.
    61 |       await ActivityServices.updateActivity(activity._id, activityJoin);
    62 |       // await ActivityServices.joinActivity(activity._id, userId,  inWaitingList=false);
  > 63 |       await userServices.updateUser(user._id, userJoin);
       |                                     ^^^^
    64 |       setActivityView({...activity, attendees: [...(activity.attendees ?? []), user._id]}); // mets à jour le contexte
    65 |       if (activity.infoLine === '') navigation.navigate('Address');
    66 |       else navigation.navigate('Online');

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:64:80
TS18047: 'user' is possibly 'null'.
    62 |       // await ActivityServices.joinActivity(activity._id, userId,  inWaitingList=false);
    63 |       await userServices.updateUser(user._id, userJoin);
  > 64 |       setActivityView({...activity, attendees: [...(activity.attendees ?? []), user._id]}); // mets à jour le contexte
       |                                                                                ^^^^
    65 |       if (activity.infoLine === '') navigation.navigate('Address');
    66 |       else navigation.navigate('Online');
    67 |     } catch (error) {

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:74:63
TS18047: 'user' is possibly 'null'.
    72 |   const leaveActivity = async (activity: IActivity, userId: string) => {
    73 |     const ActivityLeave = {...activity, attendees: activity?.attendees?.filter((id: string) => id !== userId)};
  > 74 |     const userLeave = {...user, status: 'online', activities: user.activities ? user.activities.filter((id: string) => id !== activity._id) : []};
       |                                                               ^^^^
    75 |     try {
    76 |       await ActivityServices.updateActivity(activity._id, ActivityLeave);
    77 |       // await ActivityServices.leaveActivity(activity._id, userId, inWaitingList=false);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:74:68
TS2339: Property 'activities' does not exist on type 'User'.
    72 |   const leaveActivity = async (activity: IActivity, userId: string) => {
    73 |     const ActivityLeave = {...activity, attendees: activity?.attendees?.filter((id: string) => id !== userId)};
  > 74 |     const userLeave = {...user, status: 'online', activities: user.activities ? user.activities.filter((id: string) => id !== activity._id) : []};
       |                                                                    ^^^^^^^^^^
    75 |     try {
    76 |       await ActivityServices.updateActivity(activity._id, ActivityLeave);
    77 |       // await ActivityServices.leaveActivity(activity._id, userId, inWaitingList=false);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:74:81
TS18047: 'user' is possibly 'null'.
    72 |   const leaveActivity = async (activity: IActivity, userId: string) => {
    73 |     const ActivityLeave = {...activity, attendees: activity?.attendees?.filter((id: string) => id !== userId)};
  > 74 |     const userLeave = {...user, status: 'online', activities: user.activities ? user.activities.filter((id: string) => id !== activity._id) : []};
       |                                                                                 ^^^^
    75 |     try {
    76 |       await ActivityServices.updateActivity(activity._id, ActivityLeave);
    77 |       // await ActivityServices.leaveActivity(activity._id, userId, inWaitingList=false);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:74:86
TS2339: Property 'activities' does not exist on type 'User'.
    72 |   const leaveActivity = async (activity: IActivity, userId: string) => {
    73 |     const ActivityLeave = {...activity, attendees: activity?.attendees?.filter((id: string) => id !== userId)};
  > 74 |     const userLeave = {...user, status: 'online', activities: user.activities ? user.activities.filter((id: string) => id !== activity._id) : []};
       |                                                                                      ^^^^^^^^^^
    75 |     try {
    76 |       await ActivityServices.updateActivity(activity._id, ActivityLeave);
    77 |       // await ActivityServices.leaveActivity(activity._id, userId, inWaitingList=false);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:78:37
TS18047: 'user' is possibly 'null'.
    76 |       await ActivityServices.updateActivity(activity._id, ActivityLeave);
    77 |       // await ActivityServices.leaveActivity(activity._id, userId, inWaitingList=false);
  > 78 |       await userServices.updateUser(user._id, userLeave);
       |                                     ^^^^
    79 |       navigation.navigate('Activities');
    80 |     } catch (error) {
    81 |       console.log('Error leaving activity', error);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:87:60
TS18047: 'user' is possibly 'null'.
    85 |   const handleParticipateAction = async (activity: IActivity) => {
    86 |     try {
  > 87 |       if (ParticipantsServices.isUserParticipate(activity, user._id)) {
       |                                                            ^^^^
    88 |         await leaveActivity(activity, user._id);
    89 |         navigation.navigate('Activities');
    90 |       } else {

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:88:39
TS18047: 'user' is possibly 'null'.
    86 |     try {
    87 |       if (ParticipantsServices.isUserParticipate(activity, user._id)) {
  > 88 |         await leaveActivity(activity, user._id);
       |                                       ^^^^
    89 |         navigation.navigate('Activities');
    90 |       } else {
    91 |         await joinActivity(activity, user._id);

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:91:38
TS18047: 'user' is possibly 'null'.
    89 |         navigation.navigate('Activities');
    90 |       } else {
  > 91 |         await joinActivity(activity, user._id);
       |                                      ^^^^
    92 |         setActivityView({...activity, attendees: [...(activity?.attendees ?? []), user._id]}); // mets à jour le contexte
    93 |         if (activity.infoLine === '') navigation.navigate('Address');
    94 |         else navigation.navigate('Online');

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:92:83
TS18047: 'user' is possibly 'null'.
    90 |       } else {
    91 |         await joinActivity(activity, user._id);
  > 92 |         setActivityView({...activity, attendees: [...(activity?.attendees ?? []), user._id]}); // mets à jour le contexte
       |                                                                                   ^^^^
    93 |         if (activity.infoLine === '') navigation.navigate('Address');
    94 |         else navigation.navigate('Online');
    95 |       }

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:127:67
TS18047: 'user' is possibly 'null'.
    125 |                     postal={activityView.location.postalCode}
    126 |                     infoLine={activityView.infoLine}
  > 127 |                     participate={activityView.attendees?.includes(user._id)}
        |                                                                   ^^^^
    128 |                   />
    129 |
    130 |                   <ActivityDetailsAuthorComponent />

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:142:25
TS18047: 'user' is possibly 'null'.
    140 |                     cbLeave={() => alert('Leave')}
    141 |                     cbInvite={() => alert('Invite')}
  > 142 |                     id={user._id}
        |                         ^^^^
    143 |                     act={activityView}
    144 |                   />
    145 |                 </View>

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:154:64
TS18047: 'user' is possibly 'null'.
    152 |                 <View style={stylesMobile.bottom}>
    153 |                   <View style={stylesMobile.containerButtonBottom}>
  > 154 |                     <ActivityDetailsButtonsBottomComponent id={user._id} />
        |                                                                ^^^^
    155 |                   </View>
    156 |                 </View>
    157 |               </Animated.ScrollView>

ERROR in ./src/pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code.tsx:175:67
TS18047: 'user' is possibly 'null'.
    173 |                     postal={activityView.location?.postalCode}
    174 |                     infoLine={activityView.infoLine}
  > 175 |                     participate={activityView.attendees?.includes(user._id)}
        |                                                                   ^^^^
    176 |                   />
    177 |                 </View>
    178 |               </View>

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:45:59
TS18047: 'user' is possibly 'null'.
    43 |   const {translations} = useSelector((state: RootState) => state.language);
    44 |   const [headerTitle, setHeaderTitle] = useState(translations.JsonActivityPages.JsonActivityManagement.JsonTitleCreateActivity);
  > 45 |   const [_roleApp, _setRoleApp] = useState<string | null>(user.roleApp ?? null);
       |                                                           ^^^^
    46 |   const [_rolePremium, _setRolePremium] = useState<string | null>(user.rolePremium ?? null);
    47 |   const [useInviteMorePeople, setUseInviteMorePeople] = useState(false);
    48 |   const dispatch = useDispatch();

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:45:64
TS2339: Property 'roleApp' does not exist on type 'User'.
    43 |   const {translations} = useSelector((state: RootState) => state.language);
    44 |   const [headerTitle, setHeaderTitle] = useState(translations.JsonActivityPages.JsonActivityManagement.JsonTitleCreateActivity);
  > 45 |   const [_roleApp, _setRoleApp] = useState<string | null>(user.roleApp ?? null);
       |                                                                ^^^^^^^
    46 |   const [_rolePremium, _setRolePremium] = useState<string | null>(user.rolePremium ?? null);
    47 |   const [useInviteMorePeople, setUseInviteMorePeople] = useState(false);
    48 |   const dispatch = useDispatch();

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:46:67
TS18047: 'user' is possibly 'null'.
    44 |   const [headerTitle, setHeaderTitle] = useState(translations.JsonActivityPages.JsonActivityManagement.JsonTitleCreateActivity);
    45 |   const [_roleApp, _setRoleApp] = useState<string | null>(user.roleApp ?? null);
  > 46 |   const [_rolePremium, _setRolePremium] = useState<string | null>(user.rolePremium ?? null);
       |                                                                   ^^^^
    47 |   const [useInviteMorePeople, setUseInviteMorePeople] = useState(false);
    48 |   const dispatch = useDispatch();
    49 |

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:46:72
TS2339: Property 'rolePremium' does not exist on type 'User'.
    44 |   const [headerTitle, setHeaderTitle] = useState(translations.JsonActivityPages.JsonActivityManagement.JsonTitleCreateActivity);
    45 |   const [_roleApp, _setRoleApp] = useState<string | null>(user.roleApp ?? null);
  > 46 |   const [_rolePremium, _setRolePremium] = useState<string | null>(user.rolePremium ?? null);
       |                                                                        ^^^^^^^^^^^
    47 |   const [useInviteMorePeople, setUseInviteMorePeople] = useState(false);
    48 |   const dispatch = useDispatch();
    49 |

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:160:23
TS18047: 'user' is possibly 'null'.
    158 |
    159 |   const onPrevStep = () => {
  > 160 |     if (step === 7 && user.roleApp === 'basicUser') {
        |                       ^^^^
    161 |       if (useInviteMorePeople) {
    162 |         setStep(4);
    163 |       } else {

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:160:28
TS2339: Property 'roleApp' does not exist on type 'User'.
    158 |
    159 |   const onPrevStep = () => {
  > 160 |     if (step === 7 && user.roleApp === 'basicUser') {
        |                            ^^^^^^^
    161 |       if (useInviteMorePeople) {
    162 |         setStep(4);
    163 |       } else {

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:322:13
TS18047: 'user' is possibly 'null'.
    320 |         );
    321 |       case 5:
  > 322 |         if (user.rolePremium !== 'noStarUser' || user.roleApp === 'ambassadorUser' || user.roleApp === 'adminUser') {
        |             ^^^^
    323 |           return (
    324 |             console.log('user.rolePremium', user.rolePremium),
    325 |             (

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:322:18
TS2339: Property 'rolePremium' does not exist on type 'User'.
    320 |         );
    321 |       case 5:
  > 322 |         if (user.rolePremium !== 'noStarUser' || user.roleApp === 'ambassadorUser' || user.roleApp === 'adminUser') {
        |                  ^^^^^^^^^^^
    323 |           return (
    324 |             console.log('user.rolePremium', user.rolePremium),
    325 |             (

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:322:50
TS18047: 'user' is possibly 'null'.
    320 |         );
    321 |       case 5:
  > 322 |         if (user.rolePremium !== 'noStarUser' || user.roleApp === 'ambassadorUser' || user.roleApp === 'adminUser') {
        |                                                  ^^^^
    323 |           return (
    324 |             console.log('user.rolePremium', user.rolePremium),
    325 |             (

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:322:55
TS2339: Property 'roleApp' does not exist on type 'User'.
    320 |         );
    321 |       case 5:
  > 322 |         if (user.rolePremium !== 'noStarUser' || user.roleApp === 'ambassadorUser' || user.roleApp === 'adminUser') {
        |                                                       ^^^^^^^
    323 |           return (
    324 |             console.log('user.rolePremium', user.rolePremium),
    325 |             (

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:322:87
TS18047: 'user' is possibly 'null'.
    320 |         );
    321 |       case 5:
  > 322 |         if (user.rolePremium !== 'noStarUser' || user.roleApp === 'ambassadorUser' || user.roleApp === 'adminUser') {
        |                                                                                       ^^^^
    323 |           return (
    324 |             console.log('user.rolePremium', user.rolePremium),
    325 |             (

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:322:92
TS2339: Property 'roleApp' does not exist on type 'User'.
    320 |         );
    321 |       case 5:
  > 322 |         if (user.rolePremium !== 'noStarUser' || user.roleApp === 'ambassadorUser' || user.roleApp === 'adminUser') {
        |                                                                                            ^^^^^^^
    323 |           return (
    324 |             console.log('user.rolePremium', user.rolePremium),
    325 |             (

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:324:45
TS18047: 'user' is possibly 'null'.
    322 |         if (user.rolePremium !== 'noStarUser' || user.roleApp === 'ambassadorUser' || user.roleApp === 'adminUser') {
    323 |           return (
  > 324 |             console.log('user.rolePremium', user.rolePremium),
        |                                             ^^^^
    325 |             (
    326 |               <CreateActivityPremiumFeaturesScreen
    327 |                 rolePremium={user.rolePremium ?? null}

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:324:50
TS2339: Property 'rolePremium' does not exist on type 'User'.
    322 |         if (user.rolePremium !== 'noStarUser' || user.roleApp === 'ambassadorUser' || user.roleApp === 'adminUser') {
    323 |           return (
  > 324 |             console.log('user.rolePremium', user.rolePremium),
        |                                                  ^^^^^^^^^^^
    325 |             (
    326 |               <CreateActivityPremiumFeaturesScreen
    327 |                 rolePremium={user.rolePremium ?? null}

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:327:30
TS18047: 'user' is possibly 'null'.
    325 |             (
    326 |               <CreateActivityPremiumFeaturesScreen
  > 327 |                 rolePremium={user.rolePremium ?? null}
        |                              ^^^^
    328 |                 onPrevStep={onPrevStep}
    329 |                 onNextStep={onNextStep}
    330 |                 setHeaderTitle={setHeaderTitle}

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:327:35
TS2339: Property 'rolePremium' does not exist on type 'User'.
    325 |             (
    326 |               <CreateActivityPremiumFeaturesScreen
  > 327 |                 rolePremium={user.rolePremium ?? null}
        |                                   ^^^^^^^^^^^
    328 |                 onPrevStep={onPrevStep}
    329 |                 onNextStep={onNextStep}
    330 |                 setHeaderTitle={setHeaderTitle}

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:339:13
TS18047: 'user' is possibly 'null'.
    337 |         break;
    338 |       case 6:
  > 339 |         if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
        |             ^^^^
    340 |           return <CreateActivityAmbassadorFeaturesScreen onPrevStep={onPrevStep} onNextStep={onNextStep} setHeaderTitle={setHeaderTitle} />;
    341 |         } else {
    342 |           onNextStep();

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:339:18
TS2339: Property 'roleApp' does not exist on type 'User'.
    337 |         break;
    338 |       case 6:
  > 339 |         if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
        |                  ^^^^^^^
    340 |           return <CreateActivityAmbassadorFeaturesScreen onPrevStep={onPrevStep} onNextStep={onNextStep} setHeaderTitle={setHeaderTitle} />;
    341 |         } else {
    342 |           onNextStep();

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:339:45
TS18047: 'user' is possibly 'null'.
    337 |         break;
    338 |       case 6:
  > 339 |         if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
        |                                             ^^^^
    340 |           return <CreateActivityAmbassadorFeaturesScreen onPrevStep={onPrevStep} onNextStep={onNextStep} setHeaderTitle={setHeaderTitle} />;
    341 |         } else {
    342 |           onNextStep();

ERROR in ./src/pages/ActivityModule/CreateActivitySection/Code.tsx:339:50
TS2339: Property 'roleApp' does not exist on type 'User'.
    337 |         break;
    338 |       case 6:
  > 339 |         if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
        |                                                  ^^^^^^^
    340 |           return <CreateActivityAmbassadorFeaturesScreen onPrevStep={onPrevStep} onNextStep={onNextStep} setHeaderTitle={setHeaderTitle} />;
    341 |         } else {
    342 |           onNextStep();

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:61:29
TS2339: Property 'roleApp' does not exist on type 'User'.
    59 |       }
    60 |
  > 61 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                             ^^^^^^^
    62 |
    63 |       const activityData = await ActivityServices.getActivities(currentUserId,isAdmin);
    64 |       if (!activityData) return;

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:61:61
TS2339: Property 'roleApp' does not exist on type 'User'.
    59 |       }
    60 |
  > 61 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                                                             ^^^^^^^
    62 |
    63 |       const activityData = await ActivityServices.getActivities(currentUserId,isAdmin);
    64 |       if (!activityData) return;

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:179:26
TS18047: 'user' is possibly 'null'.
    177 |   const fetchActivities = async () => {
    178 |     try {
  > 179 |         const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
        |                          ^^^^
    180 |
    181 |         const activityData = await ActivityServices.getActivities(user._id, isAdmin);
    182 |         if (!activityData) return;

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:179:31
TS2339: Property 'roleApp' does not exist on type 'User'.
    177 |   const fetchActivities = async () => {
    178 |     try {
  > 179 |         const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
        |                               ^^^^^^^
    180 |
    181 |         const activityData = await ActivityServices.getActivities(user._id, isAdmin);
    182 |         if (!activityData) return;

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:179:58
TS18047: 'user' is possibly 'null'.
    177 |   const fetchActivities = async () => {
    178 |     try {
  > 179 |         const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
        |                                                          ^^^^
    180 |
    181 |         const activityData = await ActivityServices.getActivities(user._id, isAdmin);
    182 |         if (!activityData) return;

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:179:63
TS2339: Property 'roleApp' does not exist on type 'User'.
    177 |   const fetchActivities = async () => {
    178 |     try {
  > 179 |         const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
        |                                                               ^^^^^^^
    180 |
    181 |         const activityData = await ActivityServices.getActivities(user._id, isAdmin);
    182 |         if (!activityData) return;

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:181:67
TS18047: 'user' is possibly 'null'.
    179 |         const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
    180 |
  > 181 |         const activityData = await ActivityServices.getActivities(user._id, isAdmin);
        |                                                                   ^^^^
    182 |         if (!activityData) return;
    183 |
    184 |       const userActivities = activityData.userOrganisedActivities;

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:189:57
TS18047: 'user' is possibly 'null'.
    187 |       setActivityCount(cpt);
    188 |
  > 189 |        const userFetch = await userServices.getUserById(user._id);
        |                                                         ^^^^
    190 |                       if (!userFetch) throw new Error('User not found');
    191 |       
    192 |                       setUserUpdate(userFetch);

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:196:63
TS18047: 'user' is possibly 'null'.
    194 |       // 🇫🇷 Affiche le modal si le téléphone n'est pas renseigné ou si la date de naissance n'est pas renseignée et que l'utilisateur participe à 5 activités ou plus.
    195 |       // 🇬🇧 Show the modal if the phone is missing or if the birth date is missing and the user participates in 5 or more activities.
  > 196 |       console.log(`${cpt} Nombre d'activités organisées par ${user.userName}`);
        |                                                               ^^^^
    197 |       if (!user.phone || (!user.dateOfBirth && cpt === 4)) {
    198 |         toggleCompleteModal();
    199 |       }

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:196:68
TS2339: Property 'userName' does not exist on type 'User'.
    194 |       // 🇫🇷 Affiche le modal si le téléphone n'est pas renseigné ou si la date de naissance n'est pas renseignée et que l'utilisateur participe à 5 activités ou plus.
    195 |       // 🇬🇧 Show the modal if the phone is missing or if the birth date is missing and the user participates in 5 or more activities.
  > 196 |       console.log(`${cpt} Nombre d'activités organisées par ${user.userName}`);
        |                                                                    ^^^^^^^^
    197 |       if (!user.phone || (!user.dateOfBirth && cpt === 4)) {
    198 |         toggleCompleteModal();
    199 |       }

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:197:12
TS18047: 'user' is possibly 'null'.
    195 |       // 🇬🇧 Show the modal if the phone is missing or if the birth date is missing and the user participates in 5 or more activities.
    196 |       console.log(`${cpt} Nombre d'activités organisées par ${user.userName}`);
  > 197 |       if (!user.phone || (!user.dateOfBirth && cpt === 4)) {
        |            ^^^^
    198 |         toggleCompleteModal();
    199 |       }
    200 |       const value = await AsyncStorage.getItem('isAdded');

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:197:17
TS2339: Property 'phone' does not exist on type 'User'.
    195 |       // 🇬🇧 Show the modal if the phone is missing or if the birth date is missing and the user participates in 5 or more activities.
    196 |       console.log(`${cpt} Nombre d'activités organisées par ${user.userName}`);
  > 197 |       if (!user.phone || (!user.dateOfBirth && cpt === 4)) {
        |                 ^^^^^
    198 |         toggleCompleteModal();
    199 |       }
    200 |       const value = await AsyncStorage.getItem('isAdded');

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:197:28
TS18047: 'user' is possibly 'null'.
    195 |       // 🇬🇧 Show the modal if the phone is missing or if the birth date is missing and the user participates in 5 or more activities.
    196 |       console.log(`${cpt} Nombre d'activités organisées par ${user.userName}`);
  > 197 |       if (!user.phone || (!user.dateOfBirth && cpt === 4)) {
        |                            ^^^^
    198 |         toggleCompleteModal();
    199 |       }
    200 |       const value = await AsyncStorage.getItem('isAdded');

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:197:33
TS2339: Property 'dateOfBirth' does not exist on type 'User'.
    195 |       // 🇬🇧 Show the modal if the phone is missing or if the birth date is missing and the user participates in 5 or more activities.
    196 |       console.log(`${cpt} Nombre d'activités organisées par ${user.userName}`);
  > 197 |       if (!user.phone || (!user.dateOfBirth && cpt === 4)) {
        |                                 ^^^^^^^^^^^
    198 |         toggleCompleteModal();
    199 |       }
    200 |       const value = await AsyncStorage.getItem('isAdded');

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:536:17
TS18047: 'user' is possibly 'null'.
    534 |       setCurrentActivity({
    535 |         ...currentActivity,
  > 536 |         author: user._id,
        |                 ^^^^
    537 |         attendees: [user._id],
    538 |         addressOnlyForAttendees : switchBtn1,
    539 |         createAtivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:537:21
TS18047: 'user' is possibly 'null'.
    535 |         ...currentActivity,
    536 |         author: user._id,
  > 537 |         attendees: [user._id],
        |                     ^^^^
    538 |         addressOnlyForAttendees : switchBtn1,
    539 |         createAtivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',
    540 |         attendeesValidation: currentActivity.attendeesValidation ? currentActivity.attendeesValidation : false,

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:570:10
TS18047: 'user' is possibly 'null'.
    568 |     }else {
    569 |       if (
  > 570 |         !user.phone || 
        |          ^^^^
    571 |         (activityCount === 4 && !user.dateOfBirth) || (!isAdded && (activityCount === 9 || 
    572 |         activityCount === 14 || 
    573 |         activityCount === 19))

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:570:15
TS2339: Property 'phone' does not exist on type 'User'.
    568 |     }else {
    569 |       if (
  > 570 |         !user.phone || 
        |               ^^^^^
    571 |         (activityCount === 4 && !user.dateOfBirth) || (!isAdded && (activityCount === 9 || 
    572 |         activityCount === 14 || 
    573 |         activityCount === 19))

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:571:34
TS18047: 'user' is possibly 'null'.
    569 |       if (
    570 |         !user.phone || 
  > 571 |         (activityCount === 4 && !user.dateOfBirth) || (!isAdded && (activityCount === 9 || 
        |                                  ^^^^
    572 |         activityCount === 14 || 
    573 |         activityCount === 19))
    574 |       ){

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:571:39
TS2339: Property 'dateOfBirth' does not exist on type 'User'.
    569 |       if (
    570 |         !user.phone || 
  > 571 |         (activityCount === 4 && !user.dateOfBirth) || (!isAdded && (activityCount === 9 || 
        |                                       ^^^^^^^^^^^
    572 |         activityCount === 14 || 
    573 |         activityCount === 19))
    574 |       ){

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:616:25
TS18047: 'user' is possibly 'null'.
    614 |               setCurrentActivity({
    615 |                 ...currentActivity,
  > 616 |                 author: user._id,
        |                         ^^^^
    617 |                 attendees: [user._id],
    618 |                 createAtivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',
    619 |                 attendeesValidation: currentActivity.attendeesValidation ? currentActivity.attendeesValidation : false,

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:617:29
TS18047: 'user' is possibly 'null'.
    615 |                 ...currentActivity,
    616 |                 author: user._id,
  > 617 |                 attendees: [user._id],
        |                             ^^^^
    618 |                 createAtivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',
    619 |                 attendeesValidation: currentActivity.attendeesValidation ? currentActivity.attendeesValidation : false,
    620 |               } as IActivity);

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:753:107
TS18047: 'user' is possibly 'null'.
    751 |         {/* 🇫🇷 Ce modal s'affiche pour compléter le profil secret de l'utilisateur afin qu'il puisse créer une activité.
    752 |         🇬🇧 This modal appears to complete the user's secret profile so they can create an activity. */}
  > 753 |         <CompleteProfileScreen onClose={toggleCompleteModal} isVisible={showCompleteModal} userFriendId= {user._id} action="createActivity" phone={!user.phone} dateOfBirth={(userUpdate?.activities?.length ?? 0) === 4 && !userUpdate?.dateOfBirth} moreAboutYou={activityCount === 9 || activityCount === 14 || activityCount === 19} />  
        |                                                                                                           ^^^^
    754 |         <SuccesModal modalVisible={showSuccesModal} setModalVisible={setShowSuccesModal} message={translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonUpdateDone} action="createActivity"/>
    755 |       </View>
    756 |     </TouchableWithoutFeedback>

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:753:149
TS18047: 'user' is possibly 'null'.
    751 |         {/* 🇫🇷 Ce modal s'affiche pour compléter le profil secret de l'utilisateur afin qu'il puisse créer une activité.
    752 |         🇬🇧 This modal appears to complete the user's secret profile so they can create an activity. */}
  > 753 |         <CompleteProfileScreen onClose={toggleCompleteModal} isVisible={showCompleteModal} userFriendId= {user._id} action="createActivity" phone={!user.phone} dateOfBirth={(userUpdate?.activities?.length ?? 0) === 4 && !userUpdate?.dateOfBirth} moreAboutYou={activityCount === 9 || activityCount === 14 || activityCount === 19} />  
        |                                                                                                                                                     ^^^^
    754 |         <SuccesModal modalVisible={showSuccesModal} setModalVisible={setShowSuccesModal} message={translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonUpdateDone} action="createActivity"/>
    755 |       </View>
    756 |     </TouchableWithoutFeedback>

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code.tsx:753:154
TS2339: Property 'phone' does not exist on type 'User'.
    751 |         {/* 🇫🇷 Ce modal s'affiche pour compléter le profil secret de l'utilisateur afin qu'il puisse créer une activité.
    752 |         🇬🇧 This modal appears to complete the user's secret profile so they can create an activity. */}
  > 753 |         <CompleteProfileScreen onClose={toggleCompleteModal} isVisible={showCompleteModal} userFriendId= {user._id} action="createActivity" phone={!user.phone} dateOfBirth={(userUpdate?.activities?.length ?? 0) === 4 && !userUpdate?.dateOfBirth} moreAboutYou={activityCount === 9 || activityCount === 14 || activityCount === 19} />  
        |                                                                                                                                                          ^^^^^
    754 |         <SuccesModal modalVisible={showSuccesModal} setModalVisible={setShowSuccesModal} message={translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonUpdateDone} action="createActivity"/>
    755 |       </View>
    756 |     </TouchableWithoutFeedback>

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDescriptionScreen/Code.tsx:80:21
TS18047: 'user' is possibly 'null'.
    78 |
    79 |   const fetchActivitiesData = async () => {
  > 80 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                     ^^^^
    81 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
    82 |     if (activitiesData) {
    83 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDescriptionScreen/Code.tsx:80:26
TS2339: Property 'roleApp' does not exist on type 'User'.
    78 |
    79 |   const fetchActivitiesData = async () => {
  > 80 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                          ^^^^^^^
    81 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
    82 |     if (activitiesData) {
    83 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDescriptionScreen/Code.tsx:80:53
TS18047: 'user' is possibly 'null'.
    78 |
    79 |   const fetchActivitiesData = async () => {
  > 80 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                     ^^^^
    81 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
    82 |     if (activitiesData) {
    83 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDescriptionScreen/Code.tsx:80:58
TS2339: Property 'roleApp' does not exist on type 'User'.
    78 |
    79 |   const fetchActivitiesData = async () => {
  > 80 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                          ^^^^^^^
    81 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
    82 |     if (activitiesData) {
    83 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDescriptionScreen/Code.tsx:81:65
TS18047: 'user' is possibly 'null'.
    79 |   const fetchActivitiesData = async () => {
    80 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
  > 81 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
       |                                                                 ^^^^
    82 |     if (activitiesData) {
    83 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));
    84 |       dispatch(ActivitiesSlice.actions.setUserOrganisedActivities({id: nanoid(), value: activitiesData.userOrganisedActivities}));

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDescriptionScreen/Code.tsx:177:32
TS18047: 'user' is possibly 'null'.
    175 |
    176 |       // ✅ Récupérer les utilisateurs bloqués
  > 177 |       const listBlockedUsers = user.blockList || [];
        |                                ^^^^
    178 |
    179 |       // ✅ Ajouter ces utilisateurs à la liste unApprovedUsers de l'activité
    180 |       const initialUnapproved = currentActivity.unApprovedUsers || [];

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityDescriptionScreen/Code.tsx:177:37
TS2339: Property 'blockList' does not exist on type 'User'.
    175 |
    176 |       // ✅ Récupérer les utilisateurs bloqués
  > 177 |       const listBlockedUsers = user.blockList || [];
        |                                     ^^^^^^^^^
    178 |
    179 |       // ✅ Ajouter ces utilisateurs à la liste unApprovedUsers de l'activité
    180 |       const initialUnapproved = currentActivity.unApprovedUsers || [];

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityHelpForOrganizersScreen/Code.tsx:43:38
TS2339: Property 'spokenLanguage' does not exist on type 'User'.
    41 |
    42 |   const flagsDetails = countriesListSquareFlags.filter(flag => {
  > 43 |     const languageSpokenFlag = user?.spokenLanguage?.includes(flag.bigram);
       |                                      ^^^^^^^^^^^^^^
    44 |     return languageSpokenFlag;
    45 |   });
    46 |

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityHelpForOrganizersScreen/Code.tsx:153:43
TS2339: Property 'spokenLanguage' does not exist on type 'User'.
    151 |         <SwitchBtn state={peopleMyLanguage} setState={peopleMyLanguageFunction} />
    152 |       </View>
  > 153 |       {peopleMyLanguage === true && user?.spokenLanguage && (
        |                                           ^^^^^^^^^^^^^^
    154 |         <View style={styles.flagsContainer}>
    155 |           {flagsDetails.map(({FlagComponent, bigram}:{FlagComponent:React.ComponentType<{width:number, height:number}>, bigram:string}) => (
    156 |             <TouchableOpacity

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityManageParticipationScreen/Code.tsx:58:33
TS2339: Property 'roleApp' does not exist on type 'User'.
    56 |   const conditionNeedRef = useRef<boolean>(true);
    57 |
  > 58 |   const hasElevatedRole = user?.roleApp === 'adminUser' || user?.roleApp === 'moderatorUser' || user?.rolePremium === 'diamondStarUser';
       |                                 ^^^^^^^
    59 |
    60 |   //Fonction pour activiter l'option illimité d'invités
    61 |   const handleSwitchUnlimitted = (state: boolean) => {

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityManageParticipationScreen/Code.tsx:58:66
TS2339: Property 'roleApp' does not exist on type 'User'.
    56 |   const conditionNeedRef = useRef<boolean>(true);
    57 |
  > 58 |   const hasElevatedRole = user?.roleApp === 'adminUser' || user?.roleApp === 'moderatorUser' || user?.rolePremium === 'diamondStarUser';
       |                                                                  ^^^^^^^
    59 |
    60 |   //Fonction pour activiter l'option illimité d'invités
    61 |   const handleSwitchUnlimitted = (state: boolean) => {

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityManageParticipationScreen/Code.tsx:58:103
TS2339: Property 'rolePremium' does not exist on type 'User'.
    56 |   const conditionNeedRef = useRef<boolean>(true);
    57 |
  > 58 |   const hasElevatedRole = user?.roleApp === 'adminUser' || user?.roleApp === 'moderatorUser' || user?.rolePremium === 'diamondStarUser';
       |                                                                                                       ^^^^^^^^^^^
    59 |
    60 |   //Fonction pour activiter l'option illimité d'invités
    61 |   const handleSwitchUnlimitted = (state: boolean) => {

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityPremiumFeaturesScreen/Code.tsx:136:11
TS18047: 'user' is possibly 'null'.
    134 |       let updatedRepeatDays: number[] = [];
    135 |
  > 136 |       if (user.roleApp !== 'adminUser') {
        |           ^^^^
    137 |         // NON ADMIN : un seul jour possible
    138 |         if (wasSelected) {
    139 |           // Ne pas autoriser à décocher le seul jour

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateActivityPremiumFeaturesScreen/Code.tsx:136:16
TS2339: Property 'roleApp' does not exist on type 'User'.
    134 |       let updatedRepeatDays: number[] = [];
    135 |
  > 136 |       if (user.roleApp !== 'adminUser') {
        |                ^^^^^^^
    137 |         // NON ADMIN : un seul jour possible
    138 |         if (wasSelected) {
    139 |           // Ne pas autoriser à décocher le seul jour

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:61:29
TS2339: Property 'roleApp' does not exist on type 'User'.
    59 |       }
    60 |
  > 61 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                             ^^^^^^^
    62 |
    63 |       const activityData = await ActivityServices.getActivities(currentUserId,isAdmin);
    64 |       if (!activityData) return;

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:61:61
TS2339: Property 'roleApp' does not exist on type 'User'.
    59 |       }
    60 |
  > 61 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                                                             ^^^^^^^
    62 |
    63 |       const activityData = await ActivityServices.getActivities(currentUserId,isAdmin);
    64 |       if (!activityData) return;

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:181:26
TS18047: 'user' is possibly 'null'.
    179 |   const fetchActivities = async () => {
    180 |     try {
  > 181 |         const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
        |                          ^^^^
    182 |
    183 |         const activityData = await ActivityServices.getActivities(user._id, isAdmin);
    184 |         if (!activityData) return;

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:181:31
TS2339: Property 'roleApp' does not exist on type 'User'.
    179 |   const fetchActivities = async () => {
    180 |     try {
  > 181 |         const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
        |                               ^^^^^^^
    182 |
    183 |         const activityData = await ActivityServices.getActivities(user._id, isAdmin);
    184 |         if (!activityData) return;

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:181:58
TS18047: 'user' is possibly 'null'.
    179 |   const fetchActivities = async () => {
    180 |     try {
  > 181 |         const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
        |                                                          ^^^^
    182 |
    183 |         const activityData = await ActivityServices.getActivities(user._id, isAdmin);
    184 |         if (!activityData) return;

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:181:63
TS2339: Property 'roleApp' does not exist on type 'User'.
    179 |   const fetchActivities = async () => {
    180 |     try {
  > 181 |         const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
        |                                                               ^^^^^^^
    182 |
    183 |         const activityData = await ActivityServices.getActivities(user._id, isAdmin);
    184 |         if (!activityData) return;

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:183:67
TS18047: 'user' is possibly 'null'.
    181 |         const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
    182 |
  > 183 |         const activityData = await ActivityServices.getActivities(user._id, isAdmin);
        |                                                                   ^^^^
    184 |         if (!activityData) return;
    185 |
    186 |       const userActivities = activityData.userOrganisedActivities;

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:191:57
TS18047: 'user' is possibly 'null'.
    189 |       setActivityCount(cpt);
    190 |
  > 191 |        const userFetch = await userServices.getUserById(user._id);
        |                                                         ^^^^
    192 |                       if (!userFetch) throw new Error('User not found');
    193 |       
    194 |                       setUserUpdate(userFetch);

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:198:63
TS18047: 'user' is possibly 'null'.
    196 |       // 🇫🇷 Affiche le modal si le téléphone n'est pas renseigné ou si la date de naissance n'est pas renseignée et que l'utilisateur participe à 5 activités ou plus.
    197 |       // 🇬🇧 Show the modal if the phone is missing or if the birth date is missing and the user participates in 5 or more activities.
  > 198 |       console.log(`${cpt} Nombre d'activités organisées par ${user.userName}`);
        |                                                               ^^^^
    199 |       if (!user.phone || (!user.dateOfBirth && cpt === 4)) {
    200 |         toggleCompleteModal();
    201 |       }

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:198:68
TS2339: Property 'userName' does not exist on type 'User'.
    196 |       // 🇫🇷 Affiche le modal si le téléphone n'est pas renseigné ou si la date de naissance n'est pas renseignée et que l'utilisateur participe à 5 activités ou plus.
    197 |       // 🇬🇧 Show the modal if the phone is missing or if the birth date is missing and the user participates in 5 or more activities.
  > 198 |       console.log(`${cpt} Nombre d'activités organisées par ${user.userName}`);
        |                                                                    ^^^^^^^^
    199 |       if (!user.phone || (!user.dateOfBirth && cpt === 4)) {
    200 |         toggleCompleteModal();
    201 |       }

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:199:12
TS18047: 'user' is possibly 'null'.
    197 |       // 🇬🇧 Show the modal if the phone is missing or if the birth date is missing and the user participates in 5 or more activities.
    198 |       console.log(`${cpt} Nombre d'activités organisées par ${user.userName}`);
  > 199 |       if (!user.phone || (!user.dateOfBirth && cpt === 4)) {
        |            ^^^^
    200 |         toggleCompleteModal();
    201 |       }
    202 |       const value = await AsyncStorage.getItem('isAdded');

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:199:17
TS2339: Property 'phone' does not exist on type 'User'.
    197 |       // 🇬🇧 Show the modal if the phone is missing or if the birth date is missing and the user participates in 5 or more activities.
    198 |       console.log(`${cpt} Nombre d'activités organisées par ${user.userName}`);
  > 199 |       if (!user.phone || (!user.dateOfBirth && cpt === 4)) {
        |                 ^^^^^
    200 |         toggleCompleteModal();
    201 |       }
    202 |       const value = await AsyncStorage.getItem('isAdded');

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:199:28
TS18047: 'user' is possibly 'null'.
    197 |       // 🇬🇧 Show the modal if the phone is missing or if the birth date is missing and the user participates in 5 or more activities.
    198 |       console.log(`${cpt} Nombre d'activités organisées par ${user.userName}`);
  > 199 |       if (!user.phone || (!user.dateOfBirth && cpt === 4)) {
        |                            ^^^^
    200 |         toggleCompleteModal();
    201 |       }
    202 |       const value = await AsyncStorage.getItem('isAdded');

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:199:33
TS2339: Property 'dateOfBirth' does not exist on type 'User'.
    197 |       // 🇬🇧 Show the modal if the phone is missing or if the birth date is missing and the user participates in 5 or more activities.
    198 |       console.log(`${cpt} Nombre d'activités organisées par ${user.userName}`);
  > 199 |       if (!user.phone || (!user.dateOfBirth && cpt === 4)) {
        |                                 ^^^^^^^^^^^
    200 |         toggleCompleteModal();
    201 |       }
    202 |       const value = await AsyncStorage.getItem('isAdded');

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:554:17
TS18047: 'user' is possibly 'null'.
    552 |       setCurrentActivity({
    553 |         ...currentActivity,
  > 554 |         author: user._id,
        |                 ^^^^
    555 |         title: title,
    556 |         attendees: [user._id],
    557 |         addressOnlyForAttendees : switchBtn1,

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:556:21
TS18047: 'user' is possibly 'null'.
    554 |         author: user._id,
    555 |         title: title,
  > 556 |         attendees: [user._id],
        |                     ^^^^
    557 |         addressOnlyForAttendees : switchBtn1,
    558 |         createAtivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',
    559 |         attendeesValidation: currentActivity.attendeesValidation ? currentActivity.attendeesValidation : false,

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:607:25
TS18047: 'user' is possibly 'null'.
    605 |               setCurrentActivity({
    606 |                 ...currentActivity,
  > 607 |                 author: user._id,
        |                         ^^^^
    608 |                 title: title,
    609 |                 attendees: [user._id],
    610 |                 createAtivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:609:29
TS18047: 'user' is possibly 'null'.
    607 |                 author: user._id,
    608 |                 title: title,
  > 609 |                 attendees: [user._id],
        |                             ^^^^
    610 |                 createAtivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',
    611 |                 attendeesValidation: currentActivity.attendeesValidation ? currentActivity.attendeesValidation : false,
    612 |               } as IActivity);

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:742:24
TS18047: 'user' is possibly 'null'.
    740 |                 onPress: () => {
    741 |                   if (
  > 742 |                       !user.phone || 
        |                        ^^^^
    743 |                       (activityCount === 4 && !user.dateOfBirth) || (!isAdded && (activityCount === 9 || 
    744 |                       activityCount === 14 || 
    745 |                       activityCount === 19))

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:742:29
TS2339: Property 'phone' does not exist on type 'User'.
    740 |                 onPress: () => {
    741 |                   if (
  > 742 |                       !user.phone || 
        |                             ^^^^^
    743 |                       (activityCount === 4 && !user.dateOfBirth) || (!isAdded && (activityCount === 9 || 
    744 |                       activityCount === 14 || 
    745 |                       activityCount === 19))

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:743:48
TS18047: 'user' is possibly 'null'.
    741 |                   if (
    742 |                       !user.phone || 
  > 743 |                       (activityCount === 4 && !user.dateOfBirth) || (!isAdded && (activityCount === 9 || 
        |                                                ^^^^
    744 |                       activityCount === 14 || 
    745 |                       activityCount === 19))
    746 |                       

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:743:53
TS2339: Property 'dateOfBirth' does not exist on type 'User'.
    741 |                   if (
    742 |                       !user.phone || 
  > 743 |                       (activityCount === 4 && !user.dateOfBirth) || (!isAdded && (activityCount === 9 || 
        |                                                     ^^^^^^^^^^^
    744 |                       activityCount === 14 || 
    745 |                       activityCount === 19))
    746 |                       

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:761:107
TS18047: 'user' is possibly 'null'.
    759 |         {/* 🇫🇷 Ce modal s'affiche pour compléter le profil secret de l'utilisateur afin qu'il puisse créer une activité.
    760 |         🇬🇧 This modal appears to complete the user's secret profile so they can create an activity. */}
  > 761 |         <CompleteProfileScreen onClose={toggleCompleteModal} isVisible={showCompleteModal} userFriendId= {user._id} action="createActivity" phone={!user.phone} dateOfBirth={(userUpdate?.activities?.length ?? 0) === 4 && !userUpdate?.dateOfBirth} moreAboutYou={activityCount === 9 || activityCount === 14 || activityCount === 19} />  
        |                                                                                                           ^^^^
    762 |         <SuccesModal modalVisible={showSuccesModal} setModalVisible={setShowSuccesModal} message={translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonUpdateDone} action="createActivity"/>
    763 |       </View>
    764 |     </TouchableWithoutFeedback>

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:761:149
TS18047: 'user' is possibly 'null'.
    759 |         {/* 🇫🇷 Ce modal s'affiche pour compléter le profil secret de l'utilisateur afin qu'il puisse créer une activité.
    760 |         🇬🇧 This modal appears to complete the user's secret profile so they can create an activity. */}
  > 761 |         <CompleteProfileScreen onClose={toggleCompleteModal} isVisible={showCompleteModal} userFriendId= {user._id} action="createActivity" phone={!user.phone} dateOfBirth={(userUpdate?.activities?.length ?? 0) === 4 && !userUpdate?.dateOfBirth} moreAboutYou={activityCount === 9 || activityCount === 14 || activityCount === 19} />  
        |                                                                                                                                                     ^^^^
    762 |         <SuccesModal modalVisible={showSuccesModal} setModalVisible={setShowSuccesModal} message={translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonUpdateDone} action="createActivity"/>
    763 |       </View>
    764 |     </TouchableWithoutFeedback>

ERROR in ./src/pages/ActivityModule/CreateActivitySection/CreateClassicOrStepByStepActivityScreen/Code.tsx:761:154
TS2339: Property 'phone' does not exist on type 'User'.
    759 |         {/* 🇫🇷 Ce modal s'affiche pour compléter le profil secret de l'utilisateur afin qu'il puisse créer une activité.
    760 |         🇬🇧 This modal appears to complete the user's secret profile so they can create an activity. */}
  > 761 |         <CompleteProfileScreen onClose={toggleCompleteModal} isVisible={showCompleteModal} userFriendId= {user._id} action="createActivity" phone={!user.phone} dateOfBirth={(userUpdate?.activities?.length ?? 0) === 4 && !userUpdate?.dateOfBirth} moreAboutYou={activityCount === 9 || activityCount === 14 || activityCount === 19} />  
        |                                                                                                                                                          ^^^^^
    762 |         <SuccesModal modalVisible={showSuccesModal} setModalVisible={setShowSuccesModal} message={translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonUpdateDone} action="createActivity"/>
    763 |       </View>
    764 |     </TouchableWithoutFeedback>

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/Code.tsx:54:58
TS18047: 'user' is possibly 'null'.
    52 |   const { translations } = useSelector((state: RootState) => state.language);
    53 |   const [headerTitle, setHeaderTitle] = useState(currentActivity?.createActivityType === 'classic' ? 'Classic' : 'Parcours');
  > 54 |   const [roleApp, _setRoleApp] = useState<string | null>(user.roleApp ?? null);
       |                                                          ^^^^
    55 |   const [rolePremium, _setRolePremium] = useState<string | null>(user.rolePremium ?? null);
    56 |
    57 |   const resetSteps = () => {

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/Code.tsx:54:63
TS2339: Property 'roleApp' does not exist on type 'User'.
    52 |   const { translations } = useSelector((state: RootState) => state.language);
    53 |   const [headerTitle, setHeaderTitle] = useState(currentActivity?.createActivityType === 'classic' ? 'Classic' : 'Parcours');
  > 54 |   const [roleApp, _setRoleApp] = useState<string | null>(user.roleApp ?? null);
       |                                                               ^^^^^^^
    55 |   const [rolePremium, _setRolePremium] = useState<string | null>(user.rolePremium ?? null);
    56 |
    57 |   const resetSteps = () => {

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/Code.tsx:55:66
TS18047: 'user' is possibly 'null'.
    53 |   const [headerTitle, setHeaderTitle] = useState(currentActivity?.createActivityType === 'classic' ? 'Classic' : 'Parcours');
    54 |   const [roleApp, _setRoleApp] = useState<string | null>(user.roleApp ?? null);
  > 55 |   const [rolePremium, _setRolePremium] = useState<string | null>(user.rolePremium ?? null);
       |                                                                  ^^^^
    56 |
    57 |   const resetSteps = () => {
    58 |     // setStep(1);

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/Code.tsx:55:71
TS2339: Property 'rolePremium' does not exist on type 'User'.
    53 |   const [headerTitle, setHeaderTitle] = useState(currentActivity?.createActivityType === 'classic' ? 'Classic' : 'Parcours');
    54 |   const [roleApp, _setRoleApp] = useState<string | null>(user.roleApp ?? null);
  > 55 |   const [rolePremium, _setRolePremium] = useState<string | null>(user.rolePremium ?? null);
       |                                                                       ^^^^^^^^^^^
    56 |
    57 |   const resetSteps = () => {
    58 |     // setStep(1);

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateActivityDescriptionScreen/Code.tsx:80:21
TS18047: 'user' is possibly 'null'.
    78 |
    79 |   const fetchActivitiesData = async () => {
  > 80 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                     ^^^^
    81 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
    82 |     if (activitiesData) {
    83 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateActivityDescriptionScreen/Code.tsx:80:26
TS2339: Property 'roleApp' does not exist on type 'User'.
    78 |
    79 |   const fetchActivitiesData = async () => {
  > 80 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                          ^^^^^^^
    81 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
    82 |     if (activitiesData) {
    83 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateActivityDescriptionScreen/Code.tsx:80:53
TS18047: 'user' is possibly 'null'.
    78 |
    79 |   const fetchActivitiesData = async () => {
  > 80 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                     ^^^^
    81 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
    82 |     if (activitiesData) {
    83 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateActivityDescriptionScreen/Code.tsx:80:58
TS2339: Property 'roleApp' does not exist on type 'User'.
    78 |
    79 |   const fetchActivitiesData = async () => {
  > 80 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                          ^^^^^^^
    81 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
    82 |     if (activitiesData) {
    83 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateActivityDescriptionScreen/Code.tsx:81:65
TS18047: 'user' is possibly 'null'.
    79 |   const fetchActivitiesData = async () => {
    80 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
  > 81 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
       |                                                                 ^^^^
    82 |     if (activitiesData) {
    83 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));
    84 |       dispatch(ActivitiesSlice.actions.setUserOrganisedActivities({id: nanoid(), value: activitiesData.userOrganisedActivities}));

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateActivityHelpForOrganizersScreen/Code.tsx:43:38
TS2339: Property 'spokenLanguage' does not exist on type 'User'.
    41 |
    42 |   const flagsDetails = countriesListSquareFlags.filter(flag => {
  > 43 |     const languageSpokenFlag = user?.spokenLanguage?.includes(flag.bigram);
       |                                      ^^^^^^^^^^^^^^
    44 |     return languageSpokenFlag;
    45 |   });
    46 |

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateActivityHelpForOrganizersScreen/Code.tsx:153:43
TS2339: Property 'spokenLanguage' does not exist on type 'User'.
    151 |         <SwitchBtn state={peopleMyLanguage} setState={peopleMyLanguageFunction} />
    152 |       </View>
  > 153 |       {peopleMyLanguage === true && user?.spokenLanguage && (
        |                                           ^^^^^^^^^^^^^^
    154 |         <View style={styles.flagsContainer}>
    155 |           {flagsDetails.map(({FlagComponent, bigram}:{FlagComponent:React.ComponentType<{width:number, height:number}>, bigram:string}) => (
    156 |             <TouchableOpacity

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateActivityManageParticipationScreen/Code.tsx:53:33
TS2339: Property 'roleApp' does not exist on type 'User'.
    51 |   const conditionNeedRef = useRef<boolean>(true);
    52 |   
  > 53 |   const hasElevatedRole = user?.roleApp === 'adminUser' || user?.roleApp === 'moderatorUser' || user?.rolePremium === 'diamondStarUser';
       |                                 ^^^^^^^
    54 |
    55 |   //Fonction pour activiter l'option illimité d'invités
    56 |   const handleSwitchUnlimitted = (state: boolean) => {

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateActivityManageParticipationScreen/Code.tsx:53:66
TS2339: Property 'roleApp' does not exist on type 'User'.
    51 |   const conditionNeedRef = useRef<boolean>(true);
    52 |   
  > 53 |   const hasElevatedRole = user?.roleApp === 'adminUser' || user?.roleApp === 'moderatorUser' || user?.rolePremium === 'diamondStarUser';
       |                                                                  ^^^^^^^
    54 |
    55 |   //Fonction pour activiter l'option illimité d'invités
    56 |   const handleSwitchUnlimitted = (state: boolean) => {

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateActivityManageParticipationScreen/Code.tsx:53:103
TS2339: Property 'rolePremium' does not exist on type 'User'.
    51 |   const conditionNeedRef = useRef<boolean>(true);
    52 |   
  > 53 |   const hasElevatedRole = user?.roleApp === 'adminUser' || user?.roleApp === 'moderatorUser' || user?.rolePremium === 'diamondStarUser';
       |                                                                                                       ^^^^^^^^^^^
    54 |
    55 |   //Fonction pour activiter l'option illimité d'invités
    56 |   const handleSwitchUnlimitted = (state: boolean) => {

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateClassicOrStepByStepActivityScreen/Code.tsx:51:29
TS2339: Property 'roleApp' does not exist on type 'User'.
    49 |       }
    50 |
  > 51 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                             ^^^^^^^
    52 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    53 |       if (!activityData) return;
    54 |

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateClassicOrStepByStepActivityScreen/Code.tsx:51:61
TS2339: Property 'roleApp' does not exist on type 'User'.
    49 |       }
    50 |
  > 51 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                                                             ^^^^^^^
    52 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    53 |       if (!activityData) return;
    54 |

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateClassicOrStepByStepActivityScreen/Code.tsx:457:17
TS18047: 'user' is possibly 'null'.
    455 |       setCurrentActivity({
    456 |         ...currentActivity,
  > 457 |         author: user._id,
        |                 ^^^^
    458 |         title: title,
    459 |         attendees: [user._id],
    460 |         createAtivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateClassicOrStepByStepActivityScreen/Code.tsx:459:21
TS18047: 'user' is possibly 'null'.
    457 |         author: user._id,
    458 |         title: title,
  > 459 |         attendees: [user._id],
        |                     ^^^^
    460 |         createAtivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',
    461 |         attendeesValidation: currentActivity.attendeesValidation ? currentActivity.attendeesValidation : false,
    462 |       } as IActivity);

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateClassicOrStepByStepActivityScreen/Code.tsx:507:25
TS18047: 'user' is possibly 'null'.
    505 |               setCurrentActivity({
    506 |                 ...currentActivity,
  > 507 |                 author: user._id,
        |                         ^^^^
    508 |                 title: title,
    509 |                 attendees: [user._id],
    510 |                 createAtivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',

ERROR in ./src/pages/ActivityModule/DuplicateActivitySection/DuplicateClassicOrStepByStepActivityScreen/Code.tsx:509:29
TS18047: 'user' is possibly 'null'.
    507 |                 author: user._id,
    508 |                 title: title,
  > 509 |                 attendees: [user._id],
        |                             ^^^^
    510 |                 createAtivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',
    511 |                 attendeesValidation: currentActivity.attendeesValidation ? currentActivity.attendeesValidation : false,
    512 |               } as IActivity);

ERROR in ./src/pages/ActivityModule/EditActivitySection/Code.tsx:54:58
TS18047: 'user' is possibly 'null'.
    52 |   // const { translations } = useSelector((state: RootState) => state.language);
    53 |   const [headerTitle, setHeaderTitle] = useState(currentActivity?.createActivityType === 'classic' ? 'Classic' : 'Parcours');
  > 54 |   const [roleApp, _setRoleApp] = useState<string | null>(user.roleApp ?? null);
       |                                                          ^^^^
    55 |   const [rolePremium, _setRolePremium] = useState<string | null>(user.rolePremium ?? null);
    56 |   const [_locationActif, _setLocationActif] = useState<string>(currentActivitySwitch.butLoc)
    57 |

ERROR in ./src/pages/ActivityModule/EditActivitySection/Code.tsx:54:63
TS2339: Property 'roleApp' does not exist on type 'User'.
    52 |   // const { translations } = useSelector((state: RootState) => state.language);
    53 |   const [headerTitle, setHeaderTitle] = useState(currentActivity?.createActivityType === 'classic' ? 'Classic' : 'Parcours');
  > 54 |   const [roleApp, _setRoleApp] = useState<string | null>(user.roleApp ?? null);
       |                                                               ^^^^^^^
    55 |   const [rolePremium, _setRolePremium] = useState<string | null>(user.rolePremium ?? null);
    56 |   const [_locationActif, _setLocationActif] = useState<string>(currentActivitySwitch.butLoc)
    57 |

ERROR in ./src/pages/ActivityModule/EditActivitySection/Code.tsx:55:66
TS18047: 'user' is possibly 'null'.
    53 |   const [headerTitle, setHeaderTitle] = useState(currentActivity?.createActivityType === 'classic' ? 'Classic' : 'Parcours');
    54 |   const [roleApp, _setRoleApp] = useState<string | null>(user.roleApp ?? null);
  > 55 |   const [rolePremium, _setRolePremium] = useState<string | null>(user.rolePremium ?? null);
       |                                                                  ^^^^
    56 |   const [_locationActif, _setLocationActif] = useState<string>(currentActivitySwitch.butLoc)
    57 |
    58 |   const resetSteps = () => {

ERROR in ./src/pages/ActivityModule/EditActivitySection/Code.tsx:55:71
TS2339: Property 'rolePremium' does not exist on type 'User'.
    53 |   const [headerTitle, setHeaderTitle] = useState(currentActivity?.createActivityType === 'classic' ? 'Classic' : 'Parcours');
    54 |   const [roleApp, _setRoleApp] = useState<string | null>(user.roleApp ?? null);
  > 55 |   const [rolePremium, _setRolePremium] = useState<string | null>(user.rolePremium ?? null);
       |                                                                       ^^^^^^^^^^^
    56 |   const [_locationActif, _setLocationActif] = useState<string>(currentActivitySwitch.butLoc)
    57 |
    58 |   const resetSteps = () => {

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditActivityDescriptionScreen/Code.tsx:81:21
TS18047: 'user' is possibly 'null'.
    79 |
    80 |   const fetchActivitiesData = async () => {
  > 81 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                     ^^^^
    82 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
    83 |     if (activitiesData) {
    84 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditActivityDescriptionScreen/Code.tsx:81:26
TS2339: Property 'roleApp' does not exist on type 'User'.
    79 |
    80 |   const fetchActivitiesData = async () => {
  > 81 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                          ^^^^^^^
    82 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
    83 |     if (activitiesData) {
    84 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditActivityDescriptionScreen/Code.tsx:81:53
TS18047: 'user' is possibly 'null'.
    79 |
    80 |   const fetchActivitiesData = async () => {
  > 81 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                     ^^^^
    82 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
    83 |     if (activitiesData) {
    84 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditActivityDescriptionScreen/Code.tsx:81:58
TS2339: Property 'roleApp' does not exist on type 'User'.
    79 |
    80 |   const fetchActivitiesData = async () => {
  > 81 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                          ^^^^^^^
    82 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
    83 |     if (activitiesData) {
    84 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditActivityDescriptionScreen/Code.tsx:82:65
TS18047: 'user' is possibly 'null'.
    80 |   const fetchActivitiesData = async () => {
    81 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
  > 82 |     const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
       |                                                                 ^^^^
    83 |     if (activitiesData) {
    84 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));
    85 |       dispatch(ActivitiesSlice.actions.setUserOrganisedActivities({id: nanoid(), value: activitiesData.userOrganisedActivities}));

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditActivityHelpForOrganizersScreen/Code.tsx:42:42
TS2339: Property 'spokenLanguage' does not exist on type 'User'.
    40 |
    41 |     const flagsDetails = countriesListSquareFlags.filter(flag => {
  > 42 |         const languageSpokenFlag = user?.spokenLanguage?.includes(flag.bigram);
       |                                          ^^^^^^^^^^^^^^
    43 |         return languageSpokenFlag;
    44 |     });
    45 |

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditActivityHelpForOrganizersScreen/Code.tsx:153:49
TS2339: Property 'spokenLanguage' does not exist on type 'User'.
    151 |                 <SwitchBtn state={peopleMyLanguage} setState={peopleMyLanguageFunction} />
    152 |             </View>
  > 153 |             {peopleMyLanguage === true && user?.spokenLanguage && (
        |                                                 ^^^^^^^^^^^^^^
    154 |                 <View style={styles.flagsContainer}>
    155 |                     {flagsDetails.map(({ FlagComponent, bigram }: { FlagComponent: React.ComponentType<{ width: number, height: number }>, bigram: string }) => (
    156 |                         <TouchableOpacity

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditActivityManageParticipationScreen/Code.tsx:53:33
TS2339: Property 'roleApp' does not exist on type 'User'.
    51 |   const conditionNeedRef = useRef<boolean>(true);
    52 |
  > 53 |   const hasElevatedRole = user?.roleApp === 'adminUser' || user?.roleApp === 'moderatorUser' || user?.rolePremium === 'diamondStarUser';
       |                                 ^^^^^^^
    54 |
    55 |   //Fonction pour activiter l'option illimité d'invités
    56 |   const handleSwitchUnlimitted = (state: boolean) => {

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditActivityManageParticipationScreen/Code.tsx:53:66
TS2339: Property 'roleApp' does not exist on type 'User'.
    51 |   const conditionNeedRef = useRef<boolean>(true);
    52 |
  > 53 |   const hasElevatedRole = user?.roleApp === 'adminUser' || user?.roleApp === 'moderatorUser' || user?.rolePremium === 'diamondStarUser';
       |                                                                  ^^^^^^^
    54 |
    55 |   //Fonction pour activiter l'option illimité d'invités
    56 |   const handleSwitchUnlimitted = (state: boolean) => {

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditActivityManageParticipationScreen/Code.tsx:53:103
TS2339: Property 'rolePremium' does not exist on type 'User'.
    51 |   const conditionNeedRef = useRef<boolean>(true);
    52 |
  > 53 |   const hasElevatedRole = user?.roleApp === 'adminUser' || user?.roleApp === 'moderatorUser' || user?.rolePremium === 'diamondStarUser';
       |                                                                                                       ^^^^^^^^^^^
    54 |
    55 |   //Fonction pour activiter l'option illimité d'invités
    56 |   const handleSwitchUnlimitted = (state: boolean) => {

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditActivityPremiumFeaturesScreen/Code.tsx:136:11
TS18047: 'user' is possibly 'null'.
    134 |       let updatedRepeatDays: number[] = [];
    135 |
  > 136 |       if (user.roleApp !== 'adminUser') {
        |           ^^^^
    137 |         // NON ADMIN : un seul jour possible
    138 |         if (wasSelected) {
    139 |           // Ne pas autoriser à décocher le seul jour

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditActivityPremiumFeaturesScreen/Code.tsx:136:16
TS2339: Property 'roleApp' does not exist on type 'User'.
    134 |       let updatedRepeatDays: number[] = [];
    135 |
  > 136 |       if (user.roleApp !== 'adminUser') {
        |                ^^^^^^^
    137 |         // NON ADMIN : un seul jour possible
    138 |         if (wasSelected) {
    139 |           // Ne pas autoriser à décocher le seul jour

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditClassicOrStepByStepActivityScreen/Code.tsx:49:29
TS2339: Property 'roleApp' does not exist on type 'User'.
    47 |         return;
    48 |       }
  > 49 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                             ^^^^^^^
    50 |
    51 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    52 |       if (!activityData) return;

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditClassicOrStepByStepActivityScreen/Code.tsx:49:61
TS2339: Property 'roleApp' does not exist on type 'User'.
    47 |         return;
    48 |       }
  > 49 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                                                             ^^^^^^^
    50 |
    51 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    52 |       if (!activityData) return;

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditClassicOrStepByStepActivityScreen/Code.tsx:499:25
TS18047: 'user' is possibly 'null'.
    497 |               setCurrentActivity({
    498 |                 ...currentActivity,
  > 499 |                 author: user._id,
        |                         ^^^^
    500 |                 title: title,
    501 |                 attendees: [user._id],
    502 |                 createAtivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',

ERROR in ./src/pages/ActivityModule/EditActivitySection/EditClassicOrStepByStepActivityScreen/Code.tsx:501:29
TS18047: 'user' is possibly 'null'.
    499 |                 author: user._id,
    500 |                 title: title,
  > 501 |                 attendees: [user._id],
        |                             ^^^^
    502 |                 createAtivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',
    503 |                 attendeesValidation: currentActivity.attendeesValidation ? currentActivity.attendeesValidation : false,
    504 |               } as IActivity);

ERROR in ./src/pages/CalendarSection/ActivitesListScreen/Code.tsx:41:16
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    39 |   // const { activities, getActivities } = useActivity();
    40 |   // const { user, allUsers, getAllUsers } = useUser();
  > 41 |   const {user, allUsers} = useSelector((state: RootState) => state.user);
       |                ^^^^^^^^
    42 |   const {activities} = useSelector((state: RootState) => state.activities);
    43 |   const {getAllUsers} = userServices;
    44 |   const {getActivities} = ActivityServices;

ERROR in ./src/pages/CalendarSection/ActivitesListScreen/Code.tsx:74:21
TS18047: 'user' is possibly 'null'.
    72 |
    73 |   const fetchActivitiesData = async () => {
  > 74 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                     ^^^^
    75 |
    76 |     const activitiesData = await getActivities(user._id, isAdmin);
    77 |     if (activitiesData) {

ERROR in ./src/pages/CalendarSection/ActivitesListScreen/Code.tsx:74:26
TS2339: Property 'roleApp' does not exist on type 'User'.
    72 |
    73 |   const fetchActivitiesData = async () => {
  > 74 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                          ^^^^^^^
    75 |
    76 |     const activitiesData = await getActivities(user._id, isAdmin);
    77 |     if (activitiesData) {

ERROR in ./src/pages/CalendarSection/ActivitesListScreen/Code.tsx:74:53
TS18047: 'user' is possibly 'null'.
    72 |
    73 |   const fetchActivitiesData = async () => {
  > 74 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                     ^^^^
    75 |
    76 |     const activitiesData = await getActivities(user._id, isAdmin);
    77 |     if (activitiesData) {

ERROR in ./src/pages/CalendarSection/ActivitesListScreen/Code.tsx:74:58
TS2339: Property 'roleApp' does not exist on type 'User'.
    72 |
    73 |   const fetchActivitiesData = async () => {
  > 74 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                          ^^^^^^^
    75 |
    76 |     const activitiesData = await getActivities(user._id, isAdmin);
    77 |     if (activitiesData) {

ERROR in ./src/pages/CalendarSection/ActivitesListScreen/Code.tsx:76:48
TS18047: 'user' is possibly 'null'.
    74 |     const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
    75 |
  > 76 |     const activitiesData = await getActivities(user._id, isAdmin);
       |                                                ^^^^
    77 |     if (activitiesData) {
    78 |       dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));
    79 |       dispatch(ActivitiesSlice.actions.setUserOrganisedActivities({id: nanoid(), value: activitiesData.userOrganisedActivities}));

ERROR in ./src/pages/CalendarSection/ActivitesListScreen/Code.tsx:87:28
TS18047: 'user' is possibly 'null'.
    85 |   const numberUsersConnect: number = allUsers.filter((user: IUser) => user.status !== 'offline').length;
    86 |
  > 87 |   const isPrivilegedUser = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                            ^^^^
    88 |
    89 |   // 🇫🇷 Filtrage principal des activités à afficher dans la SectionList
    90 |   // 🇬🇧 Main filtering of activities to display in the SectionList

ERROR in ./src/pages/CalendarSection/ActivitesListScreen/Code.tsx:87:33
TS2339: Property 'roleApp' does not exist on type 'User'.
    85 |   const numberUsersConnect: number = allUsers.filter((user: IUser) => user.status !== 'offline').length;
    86 |
  > 87 |   const isPrivilegedUser = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                 ^^^^^^^
    88 |
    89 |   // 🇫🇷 Filtrage principal des activités à afficher dans la SectionList
    90 |   // 🇬🇧 Main filtering of activities to display in the SectionList

ERROR in ./src/pages/CalendarSection/ActivitesListScreen/Code.tsx:87:60
TS18047: 'user' is possibly 'null'.
    85 |   const numberUsersConnect: number = allUsers.filter((user: IUser) => user.status !== 'offline').length;
    86 |
  > 87 |   const isPrivilegedUser = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                            ^^^^
    88 |
    89 |   // 🇫🇷 Filtrage principal des activités à afficher dans la SectionList
    90 |   // 🇬🇧 Main filtering of activities to display in the SectionList

ERROR in ./src/pages/CalendarSection/ActivitesListScreen/Code.tsx:87:65
TS2339: Property 'roleApp' does not exist on type 'User'.
    85 |   const numberUsersConnect: number = allUsers.filter((user: IUser) => user.status !== 'offline').length;
    86 |
  > 87 |   const isPrivilegedUser = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                                 ^^^^^^^
    88 |
    89 |   // 🇫🇷 Filtrage principal des activités à afficher dans la SectionList
    90 |   // 🇬🇧 Main filtering of activities to display in the SectionList

ERROR in ./src/pages/CalendarSection/ActivitesListScreen/Code.tsx:98:64
TS18047: 'user' is possibly 'null'.
     96 |     // 🇫🇷 Vérifie si l'utilisateur est approuvé pour cette activité
     97 |     // 🇬🇧 Checks if the user is approved for this activity
  >  98 |     const userIsApproved = !activity.unApprovedUsers?.includes(user._id);
        |                                                                ^^^^
     99 |
    100 |     // 🇫🇷 Vérifie si l'activité est shadowban ou non
    101 |     // 🇬🇧 Checks if the activity is shadowbanned or not

ERROR in ./src/pages/CalendarSection/ActivitesListScreen/Code.tsx:182:60
TS18047: 'user' is possibly 'null'.
    180 |   const renderItem = ({item}: {item: IActivity}) => (
    181 |     <View>
  > 182 |       <ActivityCard key={item._id} activity={item} userId={user._id} />
        |                                                            ^^^^
    183 |     </View>
    184 |   );
    185 |

ERROR in ./src/pages/CalendarSection/CalendarResponsive/Code.tsx:50:25
TS18047: 'user' is possibly 'null'.
    48 |       const fetchActivities = async () => {
    49 |         setLoading(true);
  > 50 |         const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                         ^^^^
    51 |         const result = await ActivityServices.getActivities(user._id, isAdmin);
    52 |
    53 |         if (result && typeof result === 'object' && Array.isArray(result.userAttendedActivities)) {

ERROR in ./src/pages/CalendarSection/CalendarResponsive/Code.tsx:50:30
TS2339: Property 'roleApp' does not exist on type 'User'.
    48 |       const fetchActivities = async () => {
    49 |         setLoading(true);
  > 50 |         const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                              ^^^^^^^
    51 |         const result = await ActivityServices.getActivities(user._id, isAdmin);
    52 |
    53 |         if (result && typeof result === 'object' && Array.isArray(result.userAttendedActivities)) {

ERROR in ./src/pages/CalendarSection/CalendarResponsive/Code.tsx:50:57
TS18047: 'user' is possibly 'null'.
    48 |       const fetchActivities = async () => {
    49 |         setLoading(true);
  > 50 |         const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                         ^^^^
    51 |         const result = await ActivityServices.getActivities(user._id, isAdmin);
    52 |
    53 |         if (result && typeof result === 'object' && Array.isArray(result.userAttendedActivities)) {

ERROR in ./src/pages/CalendarSection/CalendarResponsive/Code.tsx:50:62
TS2339: Property 'roleApp' does not exist on type 'User'.
    48 |       const fetchActivities = async () => {
    49 |         setLoading(true);
  > 50 |         const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                              ^^^^^^^
    51 |         const result = await ActivityServices.getActivities(user._id, isAdmin);
    52 |
    53 |         if (result && typeof result === 'object' && Array.isArray(result.userAttendedActivities)) {

ERROR in ./src/pages/CalendarSection/CalendarResponsive/Code.tsx:51:61
TS18047: 'user' is possibly 'null'.
    49 |         setLoading(true);
    50 |         const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
  > 51 |         const result = await ActivityServices.getActivities(user._id, isAdmin);
       |                                                             ^^^^
    52 |
    53 |         if (result && typeof result === 'object' && Array.isArray(result.userAttendedActivities)) {
    54 |           setAllActivities(result.userAttendedActivities);

ERROR in ./src/pages/CalendarSection/CalendarResponsive/Code.tsx:143:82
TS18047: 'user' is possibly 'null'.
    141 |                 <Text style={largeStyles.DisplayDate}>{formatDate(date)}</Text>
    142 |                 {activitiesForDate.map((activity: IActivity) => (
  > 143 |                   <MyActivityCard key={activity._id} activity={activity} userId={user._id ?? ''} />
        |                                                                                  ^^^^
    144 |                 ))}
    145 |               </View>
    146 |             ))}

ERROR in ./src/pages/CalendarSection/MyActivitiesScreen/MyActivitiesLikedScreen/Code.tsx:52:28
TS2339: Property 'roleApp' does not exist on type 'User'.
    50 |       setUserId(currentUserId);
    51 |
  > 52 |       const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                            ^^^^^^^
    53 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    54 |       if (!activityData) return;
    55 |     } catch (error) {

ERROR in ./src/pages/CalendarSection/MyActivitiesScreen/MyActivitiesLikedScreen/Code.tsx:52:60
TS2339: Property 'roleApp' does not exist on type 'User'.
    50 |       setUserId(currentUserId);
    51 |
  > 52 |       const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                            ^^^^^^^
    53 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    54 |       if (!activityData) return;
    55 |     } catch (error) {

ERROR in ./src/pages/CalendarSection/MyActivitiesScreen/MyActivitiesOrganizedScreen/Code.tsx:51:23
TS18047: 'user' is possibly 'null'.
    49 |   const fetchActivities = async () => {
    50 |     try {
  > 51 |       const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                       ^^^^
    52 |       const result = await ActivityServices.getActivities(user._id, isAdmin);
    53 |       if (result && result.userOrganisedActivities) {
    54 |         setActivities(result.userOrganisedActivities);

ERROR in ./src/pages/CalendarSection/MyActivitiesScreen/MyActivitiesOrganizedScreen/Code.tsx:51:28
TS2339: Property 'roleApp' does not exist on type 'User'.
    49 |   const fetchActivities = async () => {
    50 |     try {
  > 51 |       const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                            ^^^^^^^
    52 |       const result = await ActivityServices.getActivities(user._id, isAdmin);
    53 |       if (result && result.userOrganisedActivities) {
    54 |         setActivities(result.userOrganisedActivities);

ERROR in ./src/pages/CalendarSection/MyActivitiesScreen/MyActivitiesOrganizedScreen/Code.tsx:51:55
TS18047: 'user' is possibly 'null'.
    49 |   const fetchActivities = async () => {
    50 |     try {
  > 51 |       const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                       ^^^^
    52 |       const result = await ActivityServices.getActivities(user._id, isAdmin);
    53 |       if (result && result.userOrganisedActivities) {
    54 |         setActivities(result.userOrganisedActivities);

ERROR in ./src/pages/CalendarSection/MyActivitiesScreen/MyActivitiesOrganizedScreen/Code.tsx:51:60
TS2339: Property 'roleApp' does not exist on type 'User'.
    49 |   const fetchActivities = async () => {
    50 |     try {
  > 51 |       const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
       |                                                            ^^^^^^^
    52 |       const result = await ActivityServices.getActivities(user._id, isAdmin);
    53 |       if (result && result.userOrganisedActivities) {
    54 |         setActivities(result.userOrganisedActivities);

ERROR in ./src/pages/CalendarSection/MyActivitiesScreen/MyActivitiesOrganizedScreen/Code.tsx:52:59
TS18047: 'user' is possibly 'null'.
    50 |     try {
    51 |       const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';
  > 52 |       const result = await ActivityServices.getActivities(user._id, isAdmin);
       |                                                           ^^^^
    53 |       if (result && result.userOrganisedActivities) {
    54 |         setActivities(result.userOrganisedActivities);
    55 |       }

ERROR in ./src/pages/CalendarSection/MyActivitiesScreen/MyActivitiesOrganizedScreen/Code.tsx:86:63
TS18047: 'user' is possibly 'null'.
    84 |               {activities.map((activity: IActivity) => (
    85 |                 <View key={activity._id.toString() ?? activity.date.toString()}>
  > 86 |                   <MyActivityCard activity={activity} userId={user._id} />
       |                                                               ^^^^
    87 |                 </View>
    88 |               ))}
    89 |             </View>

ERROR in ./src/pages/CalendarSection/MyActivitiesScreen/MyActivitiesPastScreen/Code.tsx:58:29
TS2339: Property 'roleApp' does not exist on type 'User'.
    56 |
    57 |       setUserId(currentUserId);
  > 58 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                             ^^^^^^^
    59 |
    60 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    61 |       if (!activityData) return;

ERROR in ./src/pages/CalendarSection/MyActivitiesScreen/MyActivitiesPastScreen/Code.tsx:58:61
TS2339: Property 'roleApp' does not exist on type 'User'.
    56 |
    57 |       setUserId(currentUserId);
  > 58 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                                                             ^^^^^^^
    59 |
    60 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    61 |       if (!activityData) return;

ERROR in ./src/pages/CalendarSection/MyActivitiesScreen/MyActivitiesPastScreen/PastscreenTest.tsx:51:22
TS18047: 'user' is possibly 'null'.
    49 |   const fetchActivities = async () => {
    50 |     try {
  > 51 |       const userId = user._id;
       |                      ^^^^
    52 |       setUserId(userId);
    53 |       
    54 |       const myPastActivities = activitiesStore.activities.filter((activity: IActivity) => {

ERROR in ./src/pages/CalendarSection/MyActivitiesScreen/MyActivitiesUpcomingScreen/Code.tsx:42:29
TS2339: Property 'roleApp' does not exist on type 'User'.
    40 |
    41 |       setUserId(currentUserId);
  > 42 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                             ^^^^^^^
    43 |
    44 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    45 |       if (!activityData) return;

ERROR in ./src/pages/CalendarSection/MyActivitiesScreen/MyActivitiesUpcomingScreen/Code.tsx:42:61
TS2339: Property 'roleApp' does not exist on type 'User'.
    40 |
    41 |       setUserId(currentUserId);
  > 42 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                                                             ^^^^^^^
    43 |
    44 |       const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
    45 |       if (!activityData) return;

ERROR in ./src/pages/DeleteAccountSection/ConfirmationModal/Code.tsx:42:27
TS2339: Property 'email' does not exist on type 'User'.
    40 |         return;
    41 |       }
  > 42 |       const email = user?.email;
       |                           ^^^^^
    43 |       const response = await apiClient.post<
    44 |         ApiResponse<{ authToken: string; user: User }>,
    45 |         { email: string; password: string }

ERROR in ./src/pages/DeleteAccountSection/ConfirmationModal/Code.tsx:50:11
TS18048: 'responseData' is possibly 'undefined'.
    48 |       );
    49 |       const responseData = response.data;
  > 50 |       if (responseData.authToken && responseData.user) {
       |           ^^^^^^^^^^^^
    51 |         setShowConfirmation(!showConfirmation);
    52 |         formData.password = password;
    53 |         navigation.navigate('DeleteAccountStep2', formData);

ERROR in ./src/pages/DeleteAccountSection/ConfirmationModal/Code.tsx:50:37
TS18048: 'responseData' is possibly 'undefined'.
    48 |       );
    49 |       const responseData = response.data;
  > 50 |       if (responseData.authToken && responseData.user) {
       |                                     ^^^^^^^^^^^^
    51 |         setShowConfirmation(!showConfirmation);
    52 |         formData.password = password;
    53 |         navigation.navigate('DeleteAccountStep2', formData);

ERROR in ./src/pages/DeleteAccountSection/DeleteAccountScreenStep2/Code.tsx:49:76
TS18047: 'user' is possibly 'null'.
    47 |         console.log('  Email:', formData.email);
    48 |         console.log('  Password:', formData.password);
  > 49 |         console.log('  UserID de l\'utilisateur Redux (currentUser._id):', user._id);
       |                                                                            ^^^^
    50 |         console.log('--- Fin des logs FormData ---');
    51 |         // --- FIN NOUVEAUX CONSOLE.LOG ---
    52 |

ERROR in ./src/pages/DeleteAccountSection/DeleteAccountScreenStep2/Code.tsx:54:55
TS18047: 'user' is possibly 'null'.
    52 |
    53 |         // Vérification préliminaire des données (même si le backend valide, c'est mieux pour l'UX)
  > 54 |         if (!formData.email || !formData.password || !user._id) {
       |                                                       ^^^^
    55 |             console.error('Missing email, password, or user ID for deletion.');
    56 |             Alert.alert(
    57 |                 translations.Error || 'Erreur',

ERROR in ./src/pages/DeleteAccountSection/DeleteAccountScreenStep2/Code.tsx:70:52
TS18047: 'user' is possibly 'null'.
    68 |                 password: formData.password
    69 |             };
  > 70 |             await deleteUserAccount(deleteOptions, user._id);
       |                                                    ^^^^
    71 |
    72 |             // Si la suppression est réussie (pas d'erreur lancée)
    73 |             console.log("Compte supprimé avec succès! Déconnexion...");

ERROR in ./src/pages/InviteFriendsScreen/Code.tsx:53:65
TS2345: Argument of type 'string | undefined' is not assignable to parameter of type 'string'.
  Type 'undefined' is not assignable to type 'string'.
    51 |     const fetchCount = async () => {
    52 |       try {
  > 53 |         const response = await userServices.getSponsorshipCount(user?._id);
       |                                                                 ^^^^^^^^^
    54 |         if (response && response.sponsorshipCount !== undefined) {
    55 |           setSponsorshipCount(response.sponsorshipCount);
    56 |         } else {

ERROR in ./src/pages/InviteFriendsScreen/Code.tsx:106:92
TS2339: Property 'memberId' does not exist on type 'User'.
    104 |   };
    105 |
  > 106 |   const inviteLink = `${translations.JsonInviteFriendsScreen.JsonInvitationMessage}${user?.memberId}`;
        |                                                                                            ^^^^^^^^
    107 |   const encodedLink = encodeURIComponent(inviteLink);
    108 |
    109 |   type SupportedPlatform = 'WhatsApp' | 'Messenger' | 'SMS' | 'Other';

ERROR in ./src/pages/InviteFriendsScreen/Code.tsx:200:34
TS2339: Property 'memberId' does not exist on type 'User'.
    198 |                   </Text>
    199 |                   <Text style={styles.inviteCode}>
  > 200 |                     ⭐{' '}{user?.memberId ? user.memberId : ''} ⭐
        |                                  ^^^^^^^^
    201 |                   </Text>
    202 |                 </View>
    203 |

ERROR in ./src/pages/InviteFriendsScreen/Code.tsx:200:50
TS2339: Property 'memberId' does not exist on type 'User'.
    198 |                   </Text>
    199 |                   <Text style={styles.inviteCode}>
  > 200 |                     ⭐{' '}{user?.memberId ? user.memberId : ''} ⭐
        |                                                  ^^^^^^^^
    201 |                   </Text>
    202 |                 </View>
    203 |

ERROR in ./src/pages/InviteFriendsScreen/Code.tsx:236:30
TS2339: Property 'memberId' does not exist on type 'User'.
    234 |               </Text>
    235 |               <Text style={styles.inviteCode}>
  > 236 |                 ⭐{' '}{user?.memberId ? user.memberId : ''} ⭐
        |                              ^^^^^^^^
    237 |               </Text>
    238 |             </View>
    239 |

ERROR in ./src/pages/InviteFriendsScreen/Code.tsx:236:46
TS2339: Property 'memberId' does not exist on type 'User'.
    234 |               </Text>
    235 |               <Text style={styles.inviteCode}>
  > 236 |                 ⭐{' '}{user?.memberId ? user.memberId : ''} ⭐
        |                                              ^^^^^^^^
    237 |               </Text>
    238 |             </View>
    239 |

ERROR in ./src/pages/MapsSection/ActivitiesMapScreen/Code.tsx:12:19
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    10 |
    11 | const UsersMapsScreen = () => {
  > 12 |     const { user, allUsers } = useSelector((state: RootState) => state.user);
       |                   ^^^^^^^^
    13 |
    14 |     // Déterminer le composant à utiliser en fonction de la plateforme
    15 |     const MapsComponent = MapsWebUser

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:42:17
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    40 | const MapsWebUser = () => {
    41 |   const { translations } = useSelector((state: RootState) => state.language);
  > 42 |   const { user, allUsers } = useSelector((state: RootState) => state.user);
       |                 ^^^^^^^^
    43 |   const screenWidth = Dimensions.get('window').width;
    44 |   const mapRef = useRef<HTMLDivElement>(null);
    45 |   const [scriptLoaded, setScriptLoaded] = useState(false);

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:46:24
TS18047: 'user' is possibly 'null'.
    44 |   const mapRef = useRef<HTMLDivElement>(null);
    45 |   const [scriptLoaded, setScriptLoaded] = useState(false);
  > 46 |   const locationType = user.locationType || 'null';
       |                        ^^^^
    47 |   const navigation = useNavigation<NavigationProp<ParamListBase>>();
    48 |
    49 |   const initialPosition = user.location?.coordinates

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:46:29
TS2339: Property 'locationType' does not exist on type 'User'.
    44 |   const mapRef = useRef<HTMLDivElement>(null);
    45 |   const [scriptLoaded, setScriptLoaded] = useState(false);
  > 46 |   const locationType = user.locationType || 'null';
       |                             ^^^^^^^^^^^^
    47 |   const navigation = useNavigation<NavigationProp<ParamListBase>>();
    48 |
    49 |   const initialPosition = user.location?.coordinates

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:49:27
TS18047: 'user' is possibly 'null'.
    47 |   const navigation = useNavigation<NavigationProp<ParamListBase>>();
    48 |
  > 49 |   const initialPosition = user.location?.coordinates
       |                           ^^^^
    50 |     ? { lat: user.location.coordinates[1], lng: user.location.coordinates[0] }
    51 |     : { lat: 48.8566, lng: 2.3522 }; // Position par defaut a Paris
    52 |

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:49:32
TS2339: Property 'location' does not exist on type 'User'.
    47 |   const navigation = useNavigation<NavigationProp<ParamListBase>>();
    48 |
  > 49 |   const initialPosition = user.location?.coordinates
       |                                ^^^^^^^^
    50 |     ? { lat: user.location.coordinates[1], lng: user.location.coordinates[0] }
    51 |     : { lat: 48.8566, lng: 2.3522 }; // Position par defaut a Paris
    52 |

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:50:14
TS18047: 'user' is possibly 'null'.
    48 |
    49 |   const initialPosition = user.location?.coordinates
  > 50 |     ? { lat: user.location.coordinates[1], lng: user.location.coordinates[0] }
       |              ^^^^
    51 |     : { lat: 48.8566, lng: 2.3522 }; // Position par defaut a Paris
    52 |
    53 |   useEffect(() => {

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:50:19
TS2339: Property 'location' does not exist on type 'User'.
    48 |
    49 |   const initialPosition = user.location?.coordinates
  > 50 |     ? { lat: user.location.coordinates[1], lng: user.location.coordinates[0] }
       |                   ^^^^^^^^
    51 |     : { lat: 48.8566, lng: 2.3522 }; // Position par defaut a Paris
    52 |
    53 |   useEffect(() => {

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:50:49
TS18047: 'user' is possibly 'null'.
    48 |
    49 |   const initialPosition = user.location?.coordinates
  > 50 |     ? { lat: user.location.coordinates[1], lng: user.location.coordinates[0] }
       |                                                 ^^^^
    51 |     : { lat: 48.8566, lng: 2.3522 }; // Position par defaut a Paris
    52 |
    53 |   useEffect(() => {

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:50:54
TS2339: Property 'location' does not exist on type 'User'.
    48 |
    49 |   const initialPosition = user.location?.coordinates
  > 50 |     ? { lat: user.location.coordinates[1], lng: user.location.coordinates[0] }
       |                                                      ^^^^^^^^
    51 |     : { lat: 48.8566, lng: 2.3522 }; // Position par defaut a Paris
    52 |
    53 |   useEffect(() => {

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:89:41
TS18047: 'user' is possibly 'null'.
    87 |             }
    88 |           };
  > 89 |           await userServices.updateUser(user._id, {$set: updatedLocation});
       |                                         ^^^^
    90 |         } else {
    91 |           // mise a jour de la position avec un decalage aleatoire si le type de localisation est enregistrer comme approximatif
    92 |           const updatedLocation: object = {

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:101:41
TS18047: 'user' is possibly 'null'.
     99 |             }
    100 |           };
  > 101 |           await userServices.updateUser(user._id, {$set: updatedLocation});
        |                                         ^^^^
    102 |         }
    103 |         createMap(position, true);
    104 |       },

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:220:15
TS7006: Parameter 'u' implicitly has an 'any' type.
    218 |
    219 |     allUsers
  > 220 |       .filter(u =>
        |               ^
    221 |         u._id !== user._id // on affiche pas l'utilisateur actuel (il est affiché séparement)
    222 |         && !u.blockList?.includes(user._id) // on affiche pas un utilisateur si l'utilisateur actuel s'est fait bloqué par lui
    223 |         && u.location?.coordinates // Si il n'a pas de coordonnée (pour les anciens comptes, les nouveaux on toujours une coordonné lors de la création)

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:221:19
TS18047: 'user' is possibly 'null'.
    219 |     allUsers
    220 |       .filter(u =>
  > 221 |         u._id !== user._id // on affiche pas l'utilisateur actuel (il est affiché séparement)
        |                   ^^^^
    222 |         && !u.blockList?.includes(user._id) // on affiche pas un utilisateur si l'utilisateur actuel s'est fait bloqué par lui
    223 |         && u.location?.coordinates // Si il n'a pas de coordonnée (pour les anciens comptes, les nouveaux on toujours une coordonné lors de la création)
    224 |         && (u.locationType === "approximate" || u.locationType === "exact") // comme les coordonnée (approximate par default)

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:222:35
TS18047: 'user' is possibly 'null'.
    220 |       .filter(u =>
    221 |         u._id !== user._id // on affiche pas l'utilisateur actuel (il est affiché séparement)
  > 222 |         && !u.blockList?.includes(user._id) // on affiche pas un utilisateur si l'utilisateur actuel s'est fait bloqué par lui
        |                                   ^^^^
    223 |         && u.location?.coordinates // Si il n'a pas de coordonnée (pour les anciens comptes, les nouveaux on toujours une coordonné lors de la création)
    224 |         && (u.locationType === "approximate" || u.locationType === "exact") // comme les coordonnée (approximate par default)
    225 |       )

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:231:15
TS18047: 'user' is possibly 'null'.
    229 |           
    230 |           // ajuste la position avec un decalage si l'utilisateur n'est pas ami avec l'utilisateur actuel
  > 231 |           if(!user.friends?.includes(userItem._id)){
        |               ^^^^
    232 |             const { latOffset, lngOffset } = getOffsetFromId(userItem._id);
    233 |             userPosition.lat += latOffset;
    234 |             userPosition.lng += lngOffset;

ERROR in ./src/pages/MapsSection/UsersMapsScreen/UsersMapWeb/Code.tsx:231:20
TS2339: Property 'friends' does not exist on type 'User'.
    229 |           
    230 |           // ajuste la position avec un decalage si l'utilisateur n'est pas ami avec l'utilisateur actuel
  > 231 |           if(!user.friends?.includes(userItem._id)){
        |                    ^^^^^^^
    232 |             const { latOffset, lngOffset } = getOffsetFromId(userItem._id);
    233 |             userPosition.lat += latOffset;
    234 |             userPosition.lng += lngOffset;

ERROR in ./src/pages/MembersSection/FriendListScreen/Code.tsx:27:35
TS2339: Property 'friends' does not exist on type 'User'.
    25 |     const fetchUsers = async () => {
    26 |       try {
  > 27 |         const userFriends = user?.friends || [];
       |                                   ^^^^^^^
    28 |         const userFriendsList = allUsers.filter((user: {_id: string}) => userFriends.includes(user._id));
    29 |         setUsers(userFriendsList);
    30 |         setUserFriendsListIsEmpty(userFriendsList.length === 0);

ERROR in ./src/pages/MembersSection/MembersResponsive/Code.tsx:33:16
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    31 |   const [searchValue, setSearchValue] = useState('');
    32 |   const [isScrolling, setIsScrolling] = useState(false);
  > 33 |   const {user, allUsers} = useSelector((state: RootState) => state.user);
       |                ^^^^^^^^
    34 |   const {activities} = useSelector((state: RootState) => state.activities);
    35 |   const [userActivities, setUserActivities] = useState<IActivity[]>([]);
    36 |   const userID = user._id;

ERROR in ./src/pages/MembersSection/MembersResponsive/Code.tsx:36:18
TS18047: 'user' is possibly 'null'.
    34 |   const {activities} = useSelector((state: RootState) => state.activities);
    35 |   const [userActivities, setUserActivities] = useState<IActivity[]>([]);
  > 36 |   const userID = user._id;
       |                  ^^^^
    37 |   const profileOwner: ProfileOwner | IUser = userID === user?._id ? user : allUsers.find((u: {_id: string}) => u._id === userID) || user;
    38 |
    39 |   const headerAnim = useRef(new Animated.Value(0)).current;

ERROR in ./src/pages/MembersSection/MembersResponsive/Code.tsx:119:100
TS18047: 'user' is possibly 'null'.
    117 |
    118 |   useEffect(() => {
  > 119 |     const userOrganisedActivities = activities.filter((activity: IActivity) => activity.author === user._id);
        |                                                                                                    ^^^^
    120 |     const userAttendedActivities = activities.filter((activity: IActivity) => activity.attendees?.includes(user._id));
    121 |     setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);
    122 |     console.log(userActivities);

ERROR in ./src/pages/MembersSection/MembersResponsive/Code.tsx:120:108
TS18047: 'user' is possibly 'null'.
    118 |   useEffect(() => {
    119 |     const userOrganisedActivities = activities.filter((activity: IActivity) => activity.author === user._id);
  > 120 |     const userAttendedActivities = activities.filter((activity: IActivity) => activity.attendees?.includes(user._id));
        |                                                                                                            ^^^^
    121 |     setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);
    122 |     console.log(userActivities);
    123 |   }, [user._id, activities]);

ERROR in ./src/pages/MembersSection/MembersResponsive/Code.tsx:123:7
TS18047: 'user' is possibly 'null'.
    121 |     setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);
    122 |     console.log(userActivities);
  > 123 |   }, [user._id, activities]);
        |       ^^^^
    124 |
    125 |   return (
    126 |     <>

ERROR in ./src/pages/MembersSection/MembersScreen/Code.tsx:19:16
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    17 |
    18 | const MembersScreen: React.FC<MembersScreenProps> = ({searchValue, subFilter, handleScrolling}) => {
  > 19 |   const {user, allUsers} = useSelector((state: RootState) => state.user);
       |                ^^^^^^^^
    20 |
    21 |   const {width} = useWindowDimensions();
    22 |   const isMobile = width <= 480;

ERROR in ./src/pages/MembersSection/MembersScreen/Code.tsx:30:21
TS2339: Property 'usersBlockedMe' does not exist on type 'User'.
    28 |   const filteredUsers = allUsers.filter((user: {_id: string; userName: string; sexe: string; accountType?: 'personal' | 'professional'}) => {
    29 |     if (actualUser?._id === user._id) return false;
  > 30 |     if (actualUser?.usersBlockedMe?.includes(user._id)) return false;
       |                     ^^^^^^^^^^^^^^
    31 |
    32 |     const userName = user.userName ? user.userName.toLowerCase() : '';
    33 |     const userSexe = user.sexe ? user.sexe.toLowerCase() : '';

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:68:24
TS18047: 'user' is possibly 'null'.
    66 |   const fetchActivities = async () => {
    67 |     try {
  > 68 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                        ^^^^
    69 |
    70 |       const result = await ActivityServices.getActivities(user._id,isAdmin);
    71 |       if (!result) return;

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:68:29
TS2339: Property 'roleApp' does not exist on type 'User'.
    66 |   const fetchActivities = async () => {
    67 |     try {
  > 68 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                             ^^^^^^^
    69 |
    70 |       const result = await ActivityServices.getActivities(user._id,isAdmin);
    71 |       if (!result) return;

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:68:56
TS18047: 'user' is possibly 'null'.
    66 |   const fetchActivities = async () => {
    67 |     try {
  > 68 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                                                        ^^^^
    69 |
    70 |       const result = await ActivityServices.getActivities(user._id,isAdmin);
    71 |       if (!result) return;

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:68:61
TS2339: Property 'roleApp' does not exist on type 'User'.
    66 |   const fetchActivities = async () => {
    67 |     try {
  > 68 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
       |                                                             ^^^^^^^
    69 |
    70 |       const result = await ActivityServices.getActivities(user._id,isAdmin);
    71 |       if (!result) return;

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:70:59
TS18047: 'user' is possibly 'null'.
    68 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
    69 |
  > 70 |       const result = await ActivityServices.getActivities(user._id,isAdmin);
       |                                                           ^^^^
    71 |       if (!result) return;
    72 |
    73 |       const pastOrganised = (result.userOrganisedActivities || []).filter(

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:296:39
TS18047: 'user' is possibly 'null'.
    294 |                               )}
    295 |                               <ProfileMedal
  > 296 |                                 role={user.rolePremium}
        |                                       ^^^^
    297 |                                 noOfSponsorships={user.sponsoredUsers?.length || 0}
    298 |                                 points={user.appPoints ?? 0}
    299 |                                 isAmbassador={user.roleApp === 'ambassadorUser'}

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:296:44
TS2339: Property 'rolePremium' does not exist on type 'User'.
    294 |                               )}
    295 |                               <ProfileMedal
  > 296 |                                 role={user.rolePremium}
        |                                            ^^^^^^^^^^^
    297 |                                 noOfSponsorships={user.sponsoredUsers?.length || 0}
    298 |                                 points={user.appPoints ?? 0}
    299 |                                 isAmbassador={user.roleApp === 'ambassadorUser'}

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:297:51
TS18047: 'user' is possibly 'null'.
    295 |                               <ProfileMedal
    296 |                                 role={user.rolePremium}
  > 297 |                                 noOfSponsorships={user.sponsoredUsers?.length || 0}
        |                                                   ^^^^
    298 |                                 points={user.appPoints ?? 0}
    299 |                                 isAmbassador={user.roleApp === 'ambassadorUser'}
    300 |                                 size={40}

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:297:56
TS2339: Property 'sponsoredUsers' does not exist on type 'User'.
    295 |                               <ProfileMedal
    296 |                                 role={user.rolePremium}
  > 297 |                                 noOfSponsorships={user.sponsoredUsers?.length || 0}
        |                                                        ^^^^^^^^^^^^^^
    298 |                                 points={user.appPoints ?? 0}
    299 |                                 isAmbassador={user.roleApp === 'ambassadorUser'}
    300 |                                 size={40}

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:298:41
TS18047: 'user' is possibly 'null'.
    296 |                                 role={user.rolePremium}
    297 |                                 noOfSponsorships={user.sponsoredUsers?.length || 0}
  > 298 |                                 points={user.appPoints ?? 0}
        |                                         ^^^^
    299 |                                 isAmbassador={user.roleApp === 'ambassadorUser'}
    300 |                                 size={40}
    301 |                               />

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:298:46
TS2339: Property 'appPoints' does not exist on type 'User'.
    296 |                                 role={user.rolePremium}
    297 |                                 noOfSponsorships={user.sponsoredUsers?.length || 0}
  > 298 |                                 points={user.appPoints ?? 0}
        |                                              ^^^^^^^^^
    299 |                                 isAmbassador={user.roleApp === 'ambassadorUser'}
    300 |                                 size={40}
    301 |                               />

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:299:47
TS18047: 'user' is possibly 'null'.
    297 |                                 noOfSponsorships={user.sponsoredUsers?.length || 0}
    298 |                                 points={user.appPoints ?? 0}
  > 299 |                                 isAmbassador={user.roleApp === 'ambassadorUser'}
        |                                               ^^^^
    300 |                                 size={40}
    301 |                               />
    302 |                               <Text style={styles.participantName}>

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:299:52
TS2339: Property 'roleApp' does not exist on type 'User'.
    297 |                                 noOfSponsorships={user.sponsoredUsers?.length || 0}
    298 |                                 points={user.appPoints ?? 0}
  > 299 |                                 isAmbassador={user.roleApp === 'ambassadorUser'}
        |                                                    ^^^^^^^
    300 |                                 size={40}
    301 |                               />
    302 |                               <Text style={styles.participantName}>

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:334:64
TS18047: 'user' is possibly 'null'.
    332 |                 ) : (
    333 |                   // PARTICIPANT
  > 334 |                   lastPastActivity?.attendeesPresent?.includes(user._id) ? (
        |                                                                ^^^^
    335 |                     <View style={styles.titleContainer}>
    336 |                       <Text style={styles.titleTextOpinion}>{translations.JsonNotificationsScreen.JsonInteractionScreen.JsonYourOpinionMatter}</Text>
    337 |                       {typeof lastPastActivity?.activityImage === 'string' && (

ERROR in ./src/pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen.tsx:380:100
TS18047: 'user' is possibly 'null'.
    378 |             </ScrollView>
    379 |
  > 380 |             {!isOrganizer && activities.length > 0 && lastPastActivity?.attendeesPresent?.includes(user._id) && (
        |                                                                                                    ^^^^
    381 |               <View style={{
    382 |                 position: 'absolute',
    383 |                 bottom: 20,

ERROR in ./src/pages/NotificationsSection/NotificationsInteractionRateAuthorScreen/NotificationsInteractionRateAuthorScreen.tsx:67:24
TS18047: 'user' is possibly 'null'.
    65 |   const fetchActivities = async () => {
    66 |     try {
  > 67 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser");
       |                        ^^^^
    68 |       const result = await ActivityServices.getActivities(user._id, isAdmin);
    69 |       if (!result) return;
    70 |

ERROR in ./src/pages/NotificationsSection/NotificationsInteractionRateAuthorScreen/NotificationsInteractionRateAuthorScreen.tsx:67:29
TS2339: Property 'roleApp' does not exist on type 'User'.
    65 |   const fetchActivities = async () => {
    66 |     try {
  > 67 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser");
       |                             ^^^^^^^
    68 |       const result = await ActivityServices.getActivities(user._id, isAdmin);
    69 |       if (!result) return;
    70 |

ERROR in ./src/pages/NotificationsSection/NotificationsInteractionRateAuthorScreen/NotificationsInteractionRateAuthorScreen.tsx:67:56
TS18047: 'user' is possibly 'null'.
    65 |   const fetchActivities = async () => {
    66 |     try {
  > 67 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser");
       |                                                        ^^^^
    68 |       const result = await ActivityServices.getActivities(user._id, isAdmin);
    69 |       if (!result) return;
    70 |

ERROR in ./src/pages/NotificationsSection/NotificationsInteractionRateAuthorScreen/NotificationsInteractionRateAuthorScreen.tsx:67:61
TS2339: Property 'roleApp' does not exist on type 'User'.
    65 |   const fetchActivities = async () => {
    66 |     try {
  > 67 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser");
       |                                                             ^^^^^^^
    68 |       const result = await ActivityServices.getActivities(user._id, isAdmin);
    69 |       if (!result) return;
    70 |

ERROR in ./src/pages/NotificationsSection/NotificationsInteractionRateAuthorScreen/NotificationsInteractionRateAuthorScreen.tsx:68:59
TS18047: 'user' is possibly 'null'.
    66 |     try {
    67 |       const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser");
  > 68 |       const result = await ActivityServices.getActivities(user._id, isAdmin);
       |                                                           ^^^^
    69 |       if (!result) return;
    70 |
    71 |       const pastOrganised = (result.userOrganisedActivities || []).filter((a: IActivity) => new Date(a.date) < new Date());

ERROR in ./src/pages/NotificationsSection/NotificationsInteractionRateAuthorScreen/NotificationsInteractionRateAuthorScreen.tsx:108:26
TS18047: 'user' is possibly 'null'.
    106 |         {/* Image */}
    107 |         <Image
  > 108 |           source={{ uri: user.profileImage }}
        |                          ^^^^
    109 |           style={styles.profileImage}
    110 |           resizeMode="cover"
    111 |         />

ERROR in ./src/pages/NotificationsSection/NotificationsInteractionRateAuthorScreen/NotificationsInteractionRateAuthorScreen.tsx:108:31
TS2339: Property 'profileImage' does not exist on type 'User'.
    106 |         {/* Image */}
    107 |         <Image
  > 108 |           source={{ uri: user.profileImage }}
        |                               ^^^^^^^^^^^^
    109 |           style={styles.profileImage}
    110 |           resizeMode="cover"
    111 |         />

ERROR in ./src/pages/NotificationsSection/NotificationsNavigator.tsx:133:27
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    131 |               </Text>
    132 |             </View>
  > 133 |             <ManageScreen user={user} />
        |                           ^^^^
    134 |           </View>
    135 |           <View style={StyleDesktop.singleScreen}>
    136 |             <View style={StyleDesktop.headerRow}>

ERROR in ./src/pages/NotificationsSection/NotificationsNavigator.tsx:166:54
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    164 |                   options={{ tabBarLabel: translations.JsonTopNav.JsonNotificationsSecondLineManage }}
    165 |                 >
  > 166 |                   {props => <ManageScreen {...props} user={user} />}
        |                                                      ^^^^
    167 |                 </Tab.Screen>
    168 |
    169 |                 <Tab.Screen

ERROR in ./src/pages/NotificationsSection/NotificationsNavigatorResponsive.tsx:81:17
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    79 |
    80 | const TabNavigator = () => {
  > 81 |   const { user, allUsers: _allUsers } = useSelector((state: RootState) => state.user);
       |                 ^^^^^^^^
    82 |   const { translations } = useSelector((state: RootState) => state.language);
    83 |   const { width } = useWindowDimensions(); // Get window dimensions
    84 |   const isMobile = width <= 468; // Determine if it's a mobile device

ERROR in ./src/pages/NotificationsSection/NotificationsNavigatorResponsive.tsx:151:52
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    149 |                 options={{ tabBarLabel: translations.JsonTopNav.JsonNotificationsSecondLineManage }}
    150 |               >
  > 151 |                 {props => <ManageScreen {...props} user={user} />}
        |                                                    ^^^^
    152 |               </Tab.Screen>
    153 |             </>
    154 |           )}

ERROR in ./src/pages/NotificationsSection/NotificationsNavigatorResponsive.tsx:202:54
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    200 |                   options={{ tabBarLabel: translations.JsonTopNav.JsonNotificationsSecondLineManage }}
    201 |                 >
  > 202 |                   {props => <ManageScreen {...props} user={user} />}
        |                                                      ^^^^
    203 |                 </Tab.Screen>
    204 |               </>
    205 |             )}

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:105:91
TS18047: 'user' is possibly 'null'.
    103 |   });
    104 |   const [isImageSelected, setIsImageSelected] = useState(false);
  > 105 |   const [selectedImage, setSelectedImage] = useState<SelectedImageType | null>({imageUrl: user.profileImage});
        |                                                                                           ^^^^
    106 |   const [cropperModalVisible, setCropperModalVisible] = useState(false);
    107 |   const [validationErrors, setValidationErrors] = useState<{[key: string]: string}>({});
    108 |   const [usernameSuggestions, setUsernameSuggestions] = useState<string[]>([]);

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:105:96
TS2339: Property 'profileImage' does not exist on type 'User'.
    103 |   });
    104 |   const [isImageSelected, setIsImageSelected] = useState(false);
  > 105 |   const [selectedImage, setSelectedImage] = useState<SelectedImageType | null>({imageUrl: user.profileImage});
        |                                                                                                ^^^^^^^^^^^^
    106 |   const [cropperModalVisible, setCropperModalVisible] = useState(false);
    107 |   const [validationErrors, setValidationErrors] = useState<{[key: string]: string}>({});
    108 |   const [usernameSuggestions, setUsernameSuggestions] = useState<string[]>([]);

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:165:23
TS18047: 'user' is possibly 'null'.
    163 |
    164 |       const initialFormData: FormData = {
  > 165 |         profileImage: user.profileImage || '',
        |                       ^^^^
    166 |         accountType: user.accountType || 'personal',
    167 |         firstName: user.firstName || '',
    168 |         lastname: user.lastName || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:165:28
TS2339: Property 'profileImage' does not exist on type 'User'.
    163 |
    164 |       const initialFormData: FormData = {
  > 165 |         profileImage: user.profileImage || '',
        |                            ^^^^^^^^^^^^
    166 |         accountType: user.accountType || 'personal',
    167 |         firstName: user.firstName || '',
    168 |         lastname: user.lastName || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:166:22
TS18047: 'user' is possibly 'null'.
    164 |       const initialFormData: FormData = {
    165 |         profileImage: user.profileImage || '',
  > 166 |         accountType: user.accountType || 'personal',
        |                      ^^^^
    167 |         firstName: user.firstName || '',
    168 |         lastname: user.lastName || '',
    169 |         userName: user.userName || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:166:27
TS2339: Property 'accountType' does not exist on type 'User'.
    164 |       const initialFormData: FormData = {
    165 |         profileImage: user.profileImage || '',
  > 166 |         accountType: user.accountType || 'personal',
        |                           ^^^^^^^^^^^
    167 |         firstName: user.firstName || '',
    168 |         lastname: user.lastName || '',
    169 |         userName: user.userName || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:167:20
TS18047: 'user' is possibly 'null'.
    165 |         profileImage: user.profileImage || '',
    166 |         accountType: user.accountType || 'personal',
  > 167 |         firstName: user.firstName || '',
        |                    ^^^^
    168 |         lastname: user.lastName || '',
    169 |         userName: user.userName || '',
    170 |         city: user.city || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:167:25
TS2339: Property 'firstName' does not exist on type 'User'.
    165 |         profileImage: user.profileImage || '',
    166 |         accountType: user.accountType || 'personal',
  > 167 |         firstName: user.firstName || '',
        |                         ^^^^^^^^^
    168 |         lastname: user.lastName || '',
    169 |         userName: user.userName || '',
    170 |         city: user.city || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:168:19
TS18047: 'user' is possibly 'null'.
    166 |         accountType: user.accountType || 'personal',
    167 |         firstName: user.firstName || '',
  > 168 |         lastname: user.lastName || '',
        |                   ^^^^
    169 |         userName: user.userName || '',
    170 |         city: user.city || '',
    171 |         nativeLanguage: user.nativeLanguage || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:168:24
TS2339: Property 'lastName' does not exist on type 'User'.
    166 |         accountType: user.accountType || 'personal',
    167 |         firstName: user.firstName || '',
  > 168 |         lastname: user.lastName || '',
        |                        ^^^^^^^^
    169 |         userName: user.userName || '',
    170 |         city: user.city || '',
    171 |         nativeLanguage: user.nativeLanguage || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:169:19
TS18047: 'user' is possibly 'null'.
    167 |         firstName: user.firstName || '',
    168 |         lastname: user.lastName || '',
  > 169 |         userName: user.userName || '',
        |                   ^^^^
    170 |         city: user.city || '',
    171 |         nativeLanguage: user.nativeLanguage || '',
    172 |         appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:169:24
TS2339: Property 'userName' does not exist on type 'User'.
    167 |         firstName: user.firstName || '',
    168 |         lastname: user.lastName || '',
  > 169 |         userName: user.userName || '',
        |                        ^^^^^^^^
    170 |         city: user.city || '',
    171 |         nativeLanguage: user.nativeLanguage || '',
    172 |         appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:170:15
TS18047: 'user' is possibly 'null'.
    168 |         lastname: user.lastName || '',
    169 |         userName: user.userName || '',
  > 170 |         city: user.city || '',
        |               ^^^^
    171 |         nativeLanguage: user.nativeLanguage || '',
    172 |         appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
    173 |         lastName: user.lastName || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:170:20
TS2339: Property 'city' does not exist on type 'User'.
    168 |         lastname: user.lastName || '',
    169 |         userName: user.userName || '',
  > 170 |         city: user.city || '',
        |                    ^^^^
    171 |         nativeLanguage: user.nativeLanguage || '',
    172 |         appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
    173 |         lastName: user.lastName || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:171:25
TS18047: 'user' is possibly 'null'.
    169 |         userName: user.userName || '',
    170 |         city: user.city || '',
  > 171 |         nativeLanguage: user.nativeLanguage || '',
        |                         ^^^^
    172 |         appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
    173 |         lastName: user.lastName || '',
    174 |         phone: user.phone || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:171:30
TS2339: Property 'nativeLanguage' does not exist on type 'User'.
    169 |         userName: user.userName || '',
    170 |         city: user.city || '',
  > 171 |         nativeLanguage: user.nativeLanguage || '',
        |                              ^^^^^^^^^^^^^^
    172 |         appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
    173 |         lastName: user.lastName || '',
    174 |         phone: user.phone || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:172:30
TS18047: 'user' is possibly 'null'.
    170 |         city: user.city || '',
    171 |         nativeLanguage: user.nativeLanguage || '',
  > 172 |         appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
        |                              ^^^^
    173 |         lastName: user.lastName || '',
    174 |         phone: user.phone || '',
    175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:172:35
TS2339: Property 'appDisplayLanguages' does not exist on type 'User'.
    170 |         city: user.city || '',
    171 |         nativeLanguage: user.nativeLanguage || '',
  > 172 |         appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
        |                                   ^^^^^^^^^^^^^^^^^^^
    173 |         lastName: user.lastName || '',
    174 |         phone: user.phone || '',
    175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:172:58
TS18047: 'user' is possibly 'null'.
    170 |         city: user.city || '',
    171 |         nativeLanguage: user.nativeLanguage || '',
  > 172 |         appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
        |                                                          ^^^^
    173 |         lastName: user.lastName || '',
    174 |         phone: user.phone || '',
    175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:172:63
TS2339: Property 'nativeLanguage' does not exist on type 'User'.
    170 |         city: user.city || '',
    171 |         nativeLanguage: user.nativeLanguage || '',
  > 172 |         appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
        |                                                               ^^^^^^^^^^^^^^
    173 |         lastName: user.lastName || '',
    174 |         phone: user.phone || '',
    175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:173:19
TS18047: 'user' is possibly 'null'.
    171 |         nativeLanguage: user.nativeLanguage || '',
    172 |         appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
  > 173 |         lastName: user.lastName || '',
        |                   ^^^^
    174 |         phone: user.phone || '',
    175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
    176 |         email: user.email || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:173:24
TS2339: Property 'lastName' does not exist on type 'User'.
    171 |         nativeLanguage: user.nativeLanguage || '',
    172 |         appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
  > 173 |         lastName: user.lastName || '',
        |                        ^^^^^^^^
    174 |         phone: user.phone || '',
    175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
    176 |         email: user.email || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:174:16
TS18047: 'user' is possibly 'null'.
    172 |         appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
    173 |         lastName: user.lastName || '',
  > 174 |         phone: user.phone || '',
        |                ^^^^
    175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
    176 |         email: user.email || '',
    177 |         useMyPhone: user.useMyPhone || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:174:21
TS2339: Property 'phone' does not exist on type 'User'.
    172 |         appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
    173 |         lastName: user.lastName || '',
  > 174 |         phone: user.phone || '',
        |                     ^^^^^
    175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
    176 |         email: user.email || '',
    177 |         useMyPhone: user.useMyPhone || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:175:22
TS18047: 'user' is possibly 'null'.
    173 |         lastName: user.lastName || '',
    174 |         phone: user.phone || '',
  > 175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
        |                      ^^^^
    176 |         email: user.email || '',
    177 |         useMyPhone: user.useMyPhone || false,
    178 |         useMyLastName: user.useMyLastName || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:175:27
TS2339: Property 'dateOfBirth' does not exist on type 'User'.
    173 |         lastName: user.lastName || '',
    174 |         phone: user.phone || '',
  > 175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
        |                           ^^^^^^^^^^^
    176 |         email: user.email || '',
    177 |         useMyPhone: user.useMyPhone || false,
    178 |         useMyLastName: user.useMyLastName || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:175:50
TS18047: 'user' is possibly 'null'.
    173 |         lastName: user.lastName || '',
    174 |         phone: user.phone || '',
  > 175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
        |                                                  ^^^^
    176 |         email: user.email || '',
    177 |         useMyPhone: user.useMyPhone || false,
    178 |         useMyLastName: user.useMyLastName || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:175:55
TS2339: Property 'dateOfBirth' does not exist on type 'User'.
    173 |         lastName: user.lastName || '',
    174 |         phone: user.phone || '',
  > 175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
        |                                                       ^^^^^^^^^^^
    176 |         email: user.email || '',
    177 |         useMyPhone: user.useMyPhone || false,
    178 |         useMyLastName: user.useMyLastName || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:176:16
TS18047: 'user' is possibly 'null'.
    174 |         phone: user.phone || '',
    175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
  > 176 |         email: user.email || '',
        |                ^^^^
    177 |         useMyPhone: user.useMyPhone || false,
    178 |         useMyLastName: user.useMyLastName || false,
    179 |         useMyBirthday: user.useMyBirthday || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:176:21
TS2339: Property 'email' does not exist on type 'User'.
    174 |         phone: user.phone || '',
    175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
  > 176 |         email: user.email || '',
        |                     ^^^^^
    177 |         useMyPhone: user.useMyPhone || false,
    178 |         useMyLastName: user.useMyLastName || false,
    179 |         useMyBirthday: user.useMyBirthday || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:177:21
TS18047: 'user' is possibly 'null'.
    175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
    176 |         email: user.email || '',
  > 177 |         useMyPhone: user.useMyPhone || false,
        |                     ^^^^
    178 |         useMyLastName: user.useMyLastName || false,
    179 |         useMyBirthday: user.useMyBirthday || false,
    180 |         useMyAge: user.useMyAge || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:177:26
TS2339: Property 'useMyPhone' does not exist on type 'User'.
    175 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
    176 |         email: user.email || '',
  > 177 |         useMyPhone: user.useMyPhone || false,
        |                          ^^^^^^^^^^
    178 |         useMyLastName: user.useMyLastName || false,
    179 |         useMyBirthday: user.useMyBirthday || false,
    180 |         useMyAge: user.useMyAge || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:178:24
TS18047: 'user' is possibly 'null'.
    176 |         email: user.email || '',
    177 |         useMyPhone: user.useMyPhone || false,
  > 178 |         useMyLastName: user.useMyLastName || false,
        |                        ^^^^
    179 |         useMyBirthday: user.useMyBirthday || false,
    180 |         useMyAge: user.useMyAge || false,
    181 |       };

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:178:29
TS2339: Property 'useMyLastName' does not exist on type 'User'.
    176 |         email: user.email || '',
    177 |         useMyPhone: user.useMyPhone || false,
  > 178 |         useMyLastName: user.useMyLastName || false,
        |                             ^^^^^^^^^^^^^
    179 |         useMyBirthday: user.useMyBirthday || false,
    180 |         useMyAge: user.useMyAge || false,
    181 |       };

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:179:24
TS18047: 'user' is possibly 'null'.
    177 |         useMyPhone: user.useMyPhone || false,
    178 |         useMyLastName: user.useMyLastName || false,
  > 179 |         useMyBirthday: user.useMyBirthday || false,
        |                        ^^^^
    180 |         useMyAge: user.useMyAge || false,
    181 |       };
    182 |

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:179:29
TS2339: Property 'useMyBirthday' does not exist on type 'User'.
    177 |         useMyPhone: user.useMyPhone || false,
    178 |         useMyLastName: user.useMyLastName || false,
  > 179 |         useMyBirthday: user.useMyBirthday || false,
        |                             ^^^^^^^^^^^^^
    180 |         useMyAge: user.useMyAge || false,
    181 |       };
    182 |

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:180:19
TS18047: 'user' is possibly 'null'.
    178 |         useMyLastName: user.useMyLastName || false,
    179 |         useMyBirthday: user.useMyBirthday || false,
  > 180 |         useMyAge: user.useMyAge || false,
        |                   ^^^^
    181 |       };
    182 |
    183 |       let currentFormData = {...initialFormData};

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:180:24
TS2339: Property 'useMyAge' does not exist on type 'User'.
    178 |         useMyLastName: user.useMyLastName || false,
    179 |         useMyBirthday: user.useMyBirthday || false,
  > 180 |         useMyAge: user.useMyAge || false,
        |                        ^^^^^^^^
    181 |       };
    182 |
    183 |       let currentFormData = {...initialFormData};

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:346:21
TS18047: 'user' is possibly 'null'.
    344 |
    345 |     const initialFormDataFromUser: FormData = {// Create a complete initialFormData object from user data
  > 346 |       profileImage: user.profileImage || '',
        |                     ^^^^
    347 |       accountType: user.accountType === 'personal' || user.accountType === 'professional' ? user.accountType : 'personal',
    348 |       firstName: user.firstName || '',
    349 |             lastname: user.lastName || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:346:26
TS2339: Property 'profileImage' does not exist on type 'User'.
    344 |
    345 |     const initialFormDataFromUser: FormData = {// Create a complete initialFormData object from user data
  > 346 |       profileImage: user.profileImage || '',
        |                          ^^^^^^^^^^^^
    347 |       accountType: user.accountType === 'personal' || user.accountType === 'professional' ? user.accountType : 'personal',
    348 |       firstName: user.firstName || '',
    349 |             lastname: user.lastName || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:347:20
TS18047: 'user' is possibly 'null'.
    345 |     const initialFormDataFromUser: FormData = {// Create a complete initialFormData object from user data
    346 |       profileImage: user.profileImage || '',
  > 347 |       accountType: user.accountType === 'personal' || user.accountType === 'professional' ? user.accountType : 'personal',
        |                    ^^^^
    348 |       firstName: user.firstName || '',
    349 |             lastname: user.lastName || '',
    350 |       userName: user.userName || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:347:25
TS2339: Property 'accountType' does not exist on type 'User'.
    345 |     const initialFormDataFromUser: FormData = {// Create a complete initialFormData object from user data
    346 |       profileImage: user.profileImage || '',
  > 347 |       accountType: user.accountType === 'personal' || user.accountType === 'professional' ? user.accountType : 'personal',
        |                         ^^^^^^^^^^^
    348 |       firstName: user.firstName || '',
    349 |             lastname: user.lastName || '',
    350 |       userName: user.userName || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:347:55
TS18047: 'user' is possibly 'null'.
    345 |     const initialFormDataFromUser: FormData = {// Create a complete initialFormData object from user data
    346 |       profileImage: user.profileImage || '',
  > 347 |       accountType: user.accountType === 'personal' || user.accountType === 'professional' ? user.accountType : 'personal',
        |                                                       ^^^^
    348 |       firstName: user.firstName || '',
    349 |             lastname: user.lastName || '',
    350 |       userName: user.userName || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:347:60
TS2339: Property 'accountType' does not exist on type 'User'.
    345 |     const initialFormDataFromUser: FormData = {// Create a complete initialFormData object from user data
    346 |       profileImage: user.profileImage || '',
  > 347 |       accountType: user.accountType === 'personal' || user.accountType === 'professional' ? user.accountType : 'personal',
        |                                                            ^^^^^^^^^^^
    348 |       firstName: user.firstName || '',
    349 |             lastname: user.lastName || '',
    350 |       userName: user.userName || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:347:93
TS18047: 'user' is possibly 'null'.
    345 |     const initialFormDataFromUser: FormData = {// Create a complete initialFormData object from user data
    346 |       profileImage: user.profileImage || '',
  > 347 |       accountType: user.accountType === 'personal' || user.accountType === 'professional' ? user.accountType : 'personal',
        |                                                                                             ^^^^
    348 |       firstName: user.firstName || '',
    349 |             lastname: user.lastName || '',
    350 |       userName: user.userName || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:347:98
TS2339: Property 'accountType' does not exist on type 'User'.
    345 |     const initialFormDataFromUser: FormData = {// Create a complete initialFormData object from user data
    346 |       profileImage: user.profileImage || '',
  > 347 |       accountType: user.accountType === 'personal' || user.accountType === 'professional' ? user.accountType : 'personal',
        |                                                                                                  ^^^^^^^^^^^
    348 |       firstName: user.firstName || '',
    349 |             lastname: user.lastName || '',
    350 |       userName: user.userName || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:348:18
TS18047: 'user' is possibly 'null'.
    346 |       profileImage: user.profileImage || '',
    347 |       accountType: user.accountType === 'personal' || user.accountType === 'professional' ? user.accountType : 'personal',
  > 348 |       firstName: user.firstName || '',
        |                  ^^^^
    349 |             lastname: user.lastName || '',
    350 |       userName: user.userName || '',
    351 |       city: user.city || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:348:23
TS2339: Property 'firstName' does not exist on type 'User'.
    346 |       profileImage: user.profileImage || '',
    347 |       accountType: user.accountType === 'personal' || user.accountType === 'professional' ? user.accountType : 'personal',
  > 348 |       firstName: user.firstName || '',
        |                       ^^^^^^^^^
    349 |             lastname: user.lastName || '',
    350 |       userName: user.userName || '',
    351 |       city: user.city || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:349:23
TS18047: 'user' is possibly 'null'.
    347 |       accountType: user.accountType === 'personal' || user.accountType === 'professional' ? user.accountType : 'personal',
    348 |       firstName: user.firstName || '',
  > 349 |             lastname: user.lastName || '',
        |                       ^^^^
    350 |       userName: user.userName || '',
    351 |       city: user.city || '',
    352 |       nativeLanguage: user.nativeLanguage || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:349:28
TS2339: Property 'lastName' does not exist on type 'User'.
    347 |       accountType: user.accountType === 'personal' || user.accountType === 'professional' ? user.accountType : 'personal',
    348 |       firstName: user.firstName || '',
  > 349 |             lastname: user.lastName || '',
        |                            ^^^^^^^^
    350 |       userName: user.userName || '',
    351 |       city: user.city || '',
    352 |       nativeLanguage: user.nativeLanguage || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:350:17
TS18047: 'user' is possibly 'null'.
    348 |       firstName: user.firstName || '',
    349 |             lastname: user.lastName || '',
  > 350 |       userName: user.userName || '',
        |                 ^^^^
    351 |       city: user.city || '',
    352 |       nativeLanguage: user.nativeLanguage || '',
    353 |       appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:350:22
TS2339: Property 'userName' does not exist on type 'User'.
    348 |       firstName: user.firstName || '',
    349 |             lastname: user.lastName || '',
  > 350 |       userName: user.userName || '',
        |                      ^^^^^^^^
    351 |       city: user.city || '',
    352 |       nativeLanguage: user.nativeLanguage || '',
    353 |       appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:351:13
TS18047: 'user' is possibly 'null'.
    349 |             lastname: user.lastName || '',
    350 |       userName: user.userName || '',
  > 351 |       city: user.city || '',
        |             ^^^^
    352 |       nativeLanguage: user.nativeLanguage || '',
    353 |       appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
    354 |       lastName: user.lastName || '', // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:351:18
TS2339: Property 'city' does not exist on type 'User'.
    349 |             lastname: user.lastName || '',
    350 |       userName: user.userName || '',
  > 351 |       city: user.city || '',
        |                  ^^^^
    352 |       nativeLanguage: user.nativeLanguage || '',
    353 |       appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
    354 |       lastName: user.lastName || '', // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:352:23
TS18047: 'user' is possibly 'null'.
    350 |       userName: user.userName || '',
    351 |       city: user.city || '',
  > 352 |       nativeLanguage: user.nativeLanguage || '',
        |                       ^^^^
    353 |       appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
    354 |       lastName: user.lastName || '', // Include from secret
    355 |       phone: user.phone || '', // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:352:28
TS2339: Property 'nativeLanguage' does not exist on type 'User'.
    350 |       userName: user.userName || '',
    351 |       city: user.city || '',
  > 352 |       nativeLanguage: user.nativeLanguage || '',
        |                            ^^^^^^^^^^^^^^
    353 |       appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
    354 |       lastName: user.lastName || '', // Include from secret
    355 |       phone: user.phone || '', // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:353:28
TS18047: 'user' is possibly 'null'.
    351 |       city: user.city || '',
    352 |       nativeLanguage: user.nativeLanguage || '',
  > 353 |       appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
        |                            ^^^^
    354 |       lastName: user.lastName || '', // Include from secret
    355 |       phone: user.phone || '', // Include from secret
    356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:353:33
TS2339: Property 'appDisplayLanguages' does not exist on type 'User'.
    351 |       city: user.city || '',
    352 |       nativeLanguage: user.nativeLanguage || '',
  > 353 |       appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
        |                                 ^^^^^^^^^^^^^^^^^^^
    354 |       lastName: user.lastName || '', // Include from secret
    355 |       phone: user.phone || '', // Include from secret
    356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:353:56
TS18047: 'user' is possibly 'null'.
    351 |       city: user.city || '',
    352 |       nativeLanguage: user.nativeLanguage || '',
  > 353 |       appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
        |                                                        ^^^^
    354 |       lastName: user.lastName || '', // Include from secret
    355 |       phone: user.phone || '', // Include from secret
    356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:353:61
TS2339: Property 'nativeLanguage' does not exist on type 'User'.
    351 |       city: user.city || '',
    352 |       nativeLanguage: user.nativeLanguage || '',
  > 353 |       appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
        |                                                             ^^^^^^^^^^^^^^
    354 |       lastName: user.lastName || '', // Include from secret
    355 |       phone: user.phone || '', // Include from secret
    356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:354:17
TS18047: 'user' is possibly 'null'.
    352 |       nativeLanguage: user.nativeLanguage || '',
    353 |       appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
  > 354 |       lastName: user.lastName || '', // Include from secret
        |                 ^^^^
    355 |       phone: user.phone || '', // Include from secret
    356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret
    357 |       email: user.email || '', // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:354:22
TS2339: Property 'lastName' does not exist on type 'User'.
    352 |       nativeLanguage: user.nativeLanguage || '',
    353 |       appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
  > 354 |       lastName: user.lastName || '', // Include from secret
        |                      ^^^^^^^^
    355 |       phone: user.phone || '', // Include from secret
    356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret
    357 |       email: user.email || '', // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:355:14
TS18047: 'user' is possibly 'null'.
    353 |       appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
    354 |       lastName: user.lastName || '', // Include from secret
  > 355 |       phone: user.phone || '', // Include from secret
        |              ^^^^
    356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret
    357 |       email: user.email || '', // Include from secret
    358 |       useMyPhone: user.useMyPhone || false, // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:355:19
TS2339: Property 'phone' does not exist on type 'User'.
    353 |       appDisplayLanguages: user.appDisplayLanguages || user.nativeLanguage || '',
    354 |       lastName: user.lastName || '', // Include from secret
  > 355 |       phone: user.phone || '', // Include from secret
        |                   ^^^^^
    356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret
    357 |       email: user.email || '', // Include from secret
    358 |       useMyPhone: user.useMyPhone || false, // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:356:20
TS18047: 'user' is possibly 'null'.
    354 |       lastName: user.lastName || '', // Include from secret
    355 |       phone: user.phone || '', // Include from secret
  > 356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret
        |                    ^^^^
    357 |       email: user.email || '', // Include from secret
    358 |       useMyPhone: user.useMyPhone || false, // Include from secret
    359 |       useMyLastName: user.useMyLastName || false, // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:356:25
TS2339: Property 'dateOfBirth' does not exist on type 'User'.
    354 |       lastName: user.lastName || '', // Include from secret
    355 |       phone: user.phone || '', // Include from secret
  > 356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret
        |                         ^^^^^^^^^^^
    357 |       email: user.email || '', // Include from secret
    358 |       useMyPhone: user.useMyPhone || false, // Include from secret
    359 |       useMyLastName: user.useMyLastName || false, // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:356:48
TS18047: 'user' is possibly 'null'.
    354 |       lastName: user.lastName || '', // Include from secret
    355 |       phone: user.phone || '', // Include from secret
  > 356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret
        |                                                ^^^^
    357 |       email: user.email || '', // Include from secret
    358 |       useMyPhone: user.useMyPhone || false, // Include from secret
    359 |       useMyLastName: user.useMyLastName || false, // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:356:53
TS2339: Property 'dateOfBirth' does not exist on type 'User'.
    354 |       lastName: user.lastName || '', // Include from secret
    355 |       phone: user.phone || '', // Include from secret
  > 356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret
        |                                                     ^^^^^^^^^^^
    357 |       email: user.email || '', // Include from secret
    358 |       useMyPhone: user.useMyPhone || false, // Include from secret
    359 |       useMyLastName: user.useMyLastName || false, // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:357:14
TS18047: 'user' is possibly 'null'.
    355 |       phone: user.phone || '', // Include from secret
    356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret
  > 357 |       email: user.email || '', // Include from secret
        |              ^^^^
    358 |       useMyPhone: user.useMyPhone || false, // Include from secret
    359 |       useMyLastName: user.useMyLastName || false, // Include from secret
    360 |       useMyBirthday: user.useMyBirthday || false, // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:357:19
TS2339: Property 'email' does not exist on type 'User'.
    355 |       phone: user.phone || '', // Include from secret
    356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret
  > 357 |       email: user.email || '', // Include from secret
        |                   ^^^^^
    358 |       useMyPhone: user.useMyPhone || false, // Include from secret
    359 |       useMyLastName: user.useMyLastName || false, // Include from secret
    360 |       useMyBirthday: user.useMyBirthday || false, // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:358:19
TS18047: 'user' is possibly 'null'.
    356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret
    357 |       email: user.email || '', // Include from secret
  > 358 |       useMyPhone: user.useMyPhone || false, // Include from secret
        |                   ^^^^
    359 |       useMyLastName: user.useMyLastName || false, // Include from secret
    360 |       useMyBirthday: user.useMyBirthday || false, // Include from secret
    361 |       useMyAge: user.useMyAge || false, // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:358:24
TS2339: Property 'useMyPhone' does not exist on type 'User'.
    356 |       dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret
    357 |       email: user.email || '', // Include from secret
  > 358 |       useMyPhone: user.useMyPhone || false, // Include from secret
        |                        ^^^^^^^^^^
    359 |       useMyLastName: user.useMyLastName || false, // Include from secret
    360 |       useMyBirthday: user.useMyBirthday || false, // Include from secret
    361 |       useMyAge: user.useMyAge || false, // Include from secret

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:359:22
TS18047: 'user' is possibly 'null'.
    357 |       email: user.email || '', // Include from secret
    358 |       useMyPhone: user.useMyPhone || false, // Include from secret
  > 359 |       useMyLastName: user.useMyLastName || false, // Include from secret
        |                      ^^^^
    360 |       useMyBirthday: user.useMyBirthday || false, // Include from secret
    361 |       useMyAge: user.useMyAge || false, // Include from secret
    362 |     };

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:359:27
TS2339: Property 'useMyLastName' does not exist on type 'User'.
    357 |       email: user.email || '', // Include from secret
    358 |       useMyPhone: user.useMyPhone || false, // Include from secret
  > 359 |       useMyLastName: user.useMyLastName || false, // Include from secret
        |                           ^^^^^^^^^^^^^
    360 |       useMyBirthday: user.useMyBirthday || false, // Include from secret
    361 |       useMyAge: user.useMyAge || false, // Include from secret
    362 |     };

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:360:22
TS18047: 'user' is possibly 'null'.
    358 |       useMyPhone: user.useMyPhone || false, // Include from secret
    359 |       useMyLastName: user.useMyLastName || false, // Include from secret
  > 360 |       useMyBirthday: user.useMyBirthday || false, // Include from secret
        |                      ^^^^
    361 |       useMyAge: user.useMyAge || false, // Include from secret
    362 |     };
    363 |

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:360:27
TS2339: Property 'useMyBirthday' does not exist on type 'User'.
    358 |       useMyPhone: user.useMyPhone || false, // Include from secret
    359 |       useMyLastName: user.useMyLastName || false, // Include from secret
  > 360 |       useMyBirthday: user.useMyBirthday || false, // Include from secret
        |                           ^^^^^^^^^^^^^
    361 |       useMyAge: user.useMyAge || false, // Include from secret
    362 |     };
    363 |

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:361:17
TS18047: 'user' is possibly 'null'.
    359 |       useMyLastName: user.useMyLastName || false, // Include from secret
    360 |       useMyBirthday: user.useMyBirthday || false, // Include from secret
  > 361 |       useMyAge: user.useMyAge || false, // Include from secret
        |                 ^^^^
    362 |     };
    363 |
    364 |     let currentLoadedData = {...initialFormDataFromUser}; // Start with full user data

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:361:22
TS2339: Property 'useMyAge' does not exist on type 'User'.
    359 |       useMyLastName: user.useMyLastName || false, // Include from secret
    360 |       useMyBirthday: user.useMyBirthday || false, // Include from secret
  > 361 |       useMyAge: user.useMyAge || false, // Include from secret
        |                      ^^^^^^^^
    362 |     };
    363 |
    364 |     let currentLoadedData = {...initialFormDataFromUser}; // Start with full user data

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:596:71
TS18047: 'user' is possibly 'null'.
    594 |         setError(error instanceof Error ? error.message : 'An unknown error occurred');
    595 |       }
  > 596 |       navigation.navigate('MyProfileScreen', {userData: user, userId: user._id});
        |                                                                       ^^^^
    597 |       return;
    598 |     }
    599 |     setIsLoading(true);

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:601:40
TS18047: 'user' is possibly 'null'.
    599 |     setIsLoading(true);
    600 |     try {
  > 601 |       const updated = await updateUser(user._id, formData); // Update user information without profile image
        |                                        ^^^^
    602 |       const submitData: Partial<IUser> = {
    603 |         ...formData,
    604 |         accountType: formData.accountType === 'personal' || formData.accountType === 'professional' ? formData.accountType : undefined,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:611:38
TS18047: 'user' is possibly 'null'.
    609 |       if (profileImageFile) { // Update profile image separately if an image is selected
    610 |         const image = profileImageFile;
  > 611 |         await updateUserProfileImage(user._id, image);
        |                                      ^^^^
    612 |       }
    613 |   
    614 |       getUserById(user._id); // Refresh user information

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:614:19
TS18047: 'user' is possibly 'null'.
    612 |       }
    613 |   
  > 614 |       getUserById(user._id); // Refresh user information
        |                   ^^^^
    615 |
    616 |       // Change app language
    617 |       changeLanguage({id: nanoid(), value: formData.appDisplayLanguages});

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:626:71
TS18047: 'user' is possibly 'null'.
    624 |         setError(error instanceof Error ? error.message : 'An unknown error occurred');
    625 |       }
  > 626 |       navigation.navigate('MyProfileScreen', {userData: user, userId: user._id}); // Navigate back to profile screen
        |                                                                       ^^^^
    627 |     } catch (error) {
    628 |       console.error('Error during verification process:', error);
    629 |       setError(error instanceof Error ? error.message : 'An unknown error occurred');

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:753:42
TS2339: Property 'city' does not exist on type 'User'.
    751 |               <View style={styles.inputContainer}>
    752 |                 <AddressAutoPicker
  > 753 |                   selectedAddress={user?.city}
        |                                          ^^^^
    754 |                   setSelectedAddress={(text: string) => handleInputChange('city', text)}
    755 |                   placeholder={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonActivityAroundYourCity}
    756 |                 />

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditMainInformation/Code.tsx:800:69
TS2339: Property 'memberId' does not exist on type 'User'.
    798 |               <View style={styles.label}>
    799 |                 <Text style={styles.labelText}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonYourMembershipIs}</Text>
  > 800 |                 <Text style={styles.memberId}> {splitMemberId(user?.memberId)} </Text>
        |                                                                     ^^^^^^^^
    801 |               </View>
    802 |             </View>
    803 |           </View>

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:45:16
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    43 |
    44 | const EditProfileStep3Screen = ({onPrevStep}: EditProfileStep3ScreenProps) => {
  > 45 |   const {user, allUsers} = useSelector((state: RootState) => state.user);
       |                ^^^^^^^^
    46 |   const {updateUser, getUserByFilter} = userServices;
    47 |   const navigation: NavigationProp<ParamListBase> = useNavigation();
    48 |   const [isChanged, setIsChanged] = useState<boolean>(false);

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:111:24
TS2339: Property 'about' does not exist on type 'User'.
    109 |         setFormData(parsedData);
    110 |         const initialFormData: FormData = {
  > 111 |           about: user?.about || '',
        |                        ^^^^^
    112 |           activitiesTopic: user?.activitiesTopic ? [...user.activitiesTopic] : [],
    113 |           spokenLanguage: user?.spokenLanguage ? [...user.spokenLanguage] : [],
    114 |           studies: user?.studies || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:112:34
TS2339: Property 'activitiesTopic' does not exist on type 'User'.
    110 |         const initialFormData: FormData = {
    111 |           about: user?.about || '',
  > 112 |           activitiesTopic: user?.activitiesTopic ? [...user.activitiesTopic] : [],
        |                                  ^^^^^^^^^^^^^^^
    113 |           spokenLanguage: user?.spokenLanguage ? [...user.spokenLanguage] : [],
    114 |           studies: user?.studies || '',
    115 |           university: user?.university || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:112:61
TS2339: Property 'activitiesTopic' does not exist on type 'User'.
    110 |         const initialFormData: FormData = {
    111 |           about: user?.about || '',
  > 112 |           activitiesTopic: user?.activitiesTopic ? [...user.activitiesTopic] : [],
        |                                                             ^^^^^^^^^^^^^^^
    113 |           spokenLanguage: user?.spokenLanguage ? [...user.spokenLanguage] : [],
    114 |           studies: user?.studies || '',
    115 |           university: user?.university || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:113:33
TS2339: Property 'spokenLanguage' does not exist on type 'User'.
    111 |           about: user?.about || '',
    112 |           activitiesTopic: user?.activitiesTopic ? [...user.activitiesTopic] : [],
  > 113 |           spokenLanguage: user?.spokenLanguage ? [...user.spokenLanguage] : [],
        |                                 ^^^^^^^^^^^^^^
    114 |           studies: user?.studies || '',
    115 |           university: user?.university || '',
    116 |           children: user?.children || "Don't Display",

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:113:59
TS2339: Property 'spokenLanguage' does not exist on type 'User'.
    111 |           about: user?.about || '',
    112 |           activitiesTopic: user?.activitiesTopic ? [...user.activitiesTopic] : [],
  > 113 |           spokenLanguage: user?.spokenLanguage ? [...user.spokenLanguage] : [],
        |                                                           ^^^^^^^^^^^^^^
    114 |           studies: user?.studies || '',
    115 |           university: user?.university || '',
    116 |           children: user?.children || "Don't Display",

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:114:26
TS2339: Property 'studies' does not exist on type 'User'.
    112 |           activitiesTopic: user?.activitiesTopic ? [...user.activitiesTopic] : [],
    113 |           spokenLanguage: user?.spokenLanguage ? [...user.spokenLanguage] : [],
  > 114 |           studies: user?.studies || '',
        |                          ^^^^^^^
    115 |           university: user?.university || '',
    116 |           children: user?.children || "Don't Display",
    117 |           tobacco: user?.tobacco || "Don't Display",

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:115:29
TS2339: Property 'university' does not exist on type 'User'.
    113 |           spokenLanguage: user?.spokenLanguage ? [...user.spokenLanguage] : [],
    114 |           studies: user?.studies || '',
  > 115 |           university: user?.university || '',
        |                             ^^^^^^^^^^
    116 |           children: user?.children || "Don't Display",
    117 |           tobacco: user?.tobacco || "Don't Display",
    118 |           alcohol: user?.alcohol || "Don't Display",

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:116:27
TS2339: Property 'children' does not exist on type 'User'.
    114 |           studies: user?.studies || '',
    115 |           university: user?.university || '',
  > 116 |           children: user?.children || "Don't Display",
        |                           ^^^^^^^^
    117 |           tobacco: user?.tobacco || "Don't Display",
    118 |           alcohol: user?.alcohol || "Don't Display",
    119 |         };

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:117:26
TS2339: Property 'tobacco' does not exist on type 'User'.
    115 |           university: user?.university || '',
    116 |           children: user?.children || "Don't Display",
  > 117 |           tobacco: user?.tobacco || "Don't Display",
        |                          ^^^^^^^
    118 |           alcohol: user?.alcohol || "Don't Display",
    119 |         };
    120 |         setFormDataBefore(initialFormData);

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:118:26
TS2339: Property 'alcohol' does not exist on type 'User'.
    116 |           children: user?.children || "Don't Display",
    117 |           tobacco: user?.tobacco || "Don't Display",
  > 118 |           alcohol: user?.alcohol || "Don't Display",
        |                          ^^^^^^^
    119 |         };
    120 |         setFormDataBefore(initialFormData);
    121 |         setIsChanged(JSON.stringify(parsedData) !== JSON.stringify(initialFormData));

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:124:24
TS2339: Property 'about' does not exist on type 'User'.
    122 |       } else if (user) {
    123 |         const initialData: FormData = {
  > 124 |           about: user?.about || '',
        |                        ^^^^^
    125 |           activitiesTopic: user?.activitiesTopic ? [...user.activitiesTopic] : [],
    126 |           spokenLanguage: user?.spokenLanguage ? [...user.spokenLanguage] : [],
    127 |           studies: user?.studies || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:125:34
TS2339: Property 'activitiesTopic' does not exist on type 'User'.
    123 |         const initialData: FormData = {
    124 |           about: user?.about || '',
  > 125 |           activitiesTopic: user?.activitiesTopic ? [...user.activitiesTopic] : [],
        |                                  ^^^^^^^^^^^^^^^
    126 |           spokenLanguage: user?.spokenLanguage ? [...user.spokenLanguage] : [],
    127 |           studies: user?.studies || '',
    128 |           university: user?.university || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:125:61
TS2339: Property 'activitiesTopic' does not exist on type 'User'.
    123 |         const initialData: FormData = {
    124 |           about: user?.about || '',
  > 125 |           activitiesTopic: user?.activitiesTopic ? [...user.activitiesTopic] : [],
        |                                                             ^^^^^^^^^^^^^^^
    126 |           spokenLanguage: user?.spokenLanguage ? [...user.spokenLanguage] : [],
    127 |           studies: user?.studies || '',
    128 |           university: user?.university || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:126:33
TS2339: Property 'spokenLanguage' does not exist on type 'User'.
    124 |           about: user?.about || '',
    125 |           activitiesTopic: user?.activitiesTopic ? [...user.activitiesTopic] : [],
  > 126 |           spokenLanguage: user?.spokenLanguage ? [...user.spokenLanguage] : [],
        |                                 ^^^^^^^^^^^^^^
    127 |           studies: user?.studies || '',
    128 |           university: user?.university || '',
    129 |           children: user?.children || "Don't Display",

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:126:59
TS2339: Property 'spokenLanguage' does not exist on type 'User'.
    124 |           about: user?.about || '',
    125 |           activitiesTopic: user?.activitiesTopic ? [...user.activitiesTopic] : [],
  > 126 |           spokenLanguage: user?.spokenLanguage ? [...user.spokenLanguage] : [],
        |                                                           ^^^^^^^^^^^^^^
    127 |           studies: user?.studies || '',
    128 |           university: user?.university || '',
    129 |           children: user?.children || "Don't Display",

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:127:26
TS2339: Property 'studies' does not exist on type 'User'.
    125 |           activitiesTopic: user?.activitiesTopic ? [...user.activitiesTopic] : [],
    126 |           spokenLanguage: user?.spokenLanguage ? [...user.spokenLanguage] : [],
  > 127 |           studies: user?.studies || '',
        |                          ^^^^^^^
    128 |           university: user?.university || '',
    129 |           children: user?.children || "Don't Display",
    130 |           tobacco: user?.tobacco || "Don't Display",

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:128:29
TS2339: Property 'university' does not exist on type 'User'.
    126 |           spokenLanguage: user?.spokenLanguage ? [...user.spokenLanguage] : [],
    127 |           studies: user?.studies || '',
  > 128 |           university: user?.university || '',
        |                             ^^^^^^^^^^
    129 |           children: user?.children || "Don't Display",
    130 |           tobacco: user?.tobacco || "Don't Display",
    131 |           alcohol: user?.alcohol || "Don't Display",

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:129:27
TS2339: Property 'children' does not exist on type 'User'.
    127 |           studies: user?.studies || '',
    128 |           university: user?.university || '',
  > 129 |           children: user?.children || "Don't Display",
        |                           ^^^^^^^^
    130 |           tobacco: user?.tobacco || "Don't Display",
    131 |           alcohol: user?.alcohol || "Don't Display",
    132 |         };

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:130:26
TS2339: Property 'tobacco' does not exist on type 'User'.
    128 |           university: user?.university || '',
    129 |           children: user?.children || "Don't Display",
  > 130 |           tobacco: user?.tobacco || "Don't Display",
        |                          ^^^^^^^
    131 |           alcohol: user?.alcohol || "Don't Display",
    132 |         };
    133 |         setFormData(initialData);

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:131:26
TS2339: Property 'alcohol' does not exist on type 'User'.
    129 |           children: user?.children || "Don't Display",
    130 |           tobacco: user?.tobacco || "Don't Display",
  > 131 |           alcohol: user?.alcohol || "Don't Display",
        |                          ^^^^^^^
    132 |         };
    133 |         setFormData(initialData);
    134 |         setFormDataBefore(initialData);

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:222:59
TS18047: 'user' is possibly 'null'.
    220 |         } else {
    221 |           console.warn('Missing activityId for participateActivity action after save.');
  > 222 |           navigation.navigate('MyProfileScreen', {userId: user._id}); // Fallback
        |                                                           ^^^^
    223 |         }
    224 |       } else if (userFriendId && userFriendId !== user._id) {
    225 |         navigation.navigate('ProfileScreen', {

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:224:51
TS18047: 'user' is possibly 'null'.
    222 |           navigation.navigate('MyProfileScreen', {userId: user._id}); // Fallback
    223 |         }
  > 224 |       } else if (userFriendId && userFriendId !== user._id) {
        |                                                   ^^^^
    225 |         navigation.navigate('ProfileScreen', {
    226 |           userId: userFriendId,
    227 |           status: isOnline,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:230:57
TS18047: 'user' is possibly 'null'.
    228 |         });
    229 |       } else {
  > 230 |         navigation.navigate('MyProfileScreen', {userId: user._id});
        |                                                         ^^^^
    231 |       }
    232 |       return;
    233 |     }

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:255:40
TS18047: 'user' is possibly 'null'.
    253 |
    254 |     try {
  > 255 |       const updated = await updateUser(user._id, submitData);
        |                                        ^^^^
    256 |       if (updated) dispatch(UserSlice.actions.updateUserProperties({id: nanoid(), value: submitData}));
    257 |       await AsyncStorage.removeItem('profileData1');
    258 |       await AsyncStorage.removeItem('profileData2');

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:260:33
TS18047: 'user' is possibly 'null'.
    258 |       await AsyncStorage.removeItem('profileData2');
    259 |       await AsyncStorage.removeItem('profileData3');
  > 260 |       getUserByFilter(allUsers, user._id);
        |                                 ^^^^
    261 |
    262 |       // 🇫🇷 Bouton "Save" — gère l'enregistrement et la redirection après la sauvegarde.
    263 |       // 🇬🇧 "Save" button — handles saving and redirects after completion.

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:275:59
TS18047: 'user' is possibly 'null'.
    273 |         } else {
    274 |           console.warn('Missing activityId for participateActivity action after save.');
  > 275 |           navigation.navigate('MyProfileScreen', {userId: user._id});
        |                                                           ^^^^
    276 |         }
    277 |       } else if (userFriendId && userFriendId !== user._id) {
    278 |         navigation.navigate('ProfileScreen', {

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:277:51
TS18047: 'user' is possibly 'null'.
    275 |           navigation.navigate('MyProfileScreen', {userId: user._id});
    276 |         }
  > 277 |       } else if (userFriendId && userFriendId !== user._id) {
        |                                                   ^^^^
    278 |         navigation.navigate('ProfileScreen', {
    279 |           userId: userFriendId,
    280 |           status: isOnline,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:283:57
TS18047: 'user' is possibly 'null'.
    281 |         });
    282 |       } else {
  > 283 |         navigation.navigate('MyProfileScreen', {userId: user._id});
        |                                                         ^^^^
    284 |       }
    285 |     } catch (error) {
    286 |       console.error('Error updating user:', error);

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:305:42
TS18047: 'user' is possibly 'null'.
    303 |     // Logique de retour basée sur l'action initiale ou un retour simple
    304 |     const userFriend = userFriendId ? await userServices.getUserById(userFriendId) : null;
  > 305 |     const isOnline = userFriend?._id === user._id ? 'online' : userFriend?.status === 'online';
        |                                          ^^^^
    306 |
    307 |     if (action === 'createActivity') {
    308 |       navigation.navigate('CreateActivity'); // Remplace 'Activity' par votre page précédente logique

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditPublicInformation/Code.tsx:311:62
TS18047: 'user' is possibly 'null'.
    309 |     } else if (action === 'participateActivity') {
    310 |       navigation.navigate('Activity', {activityId: activityId}); // Remplace 'Activity' par votre page précédente logique
  > 311 |     } else if (action === 'addFriend' && userFriend?._id !== user._id) {
        |                                                              ^^^^
    312 |       navigation.navigate('ProfileScreen', {
    313 |         userId: userFriend?._id,
    314 |         status: isOnline,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:66:17
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    64 |   const styles = getStyles();
    65 |
  > 66 |   const { user, allUsers } = useSelector((state: RootState) => state.user);
       |                 ^^^^^^^^
    67 |   const { updateUser, getUserByFilter } = userServices;
    68 |   const { translations } = useSelector((state: RootState) => state.language);
    69 |   const { error, setError } = useError();

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:87:31
TS18047: 'user' is possibly 'null'.
    85 |
    86 |   const fetchUser = () => {
  > 87 |     getUserByFilter(allUsers, user._id);
       |                               ^^^^
    88 |     console.log(user._id);
    89 |   };
    90 |

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:88:17
TS18047: 'user' is possibly 'null'.
    86 |   const fetchUser = () => {
    87 |     getUserByFilter(allUsers, user._id);
  > 88 |     console.log(user._id);
       |                 ^^^^
    89 |   };
    90 |
    91 |   const [formData, setFormData] = useState<FormData>({

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:130:19
TS18047: 'user' is possibly 'null'.
    128 |
    129 |       const initialFormData: FormData = {
  > 130 |         lastName: user.lastName || '',
        |                   ^^^^
    131 |         phone: user.phone || '',
    132 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
    133 |         email: user.email || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:130:24
TS2339: Property 'lastName' does not exist on type 'User'.
    128 |
    129 |       const initialFormData: FormData = {
  > 130 |         lastName: user.lastName || '',
        |                        ^^^^^^^^
    131 |         phone: user.phone || '',
    132 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
    133 |         email: user.email || '',

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:131:16
TS18047: 'user' is possibly 'null'.
    129 |       const initialFormData: FormData = {
    130 |         lastName: user.lastName || '',
  > 131 |         phone: user.phone || '',
        |                ^^^^
    132 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
    133 |         email: user.email || '',
    134 |         useMyPhone: user.useMyPhone || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:131:21
TS2339: Property 'phone' does not exist on type 'User'.
    129 |       const initialFormData: FormData = {
    130 |         lastName: user.lastName || '',
  > 131 |         phone: user.phone || '',
        |                     ^^^^^
    132 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
    133 |         email: user.email || '',
    134 |         useMyPhone: user.useMyPhone || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:132:22
TS18047: 'user' is possibly 'null'.
    130 |         lastName: user.lastName || '',
    131 |         phone: user.phone || '',
  > 132 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
        |                      ^^^^
    133 |         email: user.email || '',
    134 |         useMyPhone: user.useMyPhone || false,
    135 |         useMyLastName: user.useMyLastName || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:132:27
TS2339: Property 'dateOfBirth' does not exist on type 'User'.
    130 |         lastName: user.lastName || '',
    131 |         phone: user.phone || '',
  > 132 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
        |                           ^^^^^^^^^^^
    133 |         email: user.email || '',
    134 |         useMyPhone: user.useMyPhone || false,
    135 |         useMyLastName: user.useMyLastName || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:132:50
TS18047: 'user' is possibly 'null'.
    130 |         lastName: user.lastName || '',
    131 |         phone: user.phone || '',
  > 132 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
        |                                                  ^^^^
    133 |         email: user.email || '',
    134 |         useMyPhone: user.useMyPhone || false,
    135 |         useMyLastName: user.useMyLastName || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:132:55
TS2339: Property 'dateOfBirth' does not exist on type 'User'.
    130 |         lastName: user.lastName || '',
    131 |         phone: user.phone || '',
  > 132 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
        |                                                       ^^^^^^^^^^^
    133 |         email: user.email || '',
    134 |         useMyPhone: user.useMyPhone || false,
    135 |         useMyLastName: user.useMyLastName || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:133:16
TS18047: 'user' is possibly 'null'.
    131 |         phone: user.phone || '',
    132 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
  > 133 |         email: user.email || '',
        |                ^^^^
    134 |         useMyPhone: user.useMyPhone || false,
    135 |         useMyLastName: user.useMyLastName || false,
    136 |         useMyBirthday: user.useMyBirthday || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:133:21
TS2339: Property 'email' does not exist on type 'User'.
    131 |         phone: user.phone || '',
    132 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
  > 133 |         email: user.email || '',
        |                     ^^^^^
    134 |         useMyPhone: user.useMyPhone || false,
    135 |         useMyLastName: user.useMyLastName || false,
    136 |         useMyBirthday: user.useMyBirthday || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:134:21
TS18047: 'user' is possibly 'null'.
    132 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
    133 |         email: user.email || '',
  > 134 |         useMyPhone: user.useMyPhone || false,
        |                     ^^^^
    135 |         useMyLastName: user.useMyLastName || false,
    136 |         useMyBirthday: user.useMyBirthday || false,
    137 |         useMyAge: user.useMyAge || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:134:26
TS2339: Property 'useMyPhone' does not exist on type 'User'.
    132 |         dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
    133 |         email: user.email || '',
  > 134 |         useMyPhone: user.useMyPhone || false,
        |                          ^^^^^^^^^^
    135 |         useMyLastName: user.useMyLastName || false,
    136 |         useMyBirthday: user.useMyBirthday || false,
    137 |         useMyAge: user.useMyAge || false,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:135:24
TS18047: 'user' is possibly 'null'.
    133 |         email: user.email || '',
    134 |         useMyPhone: user.useMyPhone || false,
  > 135 |         useMyLastName: user.useMyLastName || false,
        |                        ^^^^
    136 |         useMyBirthday: user.useMyBirthday || false,
    137 |         useMyAge: user.useMyAge || false,
    138 |       };

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:135:29
TS2339: Property 'useMyLastName' does not exist on type 'User'.
    133 |         email: user.email || '',
    134 |         useMyPhone: user.useMyPhone || false,
  > 135 |         useMyLastName: user.useMyLastName || false,
        |                             ^^^^^^^^^^^^^
    136 |         useMyBirthday: user.useMyBirthday || false,
    137 |         useMyAge: user.useMyAge || false,
    138 |       };

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:136:24
TS18047: 'user' is possibly 'null'.
    134 |         useMyPhone: user.useMyPhone || false,
    135 |         useMyLastName: user.useMyLastName || false,
  > 136 |         useMyBirthday: user.useMyBirthday || false,
        |                        ^^^^
    137 |         useMyAge: user.useMyAge || false,
    138 |       };
    139 |

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:136:29
TS2339: Property 'useMyBirthday' does not exist on type 'User'.
    134 |         useMyPhone: user.useMyPhone || false,
    135 |         useMyLastName: user.useMyLastName || false,
  > 136 |         useMyBirthday: user.useMyBirthday || false,
        |                             ^^^^^^^^^^^^^
    137 |         useMyAge: user.useMyAge || false,
    138 |       };
    139 |

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:137:19
TS18047: 'user' is possibly 'null'.
    135 |         useMyLastName: user.useMyLastName || false,
    136 |         useMyBirthday: user.useMyBirthday || false,
  > 137 |         useMyAge: user.useMyAge || false,
        |                   ^^^^
    138 |       };
    139 |
    140 |       if (storedData) {

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:137:24
TS2339: Property 'useMyAge' does not exist on type 'User'.
    135 |         useMyLastName: user.useMyLastName || false,
    136 |         useMyBirthday: user.useMyBirthday || false,
  > 137 |         useMyAge: user.useMyAge || false,
        |                        ^^^^^^^^
    138 |       };
    139 |
    140 |       if (storedData) {

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:157:23
TS2339: Property 'useMyPhone' does not exist on type 'User'.
    155 |         setFormDataBefore(initialFormData);
    156 |         setIsSelected({
  > 157 |           phone: user.useMyPhone || false,
        |                       ^^^^^^^^^^
    158 |           lastName: user.useMyLastName || false,
    159 |           birthday: user.useMyBirthday || false,
    160 |           email: true,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:158:26
TS2339: Property 'useMyLastName' does not exist on type 'User'.
    156 |         setIsSelected({
    157 |           phone: user.useMyPhone || false,
  > 158 |           lastName: user.useMyLastName || false,
        |                          ^^^^^^^^^^^^^
    159 |           birthday: user.useMyBirthday || false,
    160 |           email: true,
    161 |           memberNumber: true,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:159:26
TS2339: Property 'useMyBirthday' does not exist on type 'User'.
    157 |           phone: user.useMyPhone || false,
    158 |           lastName: user.useMyLastName || false,
  > 159 |           birthday: user.useMyBirthday || false,
        |                          ^^^^^^^^^^^^^
    160 |           email: true,
    161 |           memberNumber: true,
    162 |         });

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:167:29
TS18047: 'user' is possibly 'null'.
    165 |
    166 |     // 🇫🇷 Charger le pays du numéro de téléphone s'il existe
  > 167 |       const cleanedInput = (user.phone || '').replace(/\s+/g, '');
        |                             ^^^^
    168 |     
    169 |       // 🇫🇷 1. Vérifier si un indicatif de pays est détecté
    170 |       // 🇬🇧 1. Check if a country code is detected

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:167:34
TS2339: Property 'phone' does not exist on type 'User'.
    165 |
    166 |     // 🇫🇷 Charger le pays du numéro de téléphone s'il existe
  > 167 |       const cleanedInput = (user.phone || '').replace(/\s+/g, '');
        |                                  ^^^^^
    168 |     
    169 |       // 🇫🇷 1. Vérifier si un indicatif de pays est détecté
    170 |       // 🇬🇧 1. Check if a country code is detected

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:350:42
TS18047: 'user' is possibly 'null'.
    348 |     // Logique de retour basée sur l'action initiale ou un retour simple
    349 |     const userFriend = userFriendId ? await userServices.getUserById(userFriendId) : null;
  > 350 |     const isOnline = userFriend?._id === user._id ? 'online' : userFriend?.status === 'online';
        |                                          ^^^^
    351 |
    352 |     if (action === "createActivity") {
    353 |         navigation.navigate('CreateActivity'); // Remplace 'Activity' par votre page précédente logique

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:356:62
TS18047: 'user' is possibly 'null'.
    354 |     } else if (action === "participateActivity") {
    355 |         navigation.navigate('Activity', { activityId: activityId }); // Remplace 'Activity' par votre page précédente logique
  > 356 |     } else if (action === "addFriend" && userFriend?._id !== user._id) {
        |                                                              ^^^^
    357 |         navigation.navigate('ProfileScreen', {
    358 |             userId: userFriend?._id,
    359 |             status: isOnline,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:389:54
TS18047: 'user' is possibly 'null'.
    387 |     // AUCUN if (!isChanged) ici, car c'est géré par le bouton maintenant
    388 |     setIsLoading(true);
  > 389 |     const userFetch = await userServices.getUserById(user._id);
        |                                                      ^^^^
    390 |     if (!userFetch) throw new Error('User not found');
    391 |       const updatedUserData = {
    392 |       ...userFetch,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:397:36
TS18047: 'user' is possibly 'null'.
    395 |
    396 |   try {
  > 397 |   const updated = await updateUser(user._id, updatedUserData);
        |                                    ^^^^
    398 |   if (updated) dispatch(UserSlice.actions.updateUserProperties({ id: nanoid(), value: updatedUserData }));
    399 |     await AsyncStorage.removeItem('profileData1');
    400 |     await AsyncStorage.removeItem('profileData2');

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:409:40
TS18047: 'user' is possibly 'null'.
    407 |   const userFriend = userFriendId ? await userServices.getUserById(userFriendId) : null;
    408 |
  > 409 |   const isOnline = userFriend?._id === user._id ? 'online' : userFriend?.status === 'online';
        |                                        ^^^^
    410 |   if (action === "createActivity") { // Utilisation directe de 'action'
    411 |     await AsyncStorage.setItem('isAdded', 'true');
    412 |     navigation.navigate('CreateActivity');

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:416:59
TS18047: 'user' is possibly 'null'.
    414 |     await AsyncStorage.setItem('isAdded', 'true');
    415 |     navigation.navigate('Activity', { activityId: activityId }); // Utilisation directe de 'activityId'
  > 416 |   }else if (action === "addFriend" && userFriend?._id !== user._id ){ // Utilisation directe de 'action'
        |                                                           ^^^^
    417 |     navigation.navigate('ProfileScreen', {
    418 |   userId: userFriend?._id,
    419 |   status: isOnline,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:446:42
TS18047: 'user' is possibly 'null'.
    444 |     // (qui est actuellement dans le `if (!isChanged)` de `handleSubmit`)
    445 |     const userFriend = userFriendId ? await userServices.getUserById(userFriendId) : null;
  > 446 |     const isOnline = userFriend?._id === user._id ? 'online' : userFriend?.status === 'online';
        |                                          ^^^^
    447 |
    448 |     if (action === "createActivity") {
    449 |         navigation.navigate('CreateActivity');

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:452:62
TS18047: 'user' is possibly 'null'.
    450 |     } else if (action === "participateActivity") {
    451 |         navigation.navigate('Activity', { activityId: activityId });
  > 452 |     } else if (action === "addFriend" && userFriend?._id !== user._id) {
        |                                                              ^^^^
    453 |         navigation.navigate('ProfileScreen', {
    454 |             userId: userFriend?._id,
    455 |             status: isOnline,

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:458:58
TS18047: 'user' is possibly 'null'.
    456 |         });
    457 |     } else {
  > 458 |         navigation.navigate('MyProfileScreen', { userId: user._id });
        |                                                          ^^^^
    459 |     }
    460 | };
    461 |

ERROR in ./src/pages/ProfileModule/EditProfileSection/EditSecretInformation/Code.tsx:518:63
TS2339: Property 'memberId' does not exist on type 'User'.
    516 |         <View style={styles.label}>
    517 |           <Text style={styles.labelText}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonYourMembershipIs}</Text>
  > 518 |           <Text style={styles.memberId}> {splitMemberId(user?.memberId)} </Text>
        |                                                               ^^^^^^^^
    519 |         </View>
    520 |
    521 |         <View style={styles.elementContainer}>

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileDescriptionScreen/Code.tsx:48:54
TS18047: 'user' is possibly 'null'.
    46 |   const isMobile = width <= 768;
    47 |   const styles = getStyles(isMobile);
  > 48 |   const [appPoints, setAppPoints] = useState<number>(user.appPoints ?? 0);
       |                                                      ^^^^
    49 |
    50 |   // FR : Met à jour le state `appPoints` chaque fois que les points de l'utilisateur changent dans le store Redux.
    51 |   // EN : Updates the `appPoints` state whenever the user's points change in the Redux store.

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileDescriptionScreen/Code.tsx:48:59
TS2339: Property 'appPoints' does not exist on type 'User'.
    46 |   const isMobile = width <= 768;
    47 |   const styles = getStyles(isMobile);
  > 48 |   const [appPoints, setAppPoints] = useState<number>(user.appPoints ?? 0);
       |                                                           ^^^^^^^^^
    49 |
    50 |   // FR : Met à jour le state `appPoints` chaque fois que les points de l'utilisateur changent dans le store Redux.
    51 |   // EN : Updates the `appPoints` state whenever the user's points change in the Redux store.

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileDescriptionScreen/Code.tsx:54:18
TS18047: 'user' is possibly 'null'.
    52 |
    53 |   useEffect(() => {
  > 54 |     setAppPoints(user.appPoints ?? 0);
       |                  ^^^^
    55 |   }, [user.appPoints]);
    56 |   const navigation = useNavigation<NativeStackNavigationProp<MainRootStackParamsList>>();
    57 |

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileDescriptionScreen/Code.tsx:54:23
TS2339: Property 'appPoints' does not exist on type 'User'.
    52 |
    53 |   useEffect(() => {
  > 54 |     setAppPoints(user.appPoints ?? 0);
       |                       ^^^^^^^^^
    55 |   }, [user.appPoints]);
    56 |   const navigation = useNavigation<NativeStackNavigationProp<MainRootStackParamsList>>();
    57 |

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileDescriptionScreen/Code.tsx:55:7
TS18047: 'user' is possibly 'null'.
    53 |   useEffect(() => {
    54 |     setAppPoints(user.appPoints ?? 0);
  > 55 |   }, [user.appPoints]);
       |       ^^^^
    56 |   const navigation = useNavigation<NativeStackNavigationProp<MainRootStackParamsList>>();
    57 |
    58 |   // 🇫🇷 Lors du chargement du composant, on enregistre la visite du profil et on met à jour les points du profil visité

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileDescriptionScreen/Code.tsx:55:12
TS2339: Property 'appPoints' does not exist on type 'User'.
    53 |   useEffect(() => {
    54 |     setAppPoints(user.appPoints ?? 0);
  > 55 |   }, [user.appPoints]);
       |            ^^^^^^^^^
    56 |   const navigation = useNavigation<NativeStackNavigationProp<MainRootStackParamsList>>();
    57 |
    58 |   // 🇫🇷 Lors du chargement du composant, on enregistre la visite du profil et on met à jour les points du profil visité

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileDescriptionScreen/Code.tsx:63:45
TS18047: 'user' is possibly 'null'.
    61 |     const fetchUserData = async () => {
    62 |       try {
  > 63 |         await userServices.addVisiteProfile(user._id, profileOwner._id);
       |                                             ^^^^
    64 |
    65 |         const responseData = await userServices.getUserById(profileOwner._id);
    66 |         setUserPoints(responseData.appPoints ?? 0);

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileDescriptionScreen/Code.tsx:95:37
TS18047: 'user' is possibly 'null'.
    93 |
    94 |     return unsubscribe;
  > 95 |   }, [navigation, profileOwner._id, user._id]);
       |                                     ^^^^
    96 |
    97 |   /**
    98 |    * 🇫🇷 Effet qui s'exécute lorsque `profileOwner` change. Il affiche dans la console un message indiquant que `profileOwner` a changé,

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:40:16
TS2339: Property 'allUsers' does not exist on type 'UserState'.
    38 | const MyProfileParent = ({navigation}: ProfileParentProps) => {
    39 |   // Utiliser le contexte pour accéder aux données de l'utilisateur
  > 40 |   const {user, allUsers} = useSelector((state: RootState) => state.user);
       |                ^^^^^^^^
    41 |   const {activities} = useSelector((state: RootState) => state.activities);
    42 |   const [userActivities, setUserActivities] = useState<IActivity[]>([]);
    43 |   const {width} = useWindowDimensions();

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:54:18
TS18047: 'user' is possibly 'null'.
    52 |   // const userID = route.params.userId
    53 |   // const status = route.params.status
  > 54 |   const userID = user._id;
       |                  ^^^^
    55 |   const _status = user.status;
    56 |   const profileOwner: IUser | undefined = userID === user?._id ? user : allUsers.find((u: {_id: string}) => u._id === userID); // Charger les détails de l'utilisateur au montage du composant
    57 |

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:55:19
TS18047: 'user' is possibly 'null'.
    53 |   // const status = route.params.status
    54 |   const userID = user._id;
  > 55 |   const _status = user.status;
       |                   ^^^^
    56 |   const profileOwner: IUser | undefined = userID === user?._id ? user : allUsers.find((u: {_id: string}) => u._id === userID); // Charger les détails de l'utilisateur au montage du composant
    57 |
    58 |   useEffect(() => {

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:55:24
TS2339: Property 'status' does not exist on type 'User'.
    53 |   // const status = route.params.status
    54 |   const userID = user._id;
  > 55 |   const _status = user.status;
       |                        ^^^^^^
    56 |   const profileOwner: IUser | undefined = userID === user?._id ? user : allUsers.find((u: {_id: string}) => u._id === userID); // Charger les détails de l'utilisateur au montage du composant
    57 |
    58 |   useEffect(() => {

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:60:100
TS18047: 'user' is possibly 'null'.
    58 |   useEffect(() => {
    59 |     // User is organising
  > 60 |     const userOrganisedActivities = activities.filter((activity: IActivity) => activity.author === user._id);
       |                                                                                                    ^^^^
    61 |     // User is Attending
    62 |     const userAttendedActivities = activities.filter((activity: IActivity) => activity.attendees?.includes(user._id));
    63 |     setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:62:108
TS18047: 'user' is possibly 'null'.
    60 |     const userOrganisedActivities = activities.filter((activity: IActivity) => activity.author === user._id);
    61 |     // User is Attending
  > 62 |     const userAttendedActivities = activities.filter((activity: IActivity) => activity.attendees?.includes(user._id));
       |                                                                                                            ^^^^
    63 |     setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);
    64 |     console.log(userActivities);
    65 |   }, [user._id]);

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:65:7
TS18047: 'user' is possibly 'null'.
    63 |     setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);
    64 |     console.log(userActivities);
  > 65 |   }, [user._id]);
       |       ^^^^
    66 |
    67 |   // Retourner l'interface utilisateur
    68 |   return (

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:89:21
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    87 |                   <MyProfileTopScreen
    88 |                     userId={userID}
  > 89 |                     user={user}
       |                     ^^^^
    90 |                     profileOwner={user}
    91 |                     status={Boolean(user.status)}
    92 |                     navigation={navigation !== undefined ? navigation : useNavigation()}

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:90:21
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    88 |                     userId={userID}
    89 |                     user={user}
  > 90 |                     profileOwner={user}
       |                     ^^^^^^^^^^^^
    91 |                     status={Boolean(user.status)}
    92 |                     navigation={navigation !== undefined ? navigation : useNavigation()}
    93 |                   />

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:91:37
TS18047: 'user' is possibly 'null'.
    89 |                     user={user}
    90 |                     profileOwner={user}
  > 91 |                     status={Boolean(user.status)}
       |                                     ^^^^
    92 |                     navigation={navigation !== undefined ? navigation : useNavigation()}
    93 |                   />
    94 |                 </View>

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:91:42
TS2339: Property 'status' does not exist on type 'User'.
    89 |                     user={user}
    90 |                     profileOwner={user}
  > 91 |                     status={Boolean(user.status)}
       |                                          ^^^^^^
    92 |                     navigation={navigation !== undefined ? navigation : useNavigation()}
    93 |                   />
    94 |                 </View>

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:98:67
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
     96 |                   <View style={desktopStyles.contentContainerDescription}>
     97 |                     <View style={desktopStyles.leftContainerDescription}>
  >  98 |                       <MyProfileDescriptionScreen userId={userID} user={user} profileOwner={user} status={Boolean(user.status)} />
        |                                                                   ^^^^
     99 |                     </View>
    100 |                     <View style={desktopStyles.rightContainerDescription}>
    101 |                       <MyProfileInfoScreen profileOwner={profileOwner as ProfileOwner} />

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:98:79
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
     96 |                   <View style={desktopStyles.contentContainerDescription}>
     97 |                     <View style={desktopStyles.leftContainerDescription}>
  >  98 |                       <MyProfileDescriptionScreen userId={userID} user={user} profileOwner={user} status={Boolean(user.status)} />
        |                                                                               ^^^^^^^^^^^^
     99 |                     </View>
    100 |                     <View style={desktopStyles.rightContainerDescription}>
    101 |                       <MyProfileInfoScreen profileOwner={profileOwner as ProfileOwner} />

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:98:115
TS18047: 'user' is possibly 'null'.
     96 |                   <View style={desktopStyles.contentContainerDescription}>
     97 |                     <View style={desktopStyles.leftContainerDescription}>
  >  98 |                       <MyProfileDescriptionScreen userId={userID} user={user} profileOwner={user} status={Boolean(user.status)} />
        |                                                                                                                   ^^^^
     99 |                     </View>
    100 |                     <View style={desktopStyles.rightContainerDescription}>
    101 |                       <MyProfileInfoScreen profileOwner={profileOwner as ProfileOwner} />

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:98:120
TS2339: Property 'status' does not exist on type 'User'.
     96 |                   <View style={desktopStyles.contentContainerDescription}>
     97 |                     <View style={desktopStyles.leftContainerDescription}>
  >  98 |                       <MyProfileDescriptionScreen userId={userID} user={user} profileOwner={user} status={Boolean(user.status)} />
        |                                                                                                                        ^^^^^^
     99 |                     </View>
    100 |                     <View style={desktopStyles.rightContainerDescription}>
    101 |                       <MyProfileInfoScreen profileOwner={profileOwner as ProfileOwner} />

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:105:44
TS7006: Parameter 'u' implicitly has an 'any' type.
    103 |                   </View>
    104 |                   <MyProfileResponsiveNavigator
  > 105 |                     allUsers={allUsers.map(u => u as User)}
        |                                            ^
    106 |                     profileOwner={profileOwner as ProfileOwner}
    107 |                     userActivities={userActivities}
    108 |                   />

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:119:51
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    117 |           {profileOwner && profileOwner._id && (
    118 |             <>
  > 119 |               <MyProfileTopScreen userId={userID} user={user} profileOwner={profileOwner as IUser} navigation={navigation!} status={Boolean(user.status)} />
        |                                                   ^^^^
    120 |               <MyProfileDescriptionScreen userId={userID} status={Boolean(user.status)} user={user} profileOwner={profileOwner} />
    121 |             </>
    122 |           )}

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:119:141
TS18047: 'user' is possibly 'null'.
    117 |           {profileOwner && profileOwner._id && (
    118 |             <>
  > 119 |               <MyProfileTopScreen userId={userID} user={user} profileOwner={profileOwner as IUser} navigation={navigation!} status={Boolean(user.status)} />
        |                                                                                                                                             ^^^^
    120 |               <MyProfileDescriptionScreen userId={userID} status={Boolean(user.status)} user={user} profileOwner={profileOwner} />
    121 |             </>
    122 |           )}

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:119:146
TS2339: Property 'status' does not exist on type 'User'.
    117 |           {profileOwner && profileOwner._id && (
    118 |             <>
  > 119 |               <MyProfileTopScreen userId={userID} user={user} profileOwner={profileOwner as IUser} navigation={navigation!} status={Boolean(user.status)} />
        |                                                                                                                                                  ^^^^^^
    120 |               <MyProfileDescriptionScreen userId={userID} status={Boolean(user.status)} user={user} profileOwner={profileOwner} />
    121 |             </>
    122 |           )}

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:120:75
TS18047: 'user' is possibly 'null'.
    118 |             <>
    119 |               <MyProfileTopScreen userId={userID} user={user} profileOwner={profileOwner as IUser} navigation={navigation!} status={Boolean(user.status)} />
  > 120 |               <MyProfileDescriptionScreen userId={userID} status={Boolean(user.status)} user={user} profileOwner={profileOwner} />
        |                                                                           ^^^^
    121 |             </>
    122 |           )}
    123 |           <MyProfileBottomNavigator

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:120:80
TS2339: Property 'status' does not exist on type 'User'.
    118 |             <>
    119 |               <MyProfileTopScreen userId={userID} user={user} profileOwner={profileOwner as IUser} navigation={navigation!} status={Boolean(user.status)} />
  > 120 |               <MyProfileDescriptionScreen userId={userID} status={Boolean(user.status)} user={user} profileOwner={profileOwner} />
        |                                                                                ^^^^^^
    121 |             </>
    122 |           )}
    123 |           <MyProfileBottomNavigator

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:120:89
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    118 |             <>
    119 |               <MyProfileTopScreen userId={userID} user={user} profileOwner={profileOwner as IUser} navigation={navigation!} status={Boolean(user.status)} />
  > 120 |               <MyProfileDescriptionScreen userId={userID} status={Boolean(user.status)} user={user} profileOwner={profileOwner} />
        |                                                                                         ^^^^
    121 |             </>
    122 |           )}
    123 |           <MyProfileBottomNavigator

ERROR in ./src/pages/ProfileModule/MyProfileSection/MyProfileParents.tsx:124:36
TS7006: Parameter 'user' implicitly has an 'any' type.
    122 |           )}
    123 |           <MyProfileBottomNavigator
  > 124 |             allUsers={allUsers.map(user => ({...user, role: user.role ?? ''})) as User[]}
        |                                    ^^^^
    125 |             profileOwner={profileOwner as ProfileOwner}
    126 |             userActivities={userActivities}
    127 |           />

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:76:55
TS18047: 'user' is possibly 'null'.
    74 |   const toggleOnlyFriendsChatModal = () => setShowOnlyFriendsChatModal(!showOnlyFriendsChatModal);
    75 |   const [userPoints, setUserPoints] = useState<number>(profileOwner.appPoints || 0);
  > 76 |   const [_appPoints, setAppPoints] = useState<number>(user.appPoints ?? 0);
       |                                                       ^^^^
    77 |   console.log('profileOwner', profileOwner);
    78 |   const {width} = useWindowDimensions();
    79 |   const isMobile = width <= 768;

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:76:60
TS2339: Property 'appPoints' does not exist on type 'User'.
    74 |   const toggleOnlyFriendsChatModal = () => setShowOnlyFriendsChatModal(!showOnlyFriendsChatModal);
    75 |   const [userPoints, setUserPoints] = useState<number>(profileOwner.appPoints || 0);
  > 76 |   const [_appPoints, setAppPoints] = useState<number>(user.appPoints ?? 0);
       |                                                            ^^^^^^^^^
    77 |   console.log('profileOwner', profileOwner);
    78 |   const {width} = useWindowDimensions();
    79 |   const isMobile = width <= 768;

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:91:45
TS18047: 'user' is possibly 'null'.
    89 |     const fetchUserData = async () => {
    90 |       try {
  > 91 |         await userServices.addVisiteProfile(user._id, profileOwner._id);
       |                                             ^^^^
    92 |
    93 |         const responseData = await userServices.getUserById(profileOwner._id);
    94 |         setUserPoints(responseData.appPoints ?? 0);

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:104:18
TS18047: 'user' is possibly 'null'.
    102 |
    103 |   useEffect(() => {
  > 104 |     setAppPoints(user.appPoints ?? 0);
        |                  ^^^^
    105 |   }, [user.appPoints]);
    106 |
    107 |   // 🇫🇷 Fonction pour récupérer l'état du "like" lorsque l'écran devient actif

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:104:23
TS2339: Property 'appPoints' does not exist on type 'User'.
    102 |
    103 |   useEffect(() => {
  > 104 |     setAppPoints(user.appPoints ?? 0);
        |                       ^^^^^^^^^
    105 |   }, [user.appPoints]);
    106 |
    107 |   // 🇫🇷 Fonction pour récupérer l'état du "like" lorsque l'écran devient actif

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:105:7
TS18047: 'user' is possibly 'null'.
    103 |   useEffect(() => {
    104 |     setAppPoints(user.appPoints ?? 0);
  > 105 |   }, [user.appPoints]);
        |       ^^^^
    106 |
    107 |   // 🇫🇷 Fonction pour récupérer l'état du "like" lorsque l'écran devient actif
    108 |   // 🇬🇧 Function to retrieve the "like" status when the screen becomes active

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:105:12
TS2339: Property 'appPoints' does not exist on type 'User'.
    103 |   useEffect(() => {
    104 |     setAppPoints(user.appPoints ?? 0);
  > 105 |   }, [user.appPoints]);
        |            ^^^^^^^^^
    106 |
    107 |   // 🇫🇷 Fonction pour récupérer l'état du "like" lorsque l'écran devient actif
    108 |   // 🇬🇧 Function to retrieve the "like" status when the screen becomes active

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:127:37
TS18047: 'user' is possibly 'null'.
    125 |
    126 |     return unsubscribe;
  > 127 |   }, [navigation, profileOwner._id, user._id]);
        |                                     ^^^^
    128 |
    129 |   /**
    130 |    * 🇫🇷 Effet qui s'exécute lorsque `profileOwner` change. Il affiche dans la console un message indiquant que `profileOwner` a changé,

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:188:44
TS18047: 'user' is possibly 'null'.
    186 |    */
    187 |   function _friendsWithUser(): boolean {
  > 188 |     return profileOwner?.friends?.includes(user._id) ?? false;
        |                                            ^^^^
    189 |   }
    190 |
    191 |   // 🇫🇷 Cette fonction vérifie si le profil est complet.

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:194:14
TS18047: 'user' is possibly 'null'.
    192 |   // 🇬🇧 This function checks if the profile is complete
    193 |   function _completeProfile(): boolean {
  > 194 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |              ^^^^
    195 |   }
    196 |
    197 |   // 🇫🇷 Fonction pour shadow ban un utilisateur

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:194:19
TS2339: Property 'useMyBirthday' does not exist on type 'User'.
    192 |   // 🇬🇧 This function checks if the profile is complete
    193 |   function _completeProfile(): boolean {
  > 194 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                   ^^^^^^^^^^^^^
    195 |   }
    196 |
    197 |   // 🇫🇷 Fonction pour shadow ban un utilisateur

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:194:38
TS18047: 'user' is possibly 'null'.
    192 |   // 🇬🇧 This function checks if the profile is complete
    193 |   function _completeProfile(): boolean {
  > 194 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                                      ^^^^
    195 |   }
    196 |
    197 |   // 🇫🇷 Fonction pour shadow ban un utilisateur

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:194:43
TS2339: Property 'useMyPhone' does not exist on type 'User'.
    192 |   // 🇬🇧 This function checks if the profile is complete
    193 |   function _completeProfile(): boolean {
  > 194 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                                           ^^^^^^^^^^
    195 |   }
    196 |
    197 |   // 🇫🇷 Fonction pour shadow ban un utilisateur

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:194:59
TS18047: 'user' is possibly 'null'.
    192 |   // 🇬🇧 This function checks if the profile is complete
    193 |   function _completeProfile(): boolean {
  > 194 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                                                           ^^^^
    195 |   }
    196 |
    197 |   // 🇫🇷 Fonction pour shadow ban un utilisateur

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileDescriptionScreen/Code.tsx:194:64
TS2339: Property 'useMyLastName' does not exist on type 'User'.
    192 |   // 🇬🇧 This function checks if the profile is complete
    193 |   function _completeProfile(): boolean {
  > 194 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                                                                ^^^^^^^^^^^^^
    195 |   }
    196 |
    197 |   // 🇫🇷 Fonction pour shadow ban un utilisateur

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileParents.tsx:74:100
TS18047: 'user' is possibly 'null'.
    72 |   // 🇬🇧 Filters the activities organized and attended by the user, then updates userActivities with this data.
    73 |   useEffect(() => {
  > 74 |     const userOrganisedActivities = activities.filter((activity: IActivity) => activity.author === user._id);
       |                                                                                                    ^^^^
    75 |     const userAttendedActivities = activities.filter((activity: IActivity) => activity.attendees?.includes(user._id));
    76 |     setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);
    77 |   }, [userID, user, activities]);

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileParents.tsx:75:108
TS18047: 'user' is possibly 'null'.
    73 |   useEffect(() => {
    74 |     const userOrganisedActivities = activities.filter((activity: IActivity) => activity.author === user._id);
  > 75 |     const userAttendedActivities = activities.filter((activity: IActivity) => activity.attendees?.includes(user._id));
       |                                                                                                            ^^^^
    76 |     setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);
    77 |   }, [userID, user, activities]);
    78 |

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileParents.tsx:105:55
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    103 |           <View style={styles.contentContainer}>
    104 |             <View style={styles.leftContainer}>
  > 105 |               <PublicProfileTopScreen userId={userID} user={user} initialProfileOwner={profileOwner} status={status as boolean} />
        |                                                       ^^^^
    106 |             </View>
    107 |             <View style={styles.rightContainer}>
    108 |               <View style={styles.contentContainerDescription}>

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileParents.tsx:110:67
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    108 |               <View style={styles.contentContainerDescription}>
    109 |                 <View style={styles.leftContainerDescription}>
  > 110 |                   <PublicProfileDescriptionScreen userId={userID} user={user} profileOwner={profileOwner} status={status as boolean} />
        |                                                                   ^^^^
    111 |                 </View>
    112 |                 <View style={styles.rightContainerDescription}>
    113 |                   <PublicProfileInfoScreen profileOwner={profileOwner} />

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileParents.tsx:128:47
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    126 |   ) : (
    127 |     <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
  > 128 |       <PublicProfileTopScreen userId={userID} user={user} initialProfileOwner={profileOwner} status={status as boolean} />
        |                                               ^^^^
    129 |       <PublicProfileDescriptionScreen userId={userID} user={user} profileOwner={profileOwner} status={status as boolean} />
    130 |       <PublicProfileBottomNavigator
    131 |         allUsers={allUsers.map(u => ({...u, lastName: u.lastName ?? ''}))}

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileParents.tsx:129:55
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    127 |     <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
    128 |       <PublicProfileTopScreen userId={userID} user={user} initialProfileOwner={profileOwner} status={status as boolean} />
  > 129 |       <PublicProfileDescriptionScreen userId={userID} user={user} profileOwner={profileOwner} status={status as boolean} />
        |                                                       ^^^^
    130 |       <PublicProfileBottomNavigator
    131 |         allUsers={allUsers.map(u => ({...u, lastName: u.lastName ?? ''}))}
    132 |         profileOwner={profileOwner}

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileParentsResponsive.tsx:75:100
TS18047: 'user' is possibly 'null'.
    73 | // 🇬🇧 Filters the activities organized and attended by the user, then updates userActivities with this data.
    74 |   useEffect(() => {
  > 75 |     const userOrganisedActivities = activities.filter((activity: IActivity) => activity.author === user._id);
       |                                                                                                    ^^^^
    76 |     const userAttendedActivities = activities.filter((activity: IActivity) =>
    77 |       activity.attendees?.includes(user._id)
    78 |     );

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileParentsResponsive.tsx:77:36
TS18047: 'user' is possibly 'null'.
    75 |     const userOrganisedActivities = activities.filter((activity: IActivity) => activity.author === user._id);
    76 |     const userAttendedActivities = activities.filter((activity: IActivity) =>
  > 77 |       activity.attendees?.includes(user._id)
       |                                    ^^^^
    78 |     );
    79 |     setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);
    80 |   }, [userID, user, activities]);

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileParentsResponsive.tsx:95:43
TS2322: Type 'User | null' is not assignable to type 'IUser'.
  Type 'null' is not assignable to type 'IUser'.
    93 |     <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
    94 |       <WhiteUpperTabBar withBurgerButton={true} />
  > 95 |       <MyProfileTopScreen userId={userID} user={user} initialProfileOwner={profileOwner} status={status as boolean}/>
       |                                           ^^^^
    96 |       <MyProfileBottomNavigator
    97 |         allUsers={allUsers.map((u) => ({ ...u, lastName: u.lastName ?? '' }))}
    98 |         profileOwner={profileOwner}

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:92:45
TS18047: 'user' is possibly 'null'.
    90 |     const fetchUserData = async () => {
    91 |       try {
  > 92 |         await userServices.addVisiteProfile(user._id, profileOwnerState._id);
       |                                             ^^^^
    93 |       } catch (error) {
    94 |         console.error('Erreur lors de la récupération des points :', error);
    95 |       }

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:112:49
TS18047: 'user' is possibly 'null'.
    110 |
    111 |   function friendsWithUser(): boolean {
  > 112 |     return profileOwnerState?.friends?.includes(user._id) ?? false;
        |                                                 ^^^^
    113 |   }
    114 |
    115 |   function completeProfile(): boolean {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:116:14
TS18047: 'user' is possibly 'null'.
    114 |
    115 |   function completeProfile(): boolean {
  > 116 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |              ^^^^
    117 |   }
    118 |
    119 |   async function getTodayContactedUsers(): Promise<number> {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:116:19
TS2339: Property 'useMyBirthday' does not exist on type 'User'.
    114 |
    115 |   function completeProfile(): boolean {
  > 116 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                   ^^^^^^^^^^^^^
    117 |   }
    118 |
    119 |   async function getTodayContactedUsers(): Promise<number> {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:116:38
TS18047: 'user' is possibly 'null'.
    114 |
    115 |   function completeProfile(): boolean {
  > 116 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                                      ^^^^
    117 |   }
    118 |
    119 |   async function getTodayContactedUsers(): Promise<number> {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:116:43
TS2339: Property 'useMyPhone' does not exist on type 'User'.
    114 |
    115 |   function completeProfile(): boolean {
  > 116 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                                           ^^^^^^^^^^
    117 |   }
    118 |
    119 |   async function getTodayContactedUsers(): Promise<number> {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:116:59
TS18047: 'user' is possibly 'null'.
    114 |
    115 |   function completeProfile(): boolean {
  > 116 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                                                           ^^^^
    117 |   }
    118 |
    119 |   async function getTodayContactedUsers(): Promise<number> {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:116:64
TS2339: Property 'useMyLastName' does not exist on type 'User'.
    114 |
    115 |   function completeProfile(): boolean {
  > 116 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                                                                ^^^^^^^^^^^^^
    117 |   }
    118 |
    119 |   async function getTodayContactedUsers(): Promise<number> {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:134:11
TS18047: 'user' is possibly 'null'.
    132 |
    133 |     if (!friendsWithUser()) {
  > 134 |       if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
        |           ^^^^
    135 |         return true;
    136 |       }
    137 |       switch (user.rolePremium) {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:134:16
TS2339: Property 'roleApp' does not exist on type 'User'.
    132 |
    133 |     if (!friendsWithUser()) {
  > 134 |       if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
        |                ^^^^^^^
    135 |         return true;
    136 |       }
    137 |       switch (user.rolePremium) {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:134:43
TS18047: 'user' is possibly 'null'.
    132 |
    133 |     if (!friendsWithUser()) {
  > 134 |       if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
        |                                           ^^^^
    135 |         return true;
    136 |       }
    137 |       switch (user.rolePremium) {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:134:48
TS2339: Property 'roleApp' does not exist on type 'User'.
    132 |
    133 |     if (!friendsWithUser()) {
  > 134 |       if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
        |                                                ^^^^^^^
    135 |         return true;
    136 |       }
    137 |       switch (user.rolePremium) {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:137:15
TS18047: 'user' is possibly 'null'.
    135 |         return true;
    136 |       }
  > 137 |       switch (user.rolePremium) {
        |               ^^^^
    138 |         case 'diamondStarUser':
    139 |           if (count < 4) return true;
    140 |           break;

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:137:20
TS2339: Property 'rolePremium' does not exist on type 'User'.
    135 |         return true;
    136 |       }
  > 137 |       switch (user.rolePremium) {
        |                    ^^^^^^^^^^^
    138 |         case 'diamondStarUser':
    139 |           if (count < 4) return true;
    140 |           break;

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:226:12
TS18047: 'user' is possibly 'null'.
    224 |       <View style={styles.container}>
    225 |         <ImageBackground source={{uri: profileOwnerState?.profileImage}} style={styles.profileImage}>
  > 226 |           {user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |            ^^^^
    227 |             profileOwnerState?.isShadowBanned ? (
    228 |               <MyButtonPress
    229 |                 text={'Unban'}

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:226:17
TS2339: Property 'roleApp' does not exist on type 'User'.
    224 |       <View style={styles.container}>
    225 |         <ImageBackground source={{uri: profileOwnerState?.profileImage}} style={styles.profileImage}>
  > 226 |           {user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |                 ^^^^^^^
    227 |             profileOwnerState?.isShadowBanned ? (
    228 |               <MyButtonPress
    229 |                 text={'Unban'}

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:226:44
TS18047: 'user' is possibly 'null'.
    224 |       <View style={styles.container}>
    225 |         <ImageBackground source={{uri: profileOwnerState?.profileImage}} style={styles.profileImage}>
  > 226 |           {user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |                                            ^^^^
    227 |             profileOwnerState?.isShadowBanned ? (
    228 |               <MyButtonPress
    229 |                 text={'Unban'}

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:226:49
TS2339: Property 'roleApp' does not exist on type 'User'.
    224 |       <View style={styles.container}>
    225 |         <ImageBackground source={{uri: profileOwnerState?.profileImage}} style={styles.profileImage}>
  > 226 |           {user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |                                                 ^^^^^^^
    227 |             profileOwnerState?.isShadowBanned ? (
    228 |               <MyButtonPress
    229 |                 text={'Unban'}

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:255:12
TS18047: 'user' is possibly 'null'.
    253 |             )
    254 |           ) : null}
  > 255 |           {user.roleApp === 'adminUser' ? (
        |            ^^^^
    256 |             <MyButtonPress
    257 |               text={translations.JsonAlert.JsonAlertDelete}
    258 |               txtCol="white"

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:255:17
TS2339: Property 'roleApp' does not exist on type 'User'.
    253 |             )
    254 |           ) : null}
  > 255 |           {user.roleApp === 'adminUser' ? (
        |                 ^^^^^^^
    256 |             <MyButtonPress
    257 |               text={translations.JsonAlert.JsonAlertDelete}
    258 |               txtCol="white"

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:306:34
TS18047: 'user' is possibly 'null'.
    304 |                   isVisible={showChatModal}
    305 |                   closeModal={() => toggleChatModal()}
  > 306 |                   participants={[user._id, profileOwnerState._id]}
        |                                  ^^^^
    307 |                 />
    308 |               )}
    309 |               <BlockUnblockButton currentUserId={user._id} profileOwnerId={profileOwnerState._id} onToggle={fetchProfileOwner} />

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Code.tsx:309:50
TS18047: 'user' is possibly 'null'.
    307 |                 />
    308 |               )}
  > 309 |               <BlockUnblockButton currentUserId={user._id} profileOwnerId={profileOwnerState._id} onToggle={fetchProfileOwner} />
        |                                                  ^^^^
    310 |             </View>
    311 |           ) : null}
    312 |         </ImageBackground>

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:94:45
TS18047: 'user' is possibly 'null'.
    92 |     const fetchUserData = async () => {
    93 |       try {
  > 94 |         await userServices.addVisiteProfile(user._id, profileOwnerState._id);
       |                                             ^^^^
    95 |       } catch (error) {
    96 |         console.error('Erreur lors de la récupération des points :', error);
    97 |       }

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:114:49
TS18047: 'user' is possibly 'null'.
    112 |
    113 |   function friendsWithUser(): boolean {
  > 114 |     return profileOwnerState?.friends?.includes(user._id) ?? false;
        |                                                 ^^^^
    115 |   }
    116 |
    117 |   function completeProfile(): boolean {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:118:14
TS18047: 'user' is possibly 'null'.
    116 |
    117 |   function completeProfile(): boolean {
  > 118 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |              ^^^^
    119 |   }
    120 |
    121 |   async function getTodayContactedUsers(): Promise<number> {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:118:19
TS2339: Property 'useMyBirthday' does not exist on type 'User'.
    116 |
    117 |   function completeProfile(): boolean {
  > 118 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                   ^^^^^^^^^^^^^
    119 |   }
    120 |
    121 |   async function getTodayContactedUsers(): Promise<number> {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:118:38
TS18047: 'user' is possibly 'null'.
    116 |
    117 |   function completeProfile(): boolean {
  > 118 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                                      ^^^^
    119 |   }
    120 |
    121 |   async function getTodayContactedUsers(): Promise<number> {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:118:43
TS2339: Property 'useMyPhone' does not exist on type 'User'.
    116 |
    117 |   function completeProfile(): boolean {
  > 118 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                                           ^^^^^^^^^^
    119 |   }
    120 |
    121 |   async function getTodayContactedUsers(): Promise<number> {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:118:59
TS18047: 'user' is possibly 'null'.
    116 |
    117 |   function completeProfile(): boolean {
  > 118 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                                                           ^^^^
    119 |   }
    120 |
    121 |   async function getTodayContactedUsers(): Promise<number> {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:118:64
TS2339: Property 'useMyLastName' does not exist on type 'User'.
    116 |
    117 |   function completeProfile(): boolean {
  > 118 |     return !!user.useMyBirthday || !!user.useMyPhone || !!user.useMyLastName;
        |                                                                ^^^^^^^^^^^^^
    119 |   }
    120 |
    121 |   async function getTodayContactedUsers(): Promise<number> {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:136:11
TS18047: 'user' is possibly 'null'.
    134 |
    135 |     if (!friendsWithUser()) {
  > 136 |       if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
        |           ^^^^
    137 |         return true;
    138 |       }
    139 |       switch (user.rolePremium) {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:136:16
TS2339: Property 'roleApp' does not exist on type 'User'.
    134 |
    135 |     if (!friendsWithUser()) {
  > 136 |       if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
        |                ^^^^^^^
    137 |         return true;
    138 |       }
    139 |       switch (user.rolePremium) {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:136:43
TS18047: 'user' is possibly 'null'.
    134 |
    135 |     if (!friendsWithUser()) {
  > 136 |       if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
        |                                           ^^^^
    137 |         return true;
    138 |       }
    139 |       switch (user.rolePremium) {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:136:48
TS2339: Property 'roleApp' does not exist on type 'User'.
    134 |
    135 |     if (!friendsWithUser()) {
  > 136 |       if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
        |                                                ^^^^^^^
    137 |         return true;
    138 |       }
    139 |       switch (user.rolePremium) {

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:139:15
TS18047: 'user' is possibly 'null'.
    137 |         return true;
    138 |       }
  > 139 |       switch (user.rolePremium) {
        |               ^^^^
    140 |         case 'diamondStarUser':
    141 |           if (count < 4) return true;
    142 |           break;

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:139:20
TS2339: Property 'rolePremium' does not exist on type 'User'.
    137 |         return true;
    138 |       }
  > 139 |       switch (user.rolePremium) {
        |                    ^^^^^^^^^^^
    140 |         case 'diamondStarUser':
    141 |           if (count < 4) return true;
    142 |           break;

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:229:12
TS18047: 'user' is possibly 'null'.
    227 |       <View style={styles.container}>
    228 |         <ImageBackground source={{uri: profileOwnerState?.profileImage}} style={styles.profileImage}>
  > 229 |           {user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |            ^^^^
    230 |             profileOwnerState?.isShadowBanned ? (
    231 |               <MyButtonPress
    232 |                 text={'Unban'}

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:229:17
TS2339: Property 'roleApp' does not exist on type 'User'.
    227 |       <View style={styles.container}>
    228 |         <ImageBackground source={{uri: profileOwnerState?.profileImage}} style={styles.profileImage}>
  > 229 |           {user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |                 ^^^^^^^
    230 |             profileOwnerState?.isShadowBanned ? (
    231 |               <MyButtonPress
    232 |                 text={'Unban'}

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:229:44
TS18047: 'user' is possibly 'null'.
    227 |       <View style={styles.container}>
    228 |         <ImageBackground source={{uri: profileOwnerState?.profileImage}} style={styles.profileImage}>
  > 229 |           {user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |                                            ^^^^
    230 |             profileOwnerState?.isShadowBanned ? (
    231 |               <MyButtonPress
    232 |                 text={'Unban'}

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:229:49
TS2339: Property 'roleApp' does not exist on type 'User'.
    227 |       <View style={styles.container}>
    228 |         <ImageBackground source={{uri: profileOwnerState?.profileImage}} style={styles.profileImage}>
  > 229 |           {user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
        |                                                 ^^^^^^^
    230 |             profileOwnerState?.isShadowBanned ? (
    231 |               <MyButtonPress
    232 |                 text={'Unban'}

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:258:12
TS18047: 'user' is possibly 'null'.
    256 |             )
    257 |           ) : null}
  > 258 |           {user.roleApp === 'adminUser' ? (
        |            ^^^^
    259 |             <MyButtonPress
    260 |               text={translations.JsonAlert.JsonAlertDelete}
    261 |               txtCol="white"

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:258:17
TS2339: Property 'roleApp' does not exist on type 'User'.
    256 |             )
    257 |           ) : null}
  > 258 |           {user.roleApp === 'adminUser' ? (
        |                 ^^^^^^^
    259 |             <MyButtonPress
    260 |               text={translations.JsonAlert.JsonAlertDelete}
    261 |               txtCol="white"

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:318:34
TS18047: 'user' is possibly 'null'.
    316 |                   isVisible={showChatModal}
    317 |                   closeModal={() => toggleChatModal()}
  > 318 |                   participants={[user._id, profileOwnerState._id]}
        |                                  ^^^^
    319 |                 />
    320 |               )}
    321 |               

ERROR in ./src/pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/CodePublicProfileTop.tsx:322:50
TS18047: 'user' is possibly 'null'.
    320 |               )}
    321 |               
  > 322 |               <BlockUnblockButton currentUserId={user._id} profileOwnerId={profileOwnerState._id} onToggle={fetchProfileOwner} />
        |                                                  ^^^^
    323 |         
    324 |               
    325 |             </View>

ERROR in ./src/utils/Functions/CalculateUserPointsDrawer.tsx:7:11
TS2339: Property 'allUsers' does not exist on type 'UserState'.
     5 |
     6 | export const CalculateUserPointsDrawer = (userId: string) => {
  >  7 |   const { allUsers } = useSelector((state: RootState) => state.user);
       |           ^^^^^^^^
     8 |   const { authToken } = useSelector((state: RootState) => state.auth); // Corrigé : userToken → authToken
     9 |   const [userPoints, setUserPoints] = useState(0);
    10 |

ERROR in ./src/utils/Functions/CalculateUserPointsDrawer.tsx:14:36
TS7006: Parameter 'user' implicitly has an 'any' type.
    12 |     const fetchUserDetails = async () => {
    13 |       try {
  > 14 |         const user = allUsers.find(user => user._id === userId);
       |                                    ^^^^
    15 |         if (!user) return;
    16 |         const userFriends = (user?.friends ?? []).length;
    17 |         const userSponsoredUsers = (user?.sponsoredUsers ?? []).length;

ERROR in ./src/utils/Functions/UserPointsCalculator.tsx:8:11
TS2339: Property 'allUsers' does not exist on type 'UserState'.
     6 |
     7 | export const calculateUserPoints = (userId: string) => {
  >  8 |   const { allUsers } = useSelector((state: RootState) => state.user);
       |           ^^^^^^^^
     9 |   const { authToken } = useSelector((state: RootState) => state.auth); // Corrigé : userToken → authToken
    10 |   const [userOrganisedActivities, setUserOrganisedActivities] = useState([]);
    11 |   const [userCoOrganisedActivities, setUserCoOrganisedActivities] = useState([]);

ERROR in ./src/utils/Functions/UserPointsCalculator.tsx:13:37
TS7006: Parameter 'user' implicitly has an 'any' type.
    11 |   const [userCoOrganisedActivities, setUserCoOrganisedActivities] = useState([]);
    12 |   const [userAttendedActivities, setUserAttendedActivities] = useState([]);
  > 13 |   const currentUser = allUsers.find(user => user._id === userId);
       |                                     ^^^^
    14 |
    15 |   useEffect(() => {
    16 |     const fetchActivities = async () => {

ERROR in ./src/utils/Functions/UserPointsCalculator.tsx:21:22
TS18046: 'response' is of type 'unknown'.
    19 |           headers: { Authorization: `Bearer ${authToken}`, 'Content-Type': 'application/json' },
    20 |         });
  > 21 |         const data = response.data;
       |                      ^^^^^^^^
    22 |         const userOrganisedActivities = data.filter((activity: IActivity) => activity.author === userId);
    23 |         const userCoOrganisedActivities = data.filter((activity: IActivity) => activity.coOrganizers?.includes(userId));
    24 |         const userAttendedActivities = data.filter((activity: IActivity) => activity.attendees?.includes(userId));

ERROR in ./src/utils/Functions/UserPointsCalculator.tsx:55:13
TS18046: 'response' is of type 'unknown'.
    53 |           { headers: { Authorization: `Bearer ${authToken}`, 'Content-Type': 'application/json' } }
    54 |         );
  > 55 |         if (response.status === 200) {
       |             ^^^^^^^^
    56 |           console.info('User Points Updated');
    57 |         } else {
    58 |           console.error('Failed to update user points:', response.status, response.statusText);

ERROR in ./src/utils/Functions/UserPointsCalculator.tsx:58:58
TS18046: 'response' is of type 'unknown'.
    56 |           console.info('User Points Updated');
    57 |         } else {
  > 58 |           console.error('Failed to update user points:', response.status, response.statusText);
       |                                                          ^^^^^^^^
    59 |         }
    60 |       } catch (error) {
    61 |         console.error('Error updating user points:', error);

ERROR in ./src/utils/Functions/UserPointsCalculator.tsx:58:75
TS18046: 'response' is of type 'unknown'.
    56 |           console.info('User Points Updated');
    57 |         } else {
  > 58 |           console.error('Failed to update user points:', response.status, response.statusText);
       |                                                                           ^^^^^^^^
    59 |         }
    60 |       } catch (error) {
    61 |         console.error('Error updating user points:', error);

Found 701 errors in 3914 ms.

