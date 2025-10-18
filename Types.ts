export interface BooksApiResponse {
  kind: string,
  totalItems: number,
  items: BookItem[],
}

export interface BookItem {
  kind: string,
  id: string,
  etag: string,
  selfLink: string,
  volumeInfo: VolumeInfo,
  saleInfo: SaleInfo,
  accessInfo: AccessInfo,
  units?: number
}

export interface VolumeInfo {
  title: string,
  subtitle?: string,
  authors?: string[],
  publisher?: string,
  publishedDate?: string,
  description?: string,
  industryIdentifiers?: IndustryIdentifier[],
  readingModes: ReadingModes,
  pageCount: number,
  printType: string,
  categories: string[],
  maturityRating: string,
  allowAnonLogging: boolean,
  contentVersion: string,
  panelizationSummary?: PanelizationSummary,
  imageLinks: ImageLinks,
  language: string,
  previewLink: string,
  infoLink: string,
  canonicalVolumeLink: string,
  averageRating?: number,
  ratingsCount?: number,
}

export interface IndustryIdentifier {
  type: string,
  identifier: string,
}

export interface ReadingModes {
  text: boolean,
  image: boolean,
}

export interface PanelizationSummary {
  containsEpubBubbles: boolean,
  containsImageBubbles: boolean,
}

export interface ImageLinks {
  smallThumbnail: string,
  thumbnail: string,
}

export interface SaleInfo {
  country: string,
  saleability: string,
  isEbook: boolean,
  listPrice?: {
    amount: number,
    currencyCode: string
  },
  retailPrice?: {
    amount: number,
    currencyCode: string
  },
  buyLink?: string,
  offers?: offers[]
}

export interface AccessInfo {
  country: string,
  viewability: string,
  embeddable: boolean,
  publicDomain: boolean,
  textToSpeechPermission: string,
  epub: {
    isAvailable: boolean,
    acsTokenLink?: string
  },
  pdf: {
    isAvailable: boolean,
    acsTokenLink?: string,
  },
  webReaderLink: string,
  accessViewStatus: string,
  quoteSharingAllowed: boolean,
}
interface offers {
    finskyOfferType: number,
    listPrice: {
        amountInMicros: number,
        currencyCode: string
    },
    retailPrice: {
        amountInMicros: number,
        currencyCode: string
    }

}

export type categories = "Todas las categorías" | "Fiction" | "Technology & Engineering" | "Language Arts & Disciplines" | "Computers" | "Nature" | "Biography & Autobiography" | "Science" | "Literary Collections" | "History" | "Religion" | "Drama" | "Art"
export type options = "Por defecto" | "Precio: Menor a Mayor" | "Precio: Mayor a Menor" | "Nombre: A-Z" | "Nombre: Z-A"