export const SITE_TITLE = "Ayşenur'un Müsvedde Kağıtları";

// Ana sayfada başlıkların yanında tarih görünmesini istemezsen false yap
export const SHOW_DATE = true;

export interface Category {
  id: string;
  label: string;
  shortDesc: string;
  longDesc?: string;
}

export const CATEGORIES: Category[] = [
  {
    id: 'genel',
    label: 'Genel Denemeler',
    shortDesc: 'Diğer başlıklara sığmayan sosyokültürel notlar ve denemeler.',
  },
  {
    id: 'film-analizleri',
    label: 'Film Analizleri',
    shortDesc: 'Kadraj, ritim, kurgu ve sahne okumaları.',
  },
  {
    id: 'matematik',
    label: 'Matematik Yazıları',
    shortDesc: 'Kavramlar, geometrik yapılar ve ispat notları.',
  },
  {
    id: 'kurtulus',
    label: 'Kurtuluş Metinleri',
    shortDesc: 'Özgürleşme, anlam arayışı ve düşünce üzerine metinler.',
    longDesc:
      'Buraya daha sonra kısa alt başlığın devamı olarak Bertrand Russell alıntısını ve detay paragrafını ekleyebilirsin.',
  },
];
