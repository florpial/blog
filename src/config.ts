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
    shortDesc: 'Anlatı, kadraj, kurgu ve sahne okumaları.',
  },
  {
    id: 'matematik',
    label: 'Matematik Yazıları',
    shortDesc: 'matmatmat',
  },
  {
    id: 'kurtulus',
    label: 'Kurtuluş Metinleri',
    shortDesc: 'İmgesel irdelemeler aracılığıyla düşüncelerle yüzleşmek.',
    longDesc:
      'Bertrand Russell alıntısını ve korku önlem vb açıklama',
  },
];
