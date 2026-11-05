(() => {
  "use strict";

  const STORAGE_KEY = "mw-site-language-v1";
  const LANGS = ["en", "pl", "uk", "ru", "es"];

  const PL = {
    "Jobs in Poland | Industrial, Technical & Transport Jobs": "Praca w Polsce | Przemysł, technika i transport",
    "Skip to jobs": "Przejdź do ofert pracy",
    "DIRECT RECRUITMENT · POLAND": "BEZPOŚREDNIA REKRUTACJA · POLSKA",
    "Menu": "Menu",
    "Jobs": "Oferty pracy",
    "How it works": "Jak to działa",
    "Visa information": "Informacje wizowe",
    "Job updates": "Aktualne oferty",
    "Contact": "Kontakt",
    "Quick Apply": "Szybka aplikacja",
    "DIRECT RECRUITMENT": "BEZPOŚREDNIA REKRUTACJA",
    "JOBS IN POLAND · HUMAN RECRUITER CONTACT": "PRACA W POLSCE · KONTAKT Z REKRUTEREM",
    "Connecting skilled people with trusted jobs in Poland.": "Łączymy wykwalifikowanych pracowników ze sprawdzoną pracą w Polsce.",
    "International recruiter support for welders, metalworkers, production specialists and drivers. Choose the right role, save your details once and review one clear WhatsApp application before sending.": "Międzynarodowe wsparcie rekrutacyjne dla spawaczy, pracowników obróbki metalu, specjalistów produkcji i kierowców. Wybierz stanowisko, zapisz dane i sprawdź czytelną aplikację przed wysłaniem jej przez WhatsApp.",
    "View Jobs": "Zobacz oferty",
    "Ask Job AI": "Zapytaj AI o pracę",
    "💰 Stable salary": "💰 Stabilne wynagrodzenie",
    "📄 Contract + ZUS": "📄 Umowa + ZUS",
    "🏠 Accommodation provided": "🏠 Zapewnione zakwaterowanie",
    "✅ TRC & document support": "✅ Pomoc z kartą pobytu i dokumentami",
    "🤝 Reliable employer · Friendly coordinators": "🤝 Rzetelny pracodawca · Pomocni koordynatorzy",
    "Benefits and support are confirmed for each vacancy and depend on candidate eligibility and final employment conditions.": "Świadczenia i zakres wsparcia są potwierdzane osobno dla każdej oferty i zależą od kwalifikacji kandydata oraz ostatecznych warunków zatrudnienia.",
    "International Recruiter": "Rekruter międzynarodowy",
    "QUICK JOB MATCH": "SZYBKIE DOPASOWANIE OFERTY",
    "Find the right job with AI": "Znajdź odpowiednią pracę z pomocą AI",
    "Answer a few simple questions. No popup and nothing is sent automatically.": "Odpowiedz na kilka prostych pytań. Nic nie jest wysyłane automatycznie.",
    "Choose a category": "Wybierz kategorię",
    "Tap the job type that matches your experience.": "Wybierz rodzaj pracy odpowiadający Twojemu doświadczeniu.",
    "Complete details once": "Uzupełnij dane jeden raz",
    "Save your application profile on this device only when you choose to.": "Zapisz profil aplikacyjny na tym urządzeniu tylko wtedy, gdy samodzielnie wybierzesz tę opcję.",
    "Review and send": "Sprawdź i wyślij",
    "Nothing is sent until you press Send inside WhatsApp.": "Nic nie zostanie wysłane, dopóki nie naciśniesz przycisku Wyślij w WhatsApp.",
    "Choose a job category": "Wybierz kategorię pracy",
    "Choose one of the three job categories below to compare the experience and skills required for each role. Salary, location, working hours and current conditions are shared in the related social-media vacancy post and confirmed by the recruiter.": "Wybierz jedną z trzech kategorii stanowisk poniżej, aby porównać wymagane doświadczenie i umiejętności. Wynagrodzenie, miejscowość, godziny pracy i aktualne warunki są podawane w odpowiednim ogłoszeniu i potwierdzane przez rekrutera.",
    "Important visa information": "Ważne informacje wizowe",
    "Recruitment support and employer documents can assist an application, but they do not create a right to a visa or entry.": "Wsparcie rekrutacyjne i dokumenty pracodawcy mogą pomóc w złożeniu wniosku, ale nie dają prawa do otrzymania wizy ani wjazdu.",
    "Decision by the Polish consul": "Decyzja polskiego konsula",
    "Only the competent Polish consular authority processes and decides a visa application. This website, recruiter and employer cannot guarantee a visa, appointment, entry or residence decision.": "Wyłącznie właściwy polski organ konsularny rozpatruje wniosek wizowy i podejmuje decyzję. Ta strona, rekruter ani pracodawca nie mogą zagwarantować wizy, terminu wizyty, wjazdu ani decyzji pobytowej.",
    "Employer-side documents": "Dokumenty po stronie pracodawcy",
    "For a confirmed vacancy, the responsible employer may provide the applicable employer-side documents, such as a work permit and support letter. Their existence does not guarantee a visa.": "Dla potwierdzonej oferty właściwy pracodawca może zapewnić wymagane dokumenty, takie jak zezwolenie na pracę i pismo wspierające. Ich posiadanie nie gwarantuje otrzymania wizy.",
    "Candidate responsibility": "Odpowiedzialność kandydata",
    "The applicant must provide complete and truthful information, use valid documents, follow the correct embassy or consulate instructions and attend any required appointment or interview.": "Kandydat musi podać kompletne i prawdziwe informacje, posługiwać się ważnymi dokumentami, stosować się do instrukcji ambasady lub konsulatu oraz stawić się na wymaganej wizycie lub rozmowie.",
    "I may provide practical support with organising the visa application and explaining required documents. This is administrative assistance only, not a consular decision, legal representation or visa guarantee. Read the": "Mogę udzielić praktycznej pomocy w organizacji wniosku wizowego i wyjaśnieniu wymaganych dokumentów. Jest to wyłącznie pomoc administracyjna, a nie decyzja konsularna, reprezentacja prawna ani gwarancja wizy. Przeczytaj",
    "full Legal Notice": "pełną Informację prawną",
    "Follow job updates": "Śledź aktualne oferty pracy",
    "Join voluntarily for new vacancies and recruitment updates. This website does not send automatic messages.": "Dołącz dobrowolnie, aby otrzymywać nowe oferty i aktualności rekrutacyjne. Strona nie wysyła automatycznych wiadomości.",
    "WhatsApp Job Group": "Grupa ofert pracy WhatsApp",
    "Facebook Job Group": "Grupa ofert pracy na Facebooku",
    "Direct WhatsApp": "Bezpośredni WhatsApp",
    "International Recruiter · Industrial, Technical & Transport Jobs": "Rekruter międzynarodowy · Praca w przemyśle, technice i transporcie",
    "Contact me directly with your profession, experience and current location. If your profile matches a current vacancy, the recruitment team may contact you with the next steps.": "Skontaktuj się ze mną bezpośrednio, podając zawód, doświadczenie i aktualną lokalizację. Jeśli Twój profil odpowiada dostępnej ofercie, zespół rekrutacyjny może przekazać Ci kolejne kroki.",
    "This is a recruitment contact website. It is not an embassy, consulate, government office or guarantee of employment, work permit, visa or entry.": "Jest to strona kontaktowa dotycząca rekrutacji. Nie jest ambasadą, konsulatem ani urzędem i nie gwarantuje zatrudnienia, zezwolenia na pracę, wizy ani wjazdu.",
    "Contact Priyantha": "Skontaktuj się z Priyanthą",
    "MetalWork Jobs in Poland": "MetalWork — praca w Polsce",
    "Explore industrial, technical, production and transport jobs in Poland. Choose a suitable role and apply directly through WhatsApp with recruiter Priyantha.": "Poznaj oferty pracy przemysłowej, technicznej, produkcyjnej i transportowej w Polsce. Wybierz odpowiednie stanowisko i aplikuj bezpośrednio przez WhatsApp z rekruterem Priyanthą.",
    "Direct Recruitment Jobs in Poland": "Bezpośrednia rekrutacja do pracy w Polsce",
    "Industrial, technical, production and transport jobs across Poland. View jobs, apply on WhatsApp and join the Facebook job group for updates.": "Oferty pracy przemysłowej, technicznej, produkcyjnej i transportowej w całej Polsce. Zobacz oferty, aplikuj przez WhatsApp i dołącz do grupy na Facebooku.",
    "Direct recruitment jobs in Poland social preview with ACC SERVICE recruitment contact and Facebook group button": "Podgląd bezpośredniej rekrutacji do pracy w Polsce z rekruterem ACC SERVICE Priyanthą i przyciskiem grupy na Facebooku",
    "Candidate-initiated recruitment contact website. Job availability, responsible employer identity and final employment conditions are confirmed separately for each vacancy. This website is not an embassy, consulate or government service.": "Strona kontaktowa rekrutacji inicjowanej przez kandydata. Dostępność pracy, tożsamość właściwego pracodawcy i ostateczne warunki zatrudnienia są potwierdzane osobno dla każdej oferty. Strona nie jest ambasadą, konsulatem ani usługą administracji publicznej.",
    "© 2026 Priyantha Harispaththuwa Tennege. All rights reserved. Third-party names, logos and trademarks remain the property of their respective owners.": "© 2026 Priyantha Harispaththuwa Tennege. Wszelkie prawa zastrzeżone. Nazwy, logotypy i znaki towarowe osób trzecich pozostają własnością ich odpowiednich właścicieli.",
    "No advertising cookies": "Bez reklamowych plików cookie",
    "No automatic hiring decisions": "Bez automatycznych decyzji rekrutacyjnych",
    "No server-side application database": "Bez serwerowej bazy aplikacji",
    "Candidate Privacy": "Prywatność kandydatów",
    "EU Recruitment Data": "Dane rekrutacyjne w UE",
    "Cookies & Device Storage": "Pliki cookie i pamięć urządzenia",
    "Copyright & Trademarks": "Prawa autorskie i znaki towarowe",
    "Legal Notice": "Informacja prawna",
    "WhatsApp Group Rules": "Zasady grupy WhatsApp",
    "Accessibility": "Dostępność",
    "Home": "Strona główna",
    "Apply": "Aplikuj",
    "Your browser can suggest saved name, email and address details. You can also use device location to fill only your current city and country.": "Przeglądarka może podpowiedzieć zapisane imię i nazwisko, adres e-mail oraz dane adresowe. Możesz też użyć lokalizacji urządzenia, aby uzupełnić wyłącznie aktualne miasto i kraj.",
    "Full name *": "Imię i nazwisko *",
    "Email address *": "Adres e-mail *",
    "Current country *": "Aktualny kraj *",
    "Current city *": "Aktualne miasto *",
    "Use my device location": "Użyj lokalizacji urządzenia",
    "Optional. Your browser will ask permission. Only city and country are filled.": "Opcjonalne. Przeglądarka poprosi o zgodę. Uzupełnione zostaną tylko miasto i kraj.",
    "Selected job *": "Wybrane stanowisko *",
    "Relevant experience *": "Doświadczenie zawodowe *",
    "Choose experience": "Wybierz doświadczenie",
    "No experience": "Brak doświadczenia",
    "Less than 1 year": "Mniej niż 1 rok",
    "1–2 years": "1–2 lata",
    "3–5 years": "3–5 lat",
    "More than 5 years": "Ponad 5 lat",
    "Languages you speak *": "Języki, którymi się posługujesz *",
    "English": "Angielski",
    "Polish": "Polski",
    "Russian": "Rosyjski",
    "Do not send sensitive documents in the first message.": "Nie wysyłaj poufnych dokumentów w pierwszej wiadomości.",
    "Passport, ID, residence, visa, medical, banking and criminal-record documents should only be shared later through a confirmed secure process.": "Paszport, dokument tożsamości, dokumenty pobytowe, wizowe, medyczne, bankowe i zaświadczenia o niekaralności przekazuj dopiero później, w potwierdzonym bezpiecznym procesie.",
    "I request contact about the selected job and confirm that I have read the": "Proszę o kontakt w sprawie wybranej pracy i potwierdzam, że zapoznałem(-am) się z",
    "Candidate Privacy Notice": "Informacją o prywatności kandydatów",
    "and": "oraz",
    "EU Recruitment Data Notice": "Informacją o danych rekrutacyjnych w UE",
    "Save my application details on this device for faster autofill next time. I can remove them at any time.": "Zapisz dane aplikacyjne na tym urządzeniu, aby szybciej uzupełnić formularz następnym razem. Mogę je usunąć w dowolnym momencie.",
    "Prepare WhatsApp Application": "Przygotuj aplikację do WhatsApp",
    "Nothing is sent automatically. You decide whether to send the prepared message in WhatsApp.": "Nic nie jest wysyłane automatycznie. To Ty decydujesz, czy wysłać przygotowaną wiadomość w WhatsApp.",
    "Review your application": "Sprawdź swoją aplikację",
    "Check the prepared message below before opening WhatsApp. Nothing is sent automatically, and you may still edit the message inside WhatsApp.": "Sprawdź przygotowaną wiadomość przed otwarciem WhatsApp. Nic nie zostanie wysłane automatycznie, a wiadomość nadal możesz edytować w WhatsApp.",
    "WhatsApp message preview": "Podgląd wiadomości WhatsApp",
    "Review your selected job, name, location, experience and languages before continuing.": "Przed kontynuowaniem sprawdź stanowisko, imię i nazwisko, lokalizację, doświadczenie i języki.",
    "Open WhatsApp": "Otwórz WhatsApp",
    "View more jobs": "Zobacz więcej ofert",
    "Welcome back": "Witaj ponownie",
    "Your saved details are ready on this device. Choose a job, review the prepared message and continue on WhatsApp. You may also contact Mr. Priyantha directly.": "Twoje zapisane dane są gotowe na tym urządzeniu. Wybierz pracę, sprawdź wiadomość i przejdź do WhatsApp. Możesz też skontaktować się bezpośrednio z panem Priyanthą.",
    "Choose a job": "Wybierz pracę",
    "Direct contact": "Kontakt bezpośredni",
    "Update details": "Zaktualizuj dane",
    "Forget details": "Usuń zapisane dane",
    "Chat with Recruitment AI": "Czat z asystentem rekrutacyjnym AI",
    "Chat language": "Język czatu",
    "Chat message": "Wiadomość na czacie",
    "Send message": "Wyślij wiadomość",
    "Close chat": "Zamknij czat",
    "Recruitment support": "Wsparcie rekrutacyjne",
    "Choose language": "Wybierz język",
    "Site language": "Język strony",
    "Privacy and safety summary": "Podsumowanie prywatności i bezpieczeństwa",
    "Legal and information links": "Linki prawne i informacyjne",
    "How this website prepares WhatsApp applications, stores optional details on your device and handles recruitment enquiries.": "Jak strona przygotowuje aplikacje WhatsApp, zapisuje opcjonalne dane na urządzeniu i obsługuje zapytania rekrutacyjne.",
    "Go to home": "Przejdź do strony głównej",
    "Go to homepage": "Przejdź do strony głównej",
    "Switch theme": "Zmień motyw",
    "Employment support highlights": "Najważniejsze informacje o wsparciu zatrudnienia",
    "Rotating Earth with 20 Asian and African country flags": "Obracająca się Ziemia z flagami 20 krajów Azji i Afryki",
    "Job categories": "Kategorie stanowisk",
    "Contact on WhatsApp": "Kontakt przez WhatsApp",
    "Enter your full name": "Wpisz imię i nazwisko",
    "name@example.com": "name@example.com",
    "Country": "Kraj",
    "City": "Miasto",
    "Prepared WhatsApp application message": "Przygotowana wiadomość aplikacyjna WhatsApp",
    "Type your question…": "Wpisz pytanie…",
    "Information about local browser storage used for theme preference and the optional one-time application profile.": "Informacje o pamięci lokalnej przeglądarki używanej do zapisu motywu i opcjonalnego jednorazowego profilu aplikacyjnego.",
    "Read the job group rules and join voluntarily.": "Przeczytaj zasady grupy ofert pracy i dołącz dobrowolnie.",
    "Need help finding the right job?": "Potrzebujesz pomocy w znalezieniu odpowiedniej pracy?",
    "Chat with our Recruitment AI. Mr Priyantha, your dedicated human recruiter, will guide and support you every step of the way.": "Porozmawiaj z naszym asystentem rekrutacyjnym AI. Pan Priyantha, Twój dedykowany rekruter, będzie wspierać Cię na każdym etapie.",
    "Start Chat": "Rozpocznij czat",
    "Maybe Later": "Może później",
    "Online · Professional job support": "Online · Profesjonalne wsparcie rekrutacyjne",
    "Do not enter passport, ID, visa or banking details here.": "Nie wpisuj tutaj danych paszportu, dowodu, wizy ani danych bankowych.",
    "All": "Wszystkie",
    "All Jobs": "Wszystkie oferty",
    "Welding": "Spawanie",
    "Bus Driver": "Kierowca autobusu",
    "Locksmith / Grinder": "Ślusarz / szlifierz",
    "Metalwork": "Obróbka metalu",
    "Production Worker": "Pracownik produkcji",
    "Production": "Produkcja",
    "Painter": "Lakiernik",
    "Painting": "Lakierowanie",
    "Electrician": "Elektryk",
    "Electrical": "Elektryka",
    "Other Jobs": "Inne stanowiska",
    "Profile matching": "Dopasowanie profilu",
    "If your qualifications match a current vacancy, our recruitment team may contact you to discuss the next step and further job details.": "Jeśli Twoje kwalifikacje odpowiadają aktualnej ofercie, zespół rekrutacyjny może skontaktować się z Tobą, aby omówić kolejne kroki i szczegóły pracy.",
    "Typical work": "Typowe obowiązki",
    "Experience & suitability": "Doświadczenie i dopasowanie",
    "No jobs are currently listed in this category.": "W tej kategorii nie ma obecnie ofert.",
    "Select a job": "Wybierz stanowisko",
    "Select at least one language: EN, PL or RU.": "Wybierz co najmniej jeden język: EN, PL lub RU.",
    "Location could not be detected. Enter city and country manually.": "Nie udało się ustalić lokalizacji. Wpisz miasto i kraj ręcznie.",
    "Location permission was not allowed. Enter city and country manually.": "Nie udzielono zgody na lokalizację. Wpisz miasto i kraj ręcznie.",
    "Your device could not determine its location. Try again or enter it manually.": "Urządzenie nie mogło ustalić lokalizacji. Spróbuj ponownie lub wpisz ją ręcznie.",
    "Location request timed out. Try again or enter it manually.": "Upłynął czas oczekiwania na lokalizację. Spróbuj ponownie lub wpisz ją ręcznie.",
    "Location is not supported in this browser. Enter city and country manually.": "Ta przeglądarka nie obsługuje lokalizacji. Wpisz miasto i kraj ręcznie.",
    "Requesting location permission…": "Prośba o zgodę na lokalizację…",
    "Finding your city and country…": "Ustalanie miasta i kraju…",
    "We found your device position but could not identify the city. Enter city and country manually.": "Ustaliliśmy położenie urządzenia, ale nie rozpoznaliśmy miasta. Wpisz miasto i kraj ręcznie.",
    "Switch to light theme": "Przełącz na jasny motyw",
    "Switch to dark theme": "Przełącz na ciemny motyw",
    "Open menu": "Otwórz menu",
    "Close menu": "Zamknij menu",
    "Close": "Zamknij",
    "Page link copied. Share it only with relevant people or groups.": "Link do strony został skopiowany. Udostępniaj go tylko odpowiednim osobom lub grupom.",
    "Copy the page address from your browser to share it.": "Aby udostępnić stronę, skopiuj jej adres z przeglądarki.",
    "Sharing was not completed.": "Nie udało się udostępnić strony.",
    "Protected content — copying, saving and source shortcuts are disabled.": "Treść chroniona — skróty kopiowania, zapisywania i podglądu źródła są wyłączone.",

    "Page not found": "Nie znaleziono strony",
    "The requested page is unavailable.": "Żądana strona jest niedostępna.",
    "← Go to jobs": "← Przejdź do ofert",
    "← Back to jobs": "← Wróć do ofert",
    "← Back to job updates": "← Wróć do aktualnych ofert",

    "ACCESSIBILITY": "DOSTĘPNOŚĆ",
    "Accessibility information for the mobile-first recruitment contact website.": "Informacje o dostępności mobilnej strony kontaktowej dotyczącej rekrutacji.",
    "Accessibility approach": "Podejście do dostępności",
    "The website uses large tap targets, readable text, clear labels, keyboard-accessible controls, visible focus states and responsive layouts designed for phones, tablets and desktop computers.": "Strona wykorzystuje duże pola dotykowe, czytelny tekst, jasne etykiety, elementy dostępne z klawiatury, widoczne oznaczenie fokusu oraz responsywny układ dla telefonów, tabletów i komputerów.",
    "Reduced motion": "Ograniczenie animacji",
    "If your device requests reduced motion, the rotating flag animation stops.": "Jeśli urządzenie ma włączone ograniczenie ruchu, animacja obracających się flag zostaje zatrzymana.",
    "Assistance": "Pomoc",
    "If you cannot use a form or access job information, contact Priyantha directly through WhatsApp or email. Alternative formats can be provided where reasonably possible.": "Jeśli nie możesz skorzystać z formularza lub informacji o pracy, skontaktuj się bezpośrednio z Priyanthą przez WhatsApp lub e-mail. W miarę możliwości można zapewnić alternatywny format.",

    "Device Storage Notice": "Informacja o pamięci urządzenia",
    "COOKIES & DEVICE STORAGE": "PLIKI COOKIE I PAMIĘĆ URZĄDZENIA",
    "Cookies & Device Storage Notice": "Informacja o plikach cookie i pamięci urządzenia",
    "Information about cookies, theme preferences and optional local application-profile storage.": "Informacje o plikach cookie, ustawieniach motywu i opcjonalnym lokalnym zapisie profilu aplikacyjnego.",
    "No advertising or behavioural tracking": "Brak reklamowego i behawioralnego śledzenia",
    "This version does not use advertising pixels, behavioural profiling, third-party marketing cookies or analytics cookies. It does not load Meta Pixel, Google Analytics or similar tracking tools.": "Ta wersja nie używa pikseli reklamowych, profilowania behawioralnego, zewnętrznych marketingowych plików cookie ani analitycznych plików cookie. Nie ładuje Meta Pixel, Google Analytics ani podobnych narzędzi śledzących.",
    "Why no marketing-cookie banner is shown": "Dlaczego nie wyświetlamy banera marketingowych plików cookie",
    "Because this build does not set non-essential advertising or analytics cookies, it does not display a marketing-consent banner. If non-essential tracking is added later, it must remain disabled until the visitor makes a valid choice, with a reject option as easy to use as accept.": "Ponieważ ta wersja nie zapisuje opcjonalnych reklamowych ani analitycznych plików cookie, nie wyświetla banera zgody marketingowej. Jeżeli takie śledzenie zostanie dodane, musi pozostać wyłączone do czasu ważnego wyboru użytkownika, a odrzucenie musi być równie proste jak akceptacja.",
    "Theme preference": "Preferencja motywu",
    "The site may store your light or dark appearance preference locally so that the same theme can be restored. This is a functional preference, not advertising profiling.": "Strona może lokalnie zapisać wybór jasnego lub ciemnego motywu, aby przywrócić go przy kolejnej wizycie. Jest to ustawienie funkcjonalne, a nie profilowanie reklamowe.",
    "Browser autofill and optional application-profile memory": "Autouzupełnianie przeglądarki i opcjonalna pamięć profilu",
    "Standard browser autofill may suggest details that you previously saved in your browser, such as your name, email and location. Separately, if you actively select “Save my application details on this device”, this website stores the application profile in local storage for faster completion next time. This is optional, is not transmitted to the website server and can be removed with the forget option or browser settings.": "Standardowe autouzupełnianie może zaproponować dane wcześniej zapisane w przeglądarce, takie jak imię i nazwisko, e-mail i lokalizacja. Jeśli samodzielnie wybierzesz opcję „Zapisz dane aplikacyjne na tym urządzeniu”, strona zapisze profil w pamięci lokalnej, aby przyspieszyć kolejne wypełnienie. Jest to opcjonalne, dane nie są przesyłane na serwer i można je usunąć na stronie lub w ustawieniach przeglądarki.",
    "Local storage is not a secure vault": "Pamięć lokalna nie jest bezpiecznym sejfem",
    "Do not save details on a shared device and never store passports, IDs, visas, medical documents or banking information in this feature. Clearing browser data, private-browsing rules or device settings may remove the saved profile.": "Nie zapisuj danych na współdzielonym urządzeniu i nigdy nie przechowuj w tej funkcji paszportów, dokumentów tożsamości, wiz, dokumentów medycznych ani bankowych. Wyczyszczenie danych przeglądarki, tryb prywatny lub ustawienia urządzenia mogą usunąć profil.",
    "External services": "Usługi zewnętrzne",
    "When you open WhatsApp, Facebook, LinkedIn, Instagram, YouTube or another external service, that provider may use its own cookies or device identifiers under its own policies. This website does not control those external services.": "Po otwarciu WhatsApp, Facebooka, LinkedIn, Instagrama, YouTube lub innej usługi zewnętrznej jej dostawca może używać własnych plików cookie lub identyfikatorów urządzenia zgodnie ze swoją polityką. Ta strona nie kontroluje tych usług.",

    "Copyright & Trademark Notice | MetalWork Jobs": "Prawa autorskie i znaki towarowe | MetalWork Jobs",
    "COPYRIGHT & TRADEMARKS": "PRAWA AUTORSKIE I ZNAKI TOWAROWE",
    "Copyright & Trademark Notice": "Informacja o prawach autorskich i znakach towarowych",
    "Ownership, permitted sharing and third-party rights relating to this website.": "Własność, dozwolone udostępnianie i prawa osób trzecich dotyczące tej strony.",
    "Website content": "Treści strony",
    "Unless otherwise stated, the original website text, layout, graphics, interface design and locally created code are protected by applicable copyright law. © 2026 Priyantha Harispaththuwa Tennege. All rights reserved.": "O ile nie wskazano inaczej, oryginalne teksty, układ, grafiki, projekt interfejsu i kod utworzony dla tej strony są chronione właściwymi przepisami prawa autorskiego. © 2026 Priyantha Harispaththuwa Tennege. Wszelkie prawa zastrzeżone.",
    "Permitted use": "Dozwolone korzystanie",
    "You may open the website, share its public link and send an individual job link or screenshot for legitimate personal recruitment purposes. You may not copy, republish, sell, scrape, mirror or redistribute substantial parts of the website or present the design as your own without written permission.": "Możesz otwierać stronę, udostępniać jej publiczny link oraz wysłać link do konkretnej oferty lub zrzut ekranu w uzasadnionym osobistym celu rekrutacyjnym. Bez pisemnej zgody nie wolno kopiować, ponownie publikować, sprzedawać, automatycznie pobierać, powielać ani rozpowszechniać znacznych części strony ani przedstawiać jej projektu jako własnego.",
    "Job information": "Informacje o pracy",
    "Job titles, general employment facts and public legal information may not be owned exclusively by this website. Vacancy availability and conditions must always be confirmed with the responsible employer or authorised recruitment provider.": "Nazwy stanowisk, ogólne informacje o zatrudnieniu i publiczne informacje prawne nie muszą stanowić wyłącznej własności tej strony. Dostępność i warunki oferty należy zawsze potwierdzić u właściwego pracodawcy lub upoważnionego podmiotu rekrutacyjnego.",
    "Third-party logos and trademarks": "Logotypy i znaki towarowe osób trzecich",
    "Names, logos and trademarks belonging to ACC SERVICE, WhatsApp, Facebook, Instagram, YouTube, LinkedIn, Apple, Microsoft, Google or other organisations remain the property of their respective owners. Their appearance does not transfer ownership to this website and does not imply endorsement unless expressly stated by the relevant rights holder.": "Nazwy, logotypy i znaki towarowe należące do ACC SERVICE, WhatsApp, Facebooka, Instagrama, YouTube, LinkedIn, Apple, Microsoft, Google lub innych organizacji pozostają własnością ich odpowiednich właścicieli. Ich obecność nie przenosi praw na tę stronę i nie oznacza poparcia, chyba że właściwy właściciel praw wyraźnie to potwierdził.",
    "Profile artwork": "Grafika profilowa",
    "The ACC SERVICE branding identifies the recruitment contact website. Company details and recruitment responsibilities should be verified before applying.": "Oznaczenie ACC SERVICE widoczne na grafice profilu rekrutera pozostaje częścią obrazu dostarczonego przez użytkownika. Prawa do znaków towarowych pozostają przy właściwym właścicielu. Sama obecność oznaczenia na obrazie nie oznacza, że ta strona kontaktowa jest oficjalną stroną firmy.",
    "Copyright or trademark concerns": "Zastrzeżenia dotyczące praw autorskich lub znaków",
    "To report a good-faith copyright or trademark concern, contact": "Aby w dobrej wierze zgłosić zastrzeżenie dotyczące praw autorskich lub znaku towarowego, skontaktuj się pod adresem",
    "and identify the protected work, the page concerned and your authority to act. Valid concerns will be reviewed promptly.": "i wskaż chroniony utwór, właściwą stronę oraz podstawę swojego umocowania. Uzasadnione zgłoszenia zostaną niezwłocznie rozpatrzone.",
    "No security guarantee from copy blocking": "Blokada kopiowania nie gwarantuje bezpieczeństwa",
    "Interface restrictions such as disabled text selection or right-click discourage casual copying only. They do not create new legal rights, prevent screenshots or replace ordinary copyright enforcement.": "Ograniczenia interfejsu, takie jak wyłączone zaznaczanie tekstu lub menu prawego przycisku, jedynie utrudniają przypadkowe kopiowanie. Nie tworzą nowych praw, nie uniemożliwiają zrzutów ekranu i nie zastępują zwykłego dochodzenia praw autorskich.",

    "Safety & Authenticity | MetalWork Jobs": "Bezpieczeństwo i autentyczność | MetalWork Jobs",
    "Safety & Authenticity": "Bezpieczeństwo i autentyczność",
    "How this page reduces confusion, protects candidates and keeps communication user-controlled.": "Jak ta strona ogranicza nieporozumienia, chroni kandydatów i pozostawia kontrolę komunikacji użytkownikowi.",
    "Who manages this page": "Kto zarządza stroną",
    "This recruitment contact page is managed by": "Ta strona kontaktowa dotycząca rekrutacji jest zarządzana przez",
    ". ACC SERVICE branding is used for recruitment contact. This page is not an embassy, consulate, government office or visa decision authority.": ". Oznaczenie ACC SERVICE widoczne na obrazie profilu identyfikuje kontekst zawodowy. Strona nie jest ambasadą, konsulatem, urzędem, organem wizowym ani oficjalną stroną firmy, chyba że dana firma osobno potwierdzi taki status.",
    "What the website does": "Co robi strona",
    "Shows job categories and short suitability requirements.": "Pokazuje kategorie pracy i krótkie wymagania dotyczące dopasowania.",
    "Prepares a WhatsApp enquiry only after the visitor chooses a job and completes the form.": "Przygotowuje zapytanie do WhatsApp dopiero po wybraniu pracy i wypełnieniu formularza.",
    "Stores optional saved details only in the visitor’s browser on that device.": "Przechowuje opcjonalnie zapisane dane wyłącznie w przeglądarce użytkownika na tym urządzeniu.",
    "Provides links to selected social channels and a voluntary WhatsApp group.": "Udostępnia linki do wybranych kanałów społecznościowych i dobrowolnej grupy WhatsApp.",
    "What the website does not do": "Czego strona nie robi",
    "It does not automatically send messages or add anyone to a group.": "Nie wysyła automatycznie wiadomości ani nie dodaje nikogo do grupy.",
    "It does not collect payments, upload documents or operate a candidate database.": "Nie pobiera opłat, nie przesyła dokumentów i nie prowadzi bazy kandydatów.",
    "It does not guarantee employment, employer documents, accommodation, appointments, visas, entry or residence.": "Nie gwarantuje zatrudnienia, dokumentów pracodawcy, zakwaterowania, terminów wizyt, wiz, wjazdu ani pobytu.",
    "It does not make consular, governmental or final hiring decisions.": "Nie podejmuje decyzji konsularnych, urzędowych ani ostatecznych decyzji o zatrudnieniu.",
    "Verify before relying on an offer": "Sprawdź ofertę przed podjęciem decyzji",
    "Before proceeding, confirm the responsible employer, workplace, contract type, pay, working time, accommodation terms, required documents and who will process your personal data. Do not send passports, identity documents, residence cards, visas, medical records, banking details or criminal-record documents in public groups or in the first unverified message.": "Przed podjęciem dalszych kroków potwierdź właściwego pracodawcę, miejsce pracy, rodzaj umowy, wynagrodzenie, czas pracy, warunki zakwaterowania, wymagane dokumenty i administratora danych. Nie wysyłaj paszportów, dokumentów tożsamości, kart pobytu, wiz, dokumentacji medycznej, danych bankowych ani zaświadczeń o niekaralności w grupach publicznych lub w pierwszej niezweryfikowanej wiadomości.",
    "Report incorrect or suspicious information": "Zgłoś nieprawidłowe lub podejrzane informacje",
    "Email": "E-mail",
    ". Include the page, job title and what appears incorrect. Genuine correction and safety reports should be reviewed promptly.": ". Wskaż stronę, nazwę stanowiska i element, który wydaje się nieprawidłowy. Rzetelne zgłoszenia poprawek i bezpieczeństwa powinny zostać szybko rozpatrzone.",
    "Platform sharing": "Udostępnianie na platformach",
    "No website can be made completely immune to reports or platform restrictions. Sharing should remain relevant, truthful and non-repetitive. Do not use automation, misleading headlines, shortened links, guaranteed-job claims or guaranteed-visa claims.": "Żadna strona nie jest całkowicie odporna na zgłoszenia lub ograniczenia platform. Udostępniane treści powinny być rzeczowe, prawdziwe i niepowtarzane. Nie używaj automatyzacji, mylących nagłówków, skróconych linków ani obietnic gwarantowanej pracy lub wizy.",

    "WhatsApp Job Group | MetalWork Jobs": "Grupa ofert pracy WhatsApp | MetalWork Jobs",
    "WHATSAPP JOB GROUP": "GRUPA OFERT PRACY WHATSAPP",
    "Join only if you want job updates.": "Dołącz tylko wtedy, gdy chcesz otrzymywać aktualne oferty.",
    "The group is optional. It is used for vacancy updates and recruitment information. The website never adds you automatically.": "Udział w grupie jest dobrowolny. Służy ona do przekazywania ofert i informacji rekrutacyjnych. Strona nigdy nie dodaje użytkowników automatycznie.",
    "Before joining": "Przed dołączeniem",
    "WhatsApp group members can see each other’s phone numbers.": "Członkowie grupy WhatsApp widzą wzajemnie swoje numery telefonów.",
    "Do not post passports, identity cards, residence permits, visa pages, health records, criminal records or banking information.": "Nie publikuj paszportów, dokumentów tożsamości, kart pobytu, stron wizowych, danych zdrowotnych, zaświadczeń o niekaralności ani danych bankowych.",
    "No recruiter, employer or group administrator can guarantee a visa, appointment, entry or employment.": "Żaden rekruter, pracodawca ani administrator grupy nie może zagwarantować wizy, terminu wizyty, wjazdu ani zatrudnienia.",
    "Only the competent Polish consul or consular authority decides a visa application.": "Wyłącznie właściwy polski konsul lub organ konsularny podejmuje decyzję w sprawie wniosku wizowego.",
    "Do not send money, passwords, card details or one-time codes in the group.": "Nie wysyłaj w grupie pieniędzy, haseł, danych kart ani kodów jednorazowych.",
    "You may leave or report the group at any time using WhatsApp controls.": "Możesz w dowolnym momencie opuścić lub zgłosić grupę za pomocą funkcji WhatsApp.",
    "Group conduct": "Zasady zachowania w grupie",
    "No spam, repeated advertising, harassment, discrimination, false documents, misleading visa claims or unofficial payment requests. Administrators may remove content or members to protect the group.": "Zakazane są spam, powtarzane reklamy, nękanie, dyskryminacja, fałszywe dokumenty, mylące obietnice wizowe i nieoficjalne żądania zapłaty. Administratorzy mogą usuwać treści lub członków w celu ochrony grupy.",
    "I understand that my phone number will be visible to group members and I will not share sensitive documents in the group.": "Rozumiem, że mój numer telefonu będzie widoczny dla członków grupy, i nie będę udostępniać w niej poufnych dokumentów.",
    "I agree to use the group only for legitimate job information and respectful communication.": "Zgadzam się korzystać z grupy wyłącznie w celu uzyskiwania prawdziwych informacji o pracy i prowadzić komunikację z szacunkiem.",
    "Open WhatsApp Job Group": "Otwórz grupę ofert pracy WhatsApp",

    "Candidate Privacy Notice": "Informacja o prywatności kandydatów",
    "CANDIDATE PRIVACY NOTICE": "INFORMACJA O PRYWATNOŚCI KANDYDATÓW",
    "How this website uses device storage, prepares candidate-initiated WhatsApp messages and protects recruitment enquiries.": "Jak strona korzysta z pamięci urządzenia, przygotowuje wiadomości WhatsApp inicjowane przez kandydata i chroni zapytania rekrutacyjne.",
    "Website data flow": "Przepływ danych na stronie",
    "The quick application form runs in your browser. This website does not submit your form to a website server and does not operate a server-side candidate database. It prepares a message that you may review and choose to send through WhatsApp.": "Formularz szybkiej aplikacji działa w przeglądarce. Strona nie wysyła formularza na serwer i nie prowadzi serwerowej bazy kandydatów. Przygotowuje wiadomość, którą możesz sprawdzić i samodzielnie wysłać przez WhatsApp.",
    "Recruitment contact": "Kontakt rekrutacyjny",
    "The initial contact is": "Pierwszą osobą kontaktową jest",
    ", Poland, email": ", Polska, e-mail",
    ". A responsible employer or recruitment provider must be identified before your data is forwarded to that organisation or processed beyond the initial enquiry.": ". Właściwy pracodawca lub podmiot rekrutacyjny musi zostać wskazany, zanim dane zostaną przekazane tej organizacji lub przetworzone poza zakres pierwszego zapytania.",
    "Information you enter": "Dane, które podajesz",
    "The form uses your full name, email address, current country and city, selected job, relevant experience and selected languages. If you send the WhatsApp message, your WhatsApp account or telephone number and message content are also visible to the recipient.": "Formularz wykorzystuje imię i nazwisko, adres e-mail, aktualny kraj i miasto, wybrane stanowisko, doświadczenie oraz wskazane języki. Po wysłaniu wiadomości odbiorca widzi również Twoje konto lub numer WhatsApp i treść wiadomości.",
    "Optional device memory": "Opcjonalna pamięć urządzenia",
    "Your application profile is stored only when you actively select the remember option. It remains in the local storage of that browser and device until you remove it or clear browser data. Do not use the option on a shared or public device.": "Profil aplikacyjny jest zapisywany tylko po samodzielnym wybraniu opcji zapamiętywania. Pozostaje w pamięci lokalnej tej przeglądarki i urządzenia do czasu usunięcia profilu lub wyczyszczenia danych przeglądarki. Nie korzystaj z tej opcji na urządzeniu współdzielonym lub publicznym.",
    "Optional device location": "Opcjonalna lokalizacja urządzenia",
    "The “Use my device location” button works only after you press it and allow browser location access. Your coordinates are used once to request an approximate city and country from the OpenStreetMap Nominatim reverse-geocoding service. This website does not store your coordinates. Check the filled city and country before continuing, and enter them manually if you prefer not to use location access.": "Przycisk „Użyj lokalizacji urządzenia” działa dopiero po jego naciśnięciu i udzieleniu przeglądarce zgody. Współrzędne są używane jednorazowo do ustalenia przybliżonego miasta i kraju w usłudze geokodowania OpenStreetMap Nominatim. Strona nie przechowuje współrzędnych. Przed kontynuowaniem sprawdź uzupełnione miasto i kraj albo wpisz je ręcznie.",
    "Sensitive documents": "Dokumenty poufne",
    "Do not send passports, identity cards, visas, residence permits, health records, criminal-record documents or banking information in the first message or in a public group. Confirm the responsible organisation and secure channel first.": "Nie wysyłaj paszportów, dokumentów tożsamości, wiz, kart pobytu, dokumentacji medycznej, zaświadczeń o niekaralności ani danych bankowych w pierwszej wiadomości lub grupie publicznej. Najpierw potwierdź właściwą organizację i bezpieczny kanał.",
    "Your rights and detailed EU information": "Twoje prawa i szczegółowe informacje UE",
    "You may have rights to access, correct, delete, restrict or object to processing and to complain to UODO in Poland. Read the detailed": "Możesz mieć prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, wniesienia sprzeciwu oraz skargi do UODO w Polsce. Przeczytaj szczegółową",
    "for purposes, possible legal bases, recipients, retention and candidate rights.": "aby poznać cele, możliwe podstawy prawne, odbiorców, okres przechowywania i prawa kandydatów.",
    "External communication services": "Zewnętrzne usługi komunikacyjne",
    "WhatsApp, email and social-media services process data under their own privacy rules. Nothing is sent automatically by this website. You decide whether to open an external service and send a message.": "WhatsApp, poczta elektroniczna i media społecznościowe przetwarzają dane zgodnie z własnymi zasadami prywatności. Strona nie wysyła niczego automatycznie. To Ty decydujesz, czy otworzyć usługę zewnętrzną i wysłać wiadomość.",

    "EU Recruitment Data Notice | MetalWork Jobs": "Informacja o danych rekrutacyjnych w UE | MetalWork Jobs",
    "EU RECRUITMENT DATA": "DANE REKRUTACYJNE W UE",
    "Plain-language information about candidate data used for a job enquiry, the WhatsApp application flow and vacancy-specific recruitment processing.": "Proste informacje o danych kandydatów wykorzystywanych w zapytaniu o pracę, aplikacji przez WhatsApp i rekrutacji dotyczącej konkretnej oferty.",
    "1. Scope of this notice": "1. Zakres informacji",
    "This notice covers the initial recruitment enquiry prepared on this website and any candidate-initiated message sent to the recruitment contact. It does not replace a vacancy-specific privacy notice from the responsible employer or recruitment provider.": "Informacja obejmuje pierwsze zapytanie rekrutacyjne przygotowane na tej stronie oraz wiadomość wysłaną z inicjatywy kandydata. Nie zastępuje informacji o prywatności dotyczącej konkretnej oferty, przekazywanej przez właściwego pracodawcę lub podmiot rekrutacyjny.",
    "2. Initial contact and controller information": "2. Pierwszy kontakt i informacje o administratorze",
    "The website contact is": "Osobą kontaktową strony jest",
    ", Poland, email:": ", Polska, e-mail:",
    ". The website itself does not receive form data on a server. If you choose to send the prepared message, the recruitment contact receives it through WhatsApp. Before your information is forwarded to or used by another organisation, the responsible employer or recruitment provider should be identified and its controller details and vacancy-specific privacy information should be provided.": ". Strona nie otrzymuje danych formularza na serwerze. Jeśli wyślesz przygotowaną wiadomość, kontakt rekrutacyjny otrzyma ją przez WhatsApp. Zanim dane zostaną przekazane lub wykorzystane przez inną organizację, należy wskazać właściwego pracodawcę lub podmiot rekrutacyjny oraz przekazać dane administratora i informacje o prywatności dla danej oferty.",
    "3. Data used for the first enquiry": "3. Dane używane w pierwszym zapytaniu",
    "The form uses your full name, email address, current country and city, selected job, relevant experience and selected languages. WhatsApp will also reveal the account or telephone number from which you send the message. The website does not ask for a passport, identity card, visa, residence permit, health data, criminal-record data, banking data or other sensitive documents at the first-contact stage.": "Formularz wykorzystuje imię i nazwisko, adres e-mail, aktualny kraj i miasto, wybraną pracę, doświadczenie oraz języki. WhatsApp ujawni również konto lub numer telefonu, z którego wysyłasz wiadomość. Na etapie pierwszego kontaktu strona nie prosi o paszport, dokument tożsamości, wizę, kartę pobytu, dane zdrowotne, informacje o niekaralności, dane bankowe ani inne poufne dokumenty.",
    "4. Purpose of processing": "4. Cel przetwarzania",
    "Your data is used to answer your enquiry, check basic suitability for the selected vacancy, communicate possible next steps and, only where appropriate, refer your enquiry to the responsible employer or recruitment provider.": "Dane służą do odpowiedzi na zapytanie, sprawdzenia podstawowego dopasowania do oferty, przekazania możliwych kolejnych kroków oraz — gdy jest to właściwe — skierowania zapytania do odpowiedzialnego pracodawcy lub podmiotu rekrutacyjnego.",
    "5. Possible legal bases": "5. Możliwe podstawy prawne",
    "Depending on the role of the person or organisation processing the data, the legal basis may include taking steps at your request before a possible employment contract, compliance with legal obligations, or legitimate interests in managing candidate communication. Separate, optional consent should be used if you ask to be considered for future vacancies after the current recruitment ends. No consent box should be pre-selected.": "W zależności od roli osoby lub organizacji przetwarzającej dane podstawą prawną mogą być działania podejmowane na Twoje żądanie przed możliwą umową o pracę, wykonanie obowiązku prawnego albo uzasadniony interes związany z komunikacją z kandydatami. Jeżeli po zakończeniu rekrutacji chcesz być brany(-a) pod uwagę przy przyszłych ofertach, należy uzyskać osobną, dobrowolną zgodę. Pole zgody nie może być zaznaczone z góry.",
    "6. Recipients and sharing": "6. Odbiorcy i udostępnianie",
    "Your information is not published by this website. After you send a message, it may be shared only where necessary with the responsible employer, authorised recruitment provider or service provider supporting the communication. Your data should not be forwarded to an unidentified organisation. WhatsApp/Meta processes messages and account data under its own terms and privacy rules.": "Strona nie publikuje Twoich informacji. Po wysłaniu wiadomości dane mogą zostać przekazane tylko w niezbędnym zakresie właściwemu pracodawcy, upoważnionemu podmiotowi rekrutacyjnemu lub usługodawcy wspierającemu komunikację. Nie powinny być przekazywane niezidentyfikowanej organizacji. WhatsApp/Meta przetwarza wiadomości i dane konta na własnych zasadach.",
    "7. International transfers and external services": "7. Transfery międzynarodowe i usługi zewnętrzne",
    "WhatsApp and other external communication services may process information outside Poland or the European Economic Area under their own transfer mechanisms. Do not use a public WhatsApp group to send application data or confidential documents. Use direct contact and confirm the recipient first.": "WhatsApp i inne zewnętrzne usługi komunikacyjne mogą przetwarzać informacje poza Polską lub Europejskim Obszarem Gospodarczym zgodnie z własnymi mechanizmami transferu. Nie wysyłaj danych aplikacyjnych ani poufnych dokumentów w publicznej grupie WhatsApp. Korzystaj z kontaktu bezpośredniego i najpierw potwierdź odbiorcę.",
    "8. Retention": "8. Okres przechowywania",
    "The website has no server-side application database. Optional saved form details remain only in your browser until you delete them, clear browser data or use the available forget option. Recruitment correspondence should be reviewed and deleted or anonymised when the relevant recruitment ends and the data is no longer needed, unless a legal obligation, documented legal-claims period or your separate consent for future vacancies justifies longer retention.": "Strona nie prowadzi serwerowej bazy aplikacji. Opcjonalnie zapisane dane formularza pozostają tylko w przeglądarce do czasu ich usunięcia, wyczyszczenia danych przeglądarki lub użycia opcji zapomnienia. Korespondencję rekrutacyjną należy przeglądać i usuwać lub anonimizować po zakończeniu rekrutacji, gdy dane nie są już potrzebne, chyba że dłuższe przechowywanie wynika z obowiązku prawnego, udokumentowanego okresu dochodzenia roszczeń lub osobnej zgody na przyszłe oferty.",
    "9. Your GDPR rights": "9. Twoje prawa wynikające z RODO",
    "Where applicable, you may request access, correction, deletion, restriction, data portability or object to processing based on legitimate interests. You may withdraw optional future-vacancy consent at any time without affecting earlier lawful processing. You may lodge a complaint with the President of the Personal Data Protection Office (UODO) in Poland.": "W odpowiednich przypadkach możesz żądać dostępu, sprostowania, usunięcia, ograniczenia, przeniesienia danych lub wnieść sprzeciw wobec przetwarzania opartego na uzasadnionym interesie. Dobrowolną zgodę na przyszłe oferty możesz wycofać w dowolnym momencie bez wpływu na wcześniejsze zgodne z prawem przetwarzanie. Możesz złożyć skargę do Prezesa UODO.",
    "10. No solely automated hiring decision": "10. Brak wyłącznie automatycznych decyzji o zatrudnieniu",
    "This website does not automatically rank, accept or reject candidates and does not make a final hiring decision. A human recruitment contact reviews candidate-initiated enquiries. The final employment decision belongs to the responsible employer.": "Strona nie klasyfikuje, nie przyjmuje ani nie odrzuca kandydatów automatycznie i nie podejmuje ostatecznej decyzji o zatrudnieniu. Zapytania kandydatów są analizowane przez człowieka. Ostateczna decyzja należy do właściwego pracodawcy.",
    "11. Candidate responsibilities": "11. Obowiązki kandydata",
    "Provide accurate, current and complete information. Do not send forged, misleading or unnecessary documents. Before sending sensitive documents later in a recruitment process, confirm the responsible organisation, the purpose, the secure transmission method and the applicable privacy notice.": "Podawaj dokładne, aktualne i kompletne informacje. Nie wysyłaj dokumentów fałszywych, wprowadzających w błąd ani zbędnych. Przed późniejszym przekazaniem poufnych dokumentów potwierdź właściwą organizację, cel, bezpieczny sposób przesłania i obowiązującą informację o prywatności.",
    "12. Important legal limitation": "12. Ważne ograniczenie prawne",
    "This page is a practical transparency notice, not individual legal advice and not a substitute for a lawyer or data protection officer reviewing the actual recruitment arrangement. The exact controller roles, retention period and lawful basis must match the real vacancy and working relationship.": "Ta strona jest praktyczną informacją o przejrzystości, a nie indywidualną poradą prawną i nie zastępuje analizy rzeczywistego procesu przez prawnika lub inspektora ochrony danych. Role administratorów, okres przechowywania i podstawa prawna muszą odpowiadać konkretnej ofercie i rzeczywistej relacji.",

    "LEGAL NOTICE": "INFORMACJA PRAWNA",
    "Clear responsibilities for recruitment, work permits, visa applications, WhatsApp contact and candidate information.": "Jasny podział odpowiedzialności dotyczącej rekrutacji, zezwoleń na pracę, wniosków wizowych, kontaktu przez WhatsApp i informacji kandydatów.",
    "1. Purpose and identity": "1. Cel i tożsamość",
    "This website provides general job information and a direct recruitment contact with": "Strona zawiera ogólne informacje o pracy i umożliwia bezpośredni kontakt rekrutacyjny z",
    ", based in Poland. ACC SERVICE branding identifies the recruitment contact. This website is not an embassy, consulate, government office or visa decision authority.": ", działającym w Polsce. Oznaczenie ACC SERVICE na obrazie profilowym opisuje kontekst zawodowy. Strona nie jest przedstawiana jako ambasada, konsulat, urząd ani organ podejmujący decyzje wizowe.",
    "2. Employment and vacancy information": "2. Informacje o zatrudnieniu i ofertach",
    "Job cards show general suitability requirements. Vacancy availability, employer identity, pay, working time, accommodation, contract type, workplace and all final conditions must be confirmed before the candidate accepts an offer or sends sensitive documents.": "Karty ofert pokazują ogólne wymagania. Dostępność pracy, tożsamość pracodawcy, wynagrodzenie, czas pracy, zakwaterowanie, rodzaj umowy, miejsce pracy i wszystkie ostateczne warunki muszą zostać potwierdzone przed przyjęciem oferty lub wysłaniem poufnych dokumentów.",
    "Submitting an enquiry does not create an employment contract, promise of work or right to any particular conditions.": "Wysłanie zapytania nie tworzy umowy o pracę, obietnicy zatrudnienia ani prawa do określonych warunków.",
    "3. Work permit and employer-side documents": "3. Zezwolenie na pracę i dokumenty pracodawcy",
    "For a confirmed vacancy, the responsible employer may apply for or provide the employer-side documents required by the applicable procedure, including a work permit and employment or visa-support documents where appropriate.": "Dla potwierdzonej oferty właściwy pracodawca może złożyć wniosek o dokumenty wymagane w danej procedurze lub je zapewnić, w tym zezwolenie na pracę oraz — gdy jest to właściwe — dokumenty dotyczące zatrudnienia lub wsparcia wizowego.",
    "A work permit or support letter is not a visa and does not guarantee a visa, border entry, residence permit or employment start. Before work begins, the responsible employer must verify that the foreign national holds a valid document allowing lawful stay and work in Poland.": "Zezwolenie na pracę ani pismo wspierające nie są wizą i nie gwarantują wizy, wjazdu, zezwolenia na pobyt ani rozpoczęcia pracy. Przed rozpoczęciem pracy właściwy pracodawca musi sprawdzić, czy cudzoziemiec posiada ważny dokument pozwalający legalnie przebywać i pracować w Polsce.",
    "4. Visa responsibility and decision": "4. Odpowiedzialność i decyzja wizowa",
    "Only the competent Polish consul or consular authority processes and decides a visa application. Using a recruiter, intermediary, support letter or employer document does not create preferential treatment and cannot guarantee an appointment or positive decision.": "Wyłącznie właściwy polski konsul lub organ konsularny rozpatruje wniosek wizowy i podejmuje decyzję. Korzystanie z pomocy rekrutera, pośrednika, pisma wspierającego lub dokumentu pracodawcy nie daje pierwszeństwa i nie gwarantuje terminu ani pozytywnej decyzji.",
    "The candidate is responsible for submitting a complete and truthful application, using valid documents, following the current instructions of the competent embassy or consulate, paying official fees through official channels, attending any appointment or interview and responding to requests for additional documents.": "Kandydat odpowiada za złożenie kompletnego i prawdziwego wniosku, używanie ważnych dokumentów, stosowanie się do aktualnych instrukcji właściwej ambasady lub konsulatu, opłacanie urzędowych opłat oficjalnymi kanałami, udział w wymaganej wizycie lub rozmowie oraz odpowiadanie na wezwania do uzupełnienia dokumentów.",
    "Providing false information or forged documents may lead to refusal and other legal consequences.": "Podanie fałszywych informacji lub użycie podrobionych dokumentów może skutkować odmową i innymi konsekwencjami prawnymi.",
    "Official guidance:": "Oficjalne informacje:",
    "Office for Foreigners – visas": "Urząd do Spraw Cudzoziemców – wizy",
    "and the website of the competent Polish embassy or consulate.": "oraz strona właściwej polskiej ambasady lub konsulatu.",
    "5. Recruitment and visa-application support": "5. Wsparcie rekrutacji i wniosku wizowego",
    "Priyantha may explain recruitment steps, help organise application information and support preparation of a visa application. This is practical administrative assistance only. It is not legal representation, consular processing or a guarantee of any decision.": "Priyantha może wyjaśnić etapy rekrutacji, pomóc uporządkować informacje i wesprzeć przygotowanie wniosku wizowego. Jest to wyłącznie praktyczna pomoc administracyjna, a nie reprezentacja prawna, postępowanie konsularne ani gwarancja decyzji.",
    "6. No payments through this website": "6. Brak płatności przez stronę",
    "This website does not collect recruitment fees, visa fees, card payments or banking information. Official consular fees must be paid only through the official procedure specified by the relevant embassy or consulate. Never send bank-card details, passwords or one-time codes through WhatsApp.": "Strona nie pobiera opłat rekrutacyjnych ani wizowych, płatności kartą ani danych bankowych. Oficjalne opłaty konsularne należy wnosić wyłącznie zgodnie z procedurą właściwej ambasady lub konsulatu. Nigdy nie wysyłaj przez WhatsApp danych karty, haseł ani kodów jednorazowych.",
    "7. WhatsApp communication": "7. Komunikacja przez WhatsApp",
    "The candidate starts all WhatsApp contact voluntarily. The website does not send bulk messages, add users to groups automatically or contact saved profiles without a new user action. Candidates may stop contact, leave the group or block the recruiter at any time.": "Kandydat dobrowolnie rozpoczyna każdy kontakt przez WhatsApp. Strona nie wysyła masowych wiadomości, nie dodaje automatycznie użytkowników do grup i nie kontaktuje się z zapisanymi profilami bez nowego działania użytkownika. Kandydat może w każdej chwili zakończyć kontakt, opuścić grupę lub zablokować rekrutera.",
    "WhatsApp is an external Meta service with its own terms and privacy practices.": "WhatsApp jest zewnętrzną usługą Meta, działającą na własnych warunkach i zasadach prywatności.",
    "8. Sensitive documents": "8. Dokumenty poufne",
    "Do not post or send passports, identity cards, residence permits, visa pages, health data, criminal-record documents or banking information in the public job group or first message. Such documents should only be requested later for a confirmed vacancy through a secure and clearly explained process.": "Nie publikuj ani nie wysyłaj paszportów, dokumentów tożsamości, kart pobytu, stron wizowych, danych zdrowotnych, zaświadczeń o niekaralności ani danych bankowych w publicznej grupie lub pierwszej wiadomości. Takie dokumenty powinny być wymagane dopiero później, dla potwierdzonej oferty, w bezpiecznym i jasno wyjaśnionym procesie.",
    "9. Accuracy, complaints and corrections": "9. Dokładność, skargi i poprawki",
    "Information may change. Report inaccurate job content, impersonation, suspicious payment requests or misuse of personal data directly to": "Informacje mogą się zmieniać. Nieprawidłową treść oferty, podszywanie się, podejrzane żądanie zapłaty lub niewłaściwe użycie danych zgłoś bezpośrednio na adres",
    ". Candidates may also contact the competent employer, authority or the Polish Personal Data Protection Office where appropriate.": ". W odpowiednich przypadkach kandydat może również skontaktować się z właściwym pracodawcą, organem lub polskim Urzędem Ochrony Danych Osobowych.",
    "10. No absolute guarantee": "10. Brak bezwzględnej gwarancji",
    "No website wording or technical measure can prevent all false reports, platform restrictions, fraud attempts or legal disputes. Compliance depends on accurate information, documented authority, respectful opt-in communication, proper data handling and current law. This notice is general information and is not a substitute for advice from a qualified Polish lawyer.": "Żadne sformułowanie ani rozwiązanie techniczne nie zapobiegnie wszystkim fałszywym zgłoszeniom, ograniczeniom platform, próbom oszustwa lub sporom prawnym. Zgodność zależy od prawidłowych informacji, udokumentowanego umocowania, dobrowolnej i kulturalnej komunikacji, właściwego przetwarzania danych i aktualnego prawa. Informacja ma charakter ogólny i nie zastępuje porady wykwalifikowanego polskiego prawnika.",
    "Legal and data-protection documents": "Dokumenty prawne i ochrony danych",
    "This website includes a": "Strona zawiera",
    ",": ",",
    "Cookies & Device Storage Notice": "Informację o plikach cookie i pamięci urządzenia",
    "Copyright & Trademark Notice": "Informację o prawach autorskich i znakach towarowych",
    ". These pages describe the current technical setup. They must be updated if the real recruitment process, controller, data recipients, tracking tools or retention rules change.": ". Strony opisują aktualną konfigurację techniczną. Należy je zaktualizować, jeśli zmieni się rzeczywisty proces rekrutacji, administrator, odbiorcy danych, narzędzia śledzące lub zasady przechowywania.",
    "Ukrainian UK": "Ukraiński UK",
    "Spanish ES": "Hiszpański ES",
    "Ukrainian": "Ukraiński",
    "Spanish": "Hiszpański",
    "Automated website translation": "Automatyczne tłumaczenie strony",
    "This website offers Ukrainian and Spanish translations through Google Translate. When you choose either language, your browser loads Google's translation service. Google may process technical information such as your IP address and page content under its own terms and privacy policy. English, Polish and Russian use the website's built-in translations.": "Strona oferuje tłumaczenie na język ukraiński i hiszpański za pośrednictwem Google Translate. Po wybraniu jednego z tych języków przeglądarka korzysta z usługi tłumaczeniowej Google. Google może przetwarzać informacje techniczne, takie jak adres IP i treść strony, zgodnie z własnymi warunkami i polityką prywatności. Języki angielski, polski i rosyjski korzystają z tłumaczeń wbudowanych w stronę.",
    "Translation service": "Usługa tłumaczenia",
    "Ukrainian and Spanish versions are provided through Google Translate. Loading this service may involve Google cookies or similar technical identifiers and the processing of technical data under Google's own privacy terms. English, Polish and Russian use built-in website translations.": "Wersje ukraińska i hiszpańska są udostępniane przez Google Translate. Załadowanie tej usługi może wiązać się z użyciem plików cookie Google lub podobnych identyfikatorów technicznych oraz przetwarzaniem danych technicznych zgodnie z zasadami prywatności Google. Języki angielski, polski i rosyjski korzystają z wbudowanych tłumaczeń strony.",
  
    "Warehouse & Logistics": "Magazyn i logistyka",
    "Production & Operations": "Produkcja i obsługa maszyn",
    "Technical & Specialized Roles": "Stanowiska techniczne i specjalistyczne",
    "All 18 Jobs": "Wszystkie 18 stanowisk",
  };

  const UK = {
  "Jobs in Poland | Industrial, Technical & Transport Jobs": "Робота в Польщі | Промисловість, технічні спеціальності та транспорт",
  "Skip to jobs": "Перейти до вакансій",
  "DIRECT RECRUITMENT · POLAND": "ПРЯМИЙ НАБІР ПЕРСОНАЛУ · ПОЛЬЩА",
  "Menu": "Меню",
  "Jobs": "Вакансії",
  "How it works": "Як це працює",
  "Visa information": "Інформація про візи",
  "Job updates": "Оновлення вакансій",
  "Contact": "Контакти",
  "Quick Apply": "Швидка заявка",
  "DIRECT RECRUITMENT": "ПРЯМИЙ НАБІР ПЕРСОНАЛУ",
  "JOBS IN POLAND · HUMAN RECRUITER CONTACT": "РОБОТА В ПОЛЬЩІ · КОНТАКТ ІЗ РЕКРУТЕРОМ",
  "Connecting skilled people with trusted jobs in Poland.": "Допомагаємо кваліфікованим працівникам знайти надійну роботу в Польщі.",
  "View Jobs": "Переглянути вакансії",
  "Ask Job AI": "Запитати AI про роботу",
  "💰 Stable salary": "💰 Стабільна оплата",
  "📄 Contract + ZUS": "📄 Договір + ZUS",
  "🏠 Accommodation provided": "🏠 Надається житло",
  "✅ TRC & document support": "✅ Підтримка щодо TRC та документів",
  "International Recruiter": "Міжнародний рекрутер",
  "QUICK JOB MATCH": "ШВИДКИЙ ПІДБІР РОБОТИ",
  "Find the right job with AI": "Знайдіть відповідну роботу за допомогою AI",
  "Answer a few simple questions. No popup and nothing is sent automatically.": "Дайте відповіді на кілька простих запитань. Спливаючі вікна не відкриваються, дані автоматично не надсилаються.",
  "Choose a category": "Оберіть категорію",
  "Tap the job type that matches your experience.": "Оберіть тип роботи, що відповідає вашому досвіду.",
  "Complete details once": "Заповніть дані один раз",
  "Save your application profile on this device only when you choose to.": "Зберігайте профіль заявки на цьому пристрої лише за власним бажанням.",
  "Review and send": "Перевірте та надішліть",
  "Nothing is sent until you press Send inside WhatsApp.": "Повідомлення не буде надіслано, доки ви самостійно не натиснете «Надіслати» у WhatsApp.",
  "Choose a job category": "Оберіть категорію роботи",
  "Important visa information": "Важлива інформація про візи",
  "Decision by the Polish consul": "Рішення польського консула",
  "Employer-side documents": "Документи з боку роботодавця",
  "Candidate responsibility": "Відповідальність кандидата",
  "full Legal Notice": "повне юридичне повідомлення",
  "Follow job updates": "Стежте за оновленнями вакансій",
  "Join voluntarily for new vacancies and recruitment updates. This website does not send automatic messages.": "Приєднуйтеся добровільно, щоб отримувати нові вакансії та інформацію про набір. Сайт не надсилає повідомлення автоматично.",
  "WhatsApp Job Group": "Група вакансій у WhatsApp",
  "Facebook Job Group": "Група вакансій у Facebook",
  "Direct WhatsApp": "Написати у WhatsApp",
  "Contact Priyantha": "Зв’язатися з Пріянтою",
  "MetalWork Jobs in Poland": "Вакансії у сфері металообробки в Польщі",
  "No advertising cookies": "Без рекламних файлів cookie",
  "No automatic hiring decisions": "Без автоматизованих рішень щодо працевлаштування",
  "No server-side application database": "Без серверної бази заявок",
  "Candidate Privacy": "Конфіденційність кандидатів",
  "EU Recruitment Data": "Дані кандидатів у ЄС",
  "Cookies & Device Storage": "Файли cookie та зберігання даних на пристрої",
  "Copyright & Trademarks": "Авторське право та торговельні марки",
  "Legal Notice": "Юридичне повідомлення",
  "WhatsApp Group Rules": "Правила групи WhatsApp",
  "Accessibility": "Доступність",
  "Home": "Головна",
  "Apply": "Подати заявку",
  "Full name *": "Повне ім’я *",
  "Email address *": "Електронна адреса *",
  "Current country *": "Країна перебування *",
  "Current city *": "Місто перебування *",
  "Use my device location": "Використати геолокацію пристрою",
  "Selected job *": "Обрана вакансія *",
  "Relevant experience *": "Відповідний досвід роботи *",
  "Choose experience": "Оберіть досвід",
  "No experience": "Без досвіду",
  "Less than 1 year": "Менше 1 року",
  "1–2 years": "1–2 роки",
  "3–5 years": "3–5 років",
  "More than 5 years": "Понад 5 років",
  "Languages you speak *": "Мови, якими ви володієте *",
  "English": "Англійська",
  "Polish": "Польська",
  "Russian": "Російська",
  "Do not send sensitive documents in the first message.": "Не надсилайте конфіденційні документи в першому повідомленні.",
  "Candidate Privacy Notice": "Повідомлення про конфіденційність кандидатів",
  "EU Recruitment Data Notice": "Повідомлення про обробку даних кандидатів у ЄС",
  "Prepare WhatsApp Application": "Підготувати заявку у WhatsApp",
  "Review your application": "Перевірте свою заявку",
  "WhatsApp message preview": "Попередній перегляд повідомлення WhatsApp",
  "Open WhatsApp": "Відкрити WhatsApp",
  "View more jobs": "Переглянути більше вакансій",
  "Welcome back": "З поверненням",
  "Choose a job": "Оберіть вакансію",
  "Direct contact": "Прямий контакт",
  "Update details": "Оновити дані",
  "Forget details": "Видалити збережені дані",
  "Chat with Recruitment AI": "Чат із AI-рекрутером",
  "Chat language": "Мова чату",
  "Chat message": "Повідомлення чату",
  "Send message": "Надіслати повідомлення",
  "Close chat": "Закрити чат",
  "Recruitment support": "Підтримка з працевлаштування",
  "Choose language": "Оберіть мову",
  "Site language": "Мова сайту",
  "Privacy and safety summary": "Коротко про конфіденційність і безпеку",
  "Legal and information links": "Юридична інформація та корисні посилання",
  "Go to home": "На головну",
  "Go to homepage": "Перейти на головну сторінку",
  "Switch theme": "Змінити тему",
  "Job categories": "Категорії вакансій",
  "Contact on WhatsApp": "Зв’язатися через WhatsApp",
  "Enter your full name": "Введіть повне ім’я",
  "Country": "Країна",
  "City": "Місто",
  "Type your question…": "Введіть своє запитання…",
  "Read the job group rules and join voluntarily.": "Ознайомтеся з правилами групи вакансій і приєднуйтеся добровільно.",
  "Need help finding the right job?": "Потрібна допомога з пошуком роботи?",
  "Start Chat": "Почати чат",
  "Maybe Later": "Можливо, пізніше",
  "Online · Professional job support": "Онлайн · Професійна підтримка з працевлаштування",
  "Do not enter passport, ID, visa or banking details here.": "Не вводьте тут дані паспорта, посвідчення особи, візи чи банківські дані.",
  "All": "Усі",
  "All Jobs": "Усі вакансії",
  "Welding": "Зварювання",
  "Bus Driver": "Водій автобуса",
  "Locksmith / Grinder": "Слюсар / шліфувальник",
  "Metalwork": "Металообробка",
  "Production Worker": "Працівник виробництва",
  "Production": "Виробництво",
  "Painter": "Маляр",
  "Painting": "Фарбування",
  "Electrician": "Електрик",
  "Electrical": "Електротехнічні роботи",
  "Other Jobs": "Інші вакансії",
  "Profile matching": "Відповідність профілю",
  "Typical work": "Типові обов’язки",
  "Experience & suitability": "Досвід і відповідність вимогам",
  "No jobs are currently listed in this category.": "Наразі в цій категорії немає вакансій.",
  "Select a job": "Оберіть вакансію",
  "Select at least one language: EN, PL or RU.": "Оберіть щонайменше одну мову: EN, PL або RU.",
  "Location could not be detected. Enter city and country manually.": "Не вдалося визначити місцезнаходження. Введіть місто та країну вручну.",
  "Location permission was not allowed. Enter city and country manually.": "Доступ до геолокації не надано. Введіть місто та країну вручну.",
  "Your device could not determine its location. Try again or enter it manually.": "Пристрій не зміг визначити місцезнаходження. Спробуйте ще раз або введіть дані вручну.",
  "Location request timed out. Try again or enter it manually.": "Час очікування геолокації минув. Спробуйте ще раз або введіть дані вручну.",
  "Location is not supported in this browser. Enter city and country manually.": "Цей браузер не підтримує геолокацію. Введіть місто та країну вручну.",
  "Requesting location permission…": "Запит дозволу на геолокацію…",
  "Finding your city and country…": "Визначаємо ваше місто та країну…",
  "Switch to light theme": "Увімкнути світлу тему",
  "Switch to dark theme": "Увімкнути темну тему",
  "Open menu": "Відкрити меню",
  "Close menu": "Закрити меню",
  "Close": "Закрити",
  "Page not found": "Сторінку не знайдено",
  "The requested page is unavailable.": "Запитувана сторінка недоступна.",
  "← Go to jobs": "← До вакансій",
  "← Back to jobs": "← Назад до вакансій",
  "← Back to job updates": "← Назад до оновлень вакансій",
  "ACCESSIBILITY": "ДОСТУПНІСТЬ",
  "Accessibility information for the mobile-first recruitment contact website.": "Інформація про доступність сайту для зв’язку з рекрутером, оптимізованого для мобільних пристроїв.",
  "Accessibility approach": "Підхід до доступності",
  "Reduced motion": "Зменшення анімації",
  "Assistance": "Допомога",
  "COOKIES & DEVICE STORAGE": "ФАЙЛИ COOKIE ТА ЗБЕРІГАННЯ ДАНИХ НА ПРИСТРОЇ",
  "Cookies & Device Storage Notice": "Повідомлення про файли cookie та зберігання даних на пристрої",
  "No advertising or behavioural tracking": "Без реклами та відстеження поведінки",
  "Theme preference": "Налаштування теми",
  "Browser autofill and optional application-profile memory": "Автозаповнення браузера та необов’язкове збереження профілю заявки",
  "Local storage is not a secure vault": "Локальне сховище не є захищеним сховищем",
  "External services": "Зовнішні сервіси",
  "COPYRIGHT & TRADEMARKS": "АВТОРСЬКЕ ПРАВО ТА ТОРГОВЕЛЬНІ МАРКИ",
  "Copyright & Trademark Notice": "Повідомлення про авторське право та торговельні марки",
  "Website content": "Вміст вебсайту",
  "Permitted use": "Дозволене використання",
  "Job information": "Інформація про вакансії",
  "Third-party logos and trademarks": "Логотипи та торговельні марки третіх осіб",
  "Profile artwork": "Графічні матеріали профілю",
  "Copyright or trademark concerns": "Питання щодо авторського права або торговельних марок",
  "No security guarantee from copy blocking": "Блокування копіювання не гарантує безпеки",
  "Safety & Authenticity": "Безпека та достовірність",
  "Who manages this page": "Хто керує цією сторінкою",
  "What the website does": "Що робить вебсайт",
  "What the website does not do": "Чого вебсайт не робить",
  "Verify before relying on an offer": "Перевірте пропозицію перед тим, як на неї покладатися",
  "Report incorrect or suspicious information": "Повідомте про неточну або підозрілу інформацію",
  "Platform sharing": "Поширення на платформах",
  "WHATSAPP JOB GROUP": "ГРУПА ВАКАНСІЙ У WHATSAPP",
  "Join only if you want job updates.": "Приєднуйтеся, лише якщо бажаєте отримувати оновлення вакансій.",
  "Before joining": "Перед приєднанням",
  "Group conduct": "Правила поведінки в групі",
  "I understand that my phone number will be visible to group members and I will not share sensitive documents in the group.": "Я розумію, що учасники групи бачитимуть мій номер телефону, і не публікуватиму в групі конфіденційні документи.",
  "I agree to use the group only for legitimate job information and respectful communication.": "Я погоджуюся використовувати групу лише для законної інформації про роботу та ввічливого спілкування.",
  "Open WhatsApp Job Group": "Відкрити групу вакансій у WhatsApp",
  "CANDIDATE PRIVACY NOTICE": "ПОВІДОМЛЕННЯ ПРО КОНФІДЕНЦІЙНІСТЬ КАНДИДАТІВ",
  "Website data flow": "Як обробляються дані на сайті",
  "Recruitment contact": "Контакт із рекрутером",
  "Information you enter": "Інформація, яку ви вводите",
  "Optional device memory": "Необов’язкове збереження даних на пристрої",
  "Optional device location": "Необов’язкова геолокація пристрою",
  "Sensitive documents": "Конфіденційні документи",
  "Your rights and detailed EU information": "Ваші права та детальна інформація ЄС",
  "External communication services": "Зовнішні засоби зв’язку",
  "EU RECRUITMENT DATA": "ДАНІ КАНДИДАТІВ У ЄС",
  "1. Scope of this notice": "1. Сфера дії цього повідомлення",
  "2. Initial contact and controller information": "2. Початковий контакт та інформація про контролера",
  "3. Data used for the first enquiry": "3. Дані для першого звернення",
  "4. Purpose of processing": "4. Мета обробки даних",
  "5. Possible legal bases": "5. Можливі правові підстави",
  "6. Recipients and sharing": "6. Одержувачі та передавання даних",
  "7. International transfers and external services": "7. Міжнародне передавання даних та зовнішні сервіси",
  "8. Retention": "8. Строк зберігання",
  "9. Your GDPR rights": "9. Ваші права за GDPR",
  "10. No solely automated hiring decision": "10. Відсутність виключно автоматизованого рішення про працевлаштування",
  "11. Candidate responsibilities": "11. Обов’язки кандидата",
  "12. Important legal limitation": "12. Важливе юридичне застереження",
  "LEGAL NOTICE": "ЮРИДИЧНЕ ПОВІДОМЛЕННЯ",
  "1. Purpose and identity": "1. Мета та ідентифікація",
  "2. Employment and vacancy information": "2. Інформація про роботу та вакансії",
  "3. Work permit and employer-side documents": "3. Дозвіл на роботу та документи роботодавця",
  "4. Visa responsibility and decision": "4. Відповідальність за візу та ухвалення рішення",
  "5. Recruitment and visa-application support": "5. Допомога з працевлаштуванням і поданням на візу",
  "6. No payments through this website": "6. Оплата через цей вебсайт не здійснюється",
  "7. WhatsApp communication": "7. Спілкування через WhatsApp",
  "8. Sensitive documents": "8. Конфіденційні документи",
  "9. Accuracy, complaints and corrections": "9. Точність, скарги та виправлення",
  "10. No absolute guarantee": "10. Відсутність абсолютних гарантій",
  "Legal and data-protection documents": "Юридичні документи та документи про захист даних",
  "Warehouse & Logistics": "Склад і логістика",
  "Production & Operations": "Виробництво та виробничі процеси",
  "Technical & Specialized Roles": "Технічні та спеціалізовані посади",
  "All 18 Jobs": "Усі 18 вакансій",
  "Ukrainian UK": "Українська UK",
  "Spanish ES": "Іспанська ES",
  "Ukrainian": "Українська",
  "Spanish": "Іспанська",
  "Automated website translation": "Вбудовані переклади сайту",
  "Translation service": "Мовні версії сайту",
  "rent city and country.": "Введіть місто та країну.",
  "Optional. Your browser will ask permission. Only city and country are filled.": "Необов’язково. Браузер запитає дозвіл. Будуть заповнені лише місто та країна.",
  "Passport, ID, residence, visa, medical, banking and criminal-record documents should only be shared later through a confirmed secure process.": "Паспорт, посвідчення особи, документи про проживання, візу, медичні дані, банківські відомості та довідку про несудимість можна надавати лише пізніше через підтверджений захищений канал.",
  "I request contact about the selected job and confirm that I have read the": "Прошу зв’язатися зі мною щодо обраної вакансії та підтверджую, що ознайомився/ознайомилася з документом",
  "and": "та",
  "Save my application details on this device for faster autofill next time. I can remove them at any time.": "Зберегти дані моєї заявки на цьому пристрої для швидшого автозаповнення наступного разу. Я можу видалити їх у будь-який час.",
  "Nothing is sent automatically. You decide whether to send the prepared message in WhatsApp.": "Нічого не надсилається автоматично. Ви самостійно вирішуєте, чи надсилати підготовлене повідомлення через WhatsApp.",
  "Check the prepared message below before opening WhatsApp. Nothing is sent automatically, and you may still edit the message inside WhatsApp.": "Перевірте підготовлене нижче повідомлення перед відкриттям WhatsApp. Нічого не надсилається автоматично; за потреби ви можете відредагувати повідомлення у WhatsApp.",
  "Review your selected job, name, location, experience and languages before continuing.": "Перш ніж продовжити, перевірте обрану вакансію, ім’я, місцезнаходження, досвід і мови.",
  "Your saved details are ready on this device. Choose a job, review the prepared message and continue on WhatsApp. You may also contact Mr. Priyantha directly.": "Ваші збережені дані доступні на цьому пристрої. Оберіть вакансію, перевірте підготовлене повідомлення та продовжте у WhatsApp. Ви також можете зв’язатися безпосередньо з паном Пріянтою.",
  "How this website prepares WhatsApp applications, stores optional details on your device and handles recruitment enquiries.": "Як цей вебсайт готує заявки для WhatsApp, зберігає необов’язкові дані на вашому пристрої та обробляє звернення щодо працевлаштування.",
  "Employment support highlights": "Основні переваги підтримки з працевлаштування",
  "Rotating Earth with 20 Asian and African country flags": "Анімована земна куля з прапорами 20 країн Азії та Африки",
  "name@example.com": "name@example.com",
  "Prepared WhatsApp application message": "Підготовлене повідомлення-заявка для WhatsApp",
  "Information about local browser storage used for theme preference and the optional one-time application profile.": "Інформація про локальне сховище браузера, яке використовується для налаштування теми та необов’язкового збереження профілю заявки.",
  "Chat with our Recruitment AI. Mr Priyantha, your dedicated human recruiter, will guide and support you every step of the way.": "Спілкуйтеся з нашим AI-помічником з рекрутингу. Пан Пріянта, ваш персональний рекрутер, супроводжуватиме та підтримуватиме вас на кожному етапі.",
  "If your qualifications match a current vacancy, our recruitment team may contact you to discuss the next step and further job details.": "Якщо ваша кваліфікація відповідає актуальній вакансії, наша команда рекрутингу може зв’язатися з вами, щоб обговорити наступні кроки та деталі роботи.",
  "We found your device position but could not identify the city. Enter city and country manually.": "Ми визначили місцезнаходження пристрою, але не змогли встановити місто. Введіть місто та країну вручну.",
  "Page link copied. Share it only with relevant people or groups.": "Посилання на сторінку скопійовано. Діліться ним лише з відповідними людьми або групами.",
  "Copy the page address from your browser to share it.": "Скопіюйте адресу сторінки з браузера, щоб поділитися нею.",
  "Sharing was not completed.": "Не вдалося завершити поширення.",
  "Protected content — copying, saving and source shortcuts are disabled.": "Захищений вміст — копіювання, збереження та комбінації клавіш для перегляду коду вимкнено.",
  "The website uses large tap targets, readable text, clear labels, keyboard-accessible controls, visible focus states and responsive layouts designed for phones, tablets and desktop computers.": "На сайті використовуються великі інтерактивні елементи, читабельний текст, зрозумілі підписи, елементи керування з підтримкою клавіатури, помітне виділення фокуса та адаптивний дизайн для телефонів, планшетів і комп’ютерів.",
  "If your device requests reduced motion, the rotating flag animation stops.": "Якщо на пристрої ввімкнено режим зменшення руху, анімація прапорів зупиняється.",
  "If you cannot use a form or access job information, contact Priyantha directly through WhatsApp or email. Alternative formats can be provided where reasonably possible.": "Якщо ви не можете скористатися формою або переглянути інформацію про вакансії, зв’яжіться безпосередньо з Пріянтою через WhatsApp або електронну пошту. За можливості можна надати інформацію в альтернативному форматі.",
  "Device Storage Notice": "Повідомлення про зберігання даних на пристрої",
  "Information about cookies, theme preferences and optional local application-profile storage.": "Інформація про файли cookie, налаштування теми та необов’язкове локальне зберігання профілю заявки.",
  "This version does not use advertising pixels, behavioural profiling, third-party marketing cookies or analytics cookies. It does not load Meta Pixel, Google Analytics or similar tracking tools.": "У цій версії не використовуються рекламні пікселі, профілювання поведінки, сторонні маркетингові файли cookie або аналітичні файли cookie. Не завантажуються Meta Pixel, Google Analytics чи подібні інструменти відстеження.",
  "Why no marketing-cookie banner is shown": "Чому не відображається банер маркетингових файлів cookie",
  "Because this build does not set non-essential advertising or analytics cookies, it does not display a marketing-consent banner. If non-essential tracking is added later, it must remain disabled until the visitor makes a valid choice, with a reject option as easy to use as accept.": "Оскільки ця версія не встановлює необов’язкові рекламні або аналітичні файли cookie, банер згоди на маркетингове відстеження не відображається. Якщо таке відстеження буде додано пізніше, воно має залишатися вимкненим, доки відвідувач не зробить усвідомлений вибір; відхилити його має бути так само просто, як і прийняти.",
  "The site may store your light or dark appearance preference locally so that the same theme can be restored. This is a functional preference, not advertising profiling.": "Сайт може локально зберігати ваш вибір світлої або темної теми, щоб відновити його під час наступного відвідування. Це функціональне налаштування, а не рекламне профілювання.",
  "Standard browser autofill may suggest details that you previously saved in your browser, such as your name, email and location. Separately, if you actively select “Save my application details on this device”, this website stores the application profile in local storage for faster completion next time. This is optional, is not transmitted to the website server and can be removed with the forget option or browser settings.": "Стандартне автозаповнення браузера може пропонувати дані, які ви раніше зберегли в браузері, наприклад ім’я, електронну пошту та місцезнаходження. Окремо, якщо ви самостійно оберете «Зберегти дані заявки на цьому пристрої», сайт збереже профіль заявки в локальному сховищі для швидшого заповнення наступного разу. Це необов’язково; дані не передаються на сервер сайту, а видалити їх можна за допомогою функції видалення збережених даних або налаштувань браузера.",
  "Do not save details on a shared device and never store passports, IDs, visas, medical documents or banking information in this feature. Clearing browser data, private-browsing rules or device settings may remove the saved profile.": "Не зберігайте дані на спільному пристрої та ніколи не зберігайте за допомогою цієї функції паспорти, посвідчення особи, візи, медичні документи або банківську інформацію. Очищення даних браузера, режим приватного перегляду або налаштування пристрою можуть видалити збережений профіль.",
  "When you open WhatsApp, Facebook, LinkedIn, Instagram, YouTube or another external service, that provider may use its own cookies or device identifiers under its own policies. This website does not control those external services.": "Коли ви відкриваєте WhatsApp, Facebook, LinkedIn, Instagram, YouTube або інший зовнішній сервіс, його постачальник може використовувати власні файли cookie чи ідентифікатори пристрою відповідно до своїх правил. Цей вебсайт не контролює роботу таких зовнішніх сервісів.",
  "Copyright & Trademark Notice | MetalWork Jobs": "Повідомлення про авторське право та торговельні марки | ACC SERVICE",
  "Ownership, permitted sharing and third-party rights relating to this website.": "Права власності, дозволене поширення та права третіх осіб щодо цього вебсайту.",
  "Unless otherwise stated, the original website text, layout, graphics, interface design and locally created code are protected by applicable copyright law. © 2026 Priyantha Harispaththuwa Tennege. All rights reserved.": "Якщо не зазначено інше, оригінальні тексти сайту, макет, графічні матеріали, дизайн інтерфейсу та код, створений для цього сайту, захищені чинним законодавством про авторське право. © 2026 Priyantha Harispaththuwa Tennege. Усі права захищено.",
  "You may open the website, share its public link and send an individual job link or screenshot for legitimate personal recruitment purposes. You may not copy, republish, sell, scrape, mirror or redistribute substantial parts of the website or present the design as your own without written permission.": "Ви можете переглядати сайт, поширювати загальнодоступне посилання та надсилати окреме посилання на вакансію або знімок екрана для законних особистих цілей, пов’язаних із працевлаштуванням. Без письмового дозволу заборонено копіювати, повторно публікувати, продавати, автоматично збирати, створювати дзеркальну копію чи розповсюджувати значні частини сайту або видавати його дизайн за власний.",
  "Job titles, general employment facts and public legal information may not be owned exclusively by this website. Vacancy availability and conditions must always be confirmed with the responsible employer or authorised recruitment provider.": "Назви посад, загальні відомості про працевлаштування та загальнодоступна правова інформація не обов’язково є виключною власністю цього сайту. Наявність вакансії та її умови завжди потрібно підтверджувати у відповідального роботодавця або уповноваженого постачальника послуг з працевлаштування.",
  "Names, logos and trademarks belonging to ACC SERVICE, WhatsApp, Facebook, Instagram, YouTube, LinkedIn, Apple, Microsoft, Google or other organisations remain the property of their respective owners. Their appearance does not transfer ownership to this website and does not imply endorsement unless expressly stated by the relevant rights holder.": "Назви, логотипи та торговельні марки ACC SERVICE, WhatsApp, Facebook, Instagram, YouTube, LinkedIn, Apple, Microsoft, Google та інших організацій залишаються власністю відповідних правовласників. Їх розміщення на сайті не передає права власності цьому сайту й не означає схвалення чи підтримку, якщо відповідний правовласник прямо не заявив про це.",
  "The ACC SERVICE branding identifies the recruitment contact website. Company details and recruitment responsibilities should be verified before applying.": "Бренд ACC SERVICE позначає вебсайт для зв’язку з рекрутером. Перед поданням заявки перевірте відомості про компанію та відповідальність за процес працевлаштування.",
  "To report a good-faith copyright or trademark concern, contact": "Щоб добросовісно повідомити про можливе порушення авторського права або прав на торговельну марку, зверніться за адресою",
  "and identify the protected work, the page concerned and your authority to act. Valid concerns will be reviewed promptly.": "та вкажіть захищений твір, відповідну сторінку й підставу, на якій ви дієте. Обґрунтовані звернення буде оперативно розглянуто.",
  "Interface restrictions such as disabled text selection or right-click discourage casual copying only. They do not create new legal rights, prevent screenshots or replace ordinary copyright enforcement.": "Обмеження інтерфейсу, наприклад вимкнення виділення тексту або клацання правою кнопкою миші, лише ускладнюють випадкове копіювання. Вони не створюють нових юридичних прав, не перешкоджають знімкам екрана й не замінюють звичайні механізми захисту авторського права.",
  "Safety & Authenticity | MetalWork Jobs": "Безпека та достовірність | ACC SERVICE",
  "How this page reduces confusion, protects candidates and keeps communication user-controlled.": "Як ця сторінка допомагає уникнути непорозумінь, захищає кандидатів і залишає контроль над спілкуванням за користувачем.",
  "This recruitment contact page is managed by": "Цією сторінкою для зв’язку з рекрутером керує",
  ". ACC SERVICE branding is used for recruitment contact. This page is not an embassy, consulate, government office or visa decision authority.": ". Бренд ACC SERVICE використовується для зв’язку з рекрутером. Ця сторінка не є посольством, консульством, державним органом або установою, що ухвалює рішення щодо віз.",
  "Shows job categories and short suitability requirements.": "Відображає категорії вакансій і короткі вимоги до кандидатів.",
  "Prepares a WhatsApp enquiry only after the visitor chooses a job and completes the form.": "Готує звернення у WhatsApp лише після того, як відвідувач обере вакансію та заповнить форму.",
  "Stores optional saved details only in the visitor’s browser on that device.": "Зберігає необов’язкові дані лише в браузері відвідувача на цьому пристрої.",
  "Provides links to selected social channels and a voluntary WhatsApp group.": "Надає посилання на вибрані соціальні мережі та добровільну групу WhatsApp.",
  "It does not automatically send messages or add anyone to a group.": "Сайт не надсилає повідомлення автоматично й не додає нікого до групи без згоди.",
  "It does not collect payments, upload documents or operate a candidate database.": "Сайт не приймає платежі, не завантажує документи та не веде базу даних кандидатів.",
  "It does not guarantee employment, employer documents, accommodation, appointments, visas, entry or residence.": "Сайт не гарантує працевлаштування, отримання документів від роботодавця, житла, запису на прийом, візи, в’їзду чи дозволу на проживання.",
  "It does not make consular, governmental or final hiring decisions.": "Сайт не ухвалює консульських, державних або остаточних рішень щодо прийняття на роботу.",
  "Before proceeding, confirm the responsible employer, workplace, contract type, pay, working time, accommodation terms, required documents and who will process your personal data. Do not send passports, identity documents, residence cards, visas, medical records, banking details or criminal-record documents in public groups or in the first unverified message.": "Перш ніж продовжити, перевірте відповідального роботодавця, місце роботи, тип договору, оплату, робочий час, умови проживання, необхідні документи та особу, яка оброблятиме ваші персональні дані. Не надсилайте паспорти, посвідчення особи, карти побиту, візи, медичні записи, банківські дані чи довідки про несудимість у публічні групи або в першому неперевіреному повідомленні.",
  "Email": "Електронна пошта",
  ". Include the page, job title and what appears incorrect. Genuine correction and safety reports should be reviewed promptly.": ". Вкажіть сторінку, назву вакансії та те, що, на вашу думку, є неправильним. Обґрунтовані повідомлення про виправлення та безпеку мають оперативно розглядатися.",
  "No website can be made completely immune to reports or platform restrictions. Sharing should remain relevant, truthful and non-repetitive. Do not use automation, misleading headlines, shortened links, guaranteed-job claims or guaranteed-visa claims.": "Жоден вебсайт не може бути повністю захищений від скарг або обмежень платформи. Поширюйте лише доречну й правдиву інформацію, не повторюючи її надмірно. Не використовуйте автоматизацію, оманливі заголовки, скорочені посилання чи твердження про гарантовану роботу або візу.",
  "WhatsApp Job Group | MetalWork Jobs": "Група вакансій у WhatsApp | ACC SERVICE",
  "The group is optional. It is used for vacancy updates and recruitment information. The website never adds you automatically.": "Участь у групі добровільна. Вона використовується для повідомлень про вакансії та інформації щодо працевлаштування. Сайт ніколи не додає вас автоматично.",
  "WhatsApp group members can see each other’s phone numbers.": "Учасники групи WhatsApp можуть бачити номери телефонів одне одного.",
  "Do not post passports, identity cards, residence permits, visa pages, health records, criminal records or banking information.": "Не публікуйте паспорти, посвідчення особи, дозволи на проживання, сторінки з візами, медичні записи, довідки про несудимість або банківську інформацію.",
  "No recruiter, employer or group administrator can guarantee a visa, appointment, entry or employment.": "Жоден рекрутер, роботодавець чи адміністратор групи не може гарантувати візу, запис на прийом, в’їзд або працевлаштування.",
  "Only the competent Polish consul or consular authority decides a visa application.": "Рішення щодо заяви на візу ухвалює лише компетентний польський консул або консульський орган.",
  "Do not send money, passwords, card details or one-time codes in the group.": "Не надсилайте в групі гроші, паролі, дані банківських карток або одноразові коди.",
  "You may leave or report the group at any time using WhatsApp controls.": "Ви можете будь-коли залишити групу або поскаржитися на неї за допомогою функцій WhatsApp.",
  "No spam, repeated advertising, harassment, discrimination, false documents, misleading visa claims or unofficial payment requests. Administrators may remove content or members to protect the group.": "Заборонені спам, повторна реклама, переслідування, дискримінація, підроблені документи, оманливі обіцянки щодо віз і неофіційні вимоги про оплату. Адміністратори можуть видаляти вміст або учасників для захисту групи.",
  "How this website uses device storage, prepares candidate-initiated WhatsApp messages and protects recruitment enquiries.": "Як цей вебсайт використовує сховище пристрою, готує повідомлення WhatsApp за ініціативою кандидата та захищає звернення щодо працевлаштування.",
  "The quick application form runs in your browser. This website does not submit your form to a website server and does not operate a server-side candidate database. It prepares a message that you may review and choose to send through WhatsApp.": "Форма швидкої заявки працює у вашому браузері. Цей вебсайт не надсилає заповнену форму на сервер і не веде серверної бази кандидатів. Він лише готує повідомлення, яке ви можете переглянути та за власним бажанням надіслати через WhatsApp.",
  "The initial contact is": "Початковий контакт здійснює",
  ", Poland, email": ", Польща, електронна пошта",
  ". A responsible employer or recruitment provider must be identified before your data is forwarded to that organisation or processed beyond the initial enquiry.": ". До передавання ваших даних цій організації або їх подальшої обробки має бути визначено відповідального роботодавця чи постачальника послуг з працевлаштування.",
  "The form uses your full name, email address, current country and city, selected job, relevant experience and selected languages. If you send the WhatsApp message, your WhatsApp account or telephone number and message content are also visible to the recipient.": "Форма використовує ваше повне ім’я, адресу електронної пошти, поточну країну й місто, обрану вакансію, відповідний досвід і вибрані мови. Якщо ви надішлете повідомлення через WhatsApp, одержувач також бачитиме ваш обліковий запис або номер телефону WhatsApp і вміст повідомлення.",
  "Your application profile is stored only when you actively select the remember option. It remains in the local storage of that browser and device until you remove it or clear browser data. Do not use the option on a shared or public device.": "Профіль заявки зберігається лише тоді, коли ви самостійно обираєте опцію запам’ятовування. Він залишається в локальному сховищі цього браузера та пристрою, доки ви його не видалите або не очистите дані браузера. Не використовуйте цю опцію на спільному чи публічному пристрої.",
  "The “Use my device location” button works only after you press it and allow browser location access. Your coordinates are used once to request an approximate city and country from the OpenStreetMap Nominatim reverse-geocoding service. This website does not store your coordinates. Check the filled city and country before continuing, and enter them manually if you prefer not to use location access.": "Кнопка «Використати геолокацію пристрою» працює лише після натискання та надання браузеру дозволу на доступ до місцезнаходження. Ваші координати одноразово використовуються для запиту приблизного міста й країни через сервіс зворотного геокодування OpenStreetMap Nominatim. Цей вебсайт не зберігає ваші координати. Перевірте заповнені місто й країну перед продовженням або введіть їх вручну, якщо не бажаєте використовувати геолокацію.",
  "Do not send passports, identity cards, visas, residence permits, health records, criminal-record documents or banking information in the first message or in a public group. Confirm the responsible organisation and secure channel first.": "Не надсилайте паспорти, посвідчення особи, візи, дозволи на проживання, медичні записи, довідки про несудимість або банківську інформацію в першому повідомленні чи публічній групі. Спочатку перевірте відповідальну організацію та захищений канал передавання.",
  "You may have rights to access, correct, delete, restrict or object to processing and to complain to UODO in Poland. Read the detailed": "Ви можете мати право на доступ до даних, їх виправлення, видалення, обмеження обробки або заперечення проти неї, а також право подати скаргу до UODO у Польщі. Докладніше дивіться в документі",
  "for purposes, possible legal bases, recipients, retention and candidate rights.": "щодо цілей і можливих правових підстав обробки, одержувачів, строків зберігання та прав кандидатів.",
  "WhatsApp, email and social-media services process data under their own privacy rules. Nothing is sent automatically by this website. You decide whether to open an external service and send a message.": "WhatsApp, електронна пошта та соціальні мережі обробляють дані відповідно до власних правил конфіденційності. Цей вебсайт нічого не надсилає автоматично. Ви самі вирішуєте, чи відкривати зовнішній сервіс і надсилати повідомлення.",
  "EU Recruitment Data Notice | MetalWork Jobs": "Повідомлення про дані кандидатів у ЄС | ACC SERVICE",
  "Plain-language information about candidate data used for a job enquiry, the WhatsApp application flow and vacancy-specific recruitment processing.": "Зрозуміла інформація про дані кандидатів, що використовуються для звернення щодо вакансії, подання заявки через WhatsApp та обробки даних у межах конкретного набору.",
  "This notice covers the initial recruitment enquiry prepared on this website and any candidate-initiated message sent to the recruitment contact. It does not replace a vacancy-specific privacy notice from the responsible employer or recruitment provider.": "Це повідомлення стосується початкового звернення щодо працевлаштування, підготовленого на цьому сайті, та будь-якого повідомлення, яке кандидат самостійно надсилає рекрутеру. Воно не замінює повідомлення про конфіденційність для конкретної вакансії, яке має надати відповідальний роботодавець або постачальник послуг з працевлаштування.",
  "The website contact is": "Контактна особа на сайті —",
  ", Poland, email:": ", Польща, електронна пошта:",
  ". The website itself does not receive form data on a server. If you choose to send the prepared message, the recruitment contact receives it through WhatsApp. Before your information is forwarded to or used by another organisation, the responsible employer or recruitment provider should be identified and its controller details and vacancy-specific privacy information should be provided.": ". Сам вебсайт не отримує дані форми на сервер. Якщо ви вирішите надіслати підготовлене повідомлення, рекрутер отримає його через WhatsApp. Перш ніж передавати ваші дані іншій організації або використовувати їх для неї, потрібно визначити відповідального роботодавця чи постачальника послуг з працевлаштування та надати інформацію про контролера даних і конфіденційність для конкретної вакансії.",
  "The form uses your full name, email address, current country and city, selected job, relevant experience and selected languages. WhatsApp will also reveal the account or telephone number from which you send the message. The website does not ask for a passport, identity card, visa, residence permit, health data, criminal-record data, banking data or other sensitive documents at the first-contact stage.": "Форма використовує ваше повне ім’я, адресу електронної пошти, поточну країну й місто, обрану вакансію, відповідний досвід і вибрані мови. WhatsApp також розкриває обліковий запис або номер телефону, з якого ви надсилаєте повідомлення. На етапі першого контакту сайт не запитує паспорт, посвідчення особи, візу, дозвіл на проживання, дані про здоров’я, судимість, банківські дані чи інші конфіденційні документи.",
  "Your data is used to answer your enquiry, check basic suitability for the selected vacancy, communicate possible next steps and, only where appropriate, refer your enquiry to the responsible employer or recruitment provider.": "Ваші дані використовуються для відповіді на звернення, попередньої перевірки відповідності обраній вакансії, повідомлення про можливі наступні кроки та, лише за потреби, передавання звернення відповідальному роботодавцю або постачальнику послуг з працевлаштування.",
  "Depending on the role of the person or organisation processing the data, the legal basis may include taking steps at your request before a possible employment contract, compliance with legal obligations, or legitimate interests in managing candidate communication. Separate, optional consent should be used if you ask to be considered for future vacancies after the current recruitment ends. No consent box should be pre-selected.": "Залежно від ролі особи чи організації, яка обробляє дані, правовою підставою може бути вжиття заходів на ваш запит до укладення можливого трудового договору, виконання юридичних зобов’язань або законний інтерес в організації спілкування з кандидатами. Якщо після завершення поточного набору ви бажаєте, щоб вас розглядали для майбутніх вакансій, для цього має використовуватися окрема необов’язкова згода. Поле згоди не повинно бути позначене заздалегідь.",
  "Your information is not published by this website. After you send a message, it may be shared only where necessary with the responsible employer, authorised recruitment provider or service provider supporting the communication. Your data should not be forwarded to an unidentified organisation. WhatsApp/Meta processes messages and account data under its own terms and privacy rules.": "Цей вебсайт не публікує вашу інформацію. Після надсилання повідомлення дані можуть передаватися лише за необхідності відповідальному роботодавцю, уповноваженому постачальнику послуг з працевлаштування або постачальнику сервісу зв’язку. Ваші дані не слід передавати невстановленій організації. WhatsApp/Meta обробляє повідомлення та дані облікового запису відповідно до власних умов і правил конфіденційності.",
  "WhatsApp and other external communication services may process information outside Poland or the European Economic Area under their own transfer mechanisms. Do not use a public WhatsApp group to send application data or confidential documents. Use direct contact and confirm the recipient first.": "WhatsApp та інші зовнішні засоби зв’язку можуть обробляти інформацію за межами Польщі або Європейської економічної зони відповідно до власних механізмів передавання даних. Не надсилайте дані заявки або конфіденційні документи в публічну групу WhatsApp. Використовуйте прямий контакт і спочатку перевіряйте одержувача.",
  "The website has no server-side application database. Optional saved form details remain only in your browser until you delete them, clear browser data or use the available forget option. Recruitment correspondence should be reviewed and deleted or anonymised when the relevant recruitment ends and the data is no longer needed, unless a legal obligation, documented legal-claims period or your separate consent for future vacancies justifies longer retention.": "Сайт не має серверної бази заявок. Необов’язково збережені дані форми залишаються лише у вашому браузері, доки ви їх не видалите, не очистите дані браузера або не скористаєтеся функцією видалення збережених даних. Листування щодо працевлаштування слід переглянути та видалити або знеособити після завершення відповідного набору, коли дані більше не потрібні, якщо довший строк зберігання не обґрунтований юридичним обов’язком, документально підтвердженим строком для правових вимог або вашою окремою згодою на майбутні вакансії.",
  "Where applicable, you may request access, correction, deletion, restriction, data portability or object to processing based on legitimate interests. You may withdraw optional future-vacancy consent at any time without affecting earlier lawful processing. You may lodge a complaint with the President of the Personal Data Protection Office (UODO) in Poland.": "У відповідних випадках ви можете вимагати доступу до даних, їх виправлення, видалення, обмеження обробки чи перенесення, а також заперечити проти обробки на підставі законного інтересу. Ви можете будь-коли відкликати необов’язкову згоду на розгляд для майбутніх вакансій, не впливаючи на законність попередньої обробки. Ви можете подати скаргу Президенту Управління із захисту персональних даних (UODO) у Польщі.",
  "This website does not automatically rank, accept or reject candidates and does not make a final hiring decision. A human recruitment contact reviews candidate-initiated enquiries. The final employment decision belongs to the responsible employer.": "Цей вебсайт не ранжує кандидатів автоматично, не приймає та не відхиляє їх і не ухвалює остаточних рішень щодо працевлаштування. Звернення, ініційовані кандидатами, переглядає рекрутер. Остаточне рішення про працевлаштування ухвалює відповідальний роботодавець.",
  "Provide accurate, current and complete information. Do not send forged, misleading or unnecessary documents. Before sending sensitive documents later in a recruitment process, confirm the responsible organisation, the purpose, the secure transmission method and the applicable privacy notice.": "Надавайте точну, актуальну та повну інформацію. Не надсилайте підроблені, оманливі або непотрібні документи. Перш ніж пізніше в процесі працевлаштування надсилати конфіденційні документи, перевірте відповідальну організацію, мету запиту, захищений спосіб передавання та відповідне повідомлення про конфіденційність.",
  "This page is a practical transparency notice, not individual legal advice and not a substitute for a lawyer or data protection officer reviewing the actual recruitment arrangement. The exact controller roles, retention period and lawful basis must match the real vacancy and working relationship.": "Ця сторінка є практичним повідомленням про прозорість обробки даних, а не індивідуальною юридичною консультацією і не замінює перевірку фактичної схеми працевлаштування юристом або відповідальним за захист даних. Фактичні ролі контролерів, строки зберігання та правові підстави мають відповідати реальній вакансії та трудовим відносинам.",
  "Clear responsibilities for recruitment, work permits, visa applications, WhatsApp contact and candidate information.": "Чіткий розподіл відповідальності за працевлаштування, дозволи на роботу, візові заяви, зв’язок через WhatsApp та інформацію кандидатів.",
  "This website provides general job information and a direct recruitment contact with": "Цей вебсайт надає загальну інформацію про вакансії та прямий контакт із рекрутером",
  ", based in Poland. ACC SERVICE branding identifies the recruitment contact. This website is not an embassy, consulate, government office or visa decision authority.": ", який перебуває в Польщі. Бренд ACC SERVICE позначає контакт для рекрутингу. Цей вебсайт не є посольством, консульством, державним органом або установою, що ухвалює рішення щодо віз.",
  "Job cards show general suitability requirements. Vacancy availability, employer identity, pay, working time, accommodation, contract type, workplace and all final conditions must be confirmed before the candidate accepts an offer or sends sensitive documents.": "Картки вакансій містять загальні вимоги до кандидатів. Наявність вакансії, особу роботодавця, оплату, робочий час, проживання, тип договору, місце роботи та всі остаточні умови необхідно підтвердити до прийняття пропозиції або надсилання конфіденційних документів.",
  "Submitting an enquiry does not create an employment contract, promise of work or right to any particular conditions.": "Надсилання звернення не створює трудового договору, гарантії працевлаштування або права на будь-які конкретні умови.",
  "For a confirmed vacancy, the responsible employer may apply for or provide the employer-side documents required by the applicable procedure, including a work permit and employment or visa-support documents where appropriate.": "Для підтвердженої вакансії відповідальний роботодавець може подати заяву на отримання або надати документи з боку роботодавця, передбачені відповідною процедурою, зокрема дозвіл на роботу та документи для працевлаштування або підтримки візової заяви, якщо це необхідно.",
  "A work permit or support letter is not a visa and does not guarantee a visa, border entry, residence permit or employment start. Before work begins, the responsible employer must verify that the foreign national holds a valid document allowing lawful stay and work in Poland.": "Дозвіл на роботу або лист підтримки не є візою та не гарантує отримання візи, перетин кордону, дозвіл на проживання чи початок роботи. До початку роботи відповідальний роботодавець повинен перевірити, чи має іноземець чинний документ, що дозволяє законно перебувати та працювати в Польщі.",
  "Only the competent Polish consul or consular authority processes and decides a visa application. Using a recruiter, intermediary, support letter or employer document does not create preferential treatment and cannot guarantee an appointment or positive decision.": "Заяву на візу розглядає та рішення щодо неї ухвалює лише компетентний польський консул або консульський орган. Звернення до рекрутера чи посередника, наявність листа підтримки або документа роботодавця не надають переваг і не гарантують запису на прийом чи позитивного рішення.",
  "The candidate is responsible for submitting a complete and truthful application, using valid documents, following the current instructions of the competent embassy or consulate, paying official fees through official channels, attending any appointment or interview and responding to requests for additional documents.": "Кандидат відповідає за подання повної та правдивої заяви, використання чинних документів, дотримання актуальних інструкцій компетентного посольства або консульства, сплату офіційних зборів через офіційні канали, відвідування призначеного прийому чи співбесіди та надання додаткових документів на запит.",
  "Providing false information or forged documents may lead to refusal and other legal consequences.": "Надання неправдивої інформації або підроблених документів може призвести до відмови та інших правових наслідків.",
  "Official guidance:": "Офіційна інформація:",
  "Office for Foreigners – visas": "Управління у справах іноземців — візи",
  "and the website of the competent Polish embassy or consulate.": "та вебсайт відповідного польського посольства або консульства.",
  "Priyantha may explain recruitment steps, help organise application information and support preparation of a visa application. This is practical administrative assistance only. It is not legal representation, consular processing or a guarantee of any decision.": "Пріянта може пояснити етапи працевлаштування, допомогти впорядкувати інформацію для заявки та підтримати підготовку візової заяви. Це лише практична адміністративна допомога, а не юридичне представництво, консульський розгляд чи гарантія будь-якого рішення.",
  "This website does not collect recruitment fees, visa fees, card payments or banking information. Official consular fees must be paid only through the official procedure specified by the relevant embassy or consulate. Never send bank-card details, passwords or one-time codes through WhatsApp.": "Цей вебсайт не стягує плату за працевлаштування чи візу, не приймає карткові платежі та не збирає банківську інформацію. Офіційні консульські збори потрібно сплачувати лише за процедурою, визначеною відповідним посольством або консульством. Ніколи не надсилайте через WhatsApp дані банківської картки, паролі або одноразові коди.",
  "The candidate starts all WhatsApp contact voluntarily. The website does not send bulk messages, add users to groups automatically or contact saved profiles without a new user action. Candidates may stop contact, leave the group or block the recruiter at any time.": "Кандидат самостійно ініціює будь-яке спілкування через WhatsApp. Сайт не надсилає масові повідомлення, не додає користувачів до груп автоматично та не зв’язується зі збереженими профілями без нової дії користувача. Кандидати можуть будь-коли припинити спілкування, залишити групу або заблокувати рекрутера.",
  "WhatsApp is an external Meta service with its own terms and privacy practices.": "WhatsApp є зовнішнім сервісом компанії Meta зі своїми умовами використання та правилами конфіденційності.",
  "Do not post or send passports, identity cards, residence permits, visa pages, health data, criminal-record documents or banking information in the public job group or first message. Such documents should only be requested later for a confirmed vacancy through a secure and clearly explained process.": "Не публікуйте й не надсилайте паспорти, посвідчення особи, дозволи на проживання, сторінки з візами, дані про здоров’я, довідки про несудимість або банківську інформацію в публічній групі вакансій чи в першому повідомленні. Такі документи можуть запитуватися лише пізніше для підтвердженої вакансії через захищену процедуру з чітким поясненням.",
  "Information may change. Report inaccurate job content, impersonation, suspicious payment requests or misuse of personal data directly to": "Інформація може змінюватися. Повідомляйте про неточні відомості щодо вакансій, видавання себе за іншу особу, підозрілі вимоги про оплату або неправомірне використання персональних даних безпосередньо за адресою",
  ". Candidates may also contact the competent employer, authority or the Polish Personal Data Protection Office where appropriate.": ". За потреби кандидати також можуть звернутися до відповідального роботодавця, компетентного органу або польського Управління із захисту персональних даних.",
  "No website wording or technical measure can prevent all false reports, platform restrictions, fraud attempts or legal disputes. Compliance depends on accurate information, documented authority, respectful opt-in communication, proper data handling and current law. This notice is general information and is not a substitute for advice from a qualified Polish lawyer.": "Жодне формулювання на сайті чи технічний захід не може запобігти всім неправдивим скаргам, обмеженням платформи, спробам шахрайства або юридичним спорам. Дотримання вимог залежить від точності інформації, документально підтверджених повноважень, ввічливого спілкування за згодою користувача, належної обробки даних і чинного законодавства. Це повідомлення містить загальну інформацію та не замінює консультацію кваліфікованого польського юриста.",
  "This website includes a": "Цей вебсайт містить документ",
  ",": ",",
  ". These pages describe the current technical setup. They must be updated if the real recruitment process, controller, data recipients, tracking tools or retention rules change.": ". Ці сторінки описують поточні технічні налаштування. Їх потрібно оновити, якщо зміняться фактичний процес працевлаштування, контролер даних, одержувачі даних, інструменти відстеження або правила зберігання.",
  "This website offers Ukrainian and Spanish translations through Google Translate. When you choose either language, your browser loads Google's translation service. Google may process technical information such as your IP address and page content under its own terms and privacy policy. English, Polish and Russian use the website's built-in translations.": "Українська та іспанська версії перекладені й вбудовані безпосередньо в цей сайт. Зовнішній сервіс автоматичного перекладу не використовується.",
  "Ukrainian and Spanish versions are provided through Google Translate. Loading this service may involve Google cookies or similar technical identifiers and the processing of technical data under Google's own privacy terms. English, Polish and Russian use built-in website translations.": "Українська та іспанська версії перекладені й зберігаються безпосередньо на сайті. Для їх відображення зовнішній сервіс перекладу не завантажується.",
  "International recruiter support for welders, metalworkers, production specialists and drivers. Choose the right role, save your details once and review one clear WhatsApp application before sending.": "Міжнародна рекрутингова підтримка для зварювальників, металообробників, працівників виробництва та водіїв. Оберіть відповідну посаду, один раз заповніть свої дані й перевірте підготовлену заявку у WhatsApp перед надсиланням.",
  "🤝 Reliable employer · Friendly coordinators": "🤝 Надійний роботодавець · Доброзичливі координатори",
  "Benefits and support are confirmed for each vacancy and depend on candidate eligibility and final employment conditions.": "Переваги та види підтримки підтверджуються для кожної вакансії окремо й залежать від відповідності кандидата вимогам та остаточних умов працевлаштування.",
  "Choose one of the three job categories below to compare the experience and skills required for each role. Salary, location, working hours and current conditions are shared in the related social-media vacancy post and confirmed by the recruiter.": "Оберіть одну з трьох категорій нижче, щоб порівняти вимоги до досвіду та навичок для кожної посади. Зарплата, місце роботи, графік та актуальні умови зазначаються у відповідному оголошенні в соціальних мережах і підтверджуються рекрутером.",
  "Recruitment support and employer documents can assist an application, but they do not create a right to a visa or entry.": "Допомога рекрутера та документи роботодавця можуть підтримати подання заяви, але не надають права на отримання візи чи в’їзд до країни.",
  "Only the competent Polish consular authority processes and decides a visa application. This website, recruiter and employer cannot guarantee a visa, appointment, entry or residence decision.": "Заяву на візу розглядає та рішення щодо неї ухвалює лише компетентний польський консульський орган. Цей сайт, рекрутер і роботодавець не можуть гарантувати візу, запис на прийом, в’їзд або рішення щодо проживання.",
  "For a confirmed vacancy, the responsible employer may provide the applicable employer-side documents, such as a work permit and support letter. Their existence does not guarantee a visa.": "Для підтвердженої вакансії відповідальний роботодавець може надати необхідні документи зі свого боку, наприклад дозвіл на роботу та лист підтримки. Наявність цих документів не гарантує отримання візи.",
  "The applicant must provide complete and truthful information, use valid documents, follow the correct embassy or consulate instructions and attend any required appointment or interview.": "Заявник повинен надати повну й правдиву інформацію, використовувати чинні документи, дотримуватися інструкцій відповідного посольства або консульства та відвідати призначений прийом чи співбесіду.",
  "I may provide practical support with organising the visa application and explaining required documents. This is administrative assistance only, not a consular decision, legal representation or visa guarantee. Read the": "Я можу надати практичну допомогу з упорядкуванням візової заяви та поясненням необхідних документів. Це лише адміністративна допомога, а не консульське рішення, юридичне представництво чи гарантія отримання візи. Ознайомтеся з документом",
  "International Recruiter · Industrial, Technical & Transport Jobs": "Міжнародний рекрутер · Промисловість, технічні спеціальності та транспорт",
  "Contact me directly with your profession, experience and current location. If your profile matches a current vacancy, the recruitment team may contact you with the next steps.": "Зв’яжіться зі мною безпосередньо та вкажіть свою професію, досвід і поточне місце перебування. Якщо ваш профіль відповідатиме актуальній вакансії, команда рекрутингу може повідомити вам наступні кроки.",
  "This is a recruitment contact website. It is not an embassy, consulate, government office or guarantee of employment, work permit, visa or entry.": "Це вебсайт для зв’язку з рекрутером. Він не є посольством, консульством чи державним органом і не гарантує працевлаштування, дозволу на роботу, візи або в’їзду.",
  "Explore industrial, technical, production and transport jobs in Poland. Choose a suitable role and apply directly through WhatsApp with recruiter Priyantha.": "Перегляньте вакансії у промисловості, технічній сфері, виробництві та транспорті в Польщі. Оберіть відповідну посаду й подайте заявку безпосередньо через WhatsApp рекрутеру Пріянті.",
  "Direct Recruitment Jobs in Poland": "Вакансії в Польщі · Прямий набір",
  "Industrial, technical, production and transport jobs across Poland. View jobs, apply on WhatsApp and join the Facebook job group for updates.": "Вакансії у промисловості, технічній сфері, виробництві та транспорті по всій Польщі. Переглядайте пропозиції, подавайте заявки через WhatsApp і приєднуйтеся до групи вакансій у Facebook, щоб отримувати оновлення.",
  "Direct recruitment jobs in Poland social preview with ACC SERVICE recruitment contact and Facebook group button": "Попередній перегляд вакансій у Польщі з прямим набором персоналу, контактами ACC SERVICE та кнопкою групи Facebook",
  "Candidate-initiated recruitment contact website. Job availability, responsible employer identity and final employment conditions are confirmed separately for each vacancy. This website is not an embassy, consulate or government service.": "Вебсайт для звернень щодо працевлаштування, які кандидат ініціює самостійно. Наявність вакансії, особа відповідального роботодавця та остаточні умови працевлаштування підтверджуються окремо для кожної вакансії. Цей сайт не є посольством, консульством або державною службою.",
  "© 2026 Priyantha Harispaththuwa Tennege. All rights reserved. Third-party names, logos and trademarks remain the property of their respective owners.": "© 2026 Priyantha Harispaththuwa Tennege. Усі права захищено. Назви, логотипи та торговельні марки третіх осіб залишаються власністю відповідних правовласників.",
  "Your browser can suggest saved name, email and address details. You can also use device location to fill only your current city and country.": "Браузер може запропонувати збережені ім’я, електронну пошту та адресу. Ви також можете скористатися геолокацією пристрою, щоб заповнити лише поточні місто та країну."
};
  const ES = {
  "Jobs in Poland | Industrial, Technical & Transport Jobs": "Empleo en Polonia | Industria, puestos técnicos y transporte",
  "Skip to jobs": "Ir a las ofertas",
  "DIRECT RECRUITMENT · POLAND": "CONTRATACIÓN DIRECTA · POLONIA",
  "Menu": "Menú",
  "Jobs": "Ofertas de empleo",
  "How it works": "Cómo funciona",
  "Visa information": "Información sobre visados",
  "Job updates": "Novedades de empleo",
  "Contact": "Contacto",
  "Quick Apply": "Solicitud rápida",
  "DIRECT RECRUITMENT": "CONTRATACIÓN DIRECTA",
  "JOBS IN POLAND · HUMAN RECRUITER CONTACT": "EMPLEO EN POLONIA · CONTACTO CON UN RECLUTADOR",
  "Connecting skilled people with trusted jobs in Poland.": "Conectamos a profesionales con oportunidades de empleo fiables en Polonia.",
  "View Jobs": "Ver ofertas",
  "Ask Job AI": "Consultar a la IA sobre empleo",
  "💰 Stable salary": "💰 Salario estable",
  "📄 Contract + ZUS": "📄 Contrato + ZUS",
  "🏠 Accommodation provided": "🏠 Alojamiento incluido",
  "✅ TRC & document support": "✅ Asistencia con TRC y documentación",
  "International Recruiter": "Reclutador internacional",
  "QUICK JOB MATCH": "ENCUENTRA TU EMPLEO",
  "Find the right job with AI": "Encuentra el empleo adecuado con IA",
  "Answer a few simple questions. No popup and nothing is sent automatically.": "Responda a unas preguntas sencillas. No se abre ninguna ventana emergente ni se envía nada automáticamente.",
  "Choose a category": "Elija una categoría",
  "Tap the job type that matches your experience.": "Seleccione el tipo de trabajo que se ajuste a su experiencia.",
  "Complete details once": "Complete sus datos una sola vez",
  "Save your application profile on this device only when you choose to.": "Guarde su perfil de solicitud en este dispositivo solo si así lo desea.",
  "Review and send": "Revisar y enviar",
  "Nothing is sent until you press Send inside WhatsApp.": "El mensaje no se enviará hasta que pulse «Enviar» en WhatsApp.",
  "Choose a job category": "Elija una categoría profesional",
  "Important visa information": "Información importante sobre visados",
  "Decision by the Polish consul": "Decisión del cónsul polaco",
  "Employer-side documents": "Documentos del empleador",
  "Candidate responsibility": "Responsabilidad del candidato",
  "full Legal Notice": "aviso legal completo",
  "Follow job updates": "Siga las novedades de empleo",
  "Join voluntarily for new vacancies and recruitment updates. This website does not send automatic messages.": "Únase voluntariamente para recibir nuevas ofertas e información de contratación. Este sitio web no envía mensajes automáticamente.",
  "WhatsApp Job Group": "Grupo de empleo de WhatsApp",
  "Facebook Job Group": "Grupo de empleo de Facebook",
  "Direct WhatsApp": "Contacto directo por WhatsApp",
  "Contact Priyantha": "Contactar con Priyantha",
  "MetalWork Jobs in Poland": "Empleos de metalurgia en Polonia",
  "No advertising cookies": "Sin cookies publicitarias",
  "No automatic hiring decisions": "Sin decisiones automatizadas de contratación",
  "No server-side application database": "Sin base de datos de solicitudes en el servidor",
  "Candidate Privacy": "Privacidad de los candidatos",
  "EU Recruitment Data": "Datos de contratación de la UE",
  "Cookies & Device Storage": "Cookies y almacenamiento en el dispositivo",
  "Copyright & Trademarks": "Derechos de autor y marcas",
  "Legal Notice": "Aviso legal",
  "WhatsApp Group Rules": "Normas del grupo de WhatsApp",
  "Accessibility": "Accesibilidad",
  "Home": "Inicio",
  "Apply": "Solicitar empleo",
  "Full name *": "Nombre completo *",
  "Email address *": "Correo electrónico *",
  "Current country *": "País de residencia actual *",
  "Current city *": "Ciudad actual *",
  "Use my device location": "Usar la ubicación del dispositivo",
  "Selected job *": "Puesto seleccionado *",
  "Relevant experience *": "Experiencia relevante *",
  "Choose experience": "Seleccione su experiencia",
  "No experience": "Sin experiencia",
  "Less than 1 year": "Menos de 1 año",
  "1–2 years": "1–2 años",
  "3–5 years": "3–5 años",
  "More than 5 years": "Más de 5 años",
  "Languages you speak *": "Idiomas que habla *",
  "English": "Inglés",
  "Polish": "Polaco",
  "Russian": "Ruso",
  "Do not send sensitive documents in the first message.": "No envíe documentos confidenciales en el primer mensaje.",
  "Candidate Privacy Notice": "Aviso de privacidad para candidatos",
  "EU Recruitment Data Notice": "Aviso sobre datos de contratación de la UE",
  "Prepare WhatsApp Application": "Preparar solicitud por WhatsApp",
  "Review your application": "Revise su solicitud",
  "WhatsApp message preview": "Vista previa del mensaje de WhatsApp",
  "Open WhatsApp": "Abrir WhatsApp",
  "View more jobs": "Ver más ofertas",
  "Welcome back": "Bienvenido/a de nuevo",
  "Choose a job": "Elegir un puesto",
  "Direct contact": "Contacto directo",
  "Update details": "Actualizar datos",
  "Forget details": "Borrar datos guardados",
  "Chat with Recruitment AI": "Chat con el asistente de selección IA",
  "Chat language": "Idioma del chat",
  "Chat message": "Mensaje del chat",
  "Send message": "Enviar mensaje",
  "Close chat": "Cerrar chat",
  "Recruitment support": "Asistencia de selección",
  "Choose language": "Elegir idioma",
  "Site language": "Idioma del sitio web",
  "Privacy and safety summary": "Resumen de privacidad y seguridad",
  "Legal and information links": "Enlaces legales e informativos",
  "Go to home": "Ir al inicio",
  "Go to homepage": "Ir a la página de inicio",
  "Switch theme": "Cambiar tema",
  "Job categories": "Categorías profesionales",
  "Contact on WhatsApp": "Contactar por WhatsApp",
  "Enter your full name": "Introduzca su nombre completo",
  "Country": "País",
  "City": "Ciudad",
  "Type your question…": "Escriba su pregunta…",
  "Read the job group rules and join voluntarily.": "Lea las normas del grupo de empleo y únase voluntariamente.",
  "Need help finding the right job?": "¿Necesita ayuda para encontrar el empleo adecuado?",
  "Start Chat": "Iniciar chat",
  "Maybe Later": "Quizás más tarde",
  "Online · Professional job support": "En línea · Asistencia profesional de empleo",
  "Do not enter passport, ID, visa or banking details here.": "No introduzca aquí datos del pasaporte, documento de identidad, visado ni información bancaria.",
  "All": "Todos",
  "All Jobs": "Todas las ofertas",
  "Welding": "Soldadura",
  "Bus Driver": "Conductor de autobús",
  "Locksmith / Grinder": "Cerrajero / amolador",
  "Metalwork": "Metalurgia",
  "Production Worker": "Operario/a de producción",
  "Production": "Producción",
  "Painter": "Pintor/a",
  "Painting": "Pintura",
  "Electrician": "Electricista",
  "Electrical": "Electricidad",
  "Other Jobs": "Otros empleos",
  "Profile matching": "Adecuación del perfil",
  "Typical work": "Funciones habituales",
  "Experience & suitability": "Experiencia y adecuación",
  "No jobs are currently listed in this category.": "Actualmente no hay ofertas en esta categoría.",
  "Select a job": "Seleccione un puesto",
  "Select at least one language: EN, PL or RU.": "Seleccione al menos un idioma: EN, PL o RU.",
  "Location could not be detected. Enter city and country manually.": "No se pudo detectar la ubicación. Introduzca la ciudad y el país manualmente.",
  "Location permission was not allowed. Enter city and country manually.": "No se concedió permiso de ubicación. Introduzca la ciudad y el país manualmente.",
  "Your device could not determine its location. Try again or enter it manually.": "El dispositivo no pudo determinar su ubicación. Inténtelo de nuevo o introdúzcala manualmente.",
  "Location request timed out. Try again or enter it manually.": "Se agotó el tiempo de espera de la ubicación. Inténtelo de nuevo o introdúzcala manualmente.",
  "Location is not supported in this browser. Enter city and country manually.": "Este navegador no admite la geolocalización. Introduzca la ciudad y el país manualmente.",
  "Requesting location permission…": "Solicitando permiso de ubicación…",
  "Finding your city and country…": "Buscando su ciudad y país…",
  "Switch to light theme": "Cambiar al tema claro",
  "Switch to dark theme": "Cambiar al tema oscuro",
  "Open menu": "Abrir menú",
  "Close menu": "Cerrar menú",
  "Close": "Cerrar",
  "Page not found": "Página no encontrada",
  "The requested page is unavailable.": "La página solicitada no está disponible.",
  "← Go to jobs": "← Ir a las ofertas",
  "← Back to jobs": "← Volver a las ofertas",
  "← Back to job updates": "← Volver a las novedades de empleo",
  "ACCESSIBILITY": "ACCESIBILIDAD",
  "Accessibility information for the mobile-first recruitment contact website.": "Información de accesibilidad del sitio web de contacto de selección, diseñado para móviles.",
  "Accessibility approach": "Criterios de accesibilidad",
  "Reduced motion": "Movimiento reducido",
  "Assistance": "Asistencia",
  "COOKIES & DEVICE STORAGE": "COOKIES Y ALMACENAMIENTO EN EL DISPOSITIVO",
  "Cookies & Device Storage Notice": "Aviso sobre cookies y almacenamiento en el dispositivo",
  "No advertising or behavioural tracking": "Sin publicidad ni seguimiento del comportamiento",
  "Theme preference": "Preferencia de tema",
  "Browser autofill and optional application-profile memory": "Autorrelleno del navegador y almacenamiento opcional del perfil de solicitud",
  "Local storage is not a secure vault": "El almacenamiento local no es una caja fuerte",
  "External services": "Servicios externos",
  "COPYRIGHT & TRADEMARKS": "DERECHOS DE AUTOR Y MARCAS",
  "Copyright & Trademark Notice": "Aviso de derechos de autor y marcas",
  "Website content": "Contenido del sitio web",
  "Permitted use": "Uso permitido",
  "Job information": "Información sobre las ofertas",
  "Third-party logos and trademarks": "Logotipos y marcas de terceros",
  "Profile artwork": "Elementos gráficos del perfil",
  "Copyright or trademark concerns": "Consultas sobre derechos de autor o marcas",
  "No security guarantee from copy blocking": "Bloquear la copia no garantiza la seguridad",
  "Safety & Authenticity": "Seguridad y autenticidad",
  "Who manages this page": "Quién gestiona esta página",
  "What the website does": "Qué hace el sitio web",
  "What the website does not do": "Qué no hace el sitio web",
  "Verify before relying on an offer": "Verifique la oferta antes de confiar en ella",
  "Report incorrect or suspicious information": "Notifique información incorrecta o sospechosa",
  "Platform sharing": "Difusión en plataformas",
  "WHATSAPP JOB GROUP": "GRUPO DE EMPLEO DE WHATSAPP",
  "Join only if you want job updates.": "Únase solo si desea recibir novedades de empleo.",
  "Before joining": "Antes de unirse",
  "Group conduct": "Normas de conducta del grupo",
  "I understand that my phone number will be visible to group members and I will not share sensitive documents in the group.": "Entiendo que los miembros del grupo podrán ver mi número de teléfono y que no compartiré documentos confidenciales en el grupo.",
  "I agree to use the group only for legitimate job information and respectful communication.": "Acepto utilizar el grupo únicamente para información legítima sobre empleo y una comunicación respetuosa.",
  "Open WhatsApp Job Group": "Abrir el grupo de empleo de WhatsApp",
  "CANDIDATE PRIVACY NOTICE": "AVISO DE PRIVACIDAD PARA CANDIDATOS",
  "Website data flow": "Cómo se gestionan los datos en el sitio web",
  "Recruitment contact": "Contacto de selección",
  "Information you enter": "Información que introduce",
  "Optional device memory": "Almacenamiento opcional en el dispositivo",
  "Optional device location": "Ubicación opcional del dispositivo",
  "Sensitive documents": "Documentos confidenciales",
  "Your rights and detailed EU information": "Sus derechos e información detallada de la UE",
  "External communication services": "Servicios externos de comunicación",
  "EU RECRUITMENT DATA": "DATOS DE CONTRATACIÓN DE LA UE",
  "1. Scope of this notice": "1. Alcance de este aviso",
  "2. Initial contact and controller information": "2. Contacto inicial e información del responsable",
  "3. Data used for the first enquiry": "3. Datos utilizados en la primera consulta",
  "4. Purpose of processing": "4. Finalidad del tratamiento",
  "5. Possible legal bases": "5. Posibles bases jurídicas",
  "6. Recipients and sharing": "6. Destinatarios y comunicación de datos",
  "7. International transfers and external services": "7. Transferencias internacionales y servicios externos",
  "8. Retention": "8. Conservación de los datos",
  "9. Your GDPR rights": "9. Sus derechos conforme al RGPD",
  "10. No solely automated hiring decision": "10. No se toman decisiones de contratación exclusivamente automatizadas",
  "11. Candidate responsibilities": "11. Responsabilidades del candidato",
  "12. Important legal limitation": "12. Limitación jurídica importante",
  "LEGAL NOTICE": "AVISO LEGAL",
  "1. Purpose and identity": "1. Finalidad e identidad",
  "2. Employment and vacancy information": "2. Información sobre empleo y vacantes",
  "3. Work permit and employer-side documents": "3. Permiso de trabajo y documentos del empleador",
  "4. Visa responsibility and decision": "4. Responsabilidad y decisión sobre el visado",
  "5. Recruitment and visa-application support": "5. Asistencia de selección y solicitud de visado",
  "6. No payments through this website": "6. No se realizan pagos a través de este sitio web",
  "7. WhatsApp communication": "7. Comunicación por WhatsApp",
  "8. Sensitive documents": "8. Documentos confidenciales",
  "9. Accuracy, complaints and corrections": "9. Exactitud, reclamaciones y correcciones",
  "10. No absolute guarantee": "10. No existe una garantía absoluta",
  "Legal and data-protection documents": "Documentos legales y de protección de datos",
  "Warehouse & Logistics": "Almacén y logística",
  "Production & Operations": "Producción y operaciones",
  "Technical & Specialized Roles": "Puestos técnicos y especializados",
  "All 18 Jobs": "Los 18 empleos",
  "Ukrainian UK": "Ucraniano UK",
  "Spanish ES": "Español ES",
  "Ukrainian": "Ucraniano",
  "Spanish": "Español",
  "Automated website translation": "Traducciones integradas en el sitio web",
  "Translation service": "Idiomas del sitio web",
  "rent city and country.": "Introduzca la ciudad y el país.",
  "Optional. Your browser will ask permission. Only city and country are filled.": "Opcional. Su navegador solicitará permiso. Solo se rellenarán la ciudad y el país.",
  "Passport, ID, residence, visa, medical, banking and criminal-record documents should only be shared later through a confirmed secure process.": "Los pasaportes, documentos de identidad, permisos de residencia, visados, datos médicos, bancarios y certificados de antecedentes penales solo deben compartirse más adelante mediante un procedimiento seguro y confirmado.",
  "I request contact about the selected job and confirm that I have read the": "Solicito que se pongan en contacto conmigo sobre el puesto seleccionado y confirmo que he leído el",
  "and": "y",
  "Save my application details on this device for faster autofill next time. I can remove them at any time.": "Guardar los datos de mi solicitud en este dispositivo para completar el formulario más rápido la próxima vez. Puedo eliminarlos en cualquier momento.",
  "Nothing is sent automatically. You decide whether to send the prepared message in WhatsApp.": "No se envía nada automáticamente. Usted decide si desea enviar el mensaje preparado por WhatsApp.",
  "Check the prepared message below before opening WhatsApp. Nothing is sent automatically, and you may still edit the message inside WhatsApp.": "Revise el mensaje preparado a continuación antes de abrir WhatsApp. No se envía nada automáticamente y todavía puede editar el mensaje dentro de WhatsApp.",
  "Review your selected job, name, location, experience and languages before continuing.": "Antes de continuar, revise el puesto elegido, su nombre, ubicación, experiencia e idiomas.",
  "Your saved details are ready on this device. Choose a job, review the prepared message and continue on WhatsApp. You may also contact Mr. Priyantha directly.": "Sus datos guardados están disponibles en este dispositivo. Elija un puesto, revise el mensaje preparado y continúe en WhatsApp. También puede contactar directamente con el Sr. Priyantha.",
  "How this website prepares WhatsApp applications, stores optional details on your device and handles recruitment enquiries.": "Cómo prepara este sitio web solicitudes para WhatsApp, guarda datos opcionales en su dispositivo y gestiona consultas de selección.",
  "Employment support highlights": "Ventajas de la asistencia para encontrar empleo",
  "Rotating Earth with 20 Asian and African country flags": "Globo terráqueo giratorio con banderas de 20 países de Asia y África",
  "name@example.com": "name@example.com",
  "Prepared WhatsApp application message": "Mensaje de solicitud preparado para WhatsApp",
  "Information about local browser storage used for theme preference and the optional one-time application profile.": "Información sobre el almacenamiento local del navegador utilizado para la preferencia de tema y el perfil opcional de solicitud.",
  "Chat with our Recruitment AI. Mr Priyantha, your dedicated human recruiter, will guide and support you every step of the way.": "Hable con nuestro asistente de selección con IA. El Sr. Priyantha, su reclutador personal, le orientará y apoyará en cada etapa.",
  "If your qualifications match a current vacancy, our recruitment team may contact you to discuss the next step and further job details.": "Si su perfil cumple los requisitos de una vacante actual, nuestro equipo de selección podrá contactar con usted para hablar de los siguientes pasos y de los detalles del puesto.",
  "We found your device position but could not identify the city. Enter city and country manually.": "Hemos detectado la ubicación de su dispositivo, pero no hemos podido identificar la ciudad. Introduzca la ciudad y el país manualmente.",
  "Page link copied. Share it only with relevant people or groups.": "Se ha copiado el enlace de la página. Compártalo solo con personas o grupos pertinentes.",
  "Copy the page address from your browser to share it.": "Copie la dirección de la página desde su navegador para compartirla.",
  "Sharing was not completed.": "No se pudo completar el envío.",
  "Protected content — copying, saving and source shortcuts are disabled.": "Contenido protegido: se han desactivado las opciones de copiar, guardar y acceder al código fuente mediante atajos.",
  "The website uses large tap targets, readable text, clear labels, keyboard-accessible controls, visible focus states and responsive layouts designed for phones, tablets and desktop computers.": "El sitio web utiliza botones y controles fáciles de seleccionar, texto legible, etiquetas claras, controles accesibles mediante teclado, indicadores de foco visibles y diseños adaptables a teléfonos, tabletas y ordenadores.",
  "If your device requests reduced motion, the rotating flag animation stops.": "Si su dispositivo tiene activada la opción de movimiento reducido, se detendrá la animación de las banderas.",
  "If you cannot use a form or access job information, contact Priyantha directly through WhatsApp or email. Alternative formats can be provided where reasonably possible.": "Si no puede utilizar un formulario o acceder a la información de empleo, contacte directamente con Priyantha por WhatsApp o correo electrónico. Cuando sea razonablemente posible, se podrán facilitar formatos alternativos.",
  "Device Storage Notice": "Aviso sobre el almacenamiento en el dispositivo",
  "Information about cookies, theme preferences and optional local application-profile storage.": "Información sobre cookies, preferencias de tema y almacenamiento local opcional del perfil de solicitud.",
  "This version does not use advertising pixels, behavioural profiling, third-party marketing cookies or analytics cookies. It does not load Meta Pixel, Google Analytics or similar tracking tools.": "Esta versión no utiliza píxeles publicitarios, perfiles de comportamiento, cookies de marketing de terceros ni cookies analíticas. No carga Meta Pixel, Google Analytics ni herramientas de seguimiento similares.",
  "Why no marketing-cookie banner is shown": "Por qué no se muestra un aviso de cookies de marketing",
  "Because this build does not set non-essential advertising or analytics cookies, it does not display a marketing-consent banner. If non-essential tracking is added later, it must remain disabled until the visitor makes a valid choice, with a reject option as easy to use as accept.": "Como esta versión no instala cookies publicitarias ni analíticas no esenciales, no muestra un aviso de consentimiento de marketing. Si en el futuro se añade seguimiento no esencial, deberá permanecer desactivado hasta que el visitante elija expresamente; rechazarlo deberá ser tan sencillo como aceptarlo.",
  "The site may store your light or dark appearance preference locally so that the same theme can be restored. This is a functional preference, not advertising profiling.": "El sitio puede guardar localmente su preferencia por el tema claro u oscuro para recuperarla en su próxima visita. Se trata de una preferencia funcional, no de elaboración de perfiles publicitarios.",
  "Standard browser autofill may suggest details that you previously saved in your browser, such as your name, email and location. Separately, if you actively select “Save my application details on this device”, this website stores the application profile in local storage for faster completion next time. This is optional, is not transmitted to the website server and can be removed with the forget option or browser settings.": "El autocompletado estándar del navegador puede sugerir datos que haya guardado previamente, como su nombre, correo electrónico y ubicación. Por separado, si selecciona voluntariamente «Guardar los datos de mi solicitud en este dispositivo», este sitio almacenará el perfil en el almacenamiento local para facilitar el próximo formulario. Es opcional, no se transmite al servidor del sitio y puede eliminarse mediante la opción para borrar los datos guardados o desde la configuración del navegador.",
  "Do not save details on a shared device and never store passports, IDs, visas, medical documents or banking information in this feature. Clearing browser data, private-browsing rules or device settings may remove the saved profile.": "No guarde datos en un dispositivo compartido y nunca almacene pasaportes, documentos de identidad, visados, documentos médicos ni información bancaria mediante esta función. Al borrar los datos del navegador, utilizar la navegación privada o cambiar la configuración del dispositivo, el perfil guardado puede eliminarse.",
  "When you open WhatsApp, Facebook, LinkedIn, Instagram, YouTube or another external service, that provider may use its own cookies or device identifiers under its own policies. This website does not control those external services.": "Cuando abre WhatsApp, Facebook, LinkedIn, Instagram, YouTube u otro servicio externo, su proveedor puede utilizar sus propias cookies o identificadores del dispositivo conforme a sus políticas. Este sitio web no controla dichos servicios externos.",
  "Copyright & Trademark Notice | MetalWork Jobs": "Aviso de derechos de autor y marcas | ACC SERVICE",
  "Ownership, permitted sharing and third-party rights relating to this website.": "Titularidad, usos permitidos y derechos de terceros relacionados con este sitio web.",
  "Unless otherwise stated, the original website text, layout, graphics, interface design and locally created code are protected by applicable copyright law. © 2026 Priyantha Harispaththuwa Tennege. All rights reserved.": "Salvo que se indique lo contrario, los textos originales, la estructura, los gráficos, el diseño de la interfaz y el código creado específicamente para este sitio están protegidos por la legislación aplicable sobre derechos de autor. © 2026 Priyantha Harispaththuwa Tennege. Todos los derechos reservados.",
  "You may open the website, share its public link and send an individual job link or screenshot for legitimate personal recruitment purposes. You may not copy, republish, sell, scrape, mirror or redistribute substantial parts of the website or present the design as your own without written permission.": "Puede visitar el sitio web, compartir su enlace público y enviar el enlace de una oferta concreta o una captura de pantalla con fines personales y legítimos de selección. Sin autorización escrita, no puede copiar, volver a publicar, vender, extraer automáticamente, crear una réplica ni redistribuir partes sustanciales del sitio, ni presentar el diseño como propio.",
  "Job titles, general employment facts and public legal information may not be owned exclusively by this website. Vacancy availability and conditions must always be confirmed with the responsible employer or authorised recruitment provider.": "Los nombres de los puestos, los datos generales de empleo y la información jurídica pública no son necesariamente propiedad exclusiva de este sitio web. La disponibilidad y las condiciones de cada vacante deben confirmarse siempre con el empleador responsable o el proveedor de selección autorizado.",
  "Names, logos and trademarks belonging to ACC SERVICE, WhatsApp, Facebook, Instagram, YouTube, LinkedIn, Apple, Microsoft, Google or other organisations remain the property of their respective owners. Their appearance does not transfer ownership to this website and does not imply endorsement unless expressly stated by the relevant rights holder.": "Los nombres, logotipos y marcas de ACC SERVICE, WhatsApp, Facebook, Instagram, YouTube, LinkedIn, Apple, Microsoft, Google y otras organizaciones siguen siendo propiedad de sus respectivos titulares. Su aparición no transfiere la titularidad a este sitio ni implica respaldo o aprobación, salvo que el titular de los derechos lo indique expresamente.",
  "The ACC SERVICE branding identifies the recruitment contact website. Company details and recruitment responsibilities should be verified before applying.": "La marca ACC SERVICE identifica el sitio web de contacto para selección de personal. Antes de presentar una solicitud, verifique los datos de la empresa y quién es responsable del proceso de contratación.",
  "To report a good-faith copyright or trademark concern, contact": "Para comunicar de buena fe una posible infracción de derechos de autor o de marca, póngase en contacto con",
  "and identify the protected work, the page concerned and your authority to act. Valid concerns will be reviewed promptly.": "e identifique la obra protegida, la página afectada y su legitimación para actuar. Las notificaciones fundamentadas se revisarán sin demora.",
  "Interface restrictions such as disabled text selection or right-click discourage casual copying only. They do not create new legal rights, prevent screenshots or replace ordinary copyright enforcement.": "Las restricciones de la interfaz, como desactivar la selección de texto o el botón derecho, solo dificultan las copias casuales. No crean nuevos derechos legales, no impiden realizar capturas de pantalla ni sustituyen los mecanismos habituales de protección de los derechos de autor.",
  "Safety & Authenticity | MetalWork Jobs": "Seguridad y autenticidad | ACC SERVICE",
  "How this page reduces confusion, protects candidates and keeps communication user-controlled.": "Cómo esta página evita confusiones, protege a los candidatos y mantiene la comunicación bajo el control del usuario.",
  "This recruitment contact page is managed by": "Esta página de contacto de selección está gestionada por",
  ". ACC SERVICE branding is used for recruitment contact. This page is not an embassy, consulate, government office or visa decision authority.": ". La marca ACC SERVICE se utiliza para facilitar el contacto de selección. Esta página no es una embajada, consulado, organismo público ni autoridad que decida sobre visados.",
  "Shows job categories and short suitability requirements.": "Muestra categorías de empleo y requisitos básicos de adecuación.",
  "Prepares a WhatsApp enquiry only after the visitor chooses a job and completes the form.": "Prepara una consulta por WhatsApp únicamente después de que el visitante elija un puesto y complete el formulario.",
  "Stores optional saved details only in the visitor’s browser on that device.": "Guarda los datos opcionales únicamente en el navegador del visitante y en ese dispositivo.",
  "Provides links to selected social channels and a voluntary WhatsApp group.": "Ofrece enlaces a determinadas redes sociales y a un grupo voluntario de WhatsApp.",
  "It does not automatically send messages or add anyone to a group.": "No envía mensajes automáticamente ni añade a nadie a un grupo.",
  "It does not collect payments, upload documents or operate a candidate database.": "No cobra pagos, no carga documentos ni mantiene una base de datos de candidatos.",
  "It does not guarantee employment, employer documents, accommodation, appointments, visas, entry or residence.": "No garantiza empleo, documentos del empleador, alojamiento, citas, visados, entrada al país ni residencia.",
  "It does not make consular, governmental or final hiring decisions.": "No toma decisiones consulares, gubernamentales ni decisiones finales de contratación.",
  "Before proceeding, confirm the responsible employer, workplace, contract type, pay, working time, accommodation terms, required documents and who will process your personal data. Do not send passports, identity documents, residence cards, visas, medical records, banking details or criminal-record documents in public groups or in the first unverified message.": "Antes de continuar, confirme quién es el empleador responsable, el lugar de trabajo, el tipo de contrato, el salario, el horario, las condiciones de alojamiento, los documentos necesarios y quién tratará sus datos personales. No envíe pasaportes, documentos de identidad, tarjetas de residencia, visados, historiales médicos, datos bancarios ni certificados de antecedentes penales en grupos públicos o en un primer mensaje sin verificar.",
  "Email": "Correo electrónico",
  ". Include the page, job title and what appears incorrect. Genuine correction and safety reports should be reviewed promptly.": ". Incluya la página, el puesto y una descripción de lo que considera incorrecto. Las notificaciones legítimas sobre correcciones y seguridad deben revisarse sin demora.",
  "No website can be made completely immune to reports or platform restrictions. Sharing should remain relevant, truthful and non-repetitive. Do not use automation, misleading headlines, shortened links, guaranteed-job claims or guaranteed-visa claims.": "Ningún sitio web puede quedar completamente protegido frente a denuncias o restricciones de las plataformas. La información compartida debe ser pertinente, veraz y no repetitiva. No utilice automatizaciones, titulares engañosos, enlaces acortados ni afirmaciones de empleo o visado garantizados.",
  "WhatsApp Job Group | MetalWork Jobs": "Grupo de empleo de WhatsApp | ACC SERVICE",
  "The group is optional. It is used for vacancy updates and recruitment information. The website never adds you automatically.": "La participación en el grupo es voluntaria. Se utiliza para compartir ofertas e información de selección. El sitio web nunca le añade automáticamente.",
  "WhatsApp group members can see each other’s phone numbers.": "Los miembros del grupo de WhatsApp pueden ver los números de teléfono de los demás.",
  "Do not post passports, identity cards, residence permits, visa pages, health records, criminal records or banking information.": "No publique pasaportes, documentos de identidad, permisos de residencia, páginas de visados, historiales médicos, certificados de antecedentes penales ni información bancaria.",
  "No recruiter, employer or group administrator can guarantee a visa, appointment, entry or employment.": "Ningún reclutador, empleador ni administrador del grupo puede garantizar un visado, una cita, la entrada al país o un empleo.",
  "Only the competent Polish consul or consular authority decides a visa application.": "Solo el cónsul polaco competente o la autoridad consular correspondiente decide sobre una solicitud de visado.",
  "Do not send money, passwords, card details or one-time codes in the group.": "No envíe dinero, contraseñas, datos de tarjetas ni códigos de un solo uso en el grupo.",
  "You may leave or report the group at any time using WhatsApp controls.": "Puede abandonar el grupo o denunciarlo en cualquier momento mediante las funciones de WhatsApp.",
  "No spam, repeated advertising, harassment, discrimination, false documents, misleading visa claims or unofficial payment requests. Administrators may remove content or members to protect the group.": "No se permite el spam, la publicidad repetitiva, el acoso, la discriminación, los documentos falsos, las afirmaciones engañosas sobre visados ni las solicitudes de pagos no oficiales. Los administradores pueden retirar contenido o expulsar a miembros para proteger el grupo.",
  "How this website uses device storage, prepares candidate-initiated WhatsApp messages and protects recruitment enquiries.": "Cómo utiliza este sitio web el almacenamiento del dispositivo, prepara mensajes de WhatsApp iniciados por el candidato y protege las consultas de selección.",
  "The quick application form runs in your browser. This website does not submit your form to a website server and does not operate a server-side candidate database. It prepares a message that you may review and choose to send through WhatsApp.": "El formulario de solicitud rápida funciona en su navegador. Este sitio web no envía el formulario a un servidor ni mantiene una base de datos de candidatos en el servidor. Prepara un mensaje que usted puede revisar y decidir si desea enviar por WhatsApp.",
  "The initial contact is": "El contacto inicial es",
  ", Poland, email": ", Polonia, correo electrónico",
  ". A responsible employer or recruitment provider must be identified before your data is forwarded to that organisation or processed beyond the initial enquiry.": ". Antes de transferir sus datos a esa organización o tratarlos más allá de la consulta inicial, debe identificarse al empleador responsable o al proveedor de selección.",
  "The form uses your full name, email address, current country and city, selected job, relevant experience and selected languages. If you send the WhatsApp message, your WhatsApp account or telephone number and message content are also visible to the recipient.": "El formulario utiliza su nombre completo, correo electrónico, país y ciudad actuales, puesto elegido, experiencia relevante e idiomas seleccionados. Si envía el mensaje por WhatsApp, el destinatario también podrá ver su cuenta o número de teléfono de WhatsApp y el contenido del mensaje.",
  "Your application profile is stored only when you actively select the remember option. It remains in the local storage of that browser and device until you remove it or clear browser data. Do not use the option on a shared or public device.": "Su perfil de solicitud solo se guarda cuando selecciona expresamente la opción de recordar. Permanece en el almacenamiento local de ese navegador y dispositivo hasta que lo elimine o borre los datos del navegador. No utilice esta opción en un dispositivo compartido o público.",
  "The “Use my device location” button works only after you press it and allow browser location access. Your coordinates are used once to request an approximate city and country from the OpenStreetMap Nominatim reverse-geocoding service. This website does not store your coordinates. Check the filled city and country before continuing, and enter them manually if you prefer not to use location access.": "El botón «Usar la ubicación de mi dispositivo» solo funciona después de pulsarlo y permitir el acceso a la ubicación en el navegador. Sus coordenadas se utilizan una sola vez para solicitar una ciudad y un país aproximados al servicio de geocodificación inversa OpenStreetMap Nominatim. Este sitio web no almacena sus coordenadas. Compruebe la ciudad y el país rellenados antes de continuar, o introdúzcalos manualmente si prefiere no utilizar la ubicación.",
  "Do not send passports, identity cards, visas, residence permits, health records, criminal-record documents or banking information in the first message or in a public group. Confirm the responsible organisation and secure channel first.": "No envíe pasaportes, documentos de identidad, visados, permisos de residencia, historiales médicos, certificados de antecedentes penales ni información bancaria en el primer mensaje o en un grupo público. Confirme primero la organización responsable y el canal seguro.",
  "You may have rights to access, correct, delete, restrict or object to processing and to complain to UODO in Poland. Read the detailed": "Puede tener derecho a acceder a sus datos, rectificarlos, suprimirlos, limitar su tratamiento u oponerse a él, así como a presentar una reclamación ante la UODO en Polonia. Consulte el documento detallado",
  "for purposes, possible legal bases, recipients, retention and candidate rights.": "para conocer las finalidades y posibles bases jurídicas del tratamiento, los destinatarios, los plazos de conservación y los derechos de los candidatos.",
  "WhatsApp, email and social-media services process data under their own privacy rules. Nothing is sent automatically by this website. You decide whether to open an external service and send a message.": "WhatsApp, el correo electrónico y las redes sociales tratan los datos conforme a sus propias políticas de privacidad. Este sitio web no envía nada automáticamente. Usted decide si abre un servicio externo y envía un mensaje.",
  "EU Recruitment Data Notice | MetalWork Jobs": "Aviso sobre datos de selección de la UE | ACC SERVICE",
  "Plain-language information about candidate data used for a job enquiry, the WhatsApp application flow and vacancy-specific recruitment processing.": "Información en lenguaje claro sobre los datos de los candidatos utilizados para consultar una oferta, el proceso de solicitud por WhatsApp y el tratamiento de datos específico de cada vacante.",
  "This notice covers the initial recruitment enquiry prepared on this website and any candidate-initiated message sent to the recruitment contact. It does not replace a vacancy-specific privacy notice from the responsible employer or recruitment provider.": "Este aviso se aplica a la consulta inicial de selección preparada en este sitio web y a cualquier mensaje que el candidato envíe voluntariamente al contacto de selección. No sustituye al aviso de privacidad específico de la vacante que debe facilitar el empleador responsable o el proveedor de selección.",
  "The website contact is": "El contacto del sitio web es",
  ", Poland, email:": ", Polonia, correo electrónico:",
  ". The website itself does not receive form data on a server. If you choose to send the prepared message, the recruitment contact receives it through WhatsApp. Before your information is forwarded to or used by another organisation, the responsible employer or recruitment provider should be identified and its controller details and vacancy-specific privacy information should be provided.": ". El propio sitio web no recibe los datos del formulario en un servidor. Si decide enviar el mensaje preparado, el contacto de selección lo recibe por WhatsApp. Antes de transferir o utilizar su información por otra organización, deben identificarse el empleador responsable o el proveedor de selección y facilitarse los datos del responsable del tratamiento y la información de privacidad específica de la vacante.",
  "The form uses your full name, email address, current country and city, selected job, relevant experience and selected languages. WhatsApp will also reveal the account or telephone number from which you send the message. The website does not ask for a passport, identity card, visa, residence permit, health data, criminal-record data, banking data or other sensitive documents at the first-contact stage.": "El formulario utiliza su nombre completo, correo electrónico, país y ciudad actuales, puesto elegido, experiencia relevante e idiomas seleccionados. WhatsApp también mostrará la cuenta o el número de teléfono desde el que envía el mensaje. En el primer contacto, el sitio web no solicita pasaporte, documento de identidad, visado, permiso de residencia, datos de salud, antecedentes penales, datos bancarios ni otros documentos confidenciales.",
  "Your data is used to answer your enquiry, check basic suitability for the selected vacancy, communicate possible next steps and, only where appropriate, refer your enquiry to the responsible employer or recruitment provider.": "Sus datos se utilizan para responder a su consulta, comprobar de forma básica su adecuación a la vacante seleccionada, comunicar los posibles pasos siguientes y, solo cuando proceda, remitir su consulta al empleador responsable o al proveedor de selección.",
  "Depending on the role of the person or organisation processing the data, the legal basis may include taking steps at your request before a possible employment contract, compliance with legal obligations, or legitimate interests in managing candidate communication. Separate, optional consent should be used if you ask to be considered for future vacancies after the current recruitment ends. No consent box should be pre-selected.": "Según la función de la persona u organización que trate los datos, la base jurídica puede incluir medidas solicitadas por usted antes de un posible contrato de trabajo, el cumplimiento de obligaciones legales o intereses legítimos relacionados con la gestión de la comunicación con candidatos. Si desea que se le tenga en cuenta para futuras vacantes una vez finalizado el proceso actual, deberá utilizarse un consentimiento separado y opcional. Ninguna casilla de consentimiento debe estar marcada previamente.",
  "Your information is not published by this website. After you send a message, it may be shared only where necessary with the responsible employer, authorised recruitment provider or service provider supporting the communication. Your data should not be forwarded to an unidentified organisation. WhatsApp/Meta processes messages and account data under its own terms and privacy rules.": "Este sitio web no publica su información. Después de enviar un mensaje, los datos solo podrán compartirse cuando sea necesario con el empleador responsable, el proveedor de selección autorizado o el proveedor de servicios que facilite la comunicación. Sus datos no deben remitirse a organizaciones no identificadas. WhatsApp/Meta trata los mensajes y los datos de la cuenta conforme a sus propias condiciones y políticas de privacidad.",
  "WhatsApp and other external communication services may process information outside Poland or the European Economic Area under their own transfer mechanisms. Do not use a public WhatsApp group to send application data or confidential documents. Use direct contact and confirm the recipient first.": "WhatsApp y otros servicios externos de comunicación pueden tratar información fuera de Polonia o del Espacio Económico Europeo conforme a sus propios mecanismos de transferencia. No utilice un grupo público de WhatsApp para enviar datos de solicitud ni documentos confidenciales. Utilice el contacto directo y confirme primero quién recibirá la información.",
  "The website has no server-side application database. Optional saved form details remain only in your browser until you delete them, clear browser data or use the available forget option. Recruitment correspondence should be reviewed and deleted or anonymised when the relevant recruitment ends and the data is no longer needed, unless a legal obligation, documented legal-claims period or your separate consent for future vacancies justifies longer retention.": "El sitio web no dispone de una base de datos de solicitudes en el servidor. Los datos del formulario guardados opcionalmente permanecen únicamente en su navegador hasta que los elimine, borre los datos del navegador o utilice la opción disponible para olvidarlos. La correspondencia de selección debe revisarse y eliminarse o anonimizarse cuando finalice el proceso correspondiente y los datos ya no sean necesarios, salvo que una obligación legal, un plazo documentado para reclamaciones o su consentimiento separado para futuras vacantes justifiquen una conservación más prolongada.",
  "Where applicable, you may request access, correction, deletion, restriction, data portability or object to processing based on legitimate interests. You may withdraw optional future-vacancy consent at any time without affecting earlier lawful processing. You may lodge a complaint with the President of the Personal Data Protection Office (UODO) in Poland.": "Cuando corresponda, puede solicitar el acceso, la rectificación, la supresión, la limitación del tratamiento o la portabilidad de sus datos, así como oponerse al tratamiento basado en intereses legítimos. Puede retirar en cualquier momento su consentimiento opcional para futuras vacantes, sin afectar a la licitud del tratamiento anterior. También puede presentar una reclamación ante el Presidente de la Oficina de Protección de Datos Personales (UODO) de Polonia.",
  "This website does not automatically rank, accept or reject candidates and does not make a final hiring decision. A human recruitment contact reviews candidate-initiated enquiries. The final employment decision belongs to the responsible employer.": "Este sitio web no clasifica, acepta ni rechaza candidatos automáticamente y no toma la decisión final de contratación. Un contacto humano de selección revisa las consultas iniciadas por los candidatos. La decisión final de contratación corresponde al empleador responsable.",
  "Provide accurate, current and complete information. Do not send forged, misleading or unnecessary documents. Before sending sensitive documents later in a recruitment process, confirm the responsible organisation, the purpose, the secure transmission method and the applicable privacy notice.": "Facilite información exacta, actualizada y completa. No envíe documentos falsificados, engañosos o innecesarios. Antes de enviar documentos confidenciales en una fase posterior del proceso, confirme la organización responsable, la finalidad, el método seguro de transmisión y el aviso de privacidad aplicable.",
  "This page is a practical transparency notice, not individual legal advice and not a substitute for a lawyer or data protection officer reviewing the actual recruitment arrangement. The exact controller roles, retention period and lawful basis must match the real vacancy and working relationship.": "Esta página es un aviso práctico de transparencia, no asesoramiento jurídico individual ni un sustituto de la revisión del proceso real de selección por parte de un abogado o delegado de protección de datos. Las funciones exactas de los responsables, el plazo de conservación y la base jurídica deben corresponderse con la vacante y la relación laboral reales.",
  "Clear responsibilities for recruitment, work permits, visa applications, WhatsApp contact and candidate information.": "Responsabilidades claras en materia de selección, permisos de trabajo, solicitudes de visado, contacto por WhatsApp e información de los candidatos.",
  "This website provides general job information and a direct recruitment contact with": "Este sitio web ofrece información general sobre empleo y contacto directo de selección con",
  ", based in Poland. ACC SERVICE branding identifies the recruitment contact. This website is not an embassy, consulate, government office or visa decision authority.": ", con sede en Polonia. La marca ACC SERVICE identifica el contacto de selección. Este sitio web no es una embajada, consulado, organismo público ni autoridad que decida sobre visados.",
  "Job cards show general suitability requirements. Vacancy availability, employer identity, pay, working time, accommodation, contract type, workplace and all final conditions must be confirmed before the candidate accepts an offer or sends sensitive documents.": "Las fichas de empleo muestran requisitos generales. Antes de aceptar una oferta o enviar documentos confidenciales, deben confirmarse la disponibilidad de la vacante, la identidad del empleador, el salario, el horario, el alojamiento, el tipo de contrato, el lugar de trabajo y todas las condiciones definitivas.",
  "Submitting an enquiry does not create an employment contract, promise of work or right to any particular conditions.": "Enviar una consulta no crea un contrato de trabajo, una promesa de empleo ni un derecho a condiciones determinadas.",
  "For a confirmed vacancy, the responsible employer may apply for or provide the employer-side documents required by the applicable procedure, including a work permit and employment or visa-support documents where appropriate.": "Para una vacante confirmada, el empleador responsable podrá solicitar o facilitar los documentos que le correspondan según el procedimiento aplicable, incluido un permiso de trabajo y, cuando proceda, documentación laboral o de apoyo a la solicitud de visado.",
  "A work permit or support letter is not a visa and does not guarantee a visa, border entry, residence permit or employment start. Before work begins, the responsible employer must verify that the foreign national holds a valid document allowing lawful stay and work in Poland.": "Un permiso de trabajo o una carta de apoyo no es un visado ni garantiza la concesión de un visado, la entrada en la frontera, un permiso de residencia o el inicio del empleo. Antes de comenzar a trabajar, el empleador responsable debe comprobar que la persona extranjera dispone de un documento válido que le permita residir y trabajar legalmente en Polonia.",
  "Only the competent Polish consul or consular authority processes and decides a visa application. Using a recruiter, intermediary, support letter or employer document does not create preferential treatment and cannot guarantee an appointment or positive decision.": "Solo el cónsul polaco competente o la autoridad consular correspondiente tramita y decide una solicitud de visado. Recurrir a un reclutador o intermediario, o disponer de una carta de apoyo o un documento del empleador, no otorga trato preferente ni garantiza una cita o una decisión favorable.",
  "The candidate is responsible for submitting a complete and truthful application, using valid documents, following the current instructions of the competent embassy or consulate, paying official fees through official channels, attending any appointment or interview and responding to requests for additional documents.": "El candidato es responsable de presentar una solicitud completa y veraz, utilizar documentos válidos, seguir las instrucciones vigentes de la embajada o el consulado competente, pagar las tasas oficiales por los canales oficiales, acudir a las citas o entrevistas requeridas y responder a las solicitudes de documentación adicional.",
  "Providing false information or forged documents may lead to refusal and other legal consequences.": "Facilitar información falsa o documentos falsificados puede dar lugar a una denegación y a otras consecuencias legales.",
  "Official guidance:": "Información oficial:",
  "Office for Foreigners – visas": "Oficina de Extranjería – visados",
  "and the website of the competent Polish embassy or consulate.": "y el sitio web de la embajada o el consulado polaco competente.",
  "Priyantha may explain recruitment steps, help organise application information and support preparation of a visa application. This is practical administrative assistance only. It is not legal representation, consular processing or a guarantee of any decision.": "Priyantha puede explicar las etapas del proceso de selección, ayudar a organizar la información de la solicitud y prestar apoyo para preparar una solicitud de visado. Se trata únicamente de asistencia administrativa práctica, no de representación legal, tramitación consular ni garantía de ninguna decisión.",
  "This website does not collect recruitment fees, visa fees, card payments or banking information. Official consular fees must be paid only through the official procedure specified by the relevant embassy or consulate. Never send bank-card details, passwords or one-time codes through WhatsApp.": "Este sitio web no cobra tasas de selección ni de visado, no acepta pagos con tarjeta ni recopila información bancaria. Las tasas consulares oficiales deben pagarse únicamente mediante el procedimiento oficial indicado por la embajada o el consulado correspondiente. Nunca envíe por WhatsApp datos de tarjetas bancarias, contraseñas ni códigos de un solo uso.",
  "The candidate starts all WhatsApp contact voluntarily. The website does not send bulk messages, add users to groups automatically or contact saved profiles without a new user action. Candidates may stop contact, leave the group or block the recruiter at any time.": "El candidato inicia voluntariamente todo contacto por WhatsApp. El sitio web no envía mensajes masivos, no añade usuarios automáticamente a grupos ni contacta con perfiles guardados sin una nueva acción del usuario. Los candidatos pueden dejar de comunicarse, abandonar el grupo o bloquear al reclutador en cualquier momento.",
  "WhatsApp is an external Meta service with its own terms and privacy practices.": "WhatsApp es un servicio externo de Meta con sus propias condiciones y prácticas de privacidad.",
  "Do not post or send passports, identity cards, residence permits, visa pages, health data, criminal-record documents or banking information in the public job group or first message. Such documents should only be requested later for a confirmed vacancy through a secure and clearly explained process.": "No publique ni envíe pasaportes, documentos de identidad, permisos de residencia, páginas de visados, datos de salud, certificados de antecedentes penales ni información bancaria en el grupo público de empleo o en el primer mensaje. Estos documentos solo deberían solicitarse más adelante para una vacante confirmada, mediante un procedimiento seguro y claramente explicado.",
  "Information may change. Report inaccurate job content, impersonation, suspicious payment requests or misuse of personal data directly to": "La información puede cambiar. Informe directamente a",
  ". Candidates may also contact the competent employer, authority or the Polish Personal Data Protection Office where appropriate.": ". sobre ofertas inexactas, suplantaciones de identidad, solicitudes de pago sospechosas o uso indebido de datos personales. Cuando corresponda, los candidatos también pueden ponerse en contacto con el empleador responsable, la autoridad competente o la Oficina de Protección de Datos Personales de Polonia.",
  "No website wording or technical measure can prevent all false reports, platform restrictions, fraud attempts or legal disputes. Compliance depends on accurate information, documented authority, respectful opt-in communication, proper data handling and current law. This notice is general information and is not a substitute for advice from a qualified Polish lawyer.": "Ningún texto ni medida técnica del sitio web puede evitar todas las denuncias falsas, restricciones de las plataformas, intentos de fraude o controversias legales. El cumplimiento depende de que la información sea exacta, las autorizaciones estén documentadas, la comunicación sea respetuosa y voluntaria, los datos se gestionen correctamente y se respete la legislación vigente. Este aviso es información general y no sustituye el asesoramiento de un abogado cualificado en Polonia.",
  "This website includes a": "Este sitio web incluye un",
  ",": ",",
  ". These pages describe the current technical setup. They must be updated if the real recruitment process, controller, data recipients, tracking tools or retention rules change.": ". Estas páginas describen la configuración técnica actual. Deberán actualizarse si cambian el proceso real de selección, el responsable del tratamiento, los destinatarios de los datos, las herramientas de seguimiento o las normas de conservación.",
  "This website offers Ukrainian and Spanish translations through Google Translate. When you choose either language, your browser loads Google's translation service. Google may process technical information such as your IP address and page content under its own terms and privacy policy. English, Polish and Russian use the website's built-in translations.": "Las versiones en ucraniano y español están traducidas e integradas directamente en este sitio web. No se utiliza ningún servicio externo de traducción automática.",
  "Ukrainian and Spanish versions are provided through Google Translate. Loading this service may involve Google cookies or similar technical identifiers and the processing of technical data under Google's own privacy terms. English, Polish and Russian use built-in website translations.": "Las versiones en ucraniano y español están traducidas e integradas directamente en el sitio web. No se carga ningún servicio externo de traducción para mostrarlas.",
  "International recruiter support for welders, metalworkers, production specialists and drivers. Choose the right role, save your details once and review one clear WhatsApp application before sending.": "Asistencia de selección internacional para soldadores, profesionales del metal, especialistas de producción y conductores. Elija el puesto adecuado, complete sus datos una sola vez y revise la solicitud preparada para WhatsApp antes de enviarla.",
  "🤝 Reliable employer · Friendly coordinators": "🤝 Empleador fiable · Coordinadores cercanos",
  "Benefits and support are confirmed for each vacancy and depend on candidate eligibility and final employment conditions.": "Las ventajas y la asistencia se confirman para cada vacante y dependen de los requisitos del candidato y de las condiciones finales de contratación.",
  "Choose one of the three job categories below to compare the experience and skills required for each role. Salary, location, working hours and current conditions are shared in the related social-media vacancy post and confirmed by the recruiter.": "Elija una de las tres categorías para comparar la experiencia y las competencias necesarias para cada puesto. El salario, la localidad, el horario y las condiciones vigentes se indican en la publicación de la vacante en redes sociales y los confirma el reclutador.",
  "Recruitment support and employer documents can assist an application, but they do not create a right to a visa or entry.": "La asistencia de selección y los documentos del empleador pueden ayudar con una solicitud, pero no conceden el derecho a obtener un visado ni a entrar en el país.",
  "Only the competent Polish consular authority processes and decides a visa application. This website, recruiter and employer cannot guarantee a visa, appointment, entry or residence decision.": "Solo la autoridad consular polaca competente tramita y decide las solicitudes de visado. Este sitio web, el reclutador y el empleador no pueden garantizar un visado, una cita, la entrada al país ni una decisión de residencia.",
  "For a confirmed vacancy, the responsible employer may provide the applicable employer-side documents, such as a work permit and support letter. Their existence does not guarantee a visa.": "Para una vacante confirmada, el empleador responsable podrá facilitar los documentos que le correspondan, como un permiso de trabajo o una carta de apoyo. Su existencia no garantiza la concesión de un visado.",
  "The applicant must provide complete and truthful information, use valid documents, follow the correct embassy or consulate instructions and attend any required appointment or interview.": "El solicitante debe facilitar información completa y veraz, utilizar documentos válidos, seguir las instrucciones de la embajada o el consulado correspondiente y acudir a cualquier cita o entrevista requerida.",
  "I may provide practical support with organising the visa application and explaining required documents. This is administrative assistance only, not a consular decision, legal representation or visa guarantee. Read the": "Puedo ofrecer ayuda práctica para organizar la solicitud de visado y explicar los documentos necesarios. Se trata únicamente de asistencia administrativa, no de una decisión consular, representación legal ni garantía de visado. Lea el",
  "International Recruiter · Industrial, Technical & Transport Jobs": "Reclutador internacional · Industria, puestos técnicos y transporte",
  "Contact me directly with your profession, experience and current location. If your profile matches a current vacancy, the recruitment team may contact you with the next steps.": "Póngase en contacto conmigo directamente e indique su profesión, experiencia y ubicación actual. Si su perfil encaja con una vacante vigente, el equipo de selección podrá informarle de los siguientes pasos.",
  "This is a recruitment contact website. It is not an embassy, consulate, government office or guarantee of employment, work permit, visa or entry.": "Este es un sitio web de contacto para selección de personal. No es una embajada, consulado ni organismo público y no garantiza empleo, permiso de trabajo, visado ni entrada al país.",
  "Explore industrial, technical, production and transport jobs in Poland. Choose a suitable role and apply directly through WhatsApp with recruiter Priyantha.": "Explore ofertas de empleo industrial, técnico, de producción y transporte en Polonia. Elija un puesto adecuado y presente su solicitud directamente por WhatsApp al reclutador Priyantha.",
  "Direct Recruitment Jobs in Poland": "Ofertas de contratación directa en Polonia",
  "Industrial, technical, production and transport jobs across Poland. View jobs, apply on WhatsApp and join the Facebook job group for updates.": "Ofertas industriales, técnicas, de producción y transporte en toda Polonia. Consulte los puestos, solicite empleo por WhatsApp y únase al grupo de empleo de Facebook para recibir novedades.",
  "Direct recruitment jobs in Poland social preview with ACC SERVICE recruitment contact and Facebook group button": "Vista previa social de ofertas de contratación directa en Polonia con el contacto de selección de ACC SERVICE y el botón del grupo de Facebook",
  "Candidate-initiated recruitment contact website. Job availability, responsible employer identity and final employment conditions are confirmed separately for each vacancy. This website is not an embassy, consulate or government service.": "Sitio web de contacto para consultas de selección iniciadas por el candidato. La disponibilidad del puesto, la identidad del empleador responsable y las condiciones finales se confirman por separado para cada vacante. Este sitio web no es una embajada, consulado ni servicio público.",
  "© 2026 Priyantha Harispaththuwa Tennege. All rights reserved. Third-party names, logos and trademarks remain the property of their respective owners.": "© 2026 Priyantha Harispaththuwa Tennege. Todos los derechos reservados. Los nombres, logotipos y marcas de terceros siguen siendo propiedad de sus respectivos titulares.",
  "Your browser can suggest saved name, email and address details. You can also use device location to fill only your current city and country.": "Su navegador puede sugerir el nombre, correo electrónico y dirección que haya guardado. También puede utilizar la ubicación del dispositivo para rellenar únicamente su ciudad y país actuales."
};
  const DICTIONARIES = { pl: PL, uk: UK, es: ES };
  const textState = new WeakMap();
  const attributeState = new WeakMap();
  const jobLookup = { pl: new Map(), uk: new Map(), ru: new Map(), es: new Map() };
  let currentLanguage = "en";
  let translating = false;
  let observerQueued = false;

  const clean = value => String(value == null ? "" : value).replace(/\s+/g, " ").trim();

  function buildJobLookup() {
    const jobs = Array.isArray(window.MW_JOBS) ? window.MW_JOBS : [];
    const translations = window.MW_JOB_TRANSLATIONS || {};
    ["pl", "uk", "ru", "es"].forEach(lang => {
      const rows = translations[lang] || [];
      jobs.forEach((job, index) => {
        const row = rows[index];
        if (!row) return;
        const pairs = [
          [job.title, row[0]],
          [job.summary, row[1]],
          ...((job.requirements || []).map((value, i) => [value, row[2] && row[2][i]])),
          ...((job.duties || []).map((value, i) => [value, row[3] && row[3][i]]))
        ];
        pairs.forEach(([source, target]) => {
          if (source && target) jobLookup[lang].set(clean(source), target);
        });
      });
    });
  }

  function jobCount(count, lang) {
    const n = Number(count);
    if (lang === "pl") {
      if (n === 1) return `${n} oferta`;
      if (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)) return `${n} oferty`;
      return `${n} ofert`;
    }
    if (lang === "ru") {
      if (n % 10 === 1 && n % 100 !== 11) return `${n} вакансия`;
      if (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)) return `${n} вакансии`;
      return `${n} вакансий`;
    }
    if (lang === "uk") return `${n} вакансій`;
    if (lang === "es") return `${n} ${n === 1 ? "empleo" : "empleos"}`;
    return `${n} ${n === 1 ? "job" : "jobs"}`;
  }

  function dynamicTranslation(value, lang) {
    const normalized = clean(value);
    let match = normalized.match(/^(\d+)\s+jobs?$/i);
    if (match) return jobCount(match[1], lang);

    match = normalized.match(/^Ask about (.+) on WhatsApp$/);
    if (match) {
      const title = translate(match[1], lang);
      if (lang === "pl") return `Zapytaj o stanowisko ${title} przez WhatsApp`;
      if (lang === "ru") return `Спросить о вакансии «${title}» в WhatsApp`;
      if (lang === "uk") return `Запитати про вакансію «${title}» у WhatsApp`;
      if (lang === "es") return `Consultar sobre el puesto ${title} por WhatsApp`;
    }

    match = normalized.match(/^Location filled:\s*(.+)\.\s*Please check it before continuing\.$/);
    if (match) {
      if (lang === "pl") return `Lokalizacja uzupełniona: ${match[1]}. Sprawdź ją przed kontynuowaniem.`;
      if (lang === "ru") return `Местоположение заполнено: ${match[1]}. Проверьте его перед продолжением.`;
      if (lang === "uk") return `Місцезнаходження заповнено: ${match[1]}. Перевірте його перед продовженням.`;
      if (lang === "es") return `Ubicación completada: ${match[1]}. Revísela antes de continuar.`;
    }

    match = normalized.match(/^Welcome back(?:,\s*(.+?))?\.\s*Your saved details are ready on this device\.\s*Choose a job, review the prepared message and continue on WhatsApp\.\s*If your qualifications match a current vacancy, our recruitment team may contact you to discuss further job details\.$/);
    if (match) {
      const name = match[1] ? `, ${match[1]}` : "";
      if (lang === "pl") return `Witaj ponownie${name}. Twoje zapisane dane są gotowe na tym urządzeniu. Wybierz ofertę, sprawdź przygotowaną wiadomość i przejdź do WhatsApp. Jeśli Twoje kwalifikacje pasują do aktualnej oferty, zespół rekrutacyjny może skontaktować się z Tobą, aby omówić szczegóły.`;
      if (lang === "ru") return `С возвращением${name}. Сохранённые данные готовы на этом устройстве. Выберите вакансию, проверьте сообщение и перейдите в WhatsApp. Если ваша квалификация соответствует актуальной вакансии, команда подбора может связаться с вами для обсуждения деталей.`;
      if (lang === "uk") return `З поверненням${name}. Ваші збережені дані готові на цьому пристрої. Виберіть вакансію, перевірте повідомлення та перейдіть до WhatsApp. Якщо ваша кваліфікація відповідає вимогам вакансії, наша команда може зв’язатися з вами для обговорення деталей.`;
      if (lang === "es") return `¡Bienvenido de nuevo${name}! Tus datos guardados están disponibles en este dispositivo. Elige una oferta, revisa el mensaje y continúa en WhatsApp. Si tu perfil coincide con una vacante, nuestro equipo puede ponerse en contacto contigo para hablar de los detalles.`;
    }
    return null;
  }

  function translate(value, lang = currentLanguage) {
    const normalized = clean(value);
    if (!normalized || lang === "en") return normalized;
    const dynamic = dynamicTranslation(normalized, lang);
    if (dynamic) return dynamic;
    return jobLookup[lang].get(normalized) || (DICTIONARIES[lang] && DICTIONARIES[lang][normalized]) || normalized;
  }

  function isChatElement(node) {
    const element = node && (node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement);
    return !!(element && element.closest(".mw-chat-messages,.mw-chat-quick,.mw-chat-languages"));
  }

  function prepareOptionValues(root) {
    const options = [];
    if (root && root.nodeType === Node.ELEMENT_NODE && root.matches("option")) options.push(root);
    if (root && root.querySelectorAll) options.push(...root.querySelectorAll("option"));
    options.forEach(option => {
      if (!option.hasAttribute("value")) option.setAttribute("value", clean(option.textContent));
    });
  }

  function processTextNode(node) {
    if (!node || !node.parentElement || isChatElement(node)) return;
    if (node.parentElement.closest("script,style,noscript,textarea,pre")) return;
    const raw = node.nodeValue || "";
    const normalized = clean(raw);
    if (!normalized) return;
    let state = textState.get(node);
    if (!state) {
      state = { base: raw, last: raw };
      textState.set(node, state);
    } else if (raw !== state.last) {
      state.base = raw;
    }
    const baseCore = clean(state.base);
    const translated = translate(baseCore);
    const leading = (state.base.match(/^\s*/) || [""])[0];
    const trailing = (state.base.match(/\s*$/) || [""])[0];
    const next = leading + translated + trailing;
    state.last = next;
    if (raw !== next) node.nodeValue = next;
  }

  function processAttributes(element) {
    if (!element || element.nodeType !== Node.ELEMENT_NODE || isChatElement(element)) return;
    const names = ["placeholder", "aria-label", "title"];
    if (element.matches("meta[name='description'],meta[property='og:title'],meta[property='og:description'],meta[property='og:image:alt'],meta[name='twitter:title'],meta[name='twitter:description'],meta[name='twitter:image:alt']")) {
      names.push("content");
    }
    let states = attributeState.get(element);
    if (!states) {
      states = {};
      attributeState.set(element, states);
    }
    names.forEach(name => {
      if (!element.hasAttribute(name)) return;
      const raw = element.getAttribute(name);
      let state = states[name];
      if (!state) state = states[name] = { base: raw, last: raw };
      else if (raw !== state.last) state.base = raw;
      const next = translate(state.base);
      state.last = next;
      if (raw !== next) element.setAttribute(name, next);
    });
  }

  function translateTree(root = document) {
    if (translating) return;
    translating = true;
    prepareOptionValues(root);
    if (root.nodeType === Node.TEXT_NODE) {
      processTextNode(root);
    } else {
      if (root.nodeType === Node.ELEMENT_NODE) processAttributes(root);
      const tree = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = tree.nextNode())) processTextNode(node);
      if (root.querySelectorAll) root.querySelectorAll("*").forEach(processAttributes);
    }
    translating = false;
    updateJobLinks();
  }

  function createSwitcher() {
    if (document.querySelector(".mw-language-switcher")) return;
    const container = document.querySelector("header .nav");
    const switcher = document.createElement("div");
    switcher.className = "mw-language-switcher";
    switcher.innerHTML = `
      <button class="mw-language-current" type="button" aria-expanded="false" aria-label="Choose language"><span class="mw-language-globe" aria-hidden="true">🌐</span><span class="mw-language-code">EN</span><b aria-hidden="true">⌄</b></button>
      <div class="mw-language-options" role="group" aria-label="Site language">
        <button class="mw-language-button" data-site-lang="pl" type="button" aria-pressed="false"><span class="mw-language-option-flag">🇵🇱</span><span class="mw-language-option-code">PL</span><span>Polski</span></button>
        <button class="mw-language-button" data-site-lang="en" type="button" aria-pressed="true"><span class="mw-language-option-flag">🇬🇧</span><span class="mw-language-option-code">EN</span><span>English</span></button>
        <button class="mw-language-button" data-site-lang="uk" type="button" aria-pressed="false"><span class="mw-language-option-flag">🇺🇦</span><span class="mw-language-option-code">UK</span><span>Українська</span></button>
        <button class="mw-language-button" data-site-lang="ru" type="button" aria-pressed="false"><span class="mw-language-option-flag">🇷🇺</span><span class="mw-language-option-code">RU</span><span>Русский</span></button>
        <button class="mw-language-button" data-site-lang="es" type="button" aria-pressed="false"><span class="mw-language-option-flag">🇪🇸</span><span class="mw-language-option-code">ES</span><span>Español</span></button>
      </div>`;
    if (container) {
      const theme = container.querySelector("#theme");
      const menu = container.querySelector("#menu");
      container.insertBefore(switcher, theme || menu || null);
    } else {
      switcher.classList.add("mw-language-switcher--standalone");
      document.body.prepend(switcher);
    }
    const current = switcher.querySelector(".mw-language-current");
    current.addEventListener("click", () => {
      const open = switcher.classList.toggle("open");
      current.setAttribute("aria-expanded", String(open));
    });
    switcher.addEventListener("click", event => {
      const button = event.target.closest("[data-site-lang]");
      if (!button) return;
      setLanguage(button.dataset.siteLang, { syncChat: true });
      switcher.classList.remove("open");
      current.setAttribute("aria-expanded", "false");
    });
    document.addEventListener("click", event => {
      if (!switcher.contains(event.target)) {
        switcher.classList.remove("open");
        current.setAttribute("aria-expanded", "false");
      }
    });
    switcher.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        switcher.classList.remove("open");
        current.setAttribute("aria-expanded", "false");
        current.focus();
      }
    });
  }

  function updateSwitcher() {
    const switcher = document.querySelector(".mw-language-switcher");
    if (!switcher) return;
    switcher.querySelectorAll("[data-site-lang]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.siteLang === currentLanguage));
    });
    const label = switcher.querySelector(".mw-language-code");
    if (label) label.textContent = currentLanguage.toUpperCase();
  }

  function syncChatLanguage() {
    localStorage.setItem("mw-chat-language", currentLanguage);
    const button = document.querySelector(`.mw-chat-lang[data-lang="${currentLanguage}"]`);
    if (button && button.getAttribute("aria-pressed") !== "true") button.click();
  }

  function localizedWhatsAppMessage() {
    const form = document.querySelector("#applyForm");
    if (!form) return "";
    const value = id => {
      const field = document.querySelector(id);
      return field ? field.value.trim() : "";
    };
    const selectedJob = value("#jobSelect");
    const translatedJob = translate(selectedJob);
    const experience = translate(value("#experience"));
    const languageValues = [...form.querySelectorAll('input[name="language"]:checked')].map(input => {
      const match = input.value.match(/^(.+?)\s*(\([A-Z]{2}\))$/);
      return match ? `${translate(match[1])} ${match[2]}` : translate(input.value);
    });
    const data = {
      job: translatedJob,
      name: value("#name"),
      email: value("#email"),
      location: `${value("#country")}, ${value("#city")}`,
      experience,
      languages: languageValues.join(", ")
    };
    if (currentLanguage === "pl") {
      return [
        "Dzień dobry, Panie Priyantha,", "",
        "Chcę aplikować na pracę w Polsce.", "",
        `*Wybrane stanowisko:* ${data.job}`,
        `*Imię i nazwisko:* ${data.name}`,
        `*E-mail:* ${data.email}`,
        `*Aktualna lokalizacja:* ${data.location}`,
        `*Doświadczenie:* ${data.experience}`,
        `*Języki:* ${data.languages}`, "",
        "Rozumiem, że jest to zapytanie rekrutacyjne.",
        "Proszę potwierdzić dostępność oferty i przekazać szczegóły stanowiska.",
        "Zgadzam się na kontakt, jeśli mój profil odpowiada odpowiedniej ofercie."
      ].join("\r\n");
    }
    if (currentLanguage === "ru") {
      return [
        "Здравствуйте, господин Приянта,", "",
        "Я хочу подать заявку на работу в Польше.", "",
        `*Выбранная вакансия:* ${data.job}`,
        `*Имя и фамилия:* ${data.name}`,
        `*Эл. почта:* ${data.email}`,
        `*Текущее местоположение:* ${data.location}`,
        `*Опыт:* ${data.experience}`,
        `*Языки:* ${data.languages}`, "",
        "Я понимаю, что это рекрутинговый запрос.",
        "Пожалуйста, подтвердите наличие вакансии и сообщите подробности.",
        "Я согласен(на) на контакт, если мой профиль подходит для соответствующей вакансии."
      ].join("\r\n");
    }
    if (currentLanguage === "uk") {
      return [
        "Доброго дня, пане Пріянта,", "",
        "Я хочу подати заявку на роботу в Польщі.", "",
        `*Обрана посада:* ${data.job}`,
        `*Ім’я та прізвище:* ${data.name}`,
        `*Електронна пошта:* ${data.email}`,
        `*Поточне місцезнаходження:* ${data.location}`,
        `*Досвід роботи:* ${data.experience}`,
        `*Мови:* ${data.languages}`, "",
        "Я розумію, що це звернення щодо працевлаштування.",
        "Будь ласка, підтвердьте актуальність вакансії та надайте деталі роботи.",
        "Я погоджуюся на контакт, якщо мій профіль відповідає вимогам вакансії."
      ].join("\\r\\n");
    }
    if (currentLanguage === "es") {
      return [
        "Hola, Sr. Priyantha:", "",
        "Quisiera solicitar un empleo en Polonia.", "",
        `*Puesto seleccionado:* ${data.job}`,
        `*Nombre completo:* ${data.name}`,
        `*Correo electrónico:* ${data.email}`,
        `*Ubicación actual:* ${data.location}`,
        `*Experiencia:* ${data.experience}`,
        `*Idiomas:* ${data.languages}`, "",
        "Entiendo que se trata de una consulta de contratación.",
        "Por favor, confirme si la vacante está disponible y comparta los detalles del puesto.",
        "Acepto que se pongan en contacto conmigo si mi perfil se ajusta a una vacante."
      ].join("\\r\\n");
    }
    return "";
  }

  function updatePreparedWhatsApp() {
    if (currentLanguage === "en") return;
    const message = localizedWhatsAppMessage();
    if (!message) return;
    const preview = document.querySelector("#messagePreview");
    const link = document.querySelector("#sendWhatsApp");
    if (preview) preview.textContent = message;
    if (link) link.href = `https://wa.me/48578433133?text=${encodeURIComponent(message)}`;
  }

  function updateJobLinks() {
    document.querySelectorAll(".job-card").forEach(card => {
      const originalTitle = card.dataset.jobTitle;
      const link = card.querySelector(".wa-job");
      if (!originalTitle || !link) return;
      let message = `Hello Mr. Priyantha, I am interested in the ${originalTitle} job in Poland. Please share the current vacancy details.`;
      if (currentLanguage === "pl") message = `Dzień dobry, Panie Priyantha. Interesuje mnie praca na stanowisku ${translate(originalTitle)} w Polsce. Proszę o aktualne informacje o ofercie.`;
      if (currentLanguage === "ru") message = `Здравствуйте, господин Приянта. Меня интересует вакансия «${translate(originalTitle)}» в Польше. Пожалуйста, сообщите актуальные подробности.`;
      if (currentLanguage === "uk") message = `Доброго дня, пане Пріянта. Мене цікавить вакансія «${translate(originalTitle)}» у Польщі. Будь ласка, надайте актуальну інформацію.`;
      if (currentLanguage === "es") message = `Hola, Sr. Priyantha. Me interesa el puesto de ${translate(originalTitle)} en Polonia. Por favor, comparta la información actualizada.`;
      const href = `https://wa.me/48578433133?text=${encodeURIComponent(message)}`;
      const label = dynamicTranslation(`Ask about ${originalTitle} on WhatsApp`, currentLanguage) || `Ask about ${originalTitle} on WhatsApp`;
      if (link.href !== href) link.href = href;
      if (link.getAttribute("aria-label") !== label) link.setAttribute("aria-label", label);
    });
  }


  function setLanguage(lang, options = {}) {
    const next = LANGS.includes(lang) ? lang : "en";
    currentLanguage = next;
    document.documentElement.lang = next;
    document.documentElement.dir = "ltr";
    const locale = document.querySelector('meta[property="og:locale"]');
    if (locale) locale.setAttribute("content", ({pl:"pl_PL",uk:"uk_UA",ru:"ru_RU",es:"es_ES",en:"en_US"})[next] || "en_US");
    localStorage.setItem(STORAGE_KEY, next);
    localStorage.setItem("mw-chat-language", next);
    updateSwitcher();
    translateTree(document);
    if (options.syncChat !== false) syncChatLanguage();
    window.dispatchEvent(new CustomEvent("mw:languagechange", { detail: { language: next } }));
  }

  function queueTranslation() {
    if (observerQueued || translating) return;
    observerQueued = true;
    queueMicrotask(() => {
      observerQueued = false;
      translateTree(document);
    });
  }

  function init() {
    buildJobLookup();
    createSwitcher();
    const saved = localStorage.getItem(STORAGE_KEY);
    const browser = clean(navigator.language || "").slice(0, 2).toLowerCase();
    const initial = LANGS.includes(saved) ? saved : (LANGS.includes(browser) ? browser : "en");
    setLanguage(initial, { syncChat: false });

    const observer = new MutationObserver(queueTranslation);
    if (document.body) observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "aria-label", "title"] });

    document.addEventListener("click", event => {
      const chatButton = event.target.closest(".mw-chat-lang[data-lang]");
      if (chatButton) setLanguage(chatButton.dataset.lang, { syncChat: false });
      if (event.target.closest("#sendWhatsApp")) updatePreparedWhatsApp();
    });

    const form = document.querySelector("#applyForm");
    if (form) {
      form.addEventListener("submit", () => setTimeout(updatePreparedWhatsApp, 0));
    }
  }

  window.MW_SITE_DICTIONARIES = DICTIONARIES;
  window.MW_I18N = {
    get language() { return currentLanguage; },
    setLanguage,
    t: (value, lang) => translate(value, lang || currentLanguage)
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else queueMicrotask(init);
})();

  const RU = {
    "Jobs in Poland | Industrial, Technical & Transport Jobs": "Работа в Польше | Промышленность, техника и транспорт",
    "Skip to jobs": "Перейти к вакансиям",
    "DIRECT RECRUITMENT · POLAND": "ПРЯМОЙ НАБОР · ПОЛЬША",
    "Menu": "Меню",
    "Jobs": "Вакансии",
    "How it works": "Как это работает",
    "Visa information": "Визовая информация",
    "Job updates": "Новые вакансии",
    "Contact": "Контакты",
    "Quick Apply": "Быстрая заявка",
    "DIRECT RECRUITMENT": "ПРЯМОЙ НАБОР",
    "JOBS IN POLAND · HUMAN RECRUITER CONTACT": "РАБОТА В ПОЛЬШЕ · КОНТАКТ С РЕКРУТЕРОМ",
    "Connecting skilled people with trusted jobs in Poland.": "Соединяем квалифицированных специалистов с надёжной работой в Польше.",
    "International recruiter support for welders, metalworkers, production specialists and drivers. Choose the right role, save your details once and review one clear WhatsApp application before sending.": "Международная рекрутинговая поддержка сварщиков, металлообработчиков, производственных специалистов и водителей. Выберите вакансию, сохраните данные и проверьте понятную заявку перед отправкой через WhatsApp.",
    "View Jobs": "Смотреть вакансии",
    "Ask Job AI": "Спросить AI о работе",
    "💰 Stable salary": "💰 Стабильная зарплата",
    "📄 Contract + ZUS": "📄 Договор + ZUS",
    "🏠 Accommodation provided": "🏠 Жильё предоставляется",
    "✅ TRC & document support": "✅ Помощь с картой побыту и документами",
    "🤝 Reliable employer · Friendly coordinators": "🤝 Надёжный работодатель · Внимательные координаторы",
    "Benefits and support are confirmed for each vacancy and depend on candidate eligibility and final employment conditions.": "Льготы и поддержка подтверждаются отдельно для каждой вакансии и зависят от соответствия кандидата требованиям и окончательных условий труда.",
    "International Recruiter": "Международный рекрутер",
    "QUICK JOB MATCH": "БЫСТРЫЙ ПОДБОР РАБОТЫ",
    "Find the right job with AI": "Найдите подходящую работу с помощью AI",
    "Answer a few simple questions. No popup and nothing is sent automatically.": "Ответьте на несколько простых вопросов. Ничего не отправляется автоматически.",
    "Choose a category": "Выберите категорию",
    "Tap the job type that matches your experience.": "Выберите вид работы, соответствующий вашему опыту.",
    "Complete details once": "Заполните данные один раз",
    "Save your application profile on this device only when you choose to.": "Сохраняйте профиль заявки на этом устройстве только по собственному выбору.",
    "Review and send": "Проверьте и отправьте",
    "Nothing is sent until you press Send inside WhatsApp.": "Ничего не будет отправлено, пока вы не нажмёте «Отправить» в WhatsApp.",
    "Choose a job category": "Выберите категорию вакансий",
    "Choose one of the three job categories below to compare the experience and skills required for each role. Salary, location, working hours and current conditions are shared in the related social-media vacancy post and confirmed by the recruiter.": "Выберите одну из трёх категорий вакансий ниже, чтобы сравнить требования к опыту и навыкам. Зарплата, место работы, график и актуальные условия указаны в соответствующем объявлении и подтверждаются рекрутером.",
    "Important visa information": "Важная визовая информация",
    "Recruitment support and employer documents can assist an application, but they do not create a right to a visa or entry.": "Рекрутинговая поддержка и документы работодателя могут помочь при подаче заявления, но не создают права на визу или въезд.",
    "Decision by the Polish consul": "Решение польского консула",
    "Only the competent Polish consular authority processes and decides a visa application. This website, recruiter and employer cannot guarantee a visa, appointment, entry or residence decision.": "Только компетентный польский консульский орган рассматривает визовое заявление и принимает решение. Этот сайт, рекрутер и работодатель не могут гарантировать визу, запись, въезд или решение по пребыванию.",
    "Employer-side documents": "Документы со стороны работодателя",
    "For a confirmed vacancy, the responsible employer may provide the applicable employer-side documents, such as a work permit and support letter. Their existence does not guarantee a visa.": "Для подтверждённой вакансии ответственный работодатель может предоставить необходимые документы, например разрешение на работу и письмо поддержки. Их наличие не гарантирует визу.",
    "Candidate responsibility": "Ответственность кандидата",
    "The applicant must provide complete and truthful information, use valid documents, follow the correct embassy or consulate instructions and attend any required appointment or interview.": "Кандидат обязан предоставить полную и правдивую информацию, использовать действительные документы, соблюдать инструкции посольства или консульства и явиться на назначенную встречу или собеседование.",
    "I may provide practical support with organising the visa application and explaining required documents. This is administrative assistance only, not a consular decision, legal representation or visa guarantee. Read the": "Я могу оказать практическую помощь в организации визового заявления и объяснении необходимых документов. Это только административная поддержка, а не консульское решение, юридическое представительство или гарантия визы. Прочитайте",
    "full Legal Notice": "полную юридическую информацию",
    "Follow job updates": "Следите за новыми вакансиями",
    "Join voluntarily for new vacancies and recruitment updates. This website does not send automatic messages.": "Присоединяйтесь добровольно, чтобы получать новые вакансии и новости набора. Сайт не отправляет автоматические сообщения.",
    "WhatsApp Job Group": "Группа вакансий WhatsApp",
    "Facebook Job Group": "Группа вакансий Facebook",
    "Direct WhatsApp": "Написать в WhatsApp",
    "International Recruiter · Industrial, Technical & Transport Jobs": "Международный рекрутер · Промышленные, технические и транспортные вакансии",
    "Contact me directly with your profession, experience and current location. If your profile matches a current vacancy, the recruitment team may contact you with the next steps.": "Напишите мне напрямую, указав профессию, опыт и текущее местонахождение. Если ваш профиль подходит для актуальной вакансии, команда рекрутинга может сообщить следующие шаги.",
    "This is a recruitment contact website. It is not an embassy, consulate, government office or guarantee of employment, work permit, visa or entry.": "Это контактный сайт по вопросам трудоустройства. Он не является посольством, консульством или государственным органом и не гарантирует работу, разрешение на работу, визу или въезд.",
    "Contact Priyantha": "Связаться с Приянтой",
    "MetalWork Jobs in Poland": "MetalWork — работа в Польше",
    "Explore industrial, technical, production and transport jobs in Poland. Choose a suitable role and apply directly through WhatsApp with recruiter Priyantha.": "Изучите вакансии в промышленности, технике, производстве и транспорте в Польше. Выберите подходящую работу и подайте заявку напрямую через WhatsApp рекрутеру Приянте.",
    "Direct Recruitment Jobs in Poland": "Прямой набор на работу в Польше",
    "Industrial, technical, production and transport jobs across Poland. View jobs, apply on WhatsApp and join the Facebook job group for updates.": "Вакансии в промышленности, технике, производстве и транспорте по всей Польше. Смотрите предложения, подавайте заявку через WhatsApp и вступайте в группу Facebook.",
    "Direct recruitment jobs in Poland social preview with ACC SERVICE recruitment contact and Facebook group button": "Предпросмотр прямого набора на работу в Польше с рекрутером ACC SERVICE Приянтой и кнопкой группы Facebook",
    "Candidate-initiated recruitment contact website. Job availability, responsible employer identity and final employment conditions are confirmed separately for each vacancy. This website is not an embassy, consulate or government service.": "Контактный сайт для обращений кандидатов. Наличие работы, ответственный работодатель и окончательные условия подтверждаются отдельно для каждой вакансии. Сайт не является посольством, консульством или государственной службой.",
    "© 2026 Priyantha Harispaththuwa Tennege. All rights reserved. Third-party names, logos and trademarks remain the property of their respective owners.": "© 2026 Priyantha Harispaththuwa Tennege. Все права защищены. Названия, логотипы и товарные знаки третьих лиц принадлежат их владельцам.",
    "No advertising cookies": "Без рекламных cookie",
    "No automatic hiring decisions": "Без автоматических решений о найме",
    "No server-side application database": "Без серверной базы заявок",
    "Candidate Privacy": "Конфиденциальность кандидатов",
    "EU Recruitment Data": "Данные кандидатов в ЕС",
    "Cookies & Device Storage": "Cookie и память устройства",
    "Copyright & Trademarks": "Авторские права и товарные знаки",
    "Legal Notice": "Юридическая информация",
    "WhatsApp Group Rules": "Правила группы WhatsApp",
    "Accessibility": "Доступность",
    "Home": "Главная",
    "Apply": "Подать заявку",
    "Your browser can suggest saved name, email and address details. You can also use device location to fill only your current city and country.": "Браузер может предложить сохранённые имя, электронную почту и адресные данные. Можно также использовать геолокацию устройства, чтобы заполнить только текущий город и страну.",
    "Full name *": "Имя и фамилия *",
    "Email address *": "Электронная почта *",
    "Current country *": "Текущая страна *",
    "Current city *": "Текущий город *",
    "Use my device location": "Использовать геолокацию",
    "Optional. Your browser will ask permission. Only city and country are filled.": "Необязательно. Браузер запросит разрешение. Будут заполнены только город и страна.",
    "Selected job *": "Выбранная вакансия *",
    "Relevant experience *": "Опыт работы *",
    "Choose experience": "Выберите опыт",
    "No experience": "Нет опыта",
    "Less than 1 year": "Менее 1 года",
    "1–2 years": "1–2 года",
    "3–5 years": "3–5 лет",
    "More than 5 years": "Более 5 лет",
    "Languages you speak *": "Языки, которыми вы владеете *",
    "English": "Английский",
    "Polish": "Польский",
    "Russian": "Русский",
    "Do not send sensitive documents in the first message.": "Не отправляйте конфиденциальные документы в первом сообщении.",
    "Passport, ID, residence, visa, medical, banking and criminal-record documents should only be shared later through a confirmed secure process.": "Паспорт, удостоверение личности, документы о пребывании, визе, здоровье, банковские данные и справку о несудимости передавайте позднее только через подтверждённый безопасный процесс.",
    "I request contact about the selected job and confirm that I have read the": "Я прошу связаться со мной по выбранной вакансии и подтверждаю, что прочитал(а)",
    "Candidate Privacy Notice": "Уведомление о конфиденциальности кандидатов",
    "and": "и",
    "EU Recruitment Data Notice": "Уведомление о данных кандидатов в ЕС",
    "Save my application details on this device for faster autofill next time. I can remove them at any time.": "Сохранить данные заявки на этом устройстве для быстрого заполнения в следующий раз. Я могу удалить их в любое время.",
    "Prepare WhatsApp Application": "Подготовить заявку для WhatsApp",
    "Nothing is sent automatically. You decide whether to send the prepared message in WhatsApp.": "Ничего не отправляется автоматически. Вы сами решаете, отправлять ли подготовленное сообщение в WhatsApp.",
    "Review your application": "Проверьте заявку",
    "Check the prepared message below before opening WhatsApp. Nothing is sent automatically, and you may still edit the message inside WhatsApp.": "Проверьте подготовленное сообщение перед открытием WhatsApp. Ничего не отправляется автоматически, и сообщение можно отредактировать в WhatsApp.",
    "WhatsApp message preview": "Предпросмотр сообщения WhatsApp",
    "Review your selected job, name, location, experience and languages before continuing.": "Перед продолжением проверьте вакансию, имя, местонахождение, опыт и языки.",
    "Open WhatsApp": "Открыть WhatsApp",
    "View more jobs": "Смотреть больше вакансий",
    "Welcome back": "С возвращением",
    "Your saved details are ready on this device. Choose a job, review the prepared message and continue on WhatsApp. You may also contact Mr. Priyantha directly.": "Сохранённые данные готовы на этом устройстве. Выберите вакансию, проверьте сообщение и продолжите в WhatsApp. Можно также напрямую связаться с господином Приянтой.",
    "Choose a job": "Выбрать вакансию",
    "Direct contact": "Прямой контакт",
    "Update details": "Обновить данные",
    "Forget details": "Удалить данные",
    "Chat with Recruitment AI": "Чат с AI-ассистентом по трудоустройству",
    "Chat language": "Язык чата",
    "Chat message": "Сообщение в чате",
    "Send message": "Отправить сообщение",
    "Close chat": "Закрыть чат",
    "Recruitment support": "Поддержка по трудоустройству",
    "Choose language": "Выберите язык",
    "Site language": "Язык сайта",
    "Privacy and safety summary": "Кратко о конфиденциальности и безопасности",
    "Legal and information links": "Юридические и информационные ссылки",
    "How this website prepares WhatsApp applications, stores optional details on your device and handles recruitment enquiries.": "Как сайт готовит заявки WhatsApp, хранит необязательные данные на вашем устройстве и обрабатывает запросы о трудоустройстве.",
    "Go to home": "Перейти на главную",
    "Go to homepage": "Перейти на главную",
    "Switch theme": "Сменить тему",
    "Employment support highlights": "Основные сведения о поддержке трудоустройства",
    "Rotating Earth with 20 Asian and African country flags": "Вращающаяся Земля с флагами 20 стран Азии и Африки",
    "Job categories": "Категории вакансий",
    "Contact on WhatsApp": "Связаться в WhatsApp",
    "Enter your full name": "Введите имя и фамилию",
    "name@example.com": "name@example.com",
    "Country": "Страна",
    "City": "Город",
    "Prepared WhatsApp application message": "Подготовленное сообщение-заявка для WhatsApp",
    "Type your question…": "Введите вопрос…",
    "Information about local browser storage used for theme preference and the optional one-time application profile.": "Информация о локальном хранилище браузера для выбора темы и необязательного одноразового профиля заявки.",
    "Read the job group rules and join voluntarily.": "Прочитайте правила группы вакансий и присоединяйтесь добровольно.",
    "Need help finding the right job?": "Нужна помощь в поиске подходящей работы?",
    "Chat with our Recruitment AI. Mr Priyantha, your dedicated human recruiter, will guide and support you every step of the way.": "Обратитесь к нашему AI-ассистенту. Господин Приянта, ваш персональный рекрутер, будет помогать на каждом этапе.",
    "Start Chat": "Начать чат",
    "Maybe Later": "Позже",
    "Online · Professional job support": "Онлайн · Профессиональная поддержка",
    "Do not enter passport, ID, visa or banking details here.": "Не вводите здесь данные паспорта, удостоверения, визы или банковские данные.",
    "All": "Все",
    "All Jobs": "Все вакансии",
    "Welding": "Сварка",
    "Bus Driver": "Водитель автобуса",
    "Locksmith / Grinder": "Слесарь / шлифовщик",
    "Metalwork": "Металлообработка",
    "Production Worker": "Рабочий производства",
    "Production": "Производство",
    "Painter": "Маляр",
    "Painting": "Покраска",
    "Electrician": "Электрик",
    "Electrical": "Электрика",
    "Other Jobs": "Другие вакансии",
    "Profile matching": "Соответствие профиля",
    "If your qualifications match a current vacancy, our recruitment team may contact you to discuss the next step and further job details.": "Если ваша квалификация соответствует актуальной вакансии, команда рекрутинга может связаться с вами, чтобы обсудить следующие шаги и детали работы.",
    "Typical work": "Типичные обязанности",
    "Experience & suitability": "Опыт и соответствие",
    "No jobs are currently listed in this category.": "В этой категории сейчас нет вакансий.",
    "Select a job": "Выберите вакансию",
    "Select at least one language: EN, PL or RU.": "Выберите хотя бы один язык: EN, PL или RU.",
    "Location could not be detected. Enter city and country manually.": "Не удалось определить местоположение. Введите город и страну вручную.",
    "Location permission was not allowed. Enter city and country manually.": "Доступ к геолокации не разрешён. Введите город и страну вручную.",
    "Your device could not determine its location. Try again or enter it manually.": "Устройство не смогло определить местоположение. Попробуйте снова или введите его вручную.",
    "Location request timed out. Try again or enter it manually.": "Истекло время ожидания геолокации. Попробуйте снова или введите её вручную.",
    "Location is not supported in this browser. Enter city and country manually.": "Этот браузер не поддерживает геолокацию. Введите город и страну вручную.",
    "Requesting location permission…": "Запрос разрешения на геолокацию…",
    "Finding your city and country…": "Определяем город и страну…",
    "We found your device position but could not identify the city. Enter city and country manually.": "Положение устройства найдено, но город определить не удалось. Введите город и страну вручную.",
    "Switch to light theme": "Включить светлую тему",
    "Switch to dark theme": "Включить тёмную тему",
    "Open menu": "Открыть меню",
    "Close menu": "Закрыть меню",
    "Close": "Закрыть",
    "Page link copied. Share it only with relevant people or groups.": "Ссылка скопирована. Делитесь ею только с подходящими людьми или группами.",
    "Copy the page address from your browser to share it.": "Чтобы поделиться страницей, скопируйте её адрес из браузера.",
    "Sharing was not completed.": "Не удалось поделиться страницей.",
    "Protected content — copying, saving and source shortcuts are disabled.": "Защищённый контент — быстрые команды копирования, сохранения и просмотра кода отключены.",

    "Page not found": "Страница не найдена",
    "The requested page is unavailable.": "Запрошенная страница недоступна.",
    "← Go to jobs": "← Перейти к вакансиям",
    "← Back to jobs": "← Назад к вакансиям",
    "← Back to job updates": "← Назад к новым вакансиям",

    "ACCESSIBILITY": "ДОСТУПНОСТЬ",
    "Accessibility information for the mobile-first recruitment contact website.": "Информация о доступности мобильного контактного сайта по трудоустройству.",
    "Accessibility approach": "Подход к доступности",
    "The website uses large tap targets, readable text, clear labels, keyboard-accessible controls, visible focus states and responsive layouts designed for phones, tablets and desktop computers.": "На сайте используются крупные сенсорные элементы, читаемый текст, понятные подписи, управление с клавиатуры, видимый фокус и адаптивная вёрстка для телефонов, планшетов и компьютеров.",
    "Reduced motion": "Уменьшение движения",
    "If your device requests reduced motion, the rotating flag animation stops.": "Если на устройстве включено уменьшение движения, анимация вращающихся флагов останавливается.",
    "Assistance": "Помощь",
    "If you cannot use a form or access job information, contact Priyantha directly through WhatsApp or email. Alternative formats can be provided where reasonably possible.": "Если вы не можете воспользоваться формой или получить информацию о вакансии, свяжитесь с Приянтой через WhatsApp или электронную почту. По возможности информация может быть предоставлена в другом формате.",

    "Device Storage Notice": "Уведомление о памяти устройства",
    "COOKIES & DEVICE STORAGE": "COOKIE И ПАМЯТЬ УСТРОЙСТВА",
    "Cookies & Device Storage Notice": "Уведомление о cookie и памяти устройства",
    "Information about cookies, theme preferences and optional local application-profile storage.": "Информация о cookie, выборе темы и необязательном локальном хранении профиля заявки.",
    "No advertising or behavioural tracking": "Без рекламного и поведенческого отслеживания",
    "This version does not use advertising pixels, behavioural profiling, third-party marketing cookies or analytics cookies. It does not load Meta Pixel, Google Analytics or similar tracking tools.": "Эта версия не использует рекламные пиксели, поведенческое профилирование, сторонние маркетинговые или аналитические cookie. Она не загружает Meta Pixel, Google Analytics и похожие инструменты.",
    "Why no marketing-cookie banner is shown": "Почему нет баннера маркетинговых cookie",
    "Because this build does not set non-essential advertising or analytics cookies, it does not display a marketing-consent banner. If non-essential tracking is added later, it must remain disabled until the visitor makes a valid choice, with a reject option as easy to use as accept.": "Поскольку эта версия не устанавливает необязательные рекламные или аналитические cookie, баннер маркетингового согласия не показывается. Если такое отслеживание будет добавлено, оно должно оставаться отключённым до выбора посетителя, а отказ должен быть таким же простым, как согласие.",
    "Theme preference": "Выбор темы",
    "The site may store your light or dark appearance preference locally so that the same theme can be restored. This is a functional preference, not advertising profiling.": "Сайт может локально сохранить выбор светлой или тёмной темы, чтобы восстановить её при следующем посещении. Это функциональная настройка, а не рекламное профилирование.",
    "Browser autofill and optional application-profile memory": "Автозаполнение браузера и память профиля",
    "Standard browser autofill may suggest details that you previously saved in your browser, such as your name, email and location. Separately, if you actively select “Save my application details on this device”, this website stores the application profile in local storage for faster completion next time. This is optional, is not transmitted to the website server and can be removed with the forget option or browser settings.": "Стандартное автозаполнение может предложить ранее сохранённые в браузере имя, электронную почту и местонахождение. Если вы сами выберете «Сохранить данные заявки на этом устройстве», сайт сохранит профиль в локальной памяти для быстрого заполнения в следующий раз. Это необязательно, данные не передаются на сервер и могут быть удалены на сайте или в настройках браузера.",
    "Local storage is not a secure vault": "Локальная память не является защищённым хранилищем",
    "Do not save details on a shared device and never store passports, IDs, visas, medical documents or banking information in this feature. Clearing browser data, private-browsing rules or device settings may remove the saved profile.": "Не сохраняйте данные на общем устройстве и никогда не храните здесь паспорта, удостоверения, визы, медицинские или банковские документы. Очистка данных браузера, приватный режим или настройки устройства могут удалить профиль.",
    "External services": "Внешние сервисы",
    "When you open WhatsApp, Facebook, LinkedIn, Instagram, YouTube or another external service, that provider may use its own cookies or device identifiers under its own policies. This website does not control those external services.": "При открытии WhatsApp, Facebook, LinkedIn, Instagram, YouTube или другого внешнего сервиса его поставщик может использовать собственные cookie или идентификаторы устройства по своим правилам. Этот сайт не контролирует внешние сервисы.",

    "Copyright & Trademark Notice | MetalWork Jobs": "Авторские права и товарные знаки | MetalWork Jobs",
    "COPYRIGHT & TRADEMARKS": "АВТОРСКИЕ ПРАВА И ТОВАРНЫЕ ЗНАКИ",
    "Copyright & Trademark Notice": "Уведомление об авторских правах и товарных знаках",
    "Ownership, permitted sharing and third-party rights relating to this website.": "Информация о владельце, разрешённом распространении и правах третьих лиц.",
    "Website content": "Содержимое сайта",
    "Unless otherwise stated, the original website text, layout, graphics, interface design and locally created code are protected by applicable copyright law. © 2026 Priyantha Harispaththuwa Tennege. All rights reserved.": "Если не указано иное, оригинальный текст, вёрстка, графика, дизайн интерфейса и созданный для сайта код защищены применимым авторским правом. © 2026 Priyantha Harispaththuwa Tennege. Все права защищены.",
    "Permitted use": "Разрешённое использование",
    "You may open the website, share its public link and send an individual job link or screenshot for legitimate personal recruitment purposes. You may not copy, republish, sell, scrape, mirror or redistribute substantial parts of the website or present the design as your own without written permission.": "Вы можете открывать сайт, делиться его публичной ссылкой и отправлять ссылку на отдельную вакансию или снимок экрана в законных личных целях трудоустройства. Без письменного разрешения нельзя копировать, повторно публиковать, продавать, автоматически собирать, зеркалировать или распространять значительные части сайта либо выдавать дизайн за свой.",
    "Job information": "Информация о вакансиях",
    "Job titles, general employment facts and public legal information may not be owned exclusively by this website. Vacancy availability and conditions must always be confirmed with the responsible employer or authorised recruitment provider.": "Названия должностей, общие сведения о работе и публичная правовая информация могут не принадлежать исключительно этому сайту. Наличие вакансии и условия всегда нужно подтверждать у ответственного работодателя или уполномоченного поставщика рекрутинговых услуг.",
    "Third-party logos and trademarks": "Логотипы и товарные знаки третьих лиц",
    "Names, logos and trademarks belonging to ACC SERVICE, WhatsApp, Facebook, Instagram, YouTube, LinkedIn, Apple, Microsoft, Google or other organisations remain the property of their respective owners. Their appearance does not transfer ownership to this website and does not imply endorsement unless expressly stated by the relevant rights holder.": "Названия, логотипы и товарные знаки ACC SERVICE, WhatsApp, Facebook, Instagram, YouTube, LinkedIn, Apple, Microsoft, Google и других организаций принадлежат соответствующим владельцам. Их присутствие не передаёт права этому сайту и не означает поддержку, если правообладатель прямо не подтвердил обратное.",
    "Profile artwork": "Изображение профиля",
    "The ACC SERVICE branding identifies the recruitment contact website. Company details and recruitment responsibilities should be verified before applying.": "Брендинг ACC SERVICE на изображении профиля рекрутера сохранён как часть предоставленного пользователем изображения. Права на товарные знаки принадлежат соответствующему владельцу. Одно лишь наличие брендинга не означает, что этот контактный сайт является официальным сайтом компании.",
    "Copyright or trademark concerns": "Вопросы по авторским правам или товарным знакам",
    "To report a good-faith copyright or trademark concern, contact": "Чтобы добросовестно сообщить о нарушении авторских прав или товарного знака, напишите",
    "and identify the protected work, the page concerned and your authority to act. Valid concerns will be reviewed promptly.": "и укажите защищённый материал, соответствующую страницу и ваши полномочия. Обоснованные обращения будут оперативно рассмотрены.",
    "No security guarantee from copy blocking": "Блокировка копирования не гарантирует безопасность",
    "Interface restrictions such as disabled text selection or right-click discourage casual copying only. They do not create new legal rights, prevent screenshots or replace ordinary copyright enforcement.": "Ограничения интерфейса, например отключённое выделение текста или контекстное меню, лишь затрудняют случайное копирование. Они не создают новых прав, не предотвращают снимки экрана и не заменяют обычную защиту авторских прав.",

    "Safety & Authenticity | MetalWork Jobs": "Безопасность и подлинность | MetalWork Jobs",
    "Safety & Authenticity": "Безопасность и подлинность",
    "How this page reduces confusion, protects candidates and keeps communication user-controlled.": "Как эта страница уменьшает риск путаницы, защищает кандидатов и оставляет общение под контролем пользователя.",
    "Who manages this page": "Кто управляет страницей",
    "This recruitment contact page is managed by": "Этой контактной страницей по трудоустройству управляет",
    ". ACC SERVICE branding is used for recruitment contact. This page is not an embassy, consulate, government office or visa decision authority.": ". Брендинг ACC SERVICE на изображении обозначает рабочий профиль. Страница не является посольством, консульством, государственным или визовым органом либо официальным корпоративным сайтом, если соответствующая компания отдельно не подтвердила такой статус.",
    "What the website does": "Что делает сайт",
    "Shows job categories and short suitability requirements.": "Показывает категории вакансий и краткие требования.",
    "Prepares a WhatsApp enquiry only after the visitor chooses a job and completes the form.": "Готовит обращение в WhatsApp только после выбора вакансии и заполнения формы.",
    "Stores optional saved details only in the visitor’s browser on that device.": "Хранит добровольно сохранённые данные только в браузере посетителя на этом устройстве.",
    "Provides links to selected social channels and a voluntary WhatsApp group.": "Предоставляет ссылки на выбранные социальные каналы и добровольную группу WhatsApp.",
    "What the website does not do": "Чего сайт не делает",
    "It does not automatically send messages or add anyone to a group.": "Он не отправляет сообщения автоматически и никого не добавляет в группу.",
    "It does not collect payments, upload documents or operate a candidate database.": "Он не принимает платежи, не загружает документы и не ведёт базу кандидатов.",
    "It does not guarantee employment, employer documents, accommodation, appointments, visas, entry or residence.": "Он не гарантирует работу, документы работодателя, жильё, запись, визу, въезд или пребывание.",
    "It does not make consular, governmental or final hiring decisions.": "Он не принимает консульские, государственные или окончательные решения о найме.",
    "Verify before relying on an offer": "Проверьте предложение перед решением",
    "Before proceeding, confirm the responsible employer, workplace, contract type, pay, working time, accommodation terms, required documents and who will process your personal data. Do not send passports, identity documents, residence cards, visas, medical records, banking details or criminal-record documents in public groups or in the first unverified message.": "Перед продолжением подтвердите работодателя, место работы, тип договора, оплату, график, условия проживания, необходимые документы и того, кто будет обрабатывать персональные данные. Не отправляйте паспорта, удостоверения, карты побыту, визы, медицинские документы, банковские данные или справки о несудимости в публичных группах или первом непроверенном сообщении.",
    "Report incorrect or suspicious information": "Сообщите о неверной или подозрительной информации",
    "Email": "Электронная почта",
    ". Include the page, job title and what appears incorrect. Genuine correction and safety reports should be reviewed promptly.": ". Укажите страницу, вакансию и то, что кажется неверным. Добросовестные сообщения об исправлениях и безопасности должны быть быстро рассмотрены.",
    "Platform sharing": "Публикация на платформах",
    "No website can be made completely immune to reports or platform restrictions. Sharing should remain relevant, truthful and non-repetitive. Do not use automation, misleading headlines, shortened links, guaranteed-job claims or guaranteed-visa claims.": "Ни один сайт нельзя полностью защитить от жалоб или ограничений платформ. Публикации должны быть уместными, правдивыми и не повторяться. Не используйте автоматизацию, вводящие в заблуждение заголовки, сокращённые ссылки и обещания гарантированной работы или визы.",

    "WhatsApp Job Group | MetalWork Jobs": "Группа вакансий WhatsApp | MetalWork Jobs",
    "WHATSAPP JOB GROUP": "ГРУППА ВАКАНСИЙ WHATSAPP",
    "Join only if you want job updates.": "Присоединяйтесь только если хотите получать новые вакансии.",
    "The group is optional. It is used for vacancy updates and recruitment information. The website never adds you automatically.": "Участие в группе добровольное. Она используется для новых вакансий и информации о наборе. Сайт никогда не добавляет пользователей автоматически.",
    "Before joining": "Перед вступлением",
    "WhatsApp group members can see each other’s phone numbers.": "Участники группы WhatsApp видят номера телефонов друг друга.",
    "Do not post passports, identity cards, residence permits, visa pages, health records, criminal records or banking information.": "Не публикуйте паспорта, удостоверения личности, документы на проживание, визовые страницы, медицинские данные, справки о несудимости или банковскую информацию.",
    "No recruiter, employer or group administrator can guarantee a visa, appointment, entry or employment.": "Ни рекрутер, ни работодатель, ни администратор группы не могут гарантировать визу, запись, въезд или работу.",
    "Only the competent Polish consul or consular authority decides a visa application.": "Только компетентный польский консул или консульский орган принимает решение по визовому заявлению.",
    "Do not send money, passwords, card details or one-time codes in the group.": "Не отправляйте в группе деньги, пароли, данные карт или одноразовые коды.",
    "You may leave or report the group at any time using WhatsApp controls.": "Вы можете в любое время покинуть группу или пожаловаться на неё средствами WhatsApp.",
    "Group conduct": "Правила поведения в группе",
    "No spam, repeated advertising, harassment, discrimination, false documents, misleading visa claims or unofficial payment requests. Administrators may remove content or members to protect the group.": "Запрещены спам, повторная реклама, преследование, дискриминация, поддельные документы, вводящие в заблуждение визовые обещания и неофициальные требования оплаты. Администраторы могут удалять контент или участников для защиты группы.",
    "I understand that my phone number will be visible to group members and I will not share sensitive documents in the group.": "Я понимаю, что мой номер телефона будет виден участникам группы, и не буду отправлять в группу конфиденциальные документы.",
    "I agree to use the group only for legitimate job information and respectful communication.": "Я согласен(на) использовать группу только для законной информации о работе и уважительного общения.",
    "Open WhatsApp Job Group": "Открыть группу вакансий WhatsApp",

    "Candidate Privacy Notice": "Уведомление о конфиденциальности кандидатов",
    "CANDIDATE PRIVACY NOTICE": "КОНФИДЕНЦИАЛЬНОСТЬ КАНДИДАТОВ",
    "How this website uses device storage, prepares candidate-initiated WhatsApp messages and protects recruitment enquiries.": "Как сайт использует память устройства, готовит сообщения WhatsApp по инициативе кандидата и защищает обращения по трудоустройству.",
    "Website data flow": "Поток данных на сайте",
    "The quick application form runs in your browser. This website does not submit your form to a website server and does not operate a server-side candidate database. It prepares a message that you may review and choose to send through WhatsApp.": "Форма быстрой заявки работает в браузере. Сайт не отправляет форму на сервер и не ведёт серверную базу кандидатов. Он готовит сообщение, которое можно проверить и самостоятельно отправить через WhatsApp.",
    "Recruitment contact": "Контакт по трудоустройству",
    "The initial contact is": "Первое контактное лицо —",
    ", Poland, email": ", Польша, электронная почта",
    ". A responsible employer or recruitment provider must be identified before your data is forwarded to that organisation or processed beyond the initial enquiry.": ". Ответственный работодатель или поставщик рекрутинговых услуг должен быть указан до передачи данных этой организации или обработки за пределами первого обращения.",
    "Information you enter": "Данные, которые вы вводите",
    "The form uses your full name, email address, current country and city, selected job, relevant experience and selected languages. If you send the WhatsApp message, your WhatsApp account or telephone number and message content are also visible to the recipient.": "Форма использует имя и фамилию, электронную почту, текущую страну и город, выбранную вакансию, опыт и языки. После отправки получатель также видит ваш аккаунт или номер WhatsApp и текст сообщения.",
    "Optional device memory": "Необязательное сохранение на устройстве",
    "Your application profile is stored only when you actively select the remember option. It remains in the local storage of that browser and device until you remove it or clear browser data. Do not use the option on a shared or public device.": "Профиль заявки сохраняется только после самостоятельного выбора функции запоминания. Он остаётся в локальной памяти браузера и устройства до удаления профиля или очистки данных браузера. Не используйте эту функцию на общем или публичном устройстве.",
    "Optional device location": "Необязательная геолокация",
    "The “Use my device location” button works only after you press it and allow browser location access. Your coordinates are used once to request an approximate city and country from the OpenStreetMap Nominatim reverse-geocoding service. This website does not store your coordinates. Check the filled city and country before continuing, and enter them manually if you prefer not to use location access.": "Кнопка «Использовать геолокацию» работает только после нажатия и разрешения доступа. Координаты однократно используются для определения примерного города и страны через OpenStreetMap Nominatim. Сайт не хранит координаты. Проверьте заполненные город и страну или введите их вручную.",
    "Sensitive documents": "Конфиденциальные документы",
    "Do not send passports, identity cards, visas, residence permits, health records, criminal-record documents or banking information in the first message or in a public group. Confirm the responsible organisation and secure channel first.": "Не отправляйте паспорта, удостоверения, визы, документы о пребывании, медицинские документы, справки о несудимости или банковские данные в первом сообщении или публичной группе. Сначала подтвердите ответственную организацию и безопасный канал.",
    "Your rights and detailed EU information": "Ваши права и подробная информация ЕС",
    "You may have rights to access, correct, delete, restrict or object to processing and to complain to UODO in Poland. Read the detailed": "У вас могут быть права на доступ, исправление, удаление, ограничение или возражение против обработки, а также жалобу в UODO в Польше. Прочитайте подробное",
    "for purposes, possible legal bases, recipients, retention and candidate rights.": "о целях, возможных правовых основаниях, получателях, сроках хранения и правах кандидатов.",
    "External communication services": "Внешние сервисы связи",
    "WhatsApp, email and social-media services process data under their own privacy rules. Nothing is sent automatically by this website. You decide whether to open an external service and send a message.": "WhatsApp, электронная почта и социальные сети обрабатывают данные по собственным правилам. Сайт ничего не отправляет автоматически. Вы сами решаете, открывать ли внешний сервис и отправлять сообщение.",

    "EU Recruitment Data Notice | MetalWork Jobs": "Уведомление о данных кандидатов в ЕС | MetalWork Jobs",
    "EU RECRUITMENT DATA": "ДАННЫЕ КАНДИДАТОВ В ЕС",
    "Plain-language information about candidate data used for a job enquiry, the WhatsApp application flow and vacancy-specific recruitment processing.": "Понятная информация о данных кандидата, используемых для обращения по вакансии, заявки через WhatsApp и обработки в рамках конкретного набора.",
    "1. Scope of this notice": "1. Область действия уведомления",
    "This notice covers the initial recruitment enquiry prepared on this website and any candidate-initiated message sent to the recruitment contact. It does not replace a vacancy-specific privacy notice from the responsible employer or recruitment provider.": "Уведомление охватывает первое обращение, подготовленное на сайте, и сообщение, отправленное кандидатом. Оно не заменяет уведомление о конфиденциальности для конкретной вакансии от ответственного работодателя или поставщика рекрутинговых услуг.",
    "2. Initial contact and controller information": "2. Первый контакт и сведения об операторе данных",
    "The website contact is": "Контактное лицо сайта —",
    ", Poland, email:": ", Польша, электронная почта:",
    ". The website itself does not receive form data on a server. If you choose to send the prepared message, the recruitment contact receives it through WhatsApp. Before your information is forwarded to or used by another organisation, the responsible employer or recruitment provider should be identified and its controller details and vacancy-specific privacy information should be provided.": ". Сайт не получает данные формы на сервере. Если вы отправите подготовленное сообщение, контактное лицо получит его через WhatsApp. До передачи или использования данных другой организацией должны быть указаны ответственный работодатель или поставщик рекрутинговых услуг, сведения об операторе данных и информация о конфиденциальности для вакансии.",
    "3. Data used for the first enquiry": "3. Данные для первого обращения",
    "The form uses your full name, email address, current country and city, selected job, relevant experience and selected languages. WhatsApp will also reveal the account or telephone number from which you send the message. The website does not ask for a passport, identity card, visa, residence permit, health data, criminal-record data, banking data or other sensitive documents at the first-contact stage.": "Форма использует имя и фамилию, электронную почту, текущую страну и город, выбранную вакансию, опыт и языки. WhatsApp также покажет аккаунт или номер телефона отправителя. На этапе первого контакта сайт не запрашивает паспорт, удостоверение, визу, документ о пребывании, медицинские данные, сведения о судимости, банковские данные или другие конфиденциальные документы.",
    "4. Purpose of processing": "4. Цель обработки",
    "Your data is used to answer your enquiry, check basic suitability for the selected vacancy, communicate possible next steps and, only where appropriate, refer your enquiry to the responsible employer or recruitment provider.": "Данные используются для ответа на обращение, базовой проверки соответствия вакансии, сообщения возможных следующих шагов и, когда это уместно, передачи обращения ответственному работодателю или поставщику рекрутинговых услуг.",
    "5. Possible legal bases": "5. Возможные правовые основания",
    "Depending on the role of the person or organisation processing the data, the legal basis may include taking steps at your request before a possible employment contract, compliance with legal obligations, or legitimate interests in managing candidate communication. Separate, optional consent should be used if you ask to be considered for future vacancies after the current recruitment ends. No consent box should be pre-selected.": "В зависимости от роли лица или организации основанием могут быть действия по вашему запросу до возможного трудового договора, выполнение юридической обязанности или законный интерес в общении с кандидатами. Для рассмотрения на будущие вакансии после завершения текущего набора требуется отдельное добровольное согласие. Поле согласия не должно быть отмечено заранее.",
    "6. Recipients and sharing": "6. Получатели и передача",
    "Your information is not published by this website. After you send a message, it may be shared only where necessary with the responsible employer, authorised recruitment provider or service provider supporting the communication. Your data should not be forwarded to an unidentified organisation. WhatsApp/Meta processes messages and account data under its own terms and privacy rules.": "Сайт не публикует ваши данные. После отправки сообщения они могут быть переданы только при необходимости ответственному работодателю, уполномоченному поставщику рекрутинговых услуг или сервису связи. Данные не должны передаваться неустановленной организации. WhatsApp/Meta обрабатывает сообщения и данные аккаунта по собственным правилам.",
    "7. International transfers and external services": "7. Международная передача и внешние сервисы",
    "WhatsApp and other external communication services may process information outside Poland or the European Economic Area under their own transfer mechanisms. Do not use a public WhatsApp group to send application data or confidential documents. Use direct contact and confirm the recipient first.": "WhatsApp и другие внешние сервисы могут обрабатывать информацию за пределами Польши или ЕЭЗ по собственным механизмам передачи. Не отправляйте данные заявки или конфиденциальные документы в публичной группе WhatsApp. Используйте прямой контакт и сначала подтвердите получателя.",
    "8. Retention": "8. Срок хранения",
    "The website has no server-side application database. Optional saved form details remain only in your browser until you delete them, clear browser data or use the available forget option. Recruitment correspondence should be reviewed and deleted or anonymised when the relevant recruitment ends and the data is no longer needed, unless a legal obligation, documented legal-claims period or your separate consent for future vacancies justifies longer retention.": "На сайте нет серверной базы заявок. Добровольно сохранённые данные формы остаются только в браузере до удаления, очистки данных или использования функции «Удалить данные». Переписку следует пересматривать и удалять или обезличивать после завершения набора, когда она больше не нужна, если более длительное хранение не требуется законом, сроком юридических требований или отдельным согласием на будущие вакансии.",
    "9. Your GDPR rights": "9. Ваши права по GDPR",
    "Where applicable, you may request access, correction, deletion, restriction, data portability or object to processing based on legitimate interests. You may withdraw optional future-vacancy consent at any time without affecting earlier lawful processing. You may lodge a complaint with the President of the Personal Data Protection Office (UODO) in Poland.": "В применимых случаях вы можете запросить доступ, исправление, удаление, ограничение, перенос данных или возразить против обработки на основании законного интереса. Согласие на будущие вакансии можно отозвать в любое время без влияния на предыдущую законную обработку. Жалобу можно подать Председателю Управления по защите персональных данных (UODO) в Польше.",
    "10. No solely automated hiring decision": "10. Нет полностью автоматического решения о найме",
    "This website does not automatically rank, accept or reject candidates and does not make a final hiring decision. A human recruitment contact reviews candidate-initiated enquiries. The final employment decision belongs to the responsible employer.": "Сайт не ранжирует, не принимает и не отклоняет кандидатов автоматически и не принимает окончательного решения о найме. Обращения кандидатов проверяет человек. Окончательное решение принимает ответственный работодатель.",
    "11. Candidate responsibilities": "11. Обязанности кандидата",
    "Provide accurate, current and complete information. Do not send forged, misleading or unnecessary documents. Before sending sensitive documents later in a recruitment process, confirm the responsible organisation, the purpose, the secure transmission method and the applicable privacy notice.": "Предоставляйте точную, актуальную и полную информацию. Не отправляйте поддельные, вводящие в заблуждение или лишние документы. Перед отправкой конфиденциальных документов подтвердите ответственную организацию, цель, безопасный способ передачи и применимое уведомление о конфиденциальности.",
    "12. Important legal limitation": "12. Важное юридическое ограничение",
    "This page is a practical transparency notice, not individual legal advice and not a substitute for a lawyer or data protection officer reviewing the actual recruitment arrangement. The exact controller roles, retention period and lawful basis must match the real vacancy and working relationship.": "Эта страница является практическим уведомлением о прозрачности, а не индивидуальной юридической консультацией и не заменяет проверку реального процесса юристом или специалистом по защите данных. Роли операторов, срок хранения и правовое основание должны соответствовать конкретной вакансии и фактическим отношениям.",

    "LEGAL NOTICE": "ЮРИДИЧЕСКАЯ ИНФОРМАЦИЯ",
    "Clear responsibilities for recruitment, work permits, visa applications, WhatsApp contact and candidate information.": "Чёткое распределение ответственности за набор, разрешения на работу, визовые заявления, связь через WhatsApp и данные кандидатов.",
    "1. Purpose and identity": "1. Назначение и идентификация",
    "This website provides general job information and a direct recruitment contact with": "Сайт предоставляет общую информацию о работе и прямой контакт с рекрутером",
    ", based in Poland. ACC SERVICE branding identifies the recruitment contact. This website is not an embassy, consulate, government office or visa decision authority.": ", находящимся в Польше. Брендинг ACC SERVICE на изображении описывает профессиональный контекст. Сайт не является посольством, консульством, государственным или визовым органом.",
    "2. Employment and vacancy information": "2. Информация о работе и вакансиях",
    "Job cards show general suitability requirements. Vacancy availability, employer identity, pay, working time, accommodation, contract type, workplace and all final conditions must be confirmed before the candidate accepts an offer or sends sensitive documents.": "Карточки вакансий содержат общие требования. Наличие работы, работодатель, оплата, график, жильё, тип договора, место работы и все окончательные условия должны быть подтверждены до принятия предложения или отправки конфиденциальных документов.",
    "Submitting an enquiry does not create an employment contract, promise of work or right to any particular conditions.": "Отправка обращения не создаёт трудового договора, обещания работы или права на определённые условия.",
    "3. Work permit and employer-side documents": "3. Разрешение на работу и документы работодателя",
    "For a confirmed vacancy, the responsible employer may apply for or provide the employer-side documents required by the applicable procedure, including a work permit and employment or visa-support documents where appropriate.": "Для подтверждённой вакансии ответственный работодатель может подать заявление на требуемые документы или предоставить их, включая разрешение на работу и, при необходимости, документы о трудоустройстве или визовой поддержке.",
    "A work permit or support letter is not a visa and does not guarantee a visa, border entry, residence permit or employment start. Before work begins, the responsible employer must verify that the foreign national holds a valid document allowing lawful stay and work in Poland.": "Разрешение на работу или письмо поддержки не является визой и не гарантирует визу, въезд, вид на жительство или начало работы. До начала работы работодатель должен проверить наличие действительного документа, разрешающего законное пребывание и работу в Польше.",
    "4. Visa responsibility and decision": "4. Ответственность и визовое решение",
    "Only the competent Polish consul or consular authority processes and decides a visa application. Using a recruiter, intermediary, support letter or employer document does not create preferential treatment and cannot guarantee an appointment or positive decision.": "Только компетентный польский консул или консульский орган рассматривает заявление и принимает решение. Помощь рекрутера, посредника, письмо поддержки или документ работодателя не дают привилегий и не гарантируют запись или положительное решение.",
    "The candidate is responsible for submitting a complete and truthful application, using valid documents, following the current instructions of the competent embassy or consulate, paying official fees through official channels, attending any appointment or interview and responding to requests for additional documents.": "Кандидат отвечает за полное и правдивое заявление, действительные документы, соблюдение актуальных инструкций посольства или консульства, оплату официальных сборов официальными каналами, посещение встреч или собеседований и ответы на запросы дополнительных документов.",
    "Providing false information or forged documents may lead to refusal and other legal consequences.": "Ложная информация или поддельные документы могут привести к отказу и другим юридическим последствиям.",
    "Official guidance:": "Официальная информация:",
    "Office for Foreigners – visas": "Управление по делам иностранцев — визы",
    "and the website of the competent Polish embassy or consulate.": "и сайт компетентного польского посольства или консульства.",
    "5. Recruitment and visa-application support": "5. Поддержка трудоустройства и визового заявления",
    "Priyantha may explain recruitment steps, help organise application information and support preparation of a visa application. This is practical administrative assistance only. It is not legal representation, consular processing or a guarantee of any decision.": "Приянта может объяснить этапы набора, помочь организовать информацию и подготовить визовое заявление. Это только практическая административная помощь, а не юридическое представительство, консульская процедура или гарантия решения.",
    "6. No payments through this website": "6. Нет платежей через сайт",
    "This website does not collect recruitment fees, visa fees, card payments or banking information. Official consular fees must be paid only through the official procedure specified by the relevant embassy or consulate. Never send bank-card details, passwords or one-time codes through WhatsApp.": "Сайт не взимает рекрутинговые или визовые сборы, не принимает платежи картой и банковские данные. Официальные консульские сборы оплачиваются только по процедуре соответствующего посольства или консульства. Никогда не отправляйте в WhatsApp данные карты, пароли или одноразовые коды.",
    "7. WhatsApp communication": "7. Общение через WhatsApp",
    "The candidate starts all WhatsApp contact voluntarily. The website does not send bulk messages, add users to groups automatically or contact saved profiles without a new user action. Candidates may stop contact, leave the group or block the recruiter at any time.": "Кандидат добровольно начинает любое общение через WhatsApp. Сайт не отправляет массовые сообщения, не добавляет пользователей в группы автоматически и не связывается с сохранёнными профилями без нового действия пользователя. Кандидат может прекратить общение, выйти из группы или заблокировать рекрутера.",
    "WhatsApp is an external Meta service with its own terms and privacy practices.": "WhatsApp — внешний сервис Meta с собственными условиями и правилами конфиденциальности.",
    "8. Sensitive documents": "8. Конфиденциальные документы",
    "Do not post or send passports, identity cards, residence permits, visa pages, health data, criminal-record documents or banking information in the public job group or first message. Such documents should only be requested later for a confirmed vacancy through a secure and clearly explained process.": "Не публикуйте и не отправляйте паспорта, удостоверения, документы о пребывании, визовые страницы, медицинские сведения, справки о несудимости или банковские данные в публичной группе или первом сообщении. Такие документы можно запрашивать позднее только для подтверждённой вакансии через безопасный и понятный процесс.",
    "9. Accuracy, complaints and corrections": "9. Точность, жалобы и исправления",
    "Information may change. Report inaccurate job content, impersonation, suspicious payment requests or misuse of personal data directly to": "Информация может меняться. Сообщайте о неверной вакансии, выдаче себя за другое лицо, подозрительных требованиях оплаты или неправомерном использовании данных непосредственно на",
    ". Candidates may also contact the competent employer, authority or the Polish Personal Data Protection Office where appropriate.": ". При необходимости кандидат также может обратиться к работодателю, компетентному органу или польскому Управлению по защите персональных данных.",
    "10. No absolute guarantee": "10. Нет абсолютной гарантии",
    "No website wording or technical measure can prevent all false reports, platform restrictions, fraud attempts or legal disputes. Compliance depends on accurate information, documented authority, respectful opt-in communication, proper data handling and current law. This notice is general information and is not a substitute for advice from a qualified Polish lawyer.": "Ни формулировки, ни технические меры не могут предотвратить все ложные жалобы, ограничения платформ, попытки мошенничества или споры. Соблюдение требований зависит от точной информации, подтверждённых полномочий, добровольного и уважительного общения, правильной обработки данных и действующего права. Это общая информация, а не замена консультации квалифицированного польского юриста.",
    "Legal and data-protection documents": "Юридические документы и защита данных",
    "This website includes a": "На сайте размещены",
    ",": ",",
    "Cookies & Device Storage Notice": "Уведомление о cookie и памяти устройства",
    "Copyright & Trademark Notice": "Уведомление об авторских правах и товарных знаках",
    ". These pages describe the current technical setup. They must be updated if the real recruitment process, controller, data recipients, tracking tools or retention rules change.": ". Эти страницы описывают текущую техническую настройку. Их необходимо обновить при изменении реального процесса набора, оператора данных, получателей, инструментов отслеживания или правил хранения.",
    "Ukrainian UK": "Украинский UK",
    "Spanish ES": "Испанский ES",
    "Ukrainian": "Украинский",
    "Spanish": "Испанский",
    "Automated website translation": "Автоматический перевод сайта",
    "This website offers Ukrainian and Spanish translations through Google Translate. When you choose either language, your browser loads Google's translation service. Google may process technical information such as your IP address and page content under its own terms and privacy policy. English, Polish and Russian use the website's built-in translations.": "На сайте доступны украинский и испанский языки через Google Translate. При выборе одного из этих языков браузер загружает службу перевода Google. Google может обрабатывать техническую информацию, например IP-адрес и содержимое страницы, в соответствии со своими условиями и политикой конфиденциальности. Для английского, польского и русского языков используются встроенные переводы сайта.",
    "Translation service": "Служба перевода",
    "Ukrainian and Spanish versions are provided through Google Translate. Loading this service may involve Google cookies or similar technical identifiers and the processing of technical data under Google's own privacy terms. English, Polish and Russian use built-in website translations.": "Украинская и испанская версии предоставляются через Google Translate. Загрузка этой службы может сопровождаться использованием файлов cookie Google или аналогичных технических идентификаторов и обработкой технических данных в соответствии с политикой конфиденциальности Google. Для английского, польского и русского языков используются встроенные переводы сайта.",

  
    "Warehouse & Logistics": "Склад и логистика",
    "Production & Operations": "Производство и обслуживание оборудования",
    "Technical & Specialized Roles": "Технические и специализированные должности",
    "All 18 Jobs": "Все 18 вакансий",
  };

window.MW_SITE_DICTIONARIES.ru = RU;
