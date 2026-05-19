# **SKU Decision View - fake door**

OPPORTUNITY: Sellerzy domawiają/promują SKU zanim znają wynik po zwrotach, supportcie i rotacji.  
OUTCOME: 300 tys. PLN/mies. z usług platformowych do 2026-11-30.  
TEST: Fake door waliduje płatną intencję.

## **Co budujemy**

W panelu wszystkich sellerów pokazujemy kafelek „SKU Decision View” za 199 PLN/mies. Obietnica: „zobacz, które produkty naprawdę zarabiają po zwrotach, zanim domówisz towar albo kupisz kampanię”. Po kliknięciu seller widzi przykład insightu i dwa CTA. Wyniki oceniamy globalnie oraz w segmentach, bo mały sklep i duży seller mają inną gotowość do płacenia.

## **User flow**

1. Seller widzi kafelek.
2. Klika „zobacz przykład”.
3. Widzi insight, cenę i CTA „poproś o dostęp” oraz „porozmawiaj o pilocie”.
4. System zapisuje zdarzenia.

## **Kryteria akceptacji**

- Kafelek widzą wszyscy sellerzy.
- Widoczna jest cena 199 PLN/mies. i obietnica decyzji SKU.
- Po kliknięciu seller widzi insight.
- Mierzymy: `sku_decision_tile_exposed`, `example_view_click`, `access_request_click`, `pricing_conversation_opt_in`.
- Sukces globalny: 6-10% eksponowanych sellerów klika „zobacz przykład” (`example_view_click / sku_decision_tile_exposed`).
- Sukces konwersji: 1,5-3% eksponowanych sellerów klika „poproś o dostęp” albo zgadza się na rozmowę pricingową (`access_request_click + pricing_conversation_opt_in`) po zobaczeniu ceny.
- Sukces w segmencie średnich i dużych sellerów, np. 4000+ followersów: 10-15% CTR do przykładu oraz 3-5% opt-in do dostępu lub rozmowy.
- Sukces jakościowy: minimum 20-30 jakościowych opt-inów z całej bazy sellerów, żeby mieć materiał do rozmów, segmentacji i decyzji o MVP.
- Kryterium ochronne: eksperyment nie obniża zaangażowania w istniejący dashboard wzrostu i nie powoduje wyraźnej frustracji małych sellerów.

## **Czego NIE budujemy**

- Pełnego widoku cyklu życia SKU.
- Rekomendacji „domów / promuj / przecen / odpuść”.
- Płatności ani automatycznej analizy danych.

## **Przykłady**

Input: Seller klika „zobacz przykład”.  
Rezultat: „Sukienka Lora M: 34 sprzedane, 11 zwrotów, 6 pytań o dopasowanie. Zysk po zwrotach niższy niż w podobnych SKU. Sprawdź przed domówieniem.”
