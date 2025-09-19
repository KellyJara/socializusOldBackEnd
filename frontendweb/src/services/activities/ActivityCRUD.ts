import {Activity} from '../../redux/Features/Activity/activityTypes';
import { ActivityServices } from './ActivityServices';
import { Platform } from 'react-native';

export type ActivityImage = 
  | string
  | {
      file?: 
        | { uri: string; mime?: string } // mobile
        | File;                          // web
      imageUrl?: string;                // mobile (uri directe)
    };

// Fonction utilitaire pour déterminer le type MIME
const getImageType = (uri: string): string => {
  const extension = uri.split('.').pop()?.toLowerCase();
  switch (extension) {
    case 'png': return 'image/png';
    case 'gif': return 'image/gif';
    default: return 'image/jpeg'; // par défaut
  }
};

const CreateActivity = async (datas: Partial<Activity>, activityImage: ActivityImage) => {
  const formData = new FormData();

  try {
    for (const key in datas) {
      if (Object.prototype.hasOwnProperty.call(datas, key)) {
        const value = datas[key as keyof Activity];
        if (value === undefined || value === null) continue;

        if (typeof value === 'object') {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value.toString());
        }
      }
    }

    if (activityImage && typeof activityImage !== 'string' && activityImage.file) {
      const file = activityImage.file;

      if ('uri' in file) {
        // Mobile: File avec URI
        formData.append('activityImage', {
          uri: 'file://' + file.uri,
          name: `activity_${Date.now()}.jpg`,
          type: file.mime ?? 'image/jpeg',
        } as unknown as File); // cast forcé pour RN
      } else {
        // Web: File natif
        formData.append('activityImage', file);
      }
    }

    const res = await ActivityServices.createActivity(formData);
    return res ?? false;

  } catch (error) {
    console.log('Error creating activity:', error);
    return false;
  }
};

const EditActivity = async (currentActivity: Partial<Activity>, activityImage: ActivityImage | null, editAll?: boolean | false) => {
  console.log('Editing activity:', currentActivity);
  try {
    const formData = new FormData();

    for (const key in currentActivity) {
      if (Object.prototype.hasOwnProperty.call(currentActivity, key)) {
        const value = currentActivity[key as keyof Activity];
        if (value === undefined || value === null) continue;

        if (typeof value === 'object') {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value.toString());
        }
      }
    }

    if (activityImage && typeof activityImage !== 'string') {
      if (Platform.OS === 'web') {
        // Web
        if (activityImage.file && activityImage.file instanceof File) {
          formData.append('activityImage', activityImage.file);
        }
      } else {
        // Mobile
        if (activityImage.imageUrl) {
          const imageUri = activityImage.imageUrl;
          const fileName = imageUri.split('/').pop() ?? `activity_${Date.now()}.jpg`;
          const fileType = getImageType(imageUri);

          formData.append('activityImage', {
            uri: imageUri,
            name: fileName,
            type: fileType,
          } as unknown as File);
        } else if (activityImage.file && 'uri' in activityImage.file) {
          const { uri, mime } = activityImage.file;
          const response = await fetch(uri);
          const blob = await response.blob();
          const fileExtension = mime?.split('/')[1] ?? 'jpg';
          const file = new File(
            [blob],
            `activity_${Date.now()}.${fileExtension}`,
            { type: mime ?? 'application/octet-stream', lastModified: Date.now() }
          );
          formData.append('activityImage', file);
        }
      }
    }
    let res;
    if(!editAll) {
        console.log("repeatEvent is false, editing single activity", formData);
        res = await ActivityServices.editActivity(currentActivity._id as string, formData);
      }else{
        console.log("repeatEvent is true, editing both activity", formData);
        res = await ActivityServices.editRepeatActivity(currentActivity._id as string, currentActivity.repeatGroupId as string, formData);
    }
    return res;
  } catch (error) {
    console.log('Error editing activity:', error);
    return null;
  }
};

export const ActivityCRUD = {
  CreateActivity,
  EditActivity,
};
