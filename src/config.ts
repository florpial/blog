export const SITE_TITLE = "Ayşenur'un Müsvedde Kağıtları";
export const DEFAULT_AUTHOR = 'Ayşenur Yazoğlu';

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
    label: 'Muhtelif',
    shortDesc: 'Henüz kendi kategorisini bulamamış bağımsız yazılar.',
  },
  {
    id: 'anlati',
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
    shortDesc: 'Anlam arayışı ve düşünce üzerine imgesel irdelemeler.',
    longDesc:
      'Buraya daha sonra kısa alt başlığın devamı olarak Bertrand Russell alıntısını ve detay paragrafını ekleyebilirsin.',
  },
];
