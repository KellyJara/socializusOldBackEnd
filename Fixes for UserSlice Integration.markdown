# Guide pour Corriger les Erreurs TypeScript après Intégration du Nouveau `userSlice`

Bonjour ! Ce guide te donne des exemples concrets pour corriger les erreurs TypeScript causées par le remplacement de l'ancien `UserSlice` par le nouveau `userSlice` de `featuresNew/Users`. Le nouveau `UserState` a `user: User | null` et `users: User[]` (au lieu de `allUsers`), et `User` organise les propriétés en sous-objets comme `basicInfo.roleApp`, `profile.firstName`, `social.friends`, `social.sponsoredUsers`, `basicInfo.appPoints`, `preferences.useMyBirthday`, etc.

## Règles Générales à Suivre
- **Remplacer `state.user.allUsers` par `state.user.users`** : L'état n'a plus `allUsers`, utilise `users`.
- **Accès aux propriétés de `User`** :
  - `user.roleApp` → `user.basicInfo.roleApp`
  - `user.firstName` → `user.profile.firstName`
  - `user.lastName` → `user.profile.lastName`
  - `user.sexe` → `user.profile.sexe`
  - `user.appPoints` → `user.basicInfo.appPoints`
  - `user.sponsoredUsers` → `user.social.sponsoredUsers`
  - `user.friends` → `user.social.friends`
  - `user.status` → `user.basicInfo.status`
  - `user.pseudo` → `user.basicInfo.pseudo` (au lieu de `userName`)
  - `user.isShadowBanned` → `user.basicInfo.isShadowBanned`
  - `user.isBanned` → `user.basicInfo.isBanned`
  - `user.profileImage` → `user.profile.profileImages[0]` ou `user.profile.mainProfileImageUrl`
  - `user.dateOfBirth` → `user.profile.dateOfBirth`
  - `user.useMyBirthday` → `user.preferences.useMyBirthday`
  - `user.useMyPhone` → `user.preferences.useMyPhone`
  - `user.useMyLastName` → `user.preferences.useMyLastName`
  - `user.rolePremium` → `user.preferences.rolePremium` (ajoute à `Preferences` si manquant)
- **Null checks** : Ajoute `user?` ou `if (user) { ... }` pour éviter `user is possibly null`.
- **userIdStorage** : Remplace par `state.user.user?._id` ou récupère de `AsyncStorage`.
- **Calcul des points** : Utilise l'action `getPoints` du `userSlice` au lieu de calcul manuel.
- **Paramètre `user` dans `find`** : Ajoute `user: User` pour le typage.
- **Appels API** : Utilise `apiClient` avec typage `ApiResponse<T>` pour éviter `response is unknown`.

Applique ces changements à chaque fichier. Si un fichier n'est pas listé, utilise les règles générales.

## Exemples de Corrections par Fichier

### 1. `./src/components/ActivitySection/ActivityDetailsAuthorOrganiser/Code.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const ActivityDetailsAuthorOrganiser = () => {
  // ...
  const { activityView, author } = useSelector((state: RootState) => state.activities);
  const { users } = useSelector((state: RootState) => state.user); // allUsers → users
  const { user } = useSelector((state: RootState) => state.user);
  // ...
  if (user?.basicInfo.roleApp === 'adminUser') { // user.roleApp → user.basicInfo.roleApp, with null check
    // ...
  }
  // In handleNext, use user.profile.firstName, etc.
  // ...
};
```

### 2. `./src/components/ActivitySection/ActivityDetailsScrollBarParticipants/Code.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const ActivityDetailsScrollBarParticipants = () => {
  // ...
  const { users } = useSelector((state: RootState) => state.user); // allUsers → users
  // ...
  if (user?.basicInfo.roleApp === 'adminUser') { // user.roleApp → user.basicInfo.roleApp
    // ...
  }
  // ...
};
```

### 3. `./src/components/ButtonSection/ActivityDetailsBottomButton/Code.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const ActivityDetailsBottomButton = () => {
  // ...
  console.log("role de l'utilisateur", user?.profile.firstName, user?.basicInfo.roleApp); // firstName, roleApp
  if (author._id === id || user?.basicInfo.roleApp === 'adminUser' || user?.basicInfo.roleApp === 'moderatorUser') {
    // ...
  }
  if (user?.basicInfo.roleApp === 'adminUser' || user?.basicInfo.roleApp === 'moderatorUser') {
    // ...
  }
  CoOrganizerServices.sendCoOrganiserRequest(activityView._id, user?._id, setActivityView, activityView, () => null);
  // ...
};
```

### 4. `./src/components/ButtonSection/ActivityDetailsTopButton/Code.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const ActivityDetailsTopButton = () => {
  // ...
  <ParticipateUnsubscribeInviteButton disabled={disabled} type="invite" activity={activityView} user={user as IUser} handleClick={cbInvite} scale={scale !== undefined ? scale : 1} />
  {!activityView.attendees?.includes(user?._id) ? (
    activityView.waitingList?.includes(user?._id) ? (
      <ParticipateUnsubscribeInviteButton disabled={disabled} type="leave" activity={activityView} user={user as IUser} handleClick={cbLeave} scale={scale !== undefined ? scale : 1} />
    ) : (
      <ParticipateUnsubscribeInviteButton disabled={disabled} type="participate" activity={activityView} user={user as IUser} handleClick={cbParticipate} scale={scale !== undefined ? scale : 1} />
    )
  ) : (
    !authorServices.isAuthor(activityView.author, id) && (
      <ParticipateUnsubscribeInviteButton disabled={disabled} type="delete" activity={activityView} user={user as IUser} handleClick={cbDeleteParticipate} scale={scale !== undefined ? scale : 1} />
    )
  )}
  // ...
};
```

### 5. `./src/components/ButtonSection/UserChatButton/Code.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const UserChatButton = () => {
  // ...
  if (!friendsWithUser()) {
    if (user?.basicInfo.roleApp === 'adminUser' || user?.basicInfo.roleApp === 'ambassadorUser') { // roleApp
      return true;
    }
    switch (user?.preferences.rolePremium) { // rolePremium in preferences
      case 'diamondStarUser':
        if (count < 4) return true;
        break;
      // ...
    }
  }
  // ...
};
```

### 6. `./src/components/ParticipantsCard/Code.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const ParticpantsCard = () => {
  // ...
  useEffect(() => {
    if (user?.basicInfo.roleApp === 'adminUser') { // roleApp
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  }, []);

  // ...
  if (activityView.author === user?._id || isAdmin) {
    // ...
  }
  // ...
};
```

### 7. `./src/components/UserCard/Code.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const UserCard = () => {
  // ...
  const isOnline = userCard._id === user?._id ? 'online' : userCard.basicInfo.status === 'online'; // status
  // ...
};
```

### 8. `./src/components/UserCardNetwork/Code.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const UserCardNetwork = () => {
  // ...
  function completeProfile(): boolean {
    return (
      !!currentUser?.profile.dateOfBirth && // dateOfBirth
      (!!currentUser?.preferences.useMyBirthday || !!currentUser?.preferences.useMyPhone || !!currentUser?.preferences.useMyEmail || !!currentUser?.preferences.useMyLastName)
    );
  }
  // ...
};
```

### 9. `./src/components/DrawerWeb/Code.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const DrawerWeb = () => {
  // ...
  const [appPoints, setAppPoints] = useState<number>(user?.basicInfo.appPoints ?? 0); // appPoints

  // ...
  <Text style={user?.profile.sexe === 'Male' ? styles.userNameMale : styles.userNameFemale} numberOfLines={1}>
    {user?.basicInfo.pseudo} // pseudo
  </Text>

  <ProfileMedal
    role={user?.preferences.rolePremium} // rolePremium
    noOfSponsorships={user?.social.sponsoredUsers?.length || 0} // sponsoredUsers
    points={appPoints}
    isAmbassador={user?.basicInfo.roleApp === 'ambassadorUser'} // roleApp
    size={40}
  />
  // ...
};
```

### 10. `./src/components/InputScreen/Code.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const InputScreen = () => {
  // ...
  const success = await userServices.addFriendPostRequest(user?._id, currentUser._id);
  const userFriendIsOnline = user?._id === user?._id ? 'online' : userFriend?.basicInfo.status === 'online'; // status
  // ...
};
```

### 11. `./src/navigation/ActivitiesNavigator/Code.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const ActivitiesNavigator = () => {
  // ...
  const isAdmin = user?.basicInfo.roleApp === 'adminUser' || user?.basicInfo.roleApp === 'moderatorUser'; // roleApp

  const result = await ActivityServices.getActivities(user?._id, isAdmin);
  // ...
};
```

### 12. `./src/navigation/ActivityDetailsNavigator/Code.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const ActivityDetailsNavigator = () => {
  // ...
  !ParticipantsServices.isUserParticipate(activityView, user?._id)

  const isAdmin = user?.basicInfo.roleApp === 'adminUser' || user?.basicInfo.roleApp === 'moderatorUser'; // roleApp

  const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
  // ...
};
```

### 13. `./src/pages/ProfileModule/MyProfileParents.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const MyProfileParents = () => {
  // ...
  const userOrganisedActivities = activities.filter((activity: IActivity) => activity.author === user?._id);

  const userAttendedActivities = activities.filter((activity: IActivity) => activity.attendees?.includes(user?._id));

  <MyProfileTopScreen userId={userID} user={user} profileOwner={user} status={Boolean(user?.basicInfo.status)} />

  <MyProfileDescriptionScreen userId={userID} user={user} profileOwner={user} status={Boolean(user?.basicInfo.status)} />

  <MyProfileBottomNavigator
    allUsers={users.map((u) => ({ ...u, role: u.basicInfo.roleApp ?? '' }))} // allUsers → users
    profileOwner={user}
    userActivities={userActivities}
  />
  // ...
};
```

### 14. `./src/pages/ProfileModule/PublicProfileDescriptionScreen/Code.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const PublicProfileDescriptionScreen = () => {
  // ...
  const [userPoints, setUserPoints] = useState<number>(profileOwner?.basicInfo.appPoints || 0); // appPoints

  const [_appPoints, setAppPoints] = useState<number>(user?.basicInfo.appPoints ?? 0);

  // ...
  return profileOwner?.social.friends?.includes(user?._id) ?? false; // friends

  return !!user?.preferences.useMyBirthday || !!user?.preferences.useMyPhone || !!user?.preferences.useMyEmail || !!user?.preferences.useMyLastName;

  // ...
};
```

### 15. `./src/pages/ProfileModule/PublicProfileParents.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const PublicProfileParents = () => {
  // ...
  const userOrganisedActivities = activities.filter((activity: IActivity) => activity.author === user?._id);

  const userAttendedActivities = activities.filter((activity: IActivity) => activity.attendees?.includes(user?._id));

  <PublicProfileTopScreen userId={userID} user={user} initialProfileOwner={profileOwner} status={user?.basicInfo.status as boolean} />

  <PublicProfileDescriptionScreen userId={userID} user={user} profileOwner={profileOwner} status={user?.basicInfo.status as boolean} />

  <PublicProfileBottomNavigator
    allUsers={users.map((u) => ({ ...u, lastName: u.profile.lastName ?? '' }))} // allUsers → users
    profileOwner={profileOwner}
    userActivities={userActivities}
  />
  // ...
};
```

### 16. `./src/pages/ProfileModule/PublicProfileParentsResponsive.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const PublicProfileParentsResponsive = () => {
  // ...
  const userOrganisedActivities = activities.filter((activity: IActivity) => activity.author === user?._id);

  const userAttendedActivities = activities.filter((activity: IActivity) => activity.attendees?.includes(user?._id));

  // ...
};
```

### 17. `./src/pages/ProfileModule/PublicProfileTopScreen/Code.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const PublicProfileTopScreen = () => {
  // ...
  await userServices.addVisiteProfile(user?._id, profileOwnerState._id);

  return profileOwnerState?.social.friends?.includes(user?._id) ?? false; // friends

  return !!user?.preferences.useMyBirthday || !!user?.preferences.useMyPhone || !!user?.preferences.useMyEmail || !!user?.preferences.useMyLastName;

  if (user?.basicInfo.roleApp === 'adminUser' || user?.basicInfo.roleApp === 'ambassadorUser') { // roleApp
    // ...
  }

  switch (user?.preferences.rolePremium) { // rolePremium
    // ...
  }

  // ...
};
```

### 18. `./src/pages/ProfileModule/PublicProfileTopScreen/CodePublicProfileTop.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

const CodePublicProfileTop = () => {
  // ...
  await userServices.addVisiteProfile(user?._id, profileOwnerState._id);

  return profileOwnerState?.social.friends?.includes(user?._id) ?? false; // friends

  return !!user?.preferences.useMyBirthday || !!user?.preferences.useMyPhone || !!user?.preferences.useMyEmail || !!user?.preferences.useMyLastName;

  if (user?.basicInfo.roleApp === 'adminUser' || user?.basicInfo.roleApp === 'ambassadorUser') { // roleApp
    // ...
  }

  switch (user?.preferences.rolePremium) { // rolePremium
    // ...
  }

  // ...
};
```

### 19. `./src/utils/Functions/CalculateUserPointsDrawer.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

export const CalculateUserPointsDrawer = (userId: string) => {
  const { users } = useSelector((state: RootState) => state.user); // allUsers → users
  const { authToken } = useSelector((state: RootState) => state.auth);
  const [userPoints, setUserPoints] = useState(0);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const user: User = users.find((u: User) => u._id === userId); // Typé user: User
        if (!user) return;
        const userFriends = (user.social.friends ?? []).length; // friends in social
        const userSponsoredUsers = (user.social.sponsoredUsers ?? []).length;
        const activitiesOrganising = user.media.activities?.length ?? 0;
        const activitiesAttending = user.media.attendeesParticipant?.length ?? 0;
        const activitiesCoOrganising = user.media.activityInvitations?.length ?? 0;
        const calculatedPoints =
          userFriends * 20 + activitiesOrganising * 100 + activitiesAttending * 25 + activitiesCoOrganising * 50 + userSponsoredUsers * 250;
        setUserPoints(calculatedPoints);
      } catch (error) {
        console.error('Error fetching user details:', error);
      }
    };
    fetchUserDetails();
  }, [userId, authToken, users]);

  return userPoints;
};
```

### 20. `./src/utils/Functions/UserPointsCalculator.tsx`
```typescript
// Full code with fixes
// ... (keep imports)

export const calculateUserPoints = (userId: string) => {
  const { users } = useSelector((state: RootState) => state.user); // allUsers → users
  const { authToken } = useSelector((state: RootState) => state.auth);
  const [userOrganisedActivities, setUserOrganisedActivities] = useState<IActivity[]>([]);
  const [userCoOrganisedActivities, setUserCoOrganisedActivities] = useState<IActivity[]>([]);
  const [userAttendedActivities, setUserAttendedActivities] = useState<IActivity[]>([]);
  const currentUser: User = users.find((u: User) => u._id === userId); // Typé currentUser: User

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await apiClient.get<ApiResponse<IActivity[]>>('/activities', {
          headers: { Authorization: `Bearer ${authToken}`, 'Content-Type': 'application/json' },
        });
        const data = response.data.data || response.data;
        const userOrganisedActivities = data.filter((activity: IActivity) => activity.author === userId);
        const userCoOrganisedActivities = data.filter((activity: IActivity) => activity.coOrganizers?.includes(userId));
        const userAttendedActivities = data.filter((activity: IActivity) => activity.attendees?.includes(userId));
        setUserOrganisedActivities(userOrganisedActivities);
        setUserCoOrganisedActivities(userCoOrganisedActivities);
        setUserAttendedActivities(userAttendedActivities);
      } catch (error) {
        console.error(error);
      }
    };
    fetchActivities();
  }, [userId, authToken]);

  const userActivitiesOrganising = userOrganisedActivities?.length > 0 ? userOrganisedActivities.length : 0;
  const userActivitiesCoOrganising = userCoOrganisedActivities?.length > 0 ? userCoOrganisedActivities.length : 0;
  const userActivitiesAttending = userAttendedActivities?.length > 0 ? userAttendedActivities.length : 0;
  const userFriends = (currentUser?.social.friends ?? []).length;
  const userSponsoredUsers = (currentUser?.social.sponsoredUsers ?? []).length;
  const userPoints =
    userFriends * 20 +
    userActivitiesOrganising * 100 +
    userActivitiesAttending * 25 +
    userActivitiesCoOrganising * 50 +
    userSponsoredUsers * 250;

  useEffect(() => {
    const updateUserPoints = async () => {
      try {
        const response = await apiClient.post<ApiResponse<void>>(
          `/users/${userId}/updatePoints`,
          { appPoints: userPoints },
          { headers: { Authorization: `Bearer ${authToken}`, 'Content-Type': 'application/json' } }
        );
        if (response.status === 200) {
          console.info('User Points Updated');
        } else {
          console.error('Failed to update user points:', response.status, response.statusText);
        }
      } catch (error) {
        console.error('Error updating user points:', error);
      }
    };
    if (userPoints !== 0) {
      updateUserPoints();
    }
  }, [userPoints, userId, authToken]);

  return userPoints;
};
```

## Conseils Finaux
- **Teste après chaque fichier** : Compile et teste une fonctionnalité à la fois (e.g., profil, activités) pour éviter les régressions.
- **Si erreur persiste** : Vérifie que `userTypes.ts` a tous les champs (ajoute `friends: string[]` à `Social`, `rolePremium: string` à `Preferences`, etc.).
- **Si `IUser` est incompatible** : Mets à jour `types/User/IUser.ts` pour matcher `User` de `userTypes.ts`.

Si tu as besoin de plus d'exemples ou d'ajustements, dis-le-moi !