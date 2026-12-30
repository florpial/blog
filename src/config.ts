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
    shortDesc: 'Anlatı, gösterge, kurgu, kadraj, ve sahne okumaları.',
    longDesc: `Varlık denizi bana doğru yöneldiğinde
    Dalga geldi, hızlıca vurdu bana
    Anlatılar kuyusunda çalıştım bir ömür
    Su ortaya çıktığında tümden aldı götürdü beni`,
    longDescAuthor: "Feridüddin Attar",
    longDescBook: "Bu Soyut Nakış Nedir?",
  },
  {
    id: 'matematik',
    label: 'Matematik Yazıları',
    shortDesc: 'Matematik yazıları!',
  },
  {
    id: 'kurtulus',
    label: 'Kurtuluş Metinleri',
    shortDesc: 'İmgesel irdelemeler aracılığıyla düşüncelerle yüzleşmek.',
    longDesc:
      'Her baskın tutku, baskın bir korku yaratır; tutkunun tatmin edilemeyeceği korkusu. Her baskın korku bir kâbus yaratır; bu kâbuslar bazen açık ve bilinçli bir fanatizm, bazen insanı felç eden bir ürkeklik, bazen de sadece rüyalarda açığa çıkan bilinçsiz ya da bilinçaltı bir dehşet şeklindedir. Tehlikelerle dolu bu dünyada akıl sağlığını korumak isteyen kişi, kendi zihninde bir korku meclisi toplamalı, her korku sırayla diğerleri tarafından saçma olarak oylanmalıdır.',

    longDescAuthor: 'Bertrand Russell',
    longDescBook: 'Mümtaz Şahsiyetlerin Kabusları ve Diğer Öyküler',
  },
];
