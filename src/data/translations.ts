export type Language = "mn" | "en";

export type ApartmentTypeId = "type-a" | "type-b" | "type-c" | "type-d";

export type InquiryApartmentOption =
  | "general"
  | "2-room"
  | "3-room"
  | "commercial"
  | "leasing-60"
  | ApartmentTypeId;

export interface TranslationContent {
  meta: {
    brandName: string;
    brandShort: string;
  };
  nav: {
    home: string;
    project: string;
    residences: string;
    location: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    languageSwitchAria: string;
  };
  hero: {
    headlineLine1: string;
    headlineLine2: string;
    subtitle: string;
    supportingText: string;
    ctaProject: string;
    ctaResidences: string;
    scrollIndicator: string;
  };
  intro: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    locationCaption: string;
    locationValue: string;
    scaleCaption: string;
    scaleValue: string;
  };
  stats: {
    ariaLabel: string;
    items: [
      { value: number; label: string },
      { value: number; label: string },
      { value: number; label: string },
      { value: number; label: string },
    ];
  };
  architecture: {
    label: string;
    title: string;
    lead: string;
    features: string[];
  };
  apartments: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    areaLabel: string;
    roomsLabel: string;
    viewPlanButton: string;
    officialPlanBadge: string;
    modal: {
      titleSuffix: string;
      clickRoomHint: string;
      zoomIn: string;
      zoomOut: string;
      resetZoom: string;
      fullscreen: string;
      close: string;
      inquireButton: string;
      area: string;
      rooms: string;
      selectedRoomLabel: string;
      enlargePhoto: string;
      roomPhotoUnavailable: string;
    };
    units: Record<
      ApartmentTypeId,
      {
        name: string;
        area: string;
        rooms: string;
        roomCount: number;
      }
    >;
  };
  location: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    addressHeading: string;
    addressLines: string[];
    distanceHeading: string;
    distanceValue: string;
    mapTitle: string;
  };
  contact: {
    label: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    salesLinesLabel: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      apartmentTypeLabel: string;
      messageLabel: string;
      messagePlaceholder: string;
      optionalTag: string;
      submitButton: string;
      submittingButton: string;
      apartmentOptions: Record<InquiryApartmentOption, string>;
      errors: {
        nameRequired: string;
        phoneRequired: string;
        phoneInvalid: string;
        emailInvalid: string;
        genericError: string;
      };
      status: {
        successTitle: string;
        successMessage: string;
        unconfiguredTitle: string;
        unconfiguredMessage: string;
        errorTitle: string;
      };
    };
  };
  footer: {
    navigationTitle: string;
    contactTitle: string;
    addressTitle: string;
    address: string;
    copyright: string;
    rights: string;
  };
  mobileBar: {
    call: string;
    inquire: string;
  };
  placeholders: {
    officialAssetPending: string;
    architecturalFrame: string;
    schematicPlaceholder: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  mn: {
    meta: {
      brandName: "MONTEK APARTMENT",
      brandShort: "MONTEK",
    },
    nav: {
      home: "НҮҮР",
      project: "ТӨСЛИЙН ТУХАЙ",
      residences: "БАЙРНЫ СОНГОЛТ",
      location: "БАЙРШИЛ",
      contact: "ХОЛБОО БАРИХ",
      cta: "ЗАХИАЛГА ӨГӨХ",
      openMenu: "Цэс нээх",
      closeMenu: "Цэс хаах",
      languageSwitchAria: "Хэл солих",
    },
    hero: {
      headlineLine1: "ТАНЫ АМЬДРАЛЫН",
      headlineLine2: "ШИНЭ ОРОН ЗАЙ.",
      subtitle: "ХОТЫН АМЬДРАЛЫН ШИНЭ СТАНДАРТ.",
      supportingText:
        "MONTEK APARTMENT — Улаанбаатар хотын Сүхбаатар дүүрэгт байрлах орчин үеийн орон сууцны төсөл.",
      ctaProject: "ТӨСӨЛТЭЙ ТАНИЛЦАХ",
      ctaResidences: "БАЙРНЫ СОНГОЛТ ҮЗЭХ",
      scrollIndicator: "ДООШ ГҮЙЛГЭХ",
    },
    intro: {
      label: "01 / ТӨСЛИЙН ТУХАЙ",
      titleLine1: "ТӨГС ТӨЛӨВЛӨЛТ.",
      titleLine2: "ТУХТАЙ АМЬДРАЛ.",
      description:
        "Montek Apartment нь Улаанбаатар хотын Сүхбаатар дүүргийн 11-р хороонд байрлах 16 давхар, 48 айлын орон сууцны төсөл юм. Орчин үеийн хотын амьдралд нийцсэн орон зай, тав тухтай төлөвлөлтийг нэг дор.",
      locationCaption: "БАЙРШИЛ",
      locationValue: "Сүхбаатар дүүрэг, 11-р хороо, Элистэйн гудамж",
      scaleCaption: "ТӨЛӨВЛӨЛТ",
      scaleValue: "16 давхар · 1 блок · 48 айл",
    },
    stats: {
      ariaLabel: "Төслийн үндсэн үзүүлэлтүүд",
      items: [
        { value: 16, label: "ДАВХАР" },
        { value: 48, label: "АЙЛ" },
        { value: 1, label: "БЛОК" },
        { value: 4, label: "АЙЛ / ОРОН СУУЦНЫ ДАВХАР" },
      ],
    },
    architecture: {
      label: "02 / АРХИТЕКТУР БА ТӨЛӨВЛӨЛТ",
      title: "ОРЧИН ҮЕИЙН ХОТЫН АМЬДРАЛ",
      lead: "Төслийн батлагдсан үндсэн мэдээлэл болон барилгын төлөвлөлтийн онцлогууд.",
      features: [
        "Бүрэн цутгамал, газар хөдлөлтийн 8 баллд тэсвэртэй хийцлэл",
        "Давхартаа ердөө 4 айлтай, тав тухтай төлөвлөлт",
        "Европ стандартын сантехник, цахилгааны тоноглол",
        "1–3 давхартаа худалдаа, үйлчилгээний нэгдсэн төвтэй",
        "Дулаан авто зогсоол болон хүүхдийн аюулгүй тоглоомын талбай",
        "Нарны эрчим хүчний нөөц систем (цахилгаан тасрах үеийн шийдэл)",
        "24/7 нэгдсэн камерын хяналт, ухаалаг домофон систем",
      ],
    },
    apartments: {
      label: "03 / RESIDENCES",
      titleLine1: "ТАНЫ ХЭРЭГЦЭЭНД НИЙЦСЭН",
      titleLine2: "ОРОН ЗАЙ.",
      subtitle:
        "2 болон 3 өрөөний дөрвөн төрлийн төлөвлөлтөөс өөрийн амьдралын хэв маягт тохирох орон зайг сонгоно уу.",
      areaLabel: "ТАЛБАЙ",
      roomsLabel: "ӨРӨӨНИЙ ТОО",
      viewPlanButton: "ПЛАН ЗУРАГ ҮЗЭХ",
      officialPlanBadge: "3D План зураг",
      modal: {
        titleSuffix: "Орон сууцны план зураг ба өрөөний харагдац",
        clickRoomHint:
          "План зураг дээрх өрөөний цэгүүд дээр дарж тухайн өрөөний дотоод зургийг үзнэ үү.",
        zoomIn: "Томруулах",
        zoomOut: "Жижигрүүлэх",
        resetZoom: "Анхны хэмжээ",
        fullscreen: "Бүтэн дэлгэц",
        close: "Хаах",
        inquireButton: "ЭНЭ БАЙРЫГ СОНИРХОХ",
        area: "Нийт талбай",
        rooms: "Өрөөний тоо",
        selectedRoomLabel: "СОНГОСОН ӨРӨӨ",
        enlargePhoto: "Томруулж үзэх",
        roomPhotoUnavailable: "Энэ өрөөний тусдаа дотоод зураг одоогоор ороогүй байна.",
      },
      units: {
        "type-a": {
          name: "TYPE A",
          area: "56.2 m²",
          rooms: "2 өрөө",
          roomCount: 2,
        },
        "type-b": {
          name: "TYPE B",
          area: "66.5 m²",
          rooms: "2 өрөө",
          roomCount: 2,
        },
        "type-c": {
          name: "TYPE C",
          area: "79.9 m²",
          rooms: "3 өрөө",
          roomCount: 3,
        },
        "type-d": {
          name: "TYPE D",
          area: "54.2 m²",
          rooms: "2 өрөө",
          roomCount: 2,
        },
      },
    },
    location: {
      label: "04 / БАЙРШИЛ БА ОРЧИН",
      titleLine1: "ХОТЫН ТӨВТЭЙ ОЙР.",
      titleLine2: "АМЬДРАЛД ОЙР.",
      addressHeading: "ХАЯГ",
      addressLines: [
        "Сүхбаатар дүүрэг, 11-р хороо,",
        "Элистэйн гудамж,",
        "Улаанбаатар хот, Монгол.",
      ],
      distanceHeading: "ХОТЫН ТӨВӨӨС ЗАЙ",
      distanceValue: "Сүхбаатарын талбайгаас ойролцоогоор 1.8 км.",
      mapTitle: "Montek Apartment байршлын газрын зураг",
    },
    contact: {
      label: "05 / ХОЛБОО БАРИХ",
      titleLine1: "ШИНЭ ОРОН ЗАЙГАА",
      titleLine2: "ОЛЖ МЭДЭЭРЭЙ.",
      description:
        "Montek Apartment төслийн талаар дэлгэрэнгүй мэдээлэл авах болон байрны сонголттой танилцах хүсэлтээ илгээнэ үү.",
      salesLinesLabel: "БОРЛУУЛАЛТЫН АЛБА",
      form: {
        nameLabel: "Нэр",
        namePlaceholder: "Таны нэр",
        phoneLabel: "Утасны дугаар",
        phonePlaceholder: "Жишээ: 90380333",
        emailLabel: "Имэйл",
        emailPlaceholder: "name@example.com",
        apartmentTypeLabel: "Сонирхож буй байрны төрөл",
        messageLabel: "Нэмэлт мэдээлэл",
        messagePlaceholder: "Таны асуух зүйл эсвэл хүсэлт...",
        optionalTag: "Заавал биш",
        submitButton: "ХҮСЭЛТ ИЛГЭЭХ",
        submittingButton: "ИЛГЭЭЖ БАЙНА...",
        apartmentOptions: {
          general: "Ерөнхий мэдээлэл авах",
          "2-room": "2 өрөө орон сууц (54.2 – 66.5 м²)",
          "3-room": "3 өрөө орон сууц (79.9 м²)",
          commercial: "1–3 давхрын худалдаа, үйлчилгээний талбай",
          "leasing-60": "60 сарын хувь лизингийн нөхцөл тодруулах",
          "type-a": "Type A — 56.2 м² (2 өрөө)",
          "type-b": "Type B — 66.5 м² (2 өрөө)",
          "type-c": "Type C — 79.9 м² (3 өрөө)",
          "type-d": "Type D — 54.2 м² (2 өрөө)",
        },
        errors: {
          nameRequired: "Нэрээ оруулна уу.",
          phoneRequired: "Утасны дугаараа оруулна уу.",
          phoneInvalid: "Монгол Улсын 8 оронтой утасны дугаар оруулна уу.",
          emailInvalid: "Зөв имэйл хаяг оруулна уу.",
          genericError:
            "Хүсэлт илгээх явцад алдаа гарлаа. Та доорх утасны дугаараар шууд холбогдоно уу.",
        },
        status: {
          successTitle: "Хүсэлт амжилттай илгээгдлээ",
          successMessage:
            "Таны хүсэлтийг хүлээн авлаа. Борлуулалтын албанаас тантай удахгүй холбогдох болно.",
          unconfiguredTitle: "Шууд холбогдох",
          unconfiguredMessage:
            "Хүсэлт илгээх боломжгүй бол 9038-0333, 9035-0333 дугаараар шууд холбогдоно уу.",
          errorTitle: "Илгээх боломжгүй байна",
        },
      },
    },
    footer: {
      navigationTitle: "ЦЭС",
      contactTitle: "ХОЛБОО БАРИХ",
      addressTitle: "ХАЯГ",
      address:
        "Сүхбаатар дүүрэг, 11-р хороо, Элистэйн гудамж, Улаанбаатар хот.",
      copyright: "© 2026 MONTEK APARTMENT.",
      rights: "Бүх эрх хуулиар хамгаалагдсан.",
    },
    mobileBar: {
      call: "ЗАЛГАХ",
      inquire: "ЗАХИАЛГА ӨГӨХ",
    },
    placeholders: {
      officialAssetPending: "Албан ёсны зураг хүлээгдэж байна",
      architecturalFrame: "Архитектурын хүрээ",
      schematicPlaceholder: "Түр схем дүрслэл — Албан ёсны план зураг биш",
    },
  },
  en: {
    meta: {
      brandName: "MONTEK APARTMENT",
      brandShort: "MONTEK",
    },
    nav: {
      home: "HOME",
      project: "THE PROJECT",
      residences: "RESIDENCES",
      location: "LOCATION",
      contact: "CONTACT",
      cta: "INQUIRE",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      languageSwitchAria: "Switch language",
    },
    hero: {
      headlineLine1: "A NEW SPACE",
      headlineLine2: "FOR YOUR LIFE.",
      subtitle: "A NEW STANDARD OF URBAN LIVING.",
      supportingText:
        "MONTEK APARTMENT — A contemporary residential development in Sukhbaatar District, Ulaanbaatar.",
      ctaProject: "EXPLORE PROJECT",
      ctaResidences: "VIEW RESIDENCES",
      scrollIndicator: "SCROLL",
    },
    intro: {
      label: "01 / THE PROJECT",
      titleLine1: "REFINED PLANNING.",
      titleLine2: "COMFORTABLE LIVING.",
      description:
        "Montek Apartment is a 16-floor, 48-unit residential development located in the 11th Khoroo of Sukhbaatar District, Ulaanbaatar. Thoughtfully proportioned spaces designed for modern urban living.",
      locationCaption: "LOCATION",
      locationValue: "Sukhbaatar District, 11th Khoroo, Elistein Street",
      scaleCaption: "DEVELOPMENT",
      scaleValue: "16 Floors · 1 Block · 48 Residences",
    },
    stats: {
      ariaLabel: "Key project statistics",
      items: [
        { value: 16, label: "FLOORS" },
        { value: 48, label: "RESIDENCES" },
        { value: 1, label: "BLOCK" },
        { value: 4, label: "UNITS / RESIDENTIAL FLOOR" },
      ],
    },
    architecture: {
      label: "02 / ARCHITECTURE",
      title: "CONTEMPORARY URBAN LIVING",
      lead: "Confirmed architectural and residential planning highlights of Montek Apartment.",
      features: [
        "Full reinforced concrete structure rated for magnitude 8 earthquakes",
        "Comfortable planning with only 4 apartments per floor",
        "European-standard plumbing and electrical installations",
        "Integrated commercial and service center on floors 1–3",
        "Heated indoor parking and safe children's playground",
        "Backup solar power system (for power outage resilience)",
        "24/7 integrated CCTV security and smart intercom system",
      ],
    },
    apartments: {
      label: "03 / RESIDENCES",
      titleLine1: "SPACES DESIGNED",
      titleLine2: "FOR YOUR LIFESTYLE.",
      subtitle:
        "Explore four thoughtfully proportioned 2-room and 3-room apartment layouts.",
      areaLabel: "TOTAL AREA",
      roomsLabel: "LAYOUT",
      viewPlanButton: "VIEW FLOOR PLAN",
      officialPlanBadge: "3D Floor Plan",
      modal: {
        titleSuffix: "Apartment Floor Plan & Interior Preview",
        clickRoomHint:
          "Click any room hotspot on the floor plan to view its corresponding interior photograph.",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
        resetZoom: "Reset zoom",
        fullscreen: "Fullscreen",
        close: "Close",
        inquireButton: "INQUIRE THIS UNIT",
        area: "Total Area",
        rooms: "Rooms",
        selectedRoomLabel: "SELECTED ROOM",
        enlargePhoto: "Enlarge photo",
        roomPhotoUnavailable: "A dedicated interior photograph for this room is not currently available.",
      },
      units: {
        "type-a": {
          name: "TYPE A",
          area: "56.2 m²",
          rooms: "2 Rooms",
          roomCount: 2,
        },
        "type-b": {
          name: "TYPE B",
          area: "66.5 m²",
          rooms: "2 Rooms",
          roomCount: 2,
        },
        "type-c": {
          name: "TYPE C",
          area: "79.9 m²",
          rooms: "3 Rooms",
          roomCount: 3,
        },
        "type-d": {
          name: "TYPE D",
          area: "54.2 m²",
          rooms: "2 Rooms",
          roomCount: 2,
        },
      },
    },
    location: {
      label: "04 / LOCATION",
      titleLine1: "CLOSE TO THE CENTER.",
      titleLine2: "CLOSE TO LIFE.",
      addressHeading: "ADDRESS",
      addressLines: [
        "Sukhbaatar District, 11th Khoroo,",
        "Elistein Street,",
        "Ulaanbaatar, Mongolia.",
      ],
      distanceHeading: "DISTANCE TO CITY CENTER",
      distanceValue: "Approximately 1.8 km from Sukhbaatar Square.",
      mapTitle: "Montek Apartment Location Map",
    },
    contact: {
      label: "05 / CONTACT",
      titleLine1: "DISCOVER YOUR",
      titleLine2: "NEW RESIDENCE.",
      description:
        "Submit an inquiry to receive detailed information about Montek Apartment and available residence types.",
      salesLinesLabel: "SALES OFFICE",
      form: {
        nameLabel: "Name",
        namePlaceholder: "Your full name",
        phoneLabel: "Phone Number",
        phonePlaceholder: "e.g. 90380333",
        emailLabel: "Email",
        emailPlaceholder: "name@example.com",
        apartmentTypeLabel: "Preferred Apartment Type",
        messageLabel: "Message",
        messagePlaceholder: "Your questions or inquiry details...",
        optionalTag: "Optional",
        submitButton: "SEND INQUIRY",
        submittingButton: "SENDING...",
        apartmentOptions: {
          general: "General Information Inquiry",
          "2-room": "2-Room Apartment (54.2 – 66.5 m²)",
          "3-room": "3-Room Apartment (79.9 m²)",
          commercial: "Floors 1–3 Commercial & Service Space",
          "leasing-60": "60-Month Direct Leasing Terms Inquiry",
          "type-a": "Type A — 56.2 m² (2 Rooms)",
          "type-b": "Type B — 66.5 m² (2 Rooms)",
          "type-c": "Type C — 79.9 m² (3 Rooms)",
          "type-d": "Type D — 54.2 m² (2 Rooms)",
        },
        errors: {
          nameRequired: "Please enter your name.",
          phoneRequired: "Please enter your phone number.",
          phoneInvalid: "Please enter a valid 8-digit Mongolian phone number.",
          emailInvalid: "Please enter a valid email address.",
          genericError:
            "An error occurred while submitting your inquiry. Please contact our sales lines directly.",
        },
        status: {
          successTitle: "Inquiry Submitted",
          successMessage:
            "Thank you for your inquiry. Our sales team will contact you shortly.",
          unconfiguredTitle: "Inquiry Delivery Requires Configuration",
          unconfiguredMessage:
            "Your inquiry was validated, but no backend delivery destination (email or CRM) is configured yet. Please call +976 9038-0333 or +976 9035-0333 directly.",
          errorTitle: "Submission Unavailable",
        },
      },
    },
    footer: {
      navigationTitle: "NAVIGATION",
      contactTitle: "CONTACT",
      addressTitle: "ADDRESS",
      address:
        "Sukhbaatar District, 11th Khoroo, Elistein Street, Ulaanbaatar, Mongolia.",
      copyright: "© 2026 MONTEK APARTMENT.",
      rights: "All rights reserved.",
    },
    mobileBar: {
      call: "CALL",
      inquire: "INQUIRE",
    },
    placeholders: {
      officialAssetPending: "Official visual pending",
      architecturalFrame: "Architectural Frame",
      schematicPlaceholder: "Temporary Schematic — Not an official floor plan",
    },
  },
};
