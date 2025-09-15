import { UpdateQuery, Document, Types } from 'mongoose';
import { Activity, ActivityModel } from '../SchemaTable/ActivityModel';
import { AbstractManager, ObjectIdString } from './AbstractManager';
import validateExistence from '../../utils/ValidateExistence';
import { User } from '../SchemaTable/UsersModel';



/**
 * Manager class for activities.
 */
class ActivityManager extends AbstractManager<ActivityModel> {
  constructor() {
    super(Activity);
  }

  /**
   * 🇬🇧 Create a new activity.
   * 🇫🇷 Crée une nouvelle activité.
   *
   * @param activityData - The data for the activity.
   *
   * @returns The created activity.
   */

   /**
 * 🇫🇷 Crée une nouvelle activité dans la base de données et met à jour les points
 *     de l'utilisateur qui a créé cette activité (l'auteur) et sa liste des activités .
 *     Cela permet de récompenser l'utilisateur en ajoutant des points à son compte.
 * 
 * 🇬🇧 Creates a new activity in the database and updates the points
 *     of the user who created this activity (the author).
 *     This rewards the user by adding points to their account.
 */

  static async createActivity(
    activityData: Omit<ActivityModel, keyof Document>
  ) {
    try {
      
      const newActivity = new Activity(activityData);
      const activityId = newActivity._id as Types.ObjectId;
      await newActivity.save();

      if (activityData.author) {
        const user = await User.findById(activityData.author);
        if (user) {
          const pointsOrganiseActivity = 100; 
          user.appPoints = (user.appPoints || 0) + pointsOrganiseActivity;
          user.activities?.push(activityId);
          await user.save();
          console.log(`Ajout de ${pointsOrganiseActivity} points à l'utilisateur ${user.userName}. Nouveau total : ${user.appPoints}`);
        } else {
          console.warn('Utilisateur non trouvé pour ajout de points');
        }
      }
  

      return newActivity;
    } catch (error) {
      console.error('Failed to create activity:', error);
      throw error; // Re-throw the error to be caught by the controller
    }
  }

  static async createReccurrentActivities(
    baseActivity: ActivityModel & { _id: Types.ObjectId },
    repeatGroupId: Types.ObjectId
    ) {
    const isSameDate = (d1: Date, d2: Date) => d1.toISOString() === d2.toISOString();

    const activityData = {
      ...baseActivity.toObject(),
      _id: undefined,
      repeatGroupId: repeatGroupId,
    };

    delete activityData._id;
    delete activityData.__v;

    const activities = [];
    const endDate = new Date(activityData.repeatEventEndDate);
    const currentDate = new Date(activityData.date);
    const originalStartDate = new Date(activityData.date);

    if (activityData.repeatEventFrequency === 'yearly') {
      const numberOfIterations = 2;

      for (let i = 1; i <= numberOfIterations; i++) {
        const newDate = new Date(originalStartDate);
        newDate.setFullYear(newDate.getFullYear() + i);

        const newId = new Types.ObjectId();
        activities.push({
          ...activityData,
          _id: newId,
          date: newDate,
          isRecurringInstance: true,
          repeatGroupId: repeatGroupId,
        });
      }
      
    }else {
    const intervalWeeks = activityData.repeatEventFrequency === '2Weeks' ? 2 :
                          activityData.repeatEventFrequency === '5Weeks' ? 5 : 1;

    while (currentDate <= endDate) {      
      // On convertira repeatEventDays en tableau d'entiers
      const repeatDays = JSON.parse(activityData.repeatEventDays);

      for (const dayNumber of repeatDays) {
        // Create a new Date object by copying currentDate
        const activityDate = new Date(currentDate);
        const targetDay = parseInt(dayNumber) % 7;
        const currentDay = activityDate.getDay() || 7;
        const dayDiff = targetDay - currentDay;
        activityDate.setDate(activityDate.getDate() + dayDiff);
        if (
          activityDate >= originalStartDate 
          && activityDate <= endDate 
          && !isSameDate(activityDate, originalStartDate)
        ) {
          const newId = new Types.ObjectId();
          activities.push({
            ...activityData,
            _id: newId,
            date: new Date(activityDate), // Ensure a new Date instance
            isRecurringInstance: true,
            repeatGroupId: repeatGroupId,
          });
        }
      }

      currentDate.setDate(currentDate.getDate() + (7 * intervalWeeks));
    }
  }

  if (activities.length > 0) {
    console.log(`[Recurring] Insertion de ${activities.length} activités récurrentes...`);
    await Activity.insertMany(activities);

    if (activityData.author) {
      const user = await User.findById(activityData.author);
      if (user) {
        const pointsOrganiseActivity = 100;
        const totalPoints = activities.length * pointsOrganiseActivity;
        user.appPoints = (user.appPoints || 0) + totalPoints;
        user.activities = user.activities || [];
        user.activities.push(...activities.map(act => act._id));
        await user.save();

        console.log(`[Recurring] ➕ ${totalPoints} points ajoutés à ${user.userName}`);
      } else {
        console.warn('[Recurring] ⚠️ Utilisateur non trouvé pour ajout de points');
      }
    }
  } else {
    console.log('[Recurring] Aucune activité récurrente générée');
  }

  return activities;
}

  /**
   * 🇬🇧 Get an activity by its ID.
   * 🇫🇷 Obtenez une activité par son ID.
   *
   * @param activityId - The ID of the activity to get.
   *
   * @returns The activity with the specified ID.
   */
  static async getActivityById(activityId: ObjectIdString) {
    return Activity.findById(activityId);
  }

  /**
   * 🇬🇧 Get all activities.
   * 🇫🇷 Obtenez toutes les activités.
   *
   * @returns All activities.
   */
  static async getAllActivities() {
    const now = new Date();

    // 1. Activités non récurrentes (on les prend toutes)
    const nonRecurring = await Activity.find({
      $or: [
        { repeatEvent: false },
        { repeatEvent: { $exists: false } }
      ]
    });

    // 2. Activités récurrentes (on prend 5 à venir pour chaque repeatGroupId)
    const recurringGrouped = await Activity.aggregate([
      {
        $match: {
          repeatEvent: true,
          date: { $gte: now }
        }
      },
      {
        $sort: { date: 1 } // Prochaines d'abord
      },
      {
        $group: {
          _id: "$repeatGroupId",
          activities: { $push: "$$ROOT" }
        }
      },
      {
        $project: {
          activities: { $slice: ["$activities", 5] }
        }
      },
      {
        $unwind: "$activities"
      },
      {
        $replaceRoot: { newRoot: "$activities" }
      }
    ]);

    // Combine les deux listes
    return [...nonRecurring, ...recurringGrouped];
  }

  /**
   * 🇬🇧 Get non shadow banned activities.
   * 🇫🇷 Obtenez les activités non shadow ban.
   *
   * @returns Non shadow banned activities.
   */
  static async getNonShadowActivities() {
    return Activity.find({
      $or: [
        { isShadowBanned: false },       //🇫🇷 Documents où isShadowBanned est explicitement false
        { isShadowBanned: { $exists: false } }  // 🇫🇷 Documents où isShadowBanned n'existe pas
      ]
    });
  }
  
  /**
   * 🇬🇧 Update an activity by its ID.
   * 🇫🇷 Mettre à jour une activité par son ID.
   *
   * @param activityId - The ID of the activity to update.
   * @param updateData - The data to update the activity with. It's a JSON body containing the fields to update.
   *
   * @returns The updated activity.
   */
  static async updateActivityById(
    activityId: ObjectIdString,
    updateData: UpdateQuery<ActivityModel>
  ) {
    return Activity.findByIdAndUpdate(activityId, updateData, {
      new: true,
    });
  }

  static async updateActivitiesByRepeatGroupId(
    activityId: ObjectIdString,
    repeatGroupId: ObjectIdString,
    updateData: UpdateQuery<ActivityModel>
  ) {
    console.log(
      `[updateActivitiesByRepeatGroupedId] Début de la mise à jour avec activityId=${activityId}, repeatGroupId=${repeatGroupId}`
    );

    try {
      const currentActivity = await Activity.findById(activityId);
      if (!currentActivity) {
        throw new Error(`Activité avec l'ID ${activityId} introuvable.`);
      }

      if (String(currentActivity.repeatGroupId) !== String(repeatGroupId)) {
        throw new Error(`L'activité ${activityId} n'appartient pas au groupe ${repeatGroupId}`);
      }

      const currentDate = currentActivity.date;

      console.log(`→ Mise à jour de l'activité de référence (ID: ${activityId})`);

      const updatedCurrent = await Activity.findByIdAndUpdate(activityId, updateData, { new: true });

      const futureActivities = await Activity.find({
        repeatGroupId,
        date: { $gt: currentDate },
        _id: { $ne: activityId },
      }).sort({ date: 1 });

      if (futureActivities.length === 0) {
        console.warn(`Aucune activité future trouvée après ${currentDate} pour le repeatGroupId : ${repeatGroupId}`);
        return {
          success: true,
          message: "Aucune activité future à mettre à jour (seulement l'activité courante mise à jour).",
          updatedActivities: [updatedCurrent],
        };
      }

      console.log(`[updateActivitiesByRepeatGroupedIdFrom] Mise à jour de ${futureActivities.length} activités futures`);

      const failures: string[] = [];
      const updatedActivities = updatedCurrent ? [updatedCurrent] : [];

      for (let i = 0; i < futureActivities.length; i++) {
        const activity = futureActivities[i];
        const isFirstFuture = i === 0;

        // On ignore si c'est l'activité de référence déjà mise à jour
        if (String(activity?._id) === String(activityId)) {
          console.log(`Skip activité déjà mise à jour (référence) : ${activity?._id}`);
          continue;
        }

        // Clone partiel de updateData et de $set
        const specificUpdate: UpdateQuery<ActivityModel> = {
          ...updateData,
          $set: {
            ...(updateData.$set ?? {}),
          },
        };

        // On enlève la date dans $set seulement si on n'est pas la première activité future
        if (specificUpdate.$set?.date) {
          console.log(`Suppression de la date pour activité future ${activity?._id}`);
          delete specificUpdate.$set.date;
        }

        if ('date' in specificUpdate) {
          delete specificUpdate.date;
        }

        // Aussi, on supprime la date à la racine si elle y est (souvent c'est le cas si updateData.date existe)
        if (!isFirstFuture && 'date' in specificUpdate) {
          delete specificUpdate.date;
        }

        // Supprimer _id s'il existe
        if (specificUpdate.$set && specificUpdate.$set._id) {
          delete specificUpdate.$set._id;
        }
        if ('_id' in specificUpdate) {
          delete specificUpdate._id;
        }

        try {
          const updated = await Activity.findByIdAndUpdate(activity?._id, specificUpdate, { new: true });
          if (updated) {
            updatedActivities.push(updated);
          } else {
            failures.push(`Activité non trouvée : ${activity?._id}`);
          }
        } catch (err) {
          const errorMsg = `❌ Échec mise à jour activité ${activity?._id} : ${err instanceof Error ? err.message : String(err)}`;
          console.error(errorMsg);
          failures.push(errorMsg);
        }
      }

      if (failures.length > 0) {
        return {
          success: false,
          message: `${failures.length} activité(s) n'ont pas pu être mises à jour.`,
          errors: failures,
          updatedActivities,
        };
      }

      return {
        success: true,
        message: `${updatedActivities.length} activités mises à jour avec succès.`,
        updatedActivities,
      };
    } catch (error) {
      console.error("Erreur lors de la mise à jour groupée :", error);
      throw new Error(
        `Erreur lors de la mise à jour groupée : ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  static async shadowBanActivity(activityId: ObjectIdString) {
    return Activity.findByIdAndUpdate(
      activityId,
      { $set: { isShadowBanned: true } },
      { new: true }
    );
  }

  static async unBanActivity(activityId: ObjectIdString) {
    return Activity.findByIdAndUpdate(
      activityId,
      { $set: { isShadowBanned: false } },
      { new: true }
    );
  }
// 🇫🇷 Supprime une activité, retire des points à l'utilisateur qui l'a créée 
// et met également à jour les points des utilisateurs participants.

// 🇬🇧 Deletes an activity, deducts points from the user who created it, 
// and also updates the points of participating users .
  static async deleteActivityById(activityId: ObjectIdString) {
    try {
      const activity = await Activity.findById(activityId);
      if (!activity) {
        throw new Error("Activity not found");
      }
  
      const user = await User.findById(activity.author);
      if (user) {
        const pointsOrganiseActivity = 100;
        user.appPoints = (user.appPoints || 0) - pointsOrganiseActivity;
        user.activities = (user.activities || []).filter(
          (id) => id.toString() !== activityId.toString()
        );
        if(user.appPoints < 0){
          user.appPoints = 0 ;
        }
        await user.save();
  
        console.log(
          `Retrait de ${pointsOrganiseActivity} points à l'utilisateur ${user.userName}. Nouveau total : ${user.appPoints}`
        );
      } else {
        console.warn("Utilisateur non trouvé pour retrait de points");
      }

        activity.attendees.map(async (attendeeId: Types.ObjectId) => {
          const attendeeStringId = attendeeId.toString();
          const authorId = activity.author;
          const user = await User.findById(attendeeStringId);
          const addParticipationActivityPoint = 25;
            if(user && user._id !== authorId) {
              user.appPoints = (user.appPoints || 0) - addParticipationActivityPoint;
              user.activities = (user.activities || []).filter(
                (id) => id.toString() !== activityId.toString()
              );
              if(user.appPoints < 0){
                user.appPoints = 0 ;
              }
              await user.save();
          console.log(`Points retirés à l'utilisateur ${attendeeStringId}`);
            }
        })
      
      await Activity.findByIdAndDelete(activityId);
      console.log(`Activité ${activityId} supprimée avec succès`);
      
      return { success: true, message: "Activity deleted successfully" };
  
    } catch (error) {
      console.error("Erreur lors de la suppression de l'activité :", error);
      throw new Error(`Erreur lors de la suppression de l'activité : ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  
  // 🇫🇷 Supprime toutes les activités récurrentes d'un même groupe
  // 🇬🇧 Deletes all repeating activities from the same group
  static async deleteActivitiesByRepeatGroupedId(repeatGroupId: ObjectIdString) {
    try {
      const now = new Date(); // Date actuelle

      const activities = await Activity.find({
        repeatGroupId,
        date: { $gt: now } // Ne garder que les activités futures
      });

      if (activities.length === 0) {
        console.warn(`Aucune activité future trouvée pour le repeatGroupId : ${repeatGroupId}`);
        return { success: false, message: "Aucune activité future à supprimer" };
      }

      console.log(`[deleteActivitiesByRepeatGroupedId] Suppression de ${activities.length} activités futures avec repeatGroupId : ${repeatGroupId}`);

      const failures: string[] = [];

      for (const activity of activities) {
        try {
          await this.deleteActivityById((activity._id as Types.ObjectId).toString());
        } catch (err) {
          const errorMsg = `❌ Échec suppression activité ${activity._id} : ${err instanceof Error ? err.message : String(err)}`;
          console.error(errorMsg);
          failures.push(errorMsg);
        }
      }

      if (failures.length > 0) {
        return {
          success: false,
          message: `${failures.length} activité(s) futures n'ont pas pu être supprimées.`,
          errors: failures,
        };
      }

      return {
        success: true,
        message: `${activities.length} activités futures supprimées avec succès.`,
      };

    } catch (error) {
      console.error("Erreur lors de la suppression par repeatGroupId :", error);
      throw new Error(
        `Erreur lors de la suppression groupée : ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  static async isArchived(activityId: ObjectIdString) {
    const activity: ActivityModel = validateExistence(
      await Activity.findById(activityId)
    );

    const hour = 60 * 60 * 1000;
    const minute = 60 * 1000;

    const startDate =
      activity.date.getTime() +
      activity.startTime.hour * hour +
      activity.startTime.minute * minute;
    const endDate =
      startDate +
      (activity.endTime
        ? activity.endTime.hour * hour + activity.endTime.minute * minute
        : startDate + 3 * hour);

    return Date.now() > endDate;
  }
}

export default ActivityManager;
