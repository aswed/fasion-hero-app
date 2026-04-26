# FashionHero Growth Base

## Cel

Pierwszy poziom pakietu `Growth Base` powinien zwiększać przychody pośrednio, poprawiając konwersję i retencję sprzedawców:

- daje sprzedawcy lepszą ekspozycję marki,
- zwiększa zaufanie kupujących,
- tworzy kanał powrotu klienta do sklepu,
- daje sprzedawcy podstawowy feedback o skuteczności działań,
- odblokowuje lekkie narzędzia promocyjne bez pełnego modułu reklamowego.

Obecny storefront jest buyer-first i ma tylko podstawowy model sellera:

- seller istnieje w danych i filtrach,
- karta produktu i PDP pokazują nazwę sprzedawcy,
- status `Pro` jest wyliczany pośrednio z `rating >= 4.5`,
- nie ma osobnej strony sklepu,
- nie ma obserwowania sklepu,
- konto nie ma trybu sellerowego,
- nie ma panelu statystyk ani narzędzi promocyjnych.

## Proponowane zmiany

### 1. Lepszy storefront sprzedawcy

Największa luka to brak pełnoprawnej strony sklepu. Dla `Growth Base` warto dodać route:

- `/shops/[slug]`

Taka strona powinna zawierać:

- hero sklepu z logo, coverem, claimem i badge sprzedawcy,
- sekcję `About the seller`,
- liczbę followersów i ocenę,
- wyróżnione produkty,
- wyróżnioną kategorię lub kolekcję,
- sekcję `Why shop this store`,
- prostą belkę promocyjną, np. `Free shipping over 199 zl` albo `New spring drop`.

Minimalny zakres MVP:

- osobny layout sklepu,
- lista produktów tylko jednego sprzedawcy,
- przycisk `Follow store`,
- sekcja `Featured products`,
- sekcja `Store policies`.

### 2. Badge `verified / premium seller`

Obecny badge `Pro` jest ukrytym uproszczeniem. W `Growth Base` badge powinien być jawny i oparty o dane, nie o sam rating.

Propozycja:

- `verified` oznacza zweryfikowanego sprzedawcę,
- `premium` oznacza aktywny pakiet `Growth Base`,
- oba badge powinny mieć osobny styl i opis.

Badge warto pokazać w:

- karcie produktu,
- PDP,
- filtrach/listingu przy aktywnym sellerze,
- headerze storefrontu sprzedawcy.

### 3. Możliwość obserwowania sklepu

To jest kluczowy mechanizm retencyjny dla marketplace.

MVP:

- kupujący może obserwować i odobserwować sklep,
- stan zapisujemy lokalnie (`localStorage`) analogicznie do wishlisty,
- licznik followersów pokazujemy na storefront i PDP,
- w koncie kupującego pojawia się sekcja `Observed stores`.

W następnym kroku można na tym oprzeć:

- feed nowości od obserwowanych sklepów,
- powiadomienia o dropach i promocjach,
- segmentację kampanii CRM.

### 4. Podstawowe statystyki

`Growth Base` nie potrzebuje pełnego BI, ale sprzedawca powinien zobaczyć prosty panel z kilkoma metrykami:

- visits to store,
- product detail views,
- add-to-cart rate,
- orders,
- revenue,
- new followers.

Na obecnym etapie można to wdrożyć jako panel demo/mock:

- `/account/growth`
- dane generowane deterministycznie na bazie `sellerId`
- prosty wykres 7 lub 30 dni
- top 3 products by views

To wystarczy, żeby pokazać wartość płatnego pakietu i przygotować fundament pod `Growth Insights`.

### 5. Podstawowe narzędzia promocyjne

W ramach `Growth Base` nie trzeba jeszcze uruchamiać reklamy CPC. Wystarczy dać sellerowi lekkie narzędzia self-serve:

- ustawienie `store announcement`,
- wskazanie `featured products`,
- wskazanie `featured category`,
- aktywacja wyróżnienia `new drop`,
- krótki tekst promocyjny przy sklepie.

To są tanie w implementacji zmiany, a wyraźnie poprawiają perceived value subskrypcji.

## Zmiany w modelu danych

### `Seller`

Plik bazowy: `src/types/seller.ts`

Warto rozszerzyć model o:

```ts
export interface Seller {
  id: string;
  name: string;
  slug: string;
  description: string;
  logo: string;
  joinedYear: number;
  rating: number;
  coverImage?: string;
  location?: string;
  followersCount: number;
  isVerified: boolean;
  growthPlan: "none" | "base" | "ads" | "insights";
  storefront: {
    headline: string;
    announcement?: string;
    featuredProductIds: string[];
    featuredCollection?: string;
    storePolicies?: string[];
  };
}
```

Plik danych do zmiany: `src/data/sellers.ts`

### Dane statystyk

Nowy plik:

- `src/data/seller-analytics.ts`

Minimalny model:

```ts
export interface SellerAnalyticsSnapshot {
  sellerId: string;
  period: "7d" | "30d";
  visits: number;
  productViews: number;
  addToCartRate: number;
  orders: number;
  revenue: number;
  newFollowers: number;
}
```

### Dane relacji follow

Na start bez backendu:

- `src/components/followed-stores-provider.tsx`
- storage key w `localStorage`

## Zmiany w aplikacji

### Nowe route'y

- `src/app/shops/[slug]/page.tsx`
  Strona sklepu sprzedawcy.
- `src/app/account/growth/page.tsx`
  Panel `Growth Base` dla sprzedawcy.

Opcjonalnie:

- `src/app/account/stores/page.tsx`
  Lista obserwowanych sklepów kupującego.

### Komponenty do dodania

- `src/components/store/storefront-hero.tsx`
- `src/components/store/follow-store-button.tsx`
- `src/components/store/featured-products.tsx`
- `src/components/store/store-analytics-overview.tsx`
- `src/components/store/store-promo-tools.tsx`
- `src/components/store/store-badge.tsx`

### Komponenty do modyfikacji

- `src/components/product-card.tsx`
  Zamiast niejawnego `Pro` pokazywać badge na podstawie `isVerified` i `growthPlan`.
- `src/components/product-info.tsx`
  Link do sklepu powinien prowadzić do `/shops/[slug]`, a obok warto dodać `Follow store`.
- `src/components/collection-view.tsx`
  Aktywny seller na listingu może pokazywać badge, followersów i CTA `Visit store`.
- `src/components/header.tsx`
  Dodać wejście do `Seller Growth` dla kont sellerowych albo skrót do obserwowanych sklepów.
- `src/app/account/page.tsx`
  Rozszerzyć o sekcję `Observed stores` oraz przełącznik/sekcję sellerową.

## Proponowany przebieg wdrożenia

### Etap 1. Fundament danych

- rozszerzyć `Seller`,
- dodać mock danych storefrontu,
- dodać mock danych analytics,
- wprowadzić jawny model badge.

### Etap 2. Buyer-facing value

- dodać stronę `/shops/[slug]`,
- podmienić linki z PDP i listingu na storefront,
- dodać `Follow store`,
- pokazać badge w krytycznych punktach ścieżki zakupowej.

### Etap 3. Seller-facing value

- dodać panel `/account/growth`,
- pokazać podstawowe metryki,
- dodać prosty edytowalny panel promocyjny dla `announcement` i `featured products`.

## Priorytet biznesowy

Jeśli chcemy szybko pokazać wartość `Growth Base`, rekomenduję kolejność:

1. storefront sprzedawcy,
2. follow store,
3. verified/premium badge,
4. podstawowe statystyki,
5. proste promo tools.

Ta kolejność daje najszybciej zauważalny efekt dla obu stron marketplace:

- kupujący bardziej ufa sprzedawcy i częściej wraca do sklepu,
- sprzedawca widzi realną korzyść z pakietu,
- platforma buduje fundament pod `Growth Ads` i `Growth Insights`.

## Najlepsze miejsca integracji w obecnym kodzie

- `src/data/sellers.ts`
  Tu zaczyna się większość zmian modelu.
- `src/components/product-card.tsx`
  Najlepsze miejsce na widoczność badge i szybkie przejście do sklepu.
- `src/components/product-info.tsx`
  Najmocniejszy punkt dla `Follow store` i zaufania do sprzedawcy.
- `src/components/collection-view.tsx`
  Dobre miejsce na seller strip i CTA do storefrontu.
- `src/app/account/page.tsx`
  Naturalny punkt wejścia do funkcji konta buyer/seller.

## Rekomendacja

Najbardziej sensowny zakres MVP dla tego repo to:

- nowy storefront sprzedawcy,
- jawny system badge `verified/premium`,
- obserwowanie sklepu,
- prosty seller dashboard z mock analytics,
- edycja `announcement` i `featured products`.

To jest spójny, niewielki pakiet, który realizuje cały poziom `Growth Base` bez wchodzenia jeszcze w reklamę i zaawansowane insighty.
