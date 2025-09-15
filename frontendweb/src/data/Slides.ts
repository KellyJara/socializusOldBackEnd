// FR SlidesData représente un tableau d'objets, chaque objet décrivant une diapositive avec un identifiant unique (id) (Frame figma 080AEn /Frame 080Cen) ,
// un titre (title) et une description (description) présentant une fonctionnalité de l'application SOCIALIZUS.
// GB SlidesData represents an array of objects, where each object describes a slide with a unique identifier (id),(Frame figma 080AEn /Frame 080Cen)
// a title (title), and a description (description) presenting a feature of the SOCIALIZUS application.
import Image1 from '../../../frontendmobile/src/assets/Images/Concept/RealUsers.jpg';
import Image2 from '../../../frontendmobile/src/assets/Images/Concept/NeverAlone.jpg';
import Image3 from '../../../frontendmobile/src/assets/Images/Concept/LocalsAndInternationals.jpg';
import Image4 from '../../../frontendmobile/src/assets/Images/Concept/PrivateAdress.jpg';
import Image5 from '../../../frontendmobile/src/assets/Images/Concept/CreateActivities.jpg';
import Image6 from '../../../frontendmobile/src/assets/Images/Concept/ComingSoon.jpg';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/Store';

export const SlidesData = () => {
  const { translations } = useSelector((state: RootState) => state.language);

  return [
    {
      id: 1,
      title: translations.JsonConceptScreen.JsonConceptPageOneTitle,
      description: translations.JsonConceptScreen.JsonConceptPageOneDescription,
      image: Image1
    },
    {
      id: 2,
      title: translations.JsonConceptScreen.JsonConceptPageTwoTitle,
      description: translations.JsonConceptScreen.JsonConceptPageTwoDescription,
      image: Image2
    },
    {
      id: 3,
      title: translations.JsonConceptScreen.JsonConceptPageThreeTitle,
      description: translations.JsonConceptScreen.JsonConceptPageThreeDescription,
      image: Image3
    },
    {
      id: 4,
      title: translations.JsonConceptScreen.JsonConceptPageFourTitle,
      description: translations.JsonConceptScreen.JsonConceptPageFourDescription,
      image: Image4
    },
    {
      id: 5,
      title: translations.JsonConceptScreen.JsonConceptPageFiveTitle,
      description: translations.JsonConceptScreen.JsonConceptPageFiveDescription,
      image: Image5
    },
    {
      id: 6,
      title: translations.JsonConceptScreen.JsonConceptPageSixTitle,
      description: translations.JsonConceptScreen.JsonConceptPageSixDescription,
      image: Image6
    }
  ];
};

interface ConceptTranslations {
  JsonConceptPageOneTitle: string;
  JsonConceptPageOneDescription: string;
  JsonConceptPageTwoTitle: string;
  JsonConceptPageTwoDescription: string;
  JsonConceptPageThreeTitle: string;
  JsonConceptPageThreeDescription: string;
  JsonConceptPageFourTitle: string;
  JsonConceptPageFourDescription: string;
  JsonConceptPageFiveTitle: string;
  JsonConceptPageFiveDescription: string;
  JsonConceptPageSixTitle: string;
  JsonConceptPageSixDescription: string;
}

export const CreateSlidesData = (concept: ConceptTranslations) => [
  {
    id: 1,
    title: concept.JsonConceptPageOneTitle,
    description: concept.JsonConceptPageOneDescription,
    image: Image1
  },
  {
    id: 2,
    title: concept.JsonConceptPageTwoTitle,
    description: concept.JsonConceptPageTwoDescription,
    image: Image2
  },
  {
    id: 3,
    title: concept.JsonConceptPageThreeTitle,
    description: concept.JsonConceptPageThreeDescription,
    image: Image3
  },
  {
    id: 4,
    title: concept.JsonConceptPageFourTitle,
    description: concept.JsonConceptPageFourDescription,
    image: Image4
  },
  {
    id: 5,
    title: concept.JsonConceptPageFiveTitle,
    description: concept.JsonConceptPageFiveDescription,
    image: Image5
  },
  {
    id: 6,
    title: concept.JsonConceptPageSixTitle,
    description: concept.JsonConceptPageSixDescription,
    image: Image6
  }
];
