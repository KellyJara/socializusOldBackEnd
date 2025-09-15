// import { activity } from './../../../frontend/src/utils/Functions/functions';
import { Types } from 'mongoose';
import { ParamsDictionary, Query } from 'express-serve-static-core';
import { Request, Response } from 'express';
import ActivityManager from '../models/Manager/ActivityManager';
import { ActivityModel, ITime } from '../models/SchemaTable/ActivityModel';
import { stringToObjectId } from '../utils/ObjectIdUtils';
import { ObjectIdString } from '../models/Manager/AbstractManager';
import validateExistence from '../utils/ValidateExistence';

interface RequestActivityBody extends ActivityModel {
  previousActivityImage?: string;
  inWaitingList?: boolean;
  userId?: ObjectIdString;
  attendeesParticipant?: Types.ObjectId[];
}

interface RequestActivityQuery extends Query {}

interface RequestActivityParams extends ParamsDictionary {
  id: string;
}

interface RequestActivity
  extends Request<
    RequestActivityParams,
    RequestActivityQuery,
    RequestActivityBody
  > {}

const ActivityController = {
  jsonStringArrayToObjectIdArray: (jsonStringArray: Types.ObjectId[]) => {
    return (
      JSON.parse(jsonStringArray as unknown as string) as ObjectIdString[]
    ).map((id: ObjectIdString) => stringToObjectId(id));
  },

  sanitizeActivityData: (req: RequestActivity) => {
    // 🇫🇷 Parser startTime et endTime s'ils existent en strings
    // 🇬🇧 Parse startTime and endTime if they exist and are strings
  if (req.body.startTime && typeof req.body.startTime === 'string') {
    try {
      req.body.startTime = JSON.parse(req.body.startTime);
    } catch (err) {
      console.warn('⚠️ Erreur lors du parsing de startTime :', req.body.startTime);
    }
  }

  if (req.body.endTime && typeof req.body.endTime === 'string') {
    try {
      req.body.endTime = JSON.parse(req.body.endTime);
    } catch (err) {
      console.warn('⚠️ Erreur lors du parsing de endTime :', req.body.endTime);
    }
  }

  if (req.body.location && typeof req.body.location === 'string') {
    try {
      req.body.location = JSON.parse(req.body.location);
    } catch (err) {
      console.warn('⚠️ Erreur lors du parsing de location :', req.body.location);
    }
  }

    // 🇫🇷 S'assurer que attendees est un tableau d'ObjectId
    // 🇬🇧 Ensure attendees are parsed as ObjectId array
  if (req.body.attendees && typeof req.body.attendees === 'string') {
    try {
      req.body.attendees = JSON.parse(req.body.attendees);
    } catch (e) {
      console.error("❌ Erreur de parsing pour attendees:", req.body.attendees);
    }
  }

    if (req.body.attendeesParticipant) {
      req.body.attendeesParticipant =
        ActivityController.jsonStringArrayToObjectIdArray(
          req.body.attendeesParticipant
        );
    }
    
    if (req.body.interested) {
      req.body.interested = ActivityController.jsonStringArrayToObjectIdArray(
        req.body.interested
      );
    }
    if (req.body.waitingList) {
      req.body.waitingList = ActivityController.jsonStringArrayToObjectIdArray(
        req.body.waitingList
      );
    }

    if (req.body.unApprovedUsers) {
      req.body.unApprovedUsers =
        ActivityController.jsonStringArrayToObjectIdArray(
          req.body.unApprovedUsers
        );
    }

    if (req.body.coOrganizers) {
      req.body.coOrganizers = ActivityController.jsonStringArrayToObjectIdArray(
        req.body.coOrganizers
      );
    }

    if (req.body.coOrganizerConditions) {
      req.body.coOrganizerConditions = JSON.parse(
        req.body.coOrganizerConditions as unknown as string
      ) as ActivityModel['coOrganizerConditions'];
    }

    if (req.body.coOrganizerGifts) {
      req.body.coOrganizerGifts = JSON.parse(
        req.body.coOrganizerGifts as unknown as string
      ) as ActivityModel['coOrganizerGifts'];
    }

    return {
      ...req.body,
      activityImage: req.body.activityImage || '', // 🇬🇧 Use directly from req.body which is set in the middleware
    };
  },

  createActivity: async (req: RequestActivity, res: Response) => {
    try {
      const activityData = ActivityController.sanitizeActivityData(req);

      // 🇫🇷 Supprimer les champs non nécessaires qui n'ont pas besoin d'être directement sauvegardés
      // 🇬🇧 Remove unnecessary fields if any from the data that do not need to be saved directly
      if (activityData.previousActivityImage)
        delete activityData.previousActivityImage;

      // 🇫🇷 Si l'activité est récurrente, on lui affecte un repeatGroupId
      // 🇬🇧 If the activity is recurrent, we assign it a repeatGroupId
      if (activityData.repeatEvent) {
        const repeatGroupId = new Types.ObjectId();
        activityData.repeatGroupId = repeatGroupId; // ✅ affecter à l’activité principale
      }

      // 🇫🇷 Créer l'activité dans la BDD
      // 🇬🇧 Create activity in the database
      const newActivity = await ActivityManager.createActivity(activityData);

      // 🇫🇷 Créer les activités récurrentes suivantes
      // 🇬🇧 Create the following recurrent activities
      if (activityData.repeatEvent) {
        await ActivityManager.createReccurrentActivities(newActivity as ActivityModel & { _id: Types.ObjectId }, activityData.repeatGroupId as Types.ObjectId);
      }

      // 🇬🇧 Respond with success and the activity details
      return res.status(201).json({
        activity: newActivity,
        message: 'Activité créée avec succès',
      });
    } catch (error) {
      console.error('Error creating activity:', error);
      return res.status(400).json({ error: (error as Error).message });
    }
  },
  

  deleteActivity: async (req: RequestActivity, res: Response) => {
    try {
      await ActivityManager.deleteActivityById(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  },

    deleteAllRecurringActivities: async (req: RequestActivity, res: Response) => {
    try {
      await ActivityManager.deleteActivitiesByRepeatGroupedId(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  },


  getActivity: async (req: RequestActivity, res: Response) => {
    try {
      const activity = await ActivityManager.getActivityById(req.params.id);
      res.status(200).json(activity);
    } catch (error) {
      res.status(404).json({ error: (error as Error).message });
    }
  },

  getAllActivities: async (_req: Request, res: Response) => {
    try {
      const activities = await ActivityManager.getAllActivities();
      res.status(200).json(activities);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  },

  getNonShadowActivities: async (_req: Request, res: Response) => {
    try {
      const activities = await ActivityManager.getNonShadowActivities();
      res.status(200).json(activities);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  },

  updateActivity: async (req: RequestActivity, res: Response) => {
    console.log("Update Activity", req.params.id, req.body);
    try {
      const updatedActivity = await ActivityManager.updateActivityById(
        req.params.id,
        req.body
      );
      res.status(200).json(updatedActivity);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  },

    updateRepeatActivity: async (req: RequestActivity, res: Response) => {
    try {
      const activityData = ActivityController.sanitizeActivityData(req);
      // 🇫🇷 Supprimer les champs non nécessaires qui n'ont pas besoin d'être sauvegardés directement
      // 🇬🇧 Remove unnecessary fields if any from the data that do not need to be saved directly
      delete activityData.previousActivityImage;
      const updatedActivity = await ActivityManager.updateActivitiesByRepeatGroupId(
        req.params.id,
        req.params.repeatGroupId as string,
        activityData
      );
      res.status(200).json(updatedActivity);
    } catch (error) {
      res.status(400).json({ errorFromController: (error as Error).message });
    }
  },

  shadowBanActivity: async (req: RequestActivity, res: Response) => {
    try {
      const activity = await ActivityManager.shadowBanActivity(req.params.id);
      res.status(200).json(activity);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  },

  unBanActivity: async (req: RequestActivity, res: Response) => {
    try {
      const activity = await ActivityManager.unBanActivity(req.params.id);
      res.status(200).json(activity);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  },

  updateActivityOne: async (req: RequestActivity, res: Response) => {
    try {
      const activityData = ActivityController.sanitizeActivityData(req);

      // 🇫🇷 Supprimer les champs non nécessaires qui n'ont pas besoin d'être sauvegardés directement
      // 🇬🇧 Remove unnecessary fields if any from the data that do not need to be saved directly
      delete activityData.previousActivityImage;
      const updatedActivity = await ActivityManager.updateActivityById(
        req.params.id,
        activityData
      );
      res.status(200).json(updatedActivity);
    } catch (error) {
      res.status(400).json({ errorFromController: (error as Error).message });
    }
  },

  joinActivity: async (req: RequestActivity, res: Response) => {
    try {
      const { id } = req.params;
      const activity = await ActivityManager.getActivityById(id);
      const { userId: rawUserId, inWaitingList } = req.body;
      const userId = stringToObjectId(validateExistence(rawUserId));

      if (!activity) {
        return res.status(404).json({ error: 'Activité non trouvée.' });
      }

      if (activity.attendees.includes(userId)) {
        return res
          .status(400)
          .json({ error: 'Utilisateur déjà inscrit à cette activité.' });
      }

      if (inWaitingList) {
        activity.waitingList.push(userId);
        await activity.save();
        return res.status(200).json(activity);
      }
      activity.attendees.push(userId);
      await activity.save();
      return res.status(200).json(activity);
    } catch (error) {
      return res.status(500).json({ error: (error as Error).message });
    }
  },

  leaveActivity: async (req: RequestActivity, res: Response) => {
    try {
      const { id } = req.params;
      const activity = await ActivityManager.getActivityById(id);
      const { userId: rawUserId, inWaitingList } = req.body;
      const userId = stringToObjectId(validateExistence(rawUserId));

      if (!activity) {
        return res.status(404).json({ error: 'Activité non trouvée.' });
      }

      if (inWaitingList) {
        // 🇬🇧 Remove from Waiting List
        const waitingListIndex = activity.waitingList.indexOf(userId);
        if (waitingListIndex !== -1) {
          activity.waitingList.splice(waitingListIndex, 1);
          await activity.save();
          return res.status(200).json(activity);
        }
      } else {
        // 🇬🇧 Remove from Participants
        const participantIndex = activity.attendees.indexOf(userId);
        activity.attendees.splice(participantIndex, 1);
        await activity.save();
        return res.status(200).json(activity);
      }
    } catch (error) {
      return res.status(500).json({ error: (error as Error).message });
    }

    return {};
  },

  /* 🇫🇷 Gestion des Co-Organisateurs --------------------------------------------------- */
  /* 🇬🇧 Manage Co-Organisers --------------------------------------------------- */

  addCoOrganizer: async (req: RequestActivity, res: Response) => {
    try {
      const { id } = req.params;
      const { userId } = req.body;
      const activity = await ActivityManager.getActivityById(id);
      if (!activity) {
        return res.status(404).json({ error: 'Activité non trouvée.' });
      }
      activity.coOrganizerRequests.push(
        stringToObjectId(validateExistence(userId))
      );
      await activity.save();
      return res.status(200).json(activity);
    } catch (error) {
      return res.status(500).json({ error: (error as Error).message });
    }
  },

  approveCoOrganizers: async (req: RequestActivity, res: Response) => {
    try {
      const { id } = req.params; // activity id
      const approved = req.body as unknown as Record<string, string>;
      const activity = await ActivityManager.getActivityById(id);

      if (!activity) {
        return res.status(404).json({ error: 'Activité non trouvée.' });
      }

      Object.keys(approved).forEach((key) => {
        // 🇫🇷 Approuver les co-organisers
        // 🇬🇧 Approve the co-organisers
        const keyObject: Types.ObjectId = stringToObjectId(key);

        if (approved[key]) {
          activity.coOrganizers.push(keyObject); // 🇫🇷 Ajouter dans le listes des organizers
                                                 // 🇬🇧 Add in the list of organizers
          if (!activity.attendees.includes(keyObject)) {
            activity.attendees.push(keyObject); // 🇫🇷 Ajouter dans le listes des attendees en meme temps
                                                // 🇬🇧 Add in the list of attendees at the same time
          }
        }
        // 🇫🇷 Rejeter les co-organisers requests
        // 🇬🇧 Reject the co-organisers requests
        if (!approved[key]) {
          activity.unApprovedCoOrganizers.push(keyObject); // Ajouter dans la liste des utilisateurs non approuves
        }
        // 🇫🇷 Supprimer les users de la liste des co-organisers requests
        // 🇬🇧 Delete users of the list of co-organisers requests
        const index: number = activity.coOrganizerRequests.indexOf(keyObject);

        if (index !== -1) {
          activity.coOrganizerRequests.splice(index, 1); // Supprimer les memes users de la liste des co-organisers requests
        }
      });

      await activity.save();
      return res.status(200).json(activity);
    } catch (error) {
      return res.status(500).json({ error: (error as Error).message });
    }
  },

  approveWaitingListUsers: async (req: RequestActivity, res: Response) => {
    try {
      const { id } = req.params; // activity id
      const approved = req.body as unknown as Record<string, string>;
      const activity = await ActivityManager.getActivityById(id);
      if (!activity) {
        return res.status(404).json({ error: 'Activité non trouvée.' });
      }

      Object.keys(approved).forEach((key) => {
        const keyObject: Types.ObjectId = stringToObjectId(key);

        // 🇫🇷 Approuver les utilisateurs de la waiting list
        // 🇬🇧 Approve users of the waiting list
        if (approved[key]) {
          activity.attendees.push(keyObject); // Ajouter dans le listes des attendees
        }

        // 🇫🇷 Rejeter les utilisateurs de la waiting list
        // 🇬🇧 Reject users of the waiting lsit
        if (!approved[key]) {
          activity.unApprovedUsers.push(keyObject); // Ajouter dans la liste des utilisateurs non approuves
        }

        // 🇫🇷 Supprimer les users de la waiting list
        // 🇬🇧 Delete users of the waiting list
        const index = activity.waitingList.indexOf(keyObject);
        if (index !== -1) {
          activity.waitingList.splice(index, 1); // 🇫🇷 Supprimer les memes users de la waiting list
        }
      });
      await activity.save();
      return res.status(200).json(activity);
    } catch (error) {
      return res.status(500).json({ error: (error as Error).message });
    }
  },
};

export = ActivityController;
