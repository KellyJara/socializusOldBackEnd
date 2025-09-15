// PermissionsWeb.js
export const checkCameraPermissionWeb = async () => {
  try {
    await navigator.mediaDevices.getUserMedia({ video: true });
    console.info('Permission de caméra accordée.');
    return true;
  } catch (error) {
    console.error('Permission de caméra refusée.', error);
    return false;
  }
};

export const checkPhotoLibraryPermissionWeb = async () => {
  console.info('Accès à la bibliothèque de photos sur le Web ne requiert pas de permission spécifique.');
  return true;
};

export default {
  checkCameraPermissionWeb,
  checkPhotoLibraryPermissionWeb,
};
